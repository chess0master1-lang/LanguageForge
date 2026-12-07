import { advBlock } from './_adv.js';

// Croatian B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HR_4 = advBlock('hr', 41, [
 {
  "level": "A1",
  "title": "Imam brata: my family",
  "goal": "Say who is in your family and which people and animals you have, love or see.",
  "can": [
   "Say imam brata, imam sina, imamo psa for male people and animals",
   "Say imam sestru, volim svoju majku for feminine words",
   "Keep things unchanged: imam telefon"
  ],
  "words": [
   [
    "obitelj",
    "family",
    "n"
   ],
   [
    "roditelji",
    "parents",
    "n"
   ],
   [
    "djeca",
    "children",
    "n"
   ],
   [
    "sin",
    "son",
    "n"
   ],
   [
    "kći",
    "daughter (dvije kćeri: two daughters)",
    "n"
   ],
   [
    "djed",
    "grandfather",
    "n"
   ],
   [
    "žena",
    "woman; wife",
    "n"
   ],
   [
    "muž",
    "husband",
    "n"
   ],
   [
    "pas",
    "dog (accusative psa)",
    "n"
   ],
   [
    "mačka",
    "cat",
    "n"
   ],
   [
    "životinje",
    "animals",
    "n"
   ],
   [
    "glazba",
    "music",
    "n"
   ],
   [
    "telefon",
    "telephone",
    "n"
   ]
  ],
  "grammar": {
   "title": "The accusative for people and animals",
   "summary": "After imati, voljeti or vidjeti, a male person or animal takes -a: Imam brata. (I have a brother.)",
   "body": [
    "The person or animal you have, love or see is in the accusative. A masculine word for a **person or animal** adds **-a**: brat becomes **brata**, sin becomes **sina**. Example: **Imam brata.** (I have a brother.)",
    "A masculine word for a **thing** does not change: **Imaš telefon.** (You have a telephone.) So Croatian asks “is it alive?” before it chooses the ending.",
    "A feminine word in -a changes to **-u**, alive or not: mačka becomes **mačku**, majka becomes **majku**. Examples: **Ima li Tom mačku?** (Does Tom have a cat?) and **Voliš li svoju majku?** (Do you love your mother?)",
    "A word that describes the person changes too: jedan becomes **jednog** before a male person: **Imam jednog brata.** (I have one brother.) Two is dva or dvije: **Imamo dvije kćeri i dva sina.** (We have two daughters and two sons.) Dvije goes with feminine words, dva with the others.",
    "Some words lose their a before the new ending: otac becomes **oca** and pas becomes **psa**: **Sreo sam tvog oca jučer.** (I met your dad yesterday.)"
   ],
   "ex": [
    [
     "Imam brata.",
     "I have a brother."
    ],
    [
     "Imam jednog brata.",
     "I have one brother."
    ],
    [
     "Imaš telefon.",
     "You have a telephone."
    ],
    [
     "Ima li Tom mačku?",
     "Does Tom have a cat?"
    ],
    [
     "Voliš li svoju majku?",
     "Do you love your mother?"
    ],
    [
     "Imamo dvije kćeri i dva sina.",
     "We have two daughters and two sons."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: I have a brother.",
     [
      "Imam brata.",
      "Ja imam brata."
     ]
    ],
    [
     "Say in Croatian: You have a telephone. (to a friend)",
     [
      "Imaš telefon.",
      "Ti imaš telefon."
     ]
    ],
    [
     "Say in Croatian: Does Tom have a cat?",
     [
      "Ima li Tom mačku?"
     ]
    ],
    [
     "Say in Croatian: We have two daughters and two sons.",
     [
      "Imamo dvije kćeri i dva sina."
     ]
    ],
    [
     "Put sin in the right form: Dobio sam ___. (I have got a son.) Write the whole sentence.",
     [
      "Dobio sam sina."
     ]
    ],
    [
     "Say in Croatian: My children love animals.",
     [
      "Moja djeca vole životinje."
     ]
    ]
   ],
   "mistake": [
    "Imam brat.",
    "Imam brata.",
    "Brat is a male person, so the accusative takes -a."
   ]
  },
  "dialogue": {
   "title": "Imaš li brata?",
   "lines": [
    [
     "A",
     "Imaš li brata ili sestru?",
     "Do you have a brother or a sister?"
    ],
    [
     "B",
     "Imam jednog brata. A ti?",
     "I have one brother. And you?"
    ],
    [
     "A",
     "Ja imam sestru. Imaš li djecu?",
     "I have a sister. Do you have children?"
    ],
    [
     "B",
     "Da. Imamo dvije kćeri i dva sina.",
     "Yes. We have two daughters and two sons."
    ],
    [
     "A",
     "Vole li djeca životinje?",
     "Do the children love animals?"
    ],
    [
     "B",
     "Moja djeca vole životinje. Imamo psa i mačku.",
     "My children love animals. We have a dog and a cat."
    ],
    [
     "A",
     "Kako se zove tvoja mačka?",
     "What is your cat’s name?"
    ],
    [
     "B",
     "Zove se Luna.",
     "Her name is Luna."
    ]
   ],
   "qs": [
    {
     "q": "How many daughters does B have?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "Which animals does B have?",
     "a": [
      "a dog and a cat",
      "dog and cat",
      "a cat and a dog"
     ]
    }
   ]
  },
  "text": {
   "title": "Moja obitelj",
   "kind": "Story",
   "paras": [
    [
     "Zovem se Ana. Živim u Zagrebu. Imam muža, sina i psa.",
     "My name is Ana. I live in Zagreb. I have a husband, a son and a dog."
    ],
    [
     "Moji roditelji žive blizu plaže. Moja majka voli glazbu, a moj otac voli nogomet.",
     "My parents live near the beach. My mother loves music, and my father loves football."
    ],
    [
     "Imam i jednog brata. On ima ženu i dvije kćeri. Volim svoju obitelj.",
     "I also have one brother. He has a wife and two daughters. I love my family."
    ]
   ],
   "qs": [
    {
     "q": "What does Ana’s mother love?",
     "a": [
      "music"
     ]
    },
    {
     "q": "Where do Ana’s parents live?",
     "a": [
      "near the beach",
      "by the beach",
      "near a beach"
     ]
    },
    {
     "q": "How many daughters does Ana’s brother have?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your family in 5–6 short sentences: who you have (brother, sister, children), what one of them loves, and whether you have an animal.",
   "sub": "A good answer uses imam or imamo with -a for a male person (brata, sina) and -u for a feminine word (sestru, mačku), and one sentence with voli.",
   "use": [
    "obitelj",
    "djeca"
   ],
   "model": [
    "Moja obitelj je velika. Imam sina, brata i sestru. Moja djeca vole životinje. Imamo psa i mačku. Moja majka voli glazbu, a moj sin nogomet.",
    "The model puts brata, sina and psa in -a, sestru and mačku in -u, and keeps every sentence short."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Nazovi me, reci mi: calls and invitations",
  "goal": "Ask someone to call you or tell you something, invite people and fix a time.",
  "can": [
   "Use me, te, ga, nas with nazvati, pozvati and čekati",
   "Use mi, ti, mu, nam with reći, dati and pomoći",
   "Arrange a time with sutra u podne, večeras, ovaj vikend"
  ],
  "words": [
   [
    "nazovi",
    "call! (by phone)",
    "v"
   ],
   [
    "reci",
    "say! tell!",
    "v"
   ],
   [
    "pozvati",
    "to invite; to call",
    "v"
   ],
   [
    "zabava",
    "party",
    "n"
   ],
   [
    "sastanak",
    "meeting",
    "n"
   ],
   [
    "večeras",
    "this evening, tonight",
    "adv"
   ],
   [
    "podne",
    "noon",
    "n"
   ],
   [
    "vikend",
    "weekend",
    "n"
   ],
   [
    "slobodan",
    "free (slobodna for a woman)",
    "adj"
   ],
   [
    "rođendan",
    "birthday",
    "n"
   ],
   [
    "pomoći",
    "to help (+ dative)",
    "v"
   ],
   [
    "čekati",
    "to wait (for)",
    "v"
   ],
   [
    "broj telefona",
    "telephone number",
    "phrase"
   ],
   [
    "večera",
    "dinner",
    "n"
   ]
  ],
  "grammar": {
   "title": "Short pronouns: me or mi, ga or mu",
   "summary": "Some verbs take me and some take mi: Nazovi me. (Call me.) but Reci mi … (Tell me …).",
   "body": [
    "English me is two words in Croatian. The verb decides. **Nazvati**, **pozvati**, **vidjeti** and **čekati** take the accusative: **me, te, ga** (him), **ju / je** (her), **nas, vas, ih**. Examples: **Nazovi me.** (Call me.) **Nazovi nas.** (Call us.)",
    "**Reći**, **dati** and **pomoći** take the dative, the “to whom” form: **mi, ti, mu** (him), **joj** (her), **nam, vam, im**. Examples: **Reci mi gdje ona živi.** (Tell me where she lives.) **Daj mu vremena.** (Give him time.)",
    "Both can stand in one sentence: **Reci mu da me nazove sutra u podne.** (Tell him to call me tomorrow at noon.) You tell **mu**, he calls **me**.",
    "These short words never open a sentence; they come in second place. With the past tense, **sam, si, smo** go before the pronoun: **Jučer sam mu pomogao.** (I helped him yesterday.) But **je** goes after it: **Tom mi je rekao …** and **Pozvao me je na zabavu.** (He invited me to a party.)"
   ],
   "ex": [
    [
     "Nazovi me.",
     "Call me."
    ],
    [
     "Reci mi gdje ona živi.",
     "Tell me where she lives."
    ],
    [
     "Reci mu da me nazove sutra u podne.",
     "Tell him to call me tomorrow at noon."
    ],
    [
     "Jučer sam mu pomogao.",
     "I helped him yesterday."
    ],
    [
     "Pozvao me je na zabavu.",
     "He invited me to a party."
    ],
    [
     "Dat ću ti novac sutra.",
     "I will give you the money tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Croatian to a friend: Call me.",
     [
      "Nazovi me."
     ]
    ],
    [
     "Say in Croatian to a friend: Call us.",
     [
      "Nazovi nas."
     ]
    ],
    [
     "Say in Croatian to a friend: Give him time.",
     [
      "Daj mu vremena."
     ]
    ],
    [
     "Say in Croatian to a friend: Tell me where she lives.",
     [
      "Reci mi gdje ona živi.",
      "Reci mi gdje živi."
     ]
    ],
    [
     "Choose me or mi: Pozvao ___ je na zabavu. Write the whole sentence.",
     [
      "Pozvao me je na zabavu."
     ]
    ],
    [
     "Say in Croatian (a man is speaking): I helped him yesterday.",
     [
      "Jučer sam mu pomogao.",
      "Pomogao sam mu jučer."
     ]
    ]
   ],
   "mistake": [
    "Nazovi mi.",
    "Nazovi me.",
    "Nazvati takes the accusative me; mi goes with reći, dati and pomoći."
   ]
  },
  "dialogue": {
   "title": "Jesi li slobodan ovaj vikend?",
   "lines": [
    [
     "A",
     "Bok, Marko! Jesi li slobodan ovaj vikend?",
     "Hi, Marko! Are you free this weekend?"
    ],
    [
     "B",
     "Bok, Ana! U subotu radim, ali u nedjelju sam slobodan.",
     "Hi, Ana! I work on Saturday, but on Sunday I am free."
    ],
    [
     "A",
     "U nedjelju je moj rođendan. Dođi na večeru!",
     "Sunday is my birthday. Come to dinner!"
    ],
    [
     "B",
     "Hvala! U koliko sati?",
     "Thank you! At what time?"
    ],
    [
     "A",
     "U sedam. Možeš li pozvati i Toma? Nemam njegov broj telefona.",
     "At seven. Can you invite Tom too? I don’t have his phone number."
    ],
    [
     "B",
     "Naravno. Nazvat ću ga večeras.",
     "Of course. I will call him tonight."
    ],
    [
     "A",
     "Hvala. Reci mu da me nazove sutra u podne.",
     "Thanks. Tell him to call me tomorrow at noon."
    ],
    [
     "B",
     "Dobro. Vidimo se!",
     "All right. See you!"
    ]
   ],
   "qs": [
    {
     "q": "What day is Ana’s birthday?",
     "a": [
      "Sunday",
      "on Sunday"
     ]
    },
    {
     "q": "What should Tom do tomorrow at noon?",
     "a": [
      "call Ana",
      "call her",
      "phone Ana"
     ]
    }
   ]
  },
  "text": {
   "title": "Poruka za Ivanu",
   "kind": "Letter",
   "paras": [
    [
     "Bok, Ivana! Tom me pozvao na svoju zabavu. Zabava je u subotu u osam sati.",
     "Hi, Ivana! Tom has invited me to his party. The party is on Saturday at eight o’clock."
    ],
    [
     "Rekao mi je da možeš doći i ti. Ne znam gdje on živi, ali dao mi je svoj broj telefona.",
     "He told me that you can come too. I don’t know where he lives, but he gave me his phone number."
    ],
    [
     "Danas imam sastanak, ali popodne sam kod kuće. Nazovi me i reci mi želiš li ići. Vidimo se! Ana",
     "I have a meeting today, but in the afternoon I am at home. Call me and tell me whether you want to go. See you! Ana"
    ]
   ],
   "qs": [
    {
     "q": "When is the party?",
     "a": [
      "on Saturday at eight",
      "Saturday at eight o’clock",
      "Saturday at 8"
     ]
    },
    {
     "q": "What did Tom give Ana?",
     "a": [
      "his phone number",
      "his telephone number"
     ]
    },
    {
     "q": "When is Ana at home?",
     "a": [
      "in the afternoon",
      "this afternoon"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend in 6–8 sentences. Invite them to something, say the day and the time, and ask them to call you and to tell another friend.",
   "sub": "A good answer greets the friend, names a day and a time, and uses nazovi me and reci mu or reci joj.",
   "use": [
    "nazovi",
    "reci",
    "zabava"
   ],
   "model": [
    "Bok, Marko! Jesi li slobodan ovaj vikend? U subotu je moj rođendan. Zabava počinje u osam sati. Dođi! Molim te, reci mu da može doći i on. Nazovi me sutra u podne. Vidimo se!",
    "The message gives the day and the time, uses nazovi me (accusative) and reci mu (dative), and keeps to ti throughout."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal questions about the past: jeste li, jesi li",
  "goal": "Ask what someone has done, choosing the formal or the informal form and the ending that goes with it.",
  "can": [
   "Ask Jeste li primili …? formally, to a man or a woman",
   "Ask Jesi li primio …? or Jesi li primila …? informally",
   "Switch between the two inside one conversation"
  ],
  "words": [
   [
    "jeste li",
    "did you, have you, are you (formal or plural)",
    "phrase"
   ],
   [
    "jesi li",
    "did you, have you, are you (informal)",
    "phrase"
   ],
   [
    "primio",
    "received (a man)",
    "v"
   ],
   [
    "primila",
    "received (a woman)",
    "v"
   ],
   [
    "poslao",
    "sent (a man)",
    "v"
   ],
   [
    "poslala",
    "sent (a woman)",
    "v"
   ],
   [
    "odmor",
    "holiday, rest",
    "n"
   ],
   [
    "proveli",
    "spent (time; formal you or plural)",
    "v"
   ],
   [
    "donio",
    "brought (a man)",
    "v"
   ],
   [
    "donijela",
    "brought (a woman)",
    "v"
   ],
   [
    "gospođa",
    "Mrs, lady",
    "n"
   ],
   [
    "izvolite",
    "here you are; please, go ahead (formal)",
    "phrase"
   ],
   [
    "slučajno",
    "by chance",
    "adv"
   ],
   [
    "sinoć",
    "last night",
    "adv"
   ],
   [
    "otvorio",
    "opened (a man)",
    "v"
   ]
  ],
  "grammar": {
   "title": "The past tense with formal vi and informal ti",
   "summary": "Vi always takes the plural: Jeste li primili paket koji sam vam poslala? (Did you get the package I sent you?)",
   "body": [
    "You know that a stranger or a client is vi. In the past tense that means **ste** and a participle in **-li**, even when you are talking to one person: **Kako ste proveli odmor?** (How did you spend your holiday?) The ending does not show whether that person is a man or a woman.",
    "With ti the participle does show it. To a man: **Jesi li primio paket koji sam ti poslala?** To a woman: **Jesi li primila paket koji sam ti poslala?** The same question to a client is **Jeste li primili paket koji sam vam poslala?** Three things change together: jesi becomes **jeste**, primio or primila becomes **primili**, and ti becomes **vam**.",
    "**Poslala** in these questions is about the speaker, not the listener: a woman sent the package. A man says **poslao**: **Jeste li primili paket koji sam vam poslao?**",
    "Small words carry the register too. **Izvolite, gospodine!** (Here you are, sir!) is formal; to a friend you say **izvoli**. In a letter to one person, Vi and its forms are written with a capital: **Hvala na Vašoj čokoladi.** (Thank you for your chocolate.)"
   ],
   "ex": [
    [
     "Jeste li primili paket koji sam vam poslala?",
     "Did you get the package I sent you? (formal; a woman sent it)"
    ],
    [
     "Jesi li primio paket koji sam ti poslala?",
     "Did you get the package I sent you? (informal, to a man)"
    ],
    [
     "Jesi li primila paket koji sam ti poslala?",
     "Did you get the package I sent you? (informal, to a woman)"
    ],
    [
     "Kako ste proveli odmor?",
     "How did you spend your holiday? (formal)"
    ],
    [
     "Jesi li donijela kavu?",
     "Did you bring coffee? (informal, to a woman)"
    ],
    [
     "Izvolite, gospodine!",
     "Here you are, sir!"
    ]
   ],
   "drills": [
    [
     "Ask a client, formally: How did you spend your holiday?",
     [
      "Kako ste proveli odmor?"
     ]
    ],
    [
     "Ask a female friend: Did you bring coffee?",
     [
      "Jesi li donijela kavu?"
     ]
    ],
    [
     "Ask a male friend: Did you bring coffee?",
     [
      "Jesi li donio kavu?"
     ]
    ],
    [
     "You are a man. Ask a customer, formally: Did you get the package I sent you?",
     [
      "Jeste li primili paket koji sam vam poslao?"
     ]
    ],
    [
     "You are a woman. Ask a male friend: Did you get the package I sent you?",
     [
      "Jesi li primio paket koji sam ti poslala?"
     ]
    ],
    [
     "Hand something to a man you do not know: Here you are, sir!",
     [
      "Izvolite, gospodine!"
     ]
    ]
   ],
   "mistake": [
    "Gospođo, jeste li primila paket?",
    "Gospođo, jeste li primili paket?",
    "Formal vi takes the plural participle in -li, also when you address one woman."
   ]
  },
  "dialogue": {
   "title": "U uredu: one question, two registers",
   "lines": [
    [
     "A",
     "Dobar dan, gospođo. Kako ste proveli odmor?",
     "Good day, madam. How did you spend your holiday?"
    ],
    [
     "B",
     "Vrlo dobro, hvala. Jeste li primili paket koji sam vam poslala?",
     "Very well, thank you. Did you get the package I sent you?"
    ],
    [
     "A",
     "Ne znam, gospođo. Oprostite na trenutak. Marko, jesi li slučajno primio paket?",
     "I don’t know, madam. Excuse me for a moment. Marko, did you receive a package, by any chance?"
    ],
    [
     "C",
     "Jesam, sinoć. Na stolu je.",
     "I did, last night. It is on the table."
    ],
    [
     "A",
     "Hvala ti. Jesi li ga otvorio?",
     "Thanks. Did you open it?"
    ],
    [
     "C",
     "Nisam. Čekao sam te.",
     "No. I was waiting for you."
    ],
    [
     "A",
     "Gospođo, primili smo vaš paket. Hvala vam.",
     "Madam, we have received your package. Thank you."
    ],
    [
     "B",
     "Nema na čemu. Doviđenja!",
     "You’re welcome. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "Who does A address informally?",
     "a": [
      "Marko",
      "his colleague",
      "her colleague",
      "the colleague"
     ]
    },
    {
     "q": "When did the package arrive?",
     "a": [
      "last night",
      "yesterday evening"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You run a small shop (you are a man). An older customer you have never met comes back a week after you posted her order. Ask her whether she got the package you sent.",
    "criteria": [
     "Uses jeste li with the plural participle primili",
     "Uses vam, not ti",
     "Says poslao about himself"
    ],
    "model": [
     "Jeste li primili paket koji sam vam poslao?",
     "Did you get the package I sent you?"
    ],
    "evidence": [
     "Jeste li primili paket koji sam vam poslala?",
     "Did you get the package I sent you?"
    ]
   },
   {
    "prompt": "Your sister arrives at your flat in the morning. She promised to bring something to drink. Ask her whether she brought the coffee.",
    "criteria": [
     "Uses jesi li, not jeste li",
     "Uses the feminine participle donijela"
    ],
    "model": [
     "Jesi li donijela kavu?",
     "Did you bring coffee?"
    ],
    "evidence": [
     "Jesi li donijela kavu?",
     "Did you bring coffee?"
    ]
   },
   {
    "prompt": "Your new manager, whom you address formally, is back at work after two weeks away. Open the conversation by asking about the holiday.",
    "criteria": [
     "Uses ste, not si",
     "Uses the plural participle proveli",
     "Names the holiday with odmor"
    ],
    "model": [
     "Kako ste proveli odmor?",
     "How did you spend your holiday?"
    ],
    "evidence": [
     "Kako ste proveli odmor?",
     "How did you spend your holiday?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Pitao me imam li vremena: passing on questions and requests",
  "goal": "Tell someone what another person asked, wanted to know or asked you to do.",
  "can": [
   "Pass on a yes/no question with verb + li: Ne znam imam li vremena",
   "Pass on a request with da + present: Tom mi je rekao da platim račun",
   "Pass on what, where, when and how questions"
  ],
  "words": [
   [
    "zamolio",
    "asked (someone to do something), requested",
    "v"
   ],
   [
    "platiti",
    "to pay",
    "v"
   ],
   [
    "račun",
    "bill",
    "n"
   ],
   [
    "probuditi",
    "to wake (someone) up",
    "v"
   ],
   [
    "pročitati",
    "to read (through)",
    "v"
   ],
   [
    "domaća zadaća",
    "homework",
    "phrase"
   ],
   [
    "objasniti",
    "to explain",
    "v"
   ],
   [
    "očistiti",
    "to clean",
    "v"
   ],
   [
    "savjet",
    "advice",
    "n"
   ],
   [
    "istina",
    "truth",
    "n"
   ],
   [
    "spreman",
    "ready",
    "adj"
   ],
   [
    "odgovor",
    "answer",
    "n"
   ],
   [
    "bolnica",
    "hospital",
    "n"
   ],
   [
    "garaža",
    "garage",
    "n"
   ],
   [
    "riješiti",
    "to solve, to deal with",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reported questions and requests",
   "summary": "A passed-on yes/no question keeps li: Ne znam imam li vremena. (I don’t know if I have the time.)",
   "body": [
    "English uses if or whether to pass on a yes/no question. Croatian keeps the question as it is, with **verb + li**: **Ne znam imam li vremena.** (I don’t know if I have the time.) For the future, use hoću li: **Ne znam hoću li imati vremena.** (I don’t know if I’ll have time.) Ako is only for conditions.",
    "What, where, when and how questions need no extra word; the question word joins the parts: **Nisi mi rekao kad odlaziš na posao.** and **Tom je objasnio kako je izgubio svoj novac.** (Tom explained how he lost his money.)",
    "To pass on a **request or an order**, use **da + present**: **Tom mi je rekao da platim račun.** (Tom told me to pay the bill.) English has an infinitive here, Croatian does not. The verb shows who must do it: platim is I, pročitamo is we.",
    "**Zamoliti** (to ask someone to do something) takes the person in the accusative: **Zamolio sam Toma da me probudi u 2:30.** (I asked Tom to wake me up at 2:30.) **Pitati** is for questions, zamoliti for favours.",
    "The tense does not move back as it does in English. Tom said “Nisam spreman”; you say **Tom je rekao da nije spreman.** (Tom said he wasn’t ready.)"
   ],
   "ex": [
    [
     "Ne znam imam li vremena.",
     "I don’t know if I have the time."
    ],
    [
     "Ne znam hoću li imati vremena.",
     "I don’t know if I’ll have time."
    ],
    [
     "Tom mi je rekao da platim račun.",
     "Tom told me to pay the bill."
    ],
    [
     "Zamolio sam Toma da me probudi u 2:30.",
     "I asked Tom to wake me up at 2:30."
    ],
    [
     "Naš učitelj nam je rekao da pročitamo tu knjigu.",
     "Our teacher told us to read that book."
    ],
    [
     "Tom je objasnio kako je izgubio svoj novac.",
     "Tom explained how he lost his money."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: I don’t know if I have the time.",
     [
      "Ne znam imam li vremena."
     ]
    ],
    [
     "Say in Croatian: I don’t know if I’ll have time.",
     [
      "Ne znam hoću li imati vremena."
     ]
    ],
    [
     "Say in Croatian: Tom told me to pay the bill.",
     [
      "Tom mi je rekao da platim račun."
     ]
    ],
    [
     "Tom said: “Nisam spreman.” Pass it on, starting with Tom je rekao …",
     [
      "Tom je rekao da nije spreman."
     ]
    ],
    [
     "Say in Croatian: Our teacher told us to read that book.",
     [
      "Naš učitelj nam je rekao da pročitamo tu knjigu."
     ]
    ]
   ],
   "mistake": [
    "Ne znam ako imam vremena.",
    "Ne znam imam li vremena.",
    "Ako means if only in conditions; a passed-on question needs verb + li."
   ]
  },
  "dialogue": {
   "title": "Što je rekao učitelj?",
   "lines": [
    [
     "A",
     "Nisam bila u školi. Što je rekao učitelj?",
     "I was not at school. What did the teacher say?"
    ],
    [
     "B",
     "Rekao nam je da pročitamo tu knjigu.",
     "He told us to read that book."
    ],
    [
     "A",
     "Cijelu knjigu? Ne znam hoću li imati vremena.",
     "The whole book? I don’t know if I’ll have time."
    ],
    [
     "B",
     "Pitao me gdje si bila.",
     "He asked me where you were."
    ],
    [
     "A",
     "I što si odgovorio?",
     "And what did you answer?"
    ],
    [
     "B",
     "Rekao sam mu da ne znam.",
     "I told him that I don’t know."
    ],
    [
     "A",
     "Hvala ti. Je li dao domaću zadaću?",
     "Thank you. Did he give any homework?"
    ],
    [
     "B",
     "Jest, ali zamolio sam ga da mi je objasni još jednom.",
     "He did, but I asked him to explain it to me once more."
    ]
   ],
   "qs": [
    {
     "q": "What did the teacher tell the class to do?",
     "a": [
      "read that book",
      "read the book",
      "to read that book"
     ]
    },
    {
     "q": "What did the teacher ask B?",
     "a": [
      "where A was",
      "where she was"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–100 words to a friend about a busy day: what two people asked you to do, one question somebody asked you, and what you answered.",
   "sub": "A good answer uses rekao / rekla mi je da + present at least once, zamoliti with a person, and one passed-on question with li or a question word.",
   "use": [
    "račun",
    "očistiti",
    "istina"
   ],
   "model": [
    "Bok, Ivana! Jučer sam imao težak dan. Ujutro me majka zamolila da odem u poštu i da platim račun. Nakon toga otac mi je rekao da moram očistiti garažu. Pitao me imam li vremena. Odgovorio sam mu da ne znam, ali da ću pokušati. Popodne me nazvao Tom. Pitao me gdje sam bio u subotu i zašto nisam došao na njegovu zabavu. Rekao sam mu da sam bio umoran i da sam spavao. To je istina! Na kraju me zamolio da mu pomognem s domaćom zadaćom. Danas sam slobodan. Nazovi me i reci mi kako si ti.",
    "The message reports two requests with da + present, two questions (imam li, gdje) and the answers, without changing the tenses."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Sigurno, mora da, izgleda da: working out what happened",
  "goal": "Say what must have happened, what may have happened and what cannot be true, on the basis of the evidence.",
  "can": [
   "Say what must have happened with sigurno and mora da",
   "Say what seems to have happened with izgleda da",
   "Leave it open with možda or rule it out with ne može biti"
  ],
  "words": [
   [
    "sigurno",
    "surely, certainly; must (have)",
    "adv"
   ],
   [
    "mora da",
    "must (have), it must be that",
    "phrase"
   ],
   [
    "izgleda da",
    "it looks as if, it seems that",
    "phrase"
   ],
   [
    "očito",
    "evidently, obviously",
    "adv"
   ],
   [
    "zaboraviti",
    "to forget",
    "v"
   ],
   [
    "uvrijediti",
    "to offend",
    "v"
   ],
   [
    "pripadati",
    "to belong (to)",
    "v"
   ],
   [
    "istinit",
    "true",
    "adj"
   ],
   [
    "sapun",
    "soap",
    "n"
   ],
   [
    "lisica",
    "fox",
    "n"
   ],
   [
    "kokoš",
    "hen",
    "n"
   ],
   [
    "pretpostaviti",
    "to assume",
    "v"
   ],
   [
    "ukrasti",
    "to steal",
    "v"
   ],
   [
    "susjed",
    "neighbour",
    "n"
   ],
   [
    "vrt",
    "garden",
    "n"
   ],
   [
    "nestati",
    "to disappear",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction: sigurno, mora da, izgleda da, možda",
   "summary": "Sigurno + past tense draws a firm conclusion: Sigurno je ta lisica ubila kokoš. (That fox must have killed the hen.)",
   "body": [
    "Croatian has no special “must have done” form. Put **sigurno** with the ordinary past tense: **Ovo je sigurno pripadalo njoj.** (This must have belonged to her.) When sigurno opens the sentence, je follows it at once: **Sigurno je ta lisica ubila kokoš.**",
    "**Mora da** + a full clause says the same thing and shows that you are reasoning from traces: **Tom mora da je pokušavao ovo očistiti bez sapuna.** (Tom must have tried cleaning this without using soap.) Mora does not change here, whoever the subject is.",
    "**Izgleda da** is weaker: it reports the impression the evidence gives. **Izgleda da ju je uvrijedilo ono što joj je rekao.** (She seems to have been offended by what he said.) Notice **ju**: the pronoun is ju, not je, when the verb je follows it.",
    "**Možda** leaves the question open: **Možda je Tom zaboravio.** (Maybe Tom forgot.) **Ne može biti** closes it: **To ne može biti istina.** (That can’t be true.) In order of certainty: ne može biti, možda, izgleda da, sigurno or mora da."
   ],
   "ex": [
    [
     "Sigurno je ta lisica ubila kokoš.",
     "That fox must have killed the hen."
    ],
    [
     "Ovo je sigurno pripadalo njoj.",
     "This must have belonged to her."
    ],
    [
     "Tom mora da je pokušavao ovo očistiti bez sapuna.",
     "Tom must have tried cleaning this without using soap."
    ],
    [
     "Izgleda da ju je uvrijedilo ono što joj je rekao.",
     "She seems to have been offended by what he said."
    ],
    [
     "Možda je Tom zaboravio.",
     "Maybe Tom forgot."
    ],
    [
     "To ne može biti istina.",
     "That can’t be true."
    ]
   ],
   "drills": [
    [
     "Use sigurno: That fox must have killed the hen.",
     [
      "Sigurno je ta lisica ubila kokoš.",
      "Ta lisica je sigurno ubila kokoš."
     ]
    ],
    [
     "Use sigurno: This must have belonged to her.",
     [
      "Ovo je sigurno pripadalo njoj.",
      "Sigurno je ovo pripadalo njoj."
     ]
    ],
    [
     "Say in Croatian: Maybe Tom forgot.",
     [
      "Možda je Tom zaboravio.",
      "Tom je možda zaboravio."
     ]
    ],
    [
     "Say in Croatian: That can’t be true.",
     [
      "To ne može biti istina."
     ]
    ],
    [
     "Use očito: Tom was evidently here early this morning.",
     [
      "Tom je očito bio ovdje rano jutros."
     ]
    ]
   ],
   "mistake": [
    "Izgleda da je je uvrijedio.",
    "Izgleda da ju je uvrijedio.",
    "Before the verb je the pronoun for her is ju, so that je is not said twice."
   ]
  },
  "dialogue": {
   "title": "Gdje je bicikl?",
   "lines": [
    [
     "A",
     "Moj bicikl nije u vrtu! Mora da ga je netko ukrao.",
     "My bicycle isn’t in the garden! Someone must have stolen it."
    ],
    [
     "B",
     "To ne može biti istina. Vrata su bila zatvorena.",
     "That can’t be true. The door was closed."
    ],
    [
     "A",
     "Možda sam ga zaboravila na poslu.",
     "Maybe I left it at work."
    ],
    [
     "B",
     "Ne, jučer si došla kući biciklom. Vidio sam te.",
     "No, you came home by bicycle yesterday. I saw you."
    ],
    [
     "A",
     "Onda ga je sigurno uzeo naš sin.",
     "Then our son must have taken it."
    ],
    [
     "B",
     "Izgleda da si u pravu. Ni on nije kod kuće.",
     "It looks as if you are right. He isn’t at home either."
    ],
    [
     "A",
     "Očito je otišao na trening.",
     "Evidently he has gone to training."
    ],
    [
     "B",
     "Sigurno te je htio pitati, ali si još spavala.",
     "He surely wanted to ask you, but you were still asleep."
    ]
   ],
   "qs": [
    {
     "q": "Why does B think nobody stole the bicycle?",
     "a": [
      "the door was closed",
      "the door was shut",
      "because the door was closed"
     ]
    },
    {
     "q": "Who probably took the bicycle?",
     "a": [
      "their son",
      "the son",
      "her son"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Najprije, zatim, na kraju: describing how something is done",
  "goal": "Explain a procedure step by step in an impersonal, neutral style.",
  "can": [
   "State a necessary step with potrebno je or treba + infinitive",
   "Describe what is done with se: Džem se pravi od voća",
   "Order the steps with najprije, zatim and na kraju"
  ],
  "words": [
   [
    "najprije",
    "first, first of all",
    "adv"
   ],
   [
    "potrebno je",
    "it is necessary to",
    "phrase"
   ],
   [
    "na kraju",
    "in the end, finally",
    "phrase"
   ],
   [
    "prekidač",
    "switch",
    "n"
   ],
   [
    "isključiti",
    "to switch off",
    "v"
   ],
   [
    "iskopčati",
    "to unplug",
    "v"
   ],
   [
    "zamijeniti",
    "to replace",
    "v"
   ],
   [
    "žarulja",
    "light bulb",
    "n"
   ],
   [
    "oprezan",
    "careful",
    "adj"
   ],
   [
    "prilikom",
    "during, when doing (+ genitive)",
    "prep"
   ],
   [
    "džem",
    "jam",
    "n"
   ],
   [
    "voće",
    "fruit",
    "n"
   ],
   [
    "popraviti",
    "to repair",
    "v"
   ],
   [
    "pomoću",
    "with the help of, by means of (+ genitive)",
    "prep"
   ],
   [
    "šećer",
    "sugar",
    "n"
   ],
   [
    "kabel",
    "cable",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal instructions: potrebno je, treba, se",
   "summary": "Potrebno je + infinitive gives a step without saying you: Zatim je potrebno zamijeniti žarulju. (The bulb then needs replacing.)",
   "body": [
    "Manuals and recipes avoid “you”. A necessary step is **potrebno je + infinitive**: **Najprije je potrebno isključiti prekidač za rasvjetno tijelo ili iskopčati kabel.** (First, the switch for the light needs to be turned off or the cable disconnected.) After najprije or zatim, je moves to second place: **najprije je potrebno**.",
    "**Treba + infinitive** does the same in fewer words, and the thing comes in the accusative: **Treba popraviti moj sat.** (My clock needs to be fixed.) With an animate or feminine object you hear it: treba zamijeniti **žarulju**.",
    "To say how something is done in general, use **se** with the verb. The thing is now the subject and the verb agrees with it: **Džem se pravi od voća.** (Jam is made from fruit.) With od + genitive you name the material.",
    "**Pomoću** + genitive names the tool: **Nakon kartiranja morskog dna, olupina je pronađena pomoću ROV-a.** (After the sea floor had been mapped, the wreck was found by means of an ROV.) **Prilikom** + genitive names the moment when care is needed: **Važno je biti oprezan prilikom zamjene žarulja.** (It is important to be careful when replacing bulbs.)"
   ],
   "ex": [
    [
     "Najprije je potrebno isključiti prekidač za rasvjetno tijelo ili iskopčati kabel.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Zatim je potrebno zamijeniti žarulju. Važno je biti oprezan prilikom zamjene žarulja.",
     "The light bulb then needs replacing. It is important to be careful when replacing bulbs."
    ],
    [
     "Džem se pravi od voća.",
     "Jam is made from fruit."
    ],
    [
     "Treba popraviti moj sat.",
     "My clock needs to be fixed."
    ],
    [
     "Taj bicikl treba popraviti.",
     "That bicycle needs to be repaired."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: Jam is made from fruit.",
     [
      "Džem se pravi od voća."
     ]
    ],
    [
     "Use treba: My clock needs to be fixed.",
     [
      "Treba popraviti moj sat.",
      "Moj sat treba popraviti."
     ]
    ],
    [
     "Use potrebno: The bulb then needs replacing. Start with Zatim.",
     [
      "Zatim je potrebno zamijeniti žarulju."
     ]
    ],
    [
     "Use treba: That bicycle needs to be repaired. Start with Taj.",
     [
      "Taj bicikl treba popraviti."
     ]
    ],
    [
     "Use potrebno: First the cable needs to be unplugged. Start with Najprije.",
     [
      "Najprije je potrebno iskopčati kabel."
     ]
    ]
   ],
   "mistake": [
    "Zatim potrebno je zamijeniti žarulju.",
    "Zatim je potrebno zamijeniti žarulju.",
    "The short verb je stands second, right after zatim."
   ]
  },
  "dialogue": {
   "title": "Kako se mijenja žarulja?",
   "lines": [
    [
     "A",
     "U kuhinji nema svjetla. Što treba napraviti?",
     "There is no light in the kitchen. What needs to be done?"
    ],
    [
     "B",
     "Treba zamijeniti žarulju. Nije teško.",
     "The bulb needs replacing. It isn’t difficult."
    ],
    [
     "A",
     "Odakle da počnem?",
     "Where do I start?"
    ],
    [
     "B",
     "Najprije je potrebno isključiti prekidač.",
     "First the switch needs to be turned off."
    ],
    [
     "A",
     "Dobro, isključen je. A zatim?",
     "All right, it’s off. And then?"
    ],
    [
     "B",
     "Zatim treba pričekati nekoliko minuta jer je stara žarulja vruća.",
     "Then you need to wait a few minutes, because the old bulb is hot."
    ],
    [
     "A",
     "I na kraju samo stavim novu?",
     "And in the end I just put the new one in?"
    ],
    [
     "B",
     "Tako je. Ali budi oprezan!",
     "That’s right. But be careful!"
    ]
   ],
   "qs": [
    {
     "q": "What is the first step?",
     "a": [
      "turn off the switch",
      "switch off the light",
      "turning off the switch"
     ]
    },
    {
     "q": "Why does A have to wait a few minutes?",
     "a": [
      "the old bulb is hot",
      "because the old bulb is hot",
      "the bulb is hot"
     ]
    }
   ]
  },
  "text": {
   "title": "Kako se pravi džem",
   "kind": "Article",
   "paras": [
    [
     "Džem se pravi od voća i šećera. Najprije je potrebno očistiti voće i izrezati ga na male dijelove.",
     "Jam is made from fruit and sugar. First the fruit needs to be cleaned and cut into small pieces."
    ],
    [
     "Zatim se voće kuha u loncu. Nakon otprilike pola sata dodaje se šećer. Važno je često miješati.",
     "Then the fruit is cooked in a pot. After about half an hour the sugar is added. It is important to stir often."
    ],
    [
     "Na kraju se džem stavlja u čiste staklenke. Prilikom toga treba biti oprezan jer je džem vrlo vruć. Zatim ga treba nekoliko sati ostaviti na hladnom mjestu.",
     "Finally the jam is put into clean jars. Care is needed while doing this, because the jam is very hot. It then needs to be left in a cold place for a few hours."
    ]
   ],
   "qs": [
    {
     "q": "What is done to the fruit first?",
     "a": [
      "it is cleaned and cut",
      "it is cleaned",
      "cleaned and cut into small pieces"
     ]
    },
    {
     "q": "When is the sugar added?",
     "a": [
      "after about half an hour",
      "after half an hour"
     ]
    },
    {
     "q": "Why must you be careful with the jars?",
     "a": [
      "the jam is very hot",
      "because the jam is very hot",
      "the jam is hot"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words explaining to a reader how something is made or done at home (a dish, a repair, a drink). Give every step in order, in an impersonal style.",
   "sub": "A good answer opens with what the thing is made of or what is needed, orders the steps with najprije, zatim and na kraju, uses potrebno je or treba + infinitive and at least two se verbs, and warns the reader once.",
   "use": [
    "najprije",
    "potrebno je",
    "na kraju"
   ],
   "model": [
    "Dobar čaj može se napraviti vrlo jednostavno. Za jednu osobu potrebno je malo crnog ili zelenog čaja, šalica vode i komad limuna. Najprije je potrebno zagrijati vodu. Dok se voda kuha, čaj se stavlja u šalicu. Zatim se u šalicu polako ulijeva vruća voda. Prilikom toga treba biti oprezan, osobito ako su djeca blizu. Nakon toga treba pričekati nekoliko minuta. Za crni čaj obično su potrebne četiri minute, a za zeleni samo dvije ili tri. Ako se čeka predugo, čaj postaje gorak. Zatim je potrebno izvaditi lišće. Na kraju se može dodati šećer, limun ili malo mlijeka. Čaj se pije polako, uz razgovor s prijateljima. Ako nešto čaja ostane, može se piti i hladan.",
    "The instructions keep one impersonal voice (treba, potrebno je, se), mark each step and warn the reader about the hot water."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pušenje, učenje, mladost: turning verbs and adjectives into nouns",
  "goal": "Talk about activities and qualities as topics, in the compact style of articles and notices.",
  "can": [
   "Build activity nouns in -nje: pušiti, pušenje",
   "Use quality nouns in -ost: mlad, mladost",
   "Put the object of the activity in the genitive: učenje francuskog"
  ],
  "words": [
   [
    "pušenje",
    "smoking",
    "n"
   ],
   [
    "zdravlje",
    "health",
    "n"
   ],
   [
    "učenje",
    "learning, studying",
    "n"
   ],
   [
    "trčanje",
    "running",
    "n"
   ],
   [
    "sudjelovanje",
    "participation",
    "n"
   ],
   [
    "ponašanje",
    "behaviour",
    "n"
   ],
   [
    "rješenje",
    "solution",
    "n"
   ],
   [
    "mladost",
    "youth",
    "n"
   ],
   [
    "važnost",
    "importance",
    "n"
   ],
   [
    "mogućnost",
    "possibility, option",
    "n"
   ],
   [
    "vjerojatnost",
    "probability",
    "n"
   ],
   [
    "društvo",
    "society; company",
    "n"
   ],
   [
    "odustati",
    "to give up (od + genitive)",
    "v"
   ],
   [
    "utjecati",
    "to influence (na + accusative)",
    "v"
   ],
   [
    "zabranjeno",
    "forbidden, prohibited",
    "adj"
   ],
   [
    "održavati",
    "to maintain",
    "v"
   ]
  ],
  "grammar": {
   "title": "Nouns in -nje and -ost",
   "summary": "A verb becomes a topic with -nje: Pušenje nije dobro za zdravlje. (Smoking is not good for the health.)",
   "body": [
    "Imperfective verbs make neuter nouns in **-nje** that name the activity: pušiti, **pušenje**; trčati, **trčanje**; učiti, **učenje**. They stand where English has an -ing form: **Pušenje je zabranjeno u svakom dijelu restorana.** (Smoking is prohibited in every section of the restaurant.)",
    "What was the object of the verb becomes a **genitive**: učiti francuski, but **učenje francuskog**. Example: **Zašto si odustao od učenja francuskog?** (Why did you give up the idea of learning French?) The one who does it is a genitive too: **sudjelovanje muslimana u politici**.",
    "These nouns take case endings like any other. In the instrumental they say by what means: **On održava svoju mladost trčanjem.** (He keeps his youth by jogging.)",
    "Adjectives make feminine nouns in **-ost** that name a quality: mlad, **mladost**; važan, **važnost**; moguć, **mogućnost**. They end in a consonant but are feminine: **Mladost je kratka.** (Youth is short.) and **Velika je vjerojatnost da će sutra kišiti.** (There is a high probability that it will rain tomorrow.)",
    "A chain of such nouns sounds official. **Od velike važnosti** is simply “very important” in formal dress: **Sudjelovanje muslimana u politici je od velike važnosti za društvo.** Use one or two in a sentence, not five."
   ],
   "ex": [
    [
     "Pušenje nije dobro za zdravlje.",
     "Smoking is not good for the health."
    ],
    [
     "Pušenje je zabranjeno u svakom dijelu restorana.",
     "Smoking is prohibited in every section of the restaurant."
    ],
    [
     "Zašto si odustao od učenja francuskog?",
     "Why did you give up the idea of learning French?"
    ],
    [
     "On održava svoju mladost trčanjem.",
     "He keeps his youth by jogging."
    ],
    [
     "Mladost je kratka.",
     "Youth is short."
    ],
    [
     "Tom ne razumije kako njegovo ponašanje utječe na druge.",
     "Tom doesn’t realise how his behaviour affects others."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: Smoking is not good for the health.",
     [
      "Pušenje nije dobro za zdravlje."
     ]
    ],
    [
     "Say in Croatian: Youth is short.",
     [
      "Mladost je kratka."
     ]
    ],
    [
     "Say in Croatian, using održavati: He keeps his youth by jogging.",
     [
      "On održava svoju mladost trčanjem.",
      "Održava svoju mladost trčanjem."
     ]
    ],
    [
     "Ask a male friend: Why did you give up learning French?",
     [
      "Zašto si odustao od učenja francuskog?"
     ]
    ],
    [
     "Say in Croatian: We want a peaceful solution.",
     [
      "Želimo mirno rješenje."
     ]
    ]
   ],
   "mistake": [
    "Mladost je kratak.",
    "Mladost je kratka.",
    "Nouns in -ost are feminine although they end in a consonant."
   ]
  },
  "dialogue": {
   "title": "Odustati ili ne?",
   "lines": [
    [
     "A",
     "Čuo sam da si odustala od učenja francuskog. Je li to istina?",
     "I heard that you gave up learning French. Is it true?"
    ],
    [
     "B",
     "Jest. Učenje jezika traži mnogo vremena.",
     "It is. Learning languages takes a lot of time."
    ],
    [
     "A",
     "Ali znanje jezika otvara nove mogućnosti.",
     "But knowing languages opens up new possibilities."
    ],
    [
     "B",
     "Znam, samo što sada više trčim. Trčanje je dobro za zdravlje.",
     "I know, it’s just that I run more now. Running is good for the health."
    ],
    [
     "A",
     "Zašto ne učiš dok trčiš? Slušanje je također učenje.",
     "Why don’t you learn while you run? Listening is learning too."
    ],
    [
     "B",
     "To nije loše rješenje!",
     "That’s not a bad solution!"
    ],
    [
     "A",
     "Vidiš? Velika je vjerojatnost da ćeš nastaviti.",
     "You see? There’s a high probability that you will carry on."
    ],
    [
     "B",
     "Dobro, pokušat ću. Ali ne obećavam ništa.",
     "All right, I’ll try. But I’m not promising anything."
    ]
   ],
   "qs": [
    {
     "q": "Why did B give up French?",
     "a": [
      "it takes a lot of time",
      "learning takes a lot of time",
      "it takes much time"
     ]
    },
    {
     "q": "What solution does A suggest?",
     "a": [
      "listening while running",
      "learn while running",
      "to listen to French while running"
     ]
    }
   ]
  },
  "text": {
   "title": "Trčanje i zdravlje",
   "kind": "Opinion",
   "paras": [
    [
     "Mnogi ljudi misle da je trčanje samo za mlade. Ja se ne slažem. Kretanje je važno u svakoj dobi.",
     "Many people think that running is only for the young. I disagree. Movement is important at every age."
    ],
    [
     "Redovito trčanje utječe na zdravlje, ali i na ponašanje. Nakon pola sata u parku mirniji sam i bolje spavam.",
     "Regular running affects health, but also behaviour. After half an hour in the park I am calmer and I sleep better."
    ],
    [
     "Naravno, postoji i druga mogućnost: hodanje. Ono ne traži posebnu opremu. Važno je samo ne odustati nakon prvog tjedna.",
     "Of course, there is another option: walking. It does not call for special equipment. The only important thing is not to give up after the first week."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer disagree with?",
     "a": [
      "that running is only for the young",
      "running is only for young people",
      "the idea that running is only for the young"
     ]
    },
    {
     "q": "What other option does the writer mention?",
     "a": [
      "walking"
     ]
    },
    {
     "q": "What is the one important thing?",
     "a": [
      "not to give up after the first week",
      "not giving up",
      "not to give up"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Čitajući, izgubivši: telling two actions at once",
  "goal": "Compress a narrative with verbal adverbs and shift between what went on and what came before.",
  "can": [
   "Use -ći for an action going on at the same time: zaspao čitajući",
   "Use -vši for an action completed before: izgubivši",
   "Keep the same subject in both parts"
  ],
  "words": [
   [
    "čitajući",
    "(while) reading",
    "adv"
   ],
   [
    "igrajući",
    "(while) playing",
    "adv"
   ],
   [
    "ukrašavajući",
    "(while) decorating",
    "adv"
   ],
   [
    "plivajući",
    "(by) swimming",
    "adv"
   ],
   [
    "plutajući",
    "(by) floating",
    "adv"
   ],
   [
    "tvrdeći",
    "claiming",
    "adv"
   ],
   [
    "izgubivši",
    "having lost",
    "adv"
   ],
   [
    "prešavši",
    "having crossed, having moved over",
    "adv"
   ],
   [
    "naslijedivši",
    "having succeeded, having inherited",
    "adv"
   ],
   [
    "zaspati",
    "to fall asleep",
    "v"
   ],
   [
    "provoditi",
    "to spend (time)",
    "v"
   ],
   [
    "blagdan",
    "holiday, feast day",
    "n"
   ],
   [
    "izvorno",
    "originally",
    "adv"
   ],
   [
    "slava",
    "fame, glory",
    "n"
   ],
   [
    "steći",
    "to acquire, to gain",
    "v"
   ],
   [
    "roman",
    "novel",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verbal adverbs in -ći and -vši",
   "summary": "-ći shortens a while-clause: Tom je zaspao čitajući. (Tom fell asleep while reading.)",
   "body": [
    "**Tom je zaspao dok je čitao.** and **Tom je zaspao čitajući.** mean the same. The second is shorter and belongs to written and careful style. The form comes from the “they” present of an **imperfective** verb plus **-ći**: čitaju, **čitajući**; lete, **leteći**. It never changes for gender or number.",
    "After **provesti** (to spend time) it is the normal choice in speech too: **Tom je proveo cijelo popodne igrajući tenis.** and **Proveo sam blagdane ukrašavajući kuću.** It can also say by what means: **Većina životinja izvorno je došla na otoke plivajući, leteći ili plutajući.**",
    "**-vši** comes from a **perfective** verb and tells what was completed first: izgubiti, **izgubivši**; naslijediti, **naslijedivši**. A biography uses it to add a fact without a new sentence: **Tijekom izbora 1976. radio je kao Carterov savjetnik u vanjskoj politici, a zatim od 1977. do 1981. kao savjetnik za nacionalnu sigurnost (NSA), naslijedivši Henryja Kissingera.** (… succeeding Henry Kissinger.) Prešavši, from prijeći, is irregular.",
    "Both forms share the **subject of the main verb**. In **Rođen u Zagrebu, glavnom gradu Hrvatske, Bobek je stekao slavu igrajući za Partizan Beograd.** it is Bobek who was born, who became famous and who played. If the two subjects differ, go back to dok or nakon što."
   ],
   "ex": [
    [
     "Tom je zaspao čitajući.",
     "Tom fell asleep while reading."
    ],
    [
     "Ostao je budan cijelu noć čitajući roman.",
     "He stayed up all night reading a novel."
    ],
    [
     "Tom je proveo cijelo popodne igrajući tenis.",
     "Tom spent the whole afternoon playing tennis."
    ],
    [
     "Proveo sam blagdane ukrašavajući kuću.",
     "I spent the holidays decorating the house."
    ],
    [
     "Većina životinja izvorno je došla na otoke plivajući, leteći ili plutajući.",
     "Most of the animals originally came to the islands by swimming, flying or floating."
    ],
    [
     "Rođen u Zagrebu, glavnom gradu Hrvatske, Bobek je stekao slavu igrajući za Partizan Beograd.",
     "Born in the Croatian capital, Zagreb, Bobek gained fame while playing for Partizan Belgrade."
    ]
   ],
   "drills": [
    [
     "Say it shorter, with a verbal adverb: Tom je zaspao dok je čitao.",
     [
      "Tom je zaspao čitajući."
     ]
    ],
    [
     "Say in Croatian: Tom spent the whole afternoon playing tennis.",
     [
      "Tom je proveo cijelo popodne igrajući tenis."
     ]
    ],
    [
     "Say in Croatian (a man is speaking): I spent the holidays decorating the house.",
     [
      "Proveo sam blagdane ukrašavajući kuću."
     ]
    ],
    [
     "Say in Croatian: He stayed up all night reading a novel.",
     [
      "Ostao je budan cijelu noć čitajući roman.",
      "On je ostao budan cijelu noć čitajući roman."
     ]
    ],
    [
     "Say in Croatian (a man is speaking): Last night I spent two hours reading a book. Start with Sinoć.",
     [
      "Sinoć sam proveo dva sata čitajući knjigu."
     ]
    ]
   ],
   "mistake": [
    "Čitajući knjigu, telefon je zazvonio.",
    "Dok sam čitao knjigu, telefon je zazvonio.",
    "The telephone was not reading: the subjects differ, so use dok."
   ]
  },
  "dialogue": {
   "title": "Kako si proveo blagdane?",
   "lines": [
    [
     "A",
     "Kako si proveo blagdane?",
     "How did you spend the holidays?"
    ],
    [
     "B",
     "Ukrašavajući kuću i kuhajući za cijelu obitelj. A ti?",
     "Decorating the house and cooking for the whole family. And you?"
    ],
    [
     "A",
     "Ja sam provela tri dana čitajući jedan roman.",
     "I spent three days reading a novel."
    ],
    [
     "B",
     "Tri dana? Sigurno je dobar.",
     "Three days? It must be good."
    ],
    [
     "A",
     "Jest. Sinoć sam ostala budna do dva čitajući posljednje poglavlje.",
     "It is. Last night I stayed up until two reading the last chapter."
    ],
    [
     "B",
     "O čemu se radi?",
     "What is it about?"
    ],
    [
     "A",
     "O čovjeku koji, izgubivši sve, odlazi živjeti na otok.",
     "About a man who, having lost everything, goes to live on an island."
    ],
    [
     "B",
     "Zanimljivo. Ja bih zaspao čitajući takvu priču.",
     "Interesting. I would fall asleep reading a story like that."
    ]
   ],
   "qs": [
    {
     "q": "How did B spend the holidays?",
     "a": [
      "decorating and cooking",
      "decorating the house and cooking",
      "cooking and decorating the house"
     ]
    },
    {
     "q": "What happens to the man in the novel before he goes to the island?",
     "a": [
      "he loses everything",
      "he lost everything"
     ]
    }
   ]
  },
  "text": {
   "title": "Posljednji brod",
   "kind": "Story",
   "paras": [
    [
     "Stajao je na obali gledajući brod koji je polako odlazio. Došao je prekasno. Izgubivši kartu u gradu, proveo je cijelo jutro tražeći je po ulicama.",
     "He stood on the shore watching the boat slowly leave. He had come too late. Having lost his ticket in the town, he had spent the whole morning looking for it in the streets."
    ],
    [
     "Prije deset godina otišao je s istog otoka. Tada je bio mlad i nije se bojao ničega. Otac ga je čekao do kraja života.",
     "Ten years earlier he had left that same island. He was young then and was afraid of nothing. His father waited for him to the end of his life."
    ],
    [
     "Sada je sjeo na kofer i, ne misleći više na kartu, počeo čitati staro pismo. Kad je sljedeći brod stigao, on je spavao držeći pismo u ruci.",
     "Now he sat down on his suitcase and, no longer thinking about the ticket, began to read an old letter. When the next boat arrived, he was asleep, holding the letter in his hand."
    ]
   ],
   "qs": [
    {
     "q": "Why did he miss the boat?",
     "a": [
      "he was looking for his ticket",
      "he lost his ticket",
      "he had lost his ticket"
     ]
    },
    {
     "q": "Which paragraph goes furthest back in time?",
     "a": [
      "the second",
      "second",
      "2"
     ]
    },
    {
     "q": "What was he holding when the next boat arrived?",
     "a": [
      "a letter",
      "the letter",
      "an old letter"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Porastao je za 8 posto: describing data and trends",
  "goal": "Report figures, shares and changes precisely, and put them in perspective.",
  "can": [
   "Give a change with za + accusative: porastao je za 8 posto",
   "Name shares: trećina, četvrtina, dvije trećine",
   "Compare with u usporedbi s and u odnosu na"
  ],
  "words": [
   [
    "posto",
    "percent (+ genitive)",
    "n"
   ],
   [
    "trećina",
    "a third",
    "n"
   ],
   [
    "četvrtina",
    "a quarter",
    "n"
   ],
   [
    "petina",
    "a fifth",
    "n"
   ],
   [
    "polovica",
    "half",
    "n"
   ],
   [
    "porasti",
    "to grow, to rise",
    "v"
   ],
   [
    "smanjiti",
    "to reduce",
    "v"
   ],
   [
    "iznositi",
    "to amount to",
    "v"
   ],
   [
    "otprilike",
    "approximately",
    "adv"
   ],
   [
    "najmanje",
    "at least; the least",
    "adv"
   ],
   [
    "stanovništvo",
    "population",
    "n"
   ],
   [
    "nezaposlen",
    "unemployed",
    "adj"
   ],
   [
    "ankete",
    "of a survey, of a poll (anketa)",
    "n"
   ],
   [
    "ispitanika",
    "of respondents (ispitanik)",
    "n"
   ],
   [
    "u usporedbi s",
    "compared with (+ instrumental)",
    "phrase"
   ],
   [
    "u odnosu na",
    "in relation to, compared with (+ accusative)",
    "phrase"
   ],
   [
    "znatno",
    "considerably",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Figures, shares and changes",
   "summary": "The size of a change takes za: … porastao je za 8 posto. (… grew by 8 per cent.)",
   "body": [
    "**Porasti** and **smanjiti se** say which way a figure moved. **Za** + accusative says by how much: **Od 1400 ispitanika prije saveznih izbora 2010., broj onih koji se protive prijedlogu da Australija postane republika od 2008. porastao je za 8 posto.** The subject is broj, so the verb is masculine singular however many people are meant.",
    "**Iznositi** gives the level, not the change: **Prema procjenama policije, broj prosvjednika u Berlinu iznosio je 6500.** (According to police estimates, the number of protesters in Berlin was 6,500.) It is the written alternative to biti.",
    "**Posto** does not change, and what it counts is genitive: **Osamnaest posto stanovnika Venezuele je nezaposleno, a većina zaposlenih radi u sivoj ekonomiji.** The verb and adjective are neuter singular here (je nezaposleno). **Čak** before a figure says that it is surprisingly high: **Čak 20 posto vode koja se izlijeva iz svjetskih rijeka u oceane dolazi iz Amazone.**",
    "Round figures with **otprilike** or **oko**, and give a lower limit with **najmanje**: **Broj poginulih je najmanje 15, a očekuje se da će taj broj rasti.** (The death toll is at least 15, a figure which is expected to rise.) Set one thing beside another with **u usporedbi s**: **Tornado se pojavljuje na malom području u usporedbi s ostalim snažnim olujama, ali može uništiti sve na svojem putu.**"
   ],
   "ex": [
    [
     "Od 1400 ispitanika prije saveznih izbora 2010., broj onih koji se protive prijedlogu da Australija postane republika od 2008. porastao je za 8 posto.",
     "Out of 1,400 people polled before the 2010 federal election, those who oppose Australia becoming a republic grew by 8 per cent since 2008."
    ],
    [
     "Osamnaest posto stanovnika Venezuele je nezaposleno, a većina zaposlenih radi u sivoj ekonomiji.",
     "Eighteen percent of Venezuelans are unemployed, and most of those who are employed work in the informal economy."
    ],
    [
     "Prema procjenama policije, broj prosvjednika u Berlinu iznosio je 6500.",
     "In Berlin, police estimated 6,500 protesters."
    ],
    [
     "Čak 20 posto vode koja se izlijeva iz svjetskih rijeka u oceane dolazi iz Amazone.",
     "A full 20 percent of the water that pours out of the planet’s rivers into the oceans comes from the Amazon."
    ],
    [
     "Do 1976. obnovljeno je trideset posto Machu Picchua i obnova i dalje traje.",
     "By 1976, thirty percent of Machu Picchu had been restored and restoration continues today."
    ]
   ],
   "drills": [
    [
     "Complete with one word and write the whole phrase: porastao je ___ 8 posto (grew by 8 per cent)",
     [
      "porastao je za 8 posto"
     ]
    ],
    [
     "Write in Croatian, using nezaposleno: Eighteen percent of the inhabitants of Venezuela are unemployed. (number in words)",
     [
      "Osamnaest posto stanovnika Venezuele je nezaposleno."
     ]
    ],
    [
     "Write in Croatian, using iznositi: The number of protesters in Berlin was 6500.",
     [
      "Broj prosvjednika u Berlinu iznosio je 6500.",
      "Broj prosvjednika u Berlinu je iznosio 6500."
     ]
    ],
    [
     "Write in Croatian: It is expected that that number will rise.",
     [
      "Očekuje se da će taj broj rasti."
     ]
    ],
    [
     "Write in Croatian: two thirds (nominative)",
     [
      "dvije trećine"
     ]
    ]
   ],
   "mistake": [
    "Broj je porastao s 8 posto.",
    "Broj je porastao za 8 posto.",
    "Za gives the size of the change; s 8 posto would mean “from 8 percent”."
   ]
  },
  "dialogue": {
   "title": "Što kaže anketa?",
   "lines": [
    [
     "A",
     "Imaš li rezultate ankete?",
     "Do you have the results of the survey?"
    ],
    [
     "B",
     "Imam. Broj ispitanika iznosi 200, dvostruko više nego prošle godine.",
     "I do. There are 200 respondents, twice as many as last year."
    ],
    [
     "A",
     "I koliko ih ide na posao autobusom?",
     "And how many of them go to work by bus?"
    ],
    [
     "B",
     "Otprilike trećina. U odnosu na prošlu godinu broj je znatno porastao.",
     "About a third. Compared with last year the number has grown considerably."
    ],
    [
     "A",
     "A koliko ih vozi auto?",
     "And how many drive a car?"
    ],
    [
     "B",
     "Prošle godine polovica, a sada samo četvrtina.",
     "Last year a half, and now only a quarter."
    ],
    [
     "A",
     "Znači li to da je autobus bolji nego prije?",
     "Does that mean that the bus is better than before?"
    ],
    [
     "B",
     "To ne znamo. Anketa pokazuje što ljudi rade, ali ne i zašto.",
     "We don’t know that. The survey shows what people do, but not why."
    ]
   ],
   "qs": [
    {
     "q": "What share of the respondents take the bus?",
     "a": [
      "about a third",
      "a third",
      "one third"
     ]
    },
    {
     "q": "What does the survey not show?",
     "a": [
      "why",
      "why people do it",
      "the reasons"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 120–150 words presenting the results of a small survey you have made up (for example in a language class): who took part, two or three shares, one change since last year, and one thing the figures do not prove.",
   "sub": "A good answer makes clear that the survey is small, uses posto and a fraction correctly, gives a change with za, compares with u usporedbi s or u odnosu na, and ends with a careful conclusion.",
   "use": [
    "ispitanika",
    "posto",
    "otprilike"
   ],
   "model": [
    "U našoj školi jezika prošli je tjedan provedena mala anketa o učenju kod kuće. Sudjelovalo je 60 učenika, odnosno otprilike polovica škole. Prema rezultatima, čak 40 posto ispitanika uči svaki dan, a trećina samo prije ispita. Ostali uče jednom ili dva puta tjedno. U usporedbi s prošlom godinom, broj onih koji uče svaki dan porastao je za 10 posto. Istodobno se smanjio broj učenika koji uče samo iz knjiga. Ipak, treba biti oprezan. Broj ispitanika je malen, a neki su možda napisali ono što učitelj želi čuti. Osim toga, anketa ne pokazuje koliko su učenici naučili. Možemo reći samo da se navike mijenjaju. Je li to dovelo do boljih rezultata, još ne znamo. Zato ćemo sljedeće godine ponoviti anketu i usporediti odgovore s rezultatima ispita.",
    "The report separates levels, shares and changes, and says openly what the figures cannot prove."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Budući da, premda, ovisno o tome: building long sentences",
  "goal": "Connect a reason, a concession, a condition and a reservation inside one well-built sentence.",
  "can": [
   "Open with a reason: budući da, s obzirom na to",
   "Grant a point with premda or bez obzira na",
   "Set limits with osim ako, ovisi o tome and umjesto da"
  ],
  "words": [
   [
    "budući da",
    "since, because",
    "conj"
   ],
   [
    "premda",
    "although",
    "conj"
   ],
   [
    "s obzirom na",
    "considering, given (+ accusative)",
    "phrase"
   ],
   [
    "bez obzira na",
    "regardless of (+ accusative)",
    "phrase"
   ],
   [
    "osim ako",
    "unless",
    "conj"
   ],
   [
    "umjesto da",
    "instead of (doing)",
    "conj"
   ],
   [
    "ovisno o",
    "depending on (+ locative)",
    "phrase"
   ],
   [
    "ovisiti",
    "to depend (o + locative)",
    "v"
   ],
   [
    "pod uvjetom da",
    "provided that",
    "phrase"
   ],
   [
    "izvješće",
    "report",
    "n"
   ],
   [
    "mozak",
    "brain",
    "n"
   ],
   [
    "porez",
    "tax",
    "n"
   ],
   [
    "dohodak",
    "income",
    "n"
   ],
   [
    "govornik",
    "speaker",
    "n"
   ],
   [
    "dijalekti",
    "dialects",
    "n"
   ],
   [
    "podrazumijevati",
    "to imply, to involve",
    "v"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: reason, concession, condition",
   "summary": "Budući da puts the known reason first: Budući da se dnevno dijeli samo osamnaest medalja, nekoliko zemalja nije se uspjelo izboriti za medalju. (Since only eighteen medals are given out a day, several countries failed to win one.)",
   "body": [
    "**Budući da** (since) gives a reason the reader can accept at once, so it usually comes first; jer comes second. **Budući da se dnevno dijeli samo osamnaest medalja, nekoliko zemalja nije se uspjelo izboriti za medalju.** Short words such as se follow da directly.",
    "**S obzirom na** takes an accusative noun or **to** plus a clause: **S obzirom na to koliko su udaljeni mnogi zaselci, nećete pronaći značajan noćni život bez putovanja u Albuquerque ili Santa Fe.** (Given how remote many of the villages are …) The same trick works after ovisiti: **Rezultat ovisi o tome koliko često u noći vaš mozak pokušava lucidno sanjati.** The little word to (tome) lets a preposition govern a whole clause.",
    "**Premda** is a more formal iako: **Izvješće pokazuje da su se rezultati na ispitima nevjerojatno brzo poboljšavali, a škola nije djelovala premda je uočila probleme.** **Bez obzira na** + accusative does the same job with a noun: **Bez obzira na njegovo otkriće, ondje su već živjela eskimska plemena.** (Regardless of his discovery, Eskimo tribes were already living there.)",
    "**Osim ako** (unless) has no extra negative: **Osim ako ste diplomat, rad u prekomorskim zemljama obično podrazumijeva prijavu poreza na dohodak u zemlji u kojoj boravite.** **Umjesto da** + present is “instead of doing”: … **umjesto da se protiv njih bore** (instead of fighting them).",
    "A yes/no alternative after ovisno o tome needs **li**: **Broj izvornih govornika varira ovisno o tome broje li se usko povezani dijalekti ili ne.**"
   ],
   "ex": [
    [
     "Budući da se dnevno dijeli samo osamnaest medalja, nekoliko zemalja nije se uspjelo izboriti za medalju.",
     "With only eighteen medals available a day, a number of countries have failed to make the medal podium."
    ],
    [
     "Rezultat ovisi o tome koliko često u noći vaš mozak pokušava lucidno sanjati.",
     "The effect depends on how often your brain attempts to lucidly dream per night."
    ],
    [
     "Broj izvornih govornika varira ovisno o tome broje li se usko povezani dijalekti ili ne.",
     "The number of native speakers varies depending on whether or not very closely related dialects are counted."
    ],
    [
     "Izvješće pokazuje da su se rezultati na ispitima nevjerojatno brzo poboljšavali, a škola nije djelovala premda je uočila probleme.",
     "The report shows that exam results improved implausibly fast, and the school did not act although it had noticed problems."
    ],
    [
     "Osim ako ste diplomat, rad u prekomorskim zemljama obično podrazumijeva prijavu poreza na dohodak u zemlji u kojoj boravite.",
     "Unless you are a diplomat, working overseas generally means that you will have to file income tax in the country you are based in."
    ]
   ],
   "drills": [
    [
     "Complete with one word and write the whole sentence: Rezultat ovisi o ___ koliko često vježbaš. (The result depends on how often you practise.)",
     [
      "Rezultat ovisi o tome koliko često vježbaš."
     ]
    ],
    [
     "Write in Croatian, using the formal word for although: … although it noticed problems (it = the school)",
     [
      "premda je uočila probleme"
     ]
    ],
    [
     "Write in Croatian: unless you are a diplomat (formal you)",
     [
      "osim ako ste diplomat"
     ]
    ],
    [
     "Write in Croatian: regardless of his discovery",
     [
      "bez obzira na njegovo otkriće"
     ]
    ],
    [
     "Write in Croatian, about several people: instead of fighting against them (present tense)",
     [
      "umjesto da se protiv njih bore",
      "umjesto da se bore protiv njih"
     ]
    ]
   ],
   "mistake": [
    "Osim ako niste diplomat, morate platiti porez. (meaning: diplomats do not pay)",
    "Osim ako ste diplomat, morate platiti porez.",
    "Osim ako already contains the “not” of unless; a second negative reverses the meaning."
   ]
  },
  "dialogue": {
   "title": "Posao u inozemstvu",
   "lines": [
    [
     "A",
     "Budući da govoriš njemački, zašto ne tražiš posao u Berlinu?",
     "Since you speak German, why don’t you look for a job in Berlin?"
    ],
    [
     "B",
     "Premda govorim njemački, ne znam ništa o njihovim zakonima.",
     "Although I speak German, I know nothing about their laws."
    ],
    [
     "A",
     "Ondje ćeš vjerojatno morati plaćati porez na dohodak.",
     "You will probably have to pay income tax there."
    ],
    [
     "B",
     "Koliki je porez?",
     "How high is the tax?"
    ],
    [
     "A",
     "To ovisi o tome koliko zarađuješ i imaš li djecu.",
     "That depends on how much you earn and whether you have children."
    ],
    [
     "B",
     "Otišla bih, pod uvjetom da mogu povesti obitelj.",
     "I would go, provided that I can take my family along."
    ],
    [
     "A",
     "Onda razgovaraj s njima umjesto da brineš sama.",
     "Then talk to them instead of worrying alone."
    ],
    [
     "B",
     "U pravu si. Bez obzira na odluku, bolje je razgovarati.",
     "You’re right. Whatever the decision, it is better to talk."
    ]
   ],
   "qs": [
    {
     "q": "What does the tax depend on?",
     "a": [
      "how much she earns and whether she has children",
      "income and children",
      "how much you earn and whether you have children"
     ]
    },
    {
     "q": "On what condition would B go?",
     "a": [
      "if she can take her family",
      "that she can take her family",
      "she can take her family along"
     ]
    }
   ]
  },
  "text": {
   "title": "Učiti kasno ili rano?",
   "kind": "Opinion",
   "paras": [
    [
     "Često se kaže da odrasli ne mogu dobro naučiti strani jezik. Premda djeca možda lakše uče izgovor, odrasli imaju druge prednosti.",
     "It is often said that adults cannot learn a foreign language well. Although children may learn pronunciation more easily, adults have other advantages."
    ],
    [
     "Budući da već znaju kako uče, odrasli mogu odabrati način koji im odgovara. Ipak, rezultat ovisi o tome koliko često vježbaju i imaju li s kim razgovarati.",
     "Since they already know how they learn, adults can choose a way that suits them. Still, the result depends on how often they practise and whether they have someone to talk to."
    ],
    [
     "Zato mislim da godine nisu najvažnije. Umjesto da čekamo bolje vrijeme, možemo početi danas, pod uvjetom da imamo malo strpljenja.",
     "That is why I think that age is not the most important thing. Instead of waiting for a better time, we can start today, provided that we have a little patience."
    ]
   ],
   "qs": [
    {
     "q": "What may children learn more easily?",
     "a": [
      "pronunciation"
     ]
    },
    {
     "q": "Name one thing the result depends on.",
     "a": [
      "how often they practise",
      "how often you practise",
      "whether they have someone to talk to"
     ]
    },
    {
     "q": "What do we need if we start today?",
     "a": [
      "patience",
      "a little patience"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Time, takav, potonji, odnosno: holding a text together",
  "goal": "Refer back precisely to ideas, lists and whole sentences without repeating them.",
  "can": [
   "Sum up what has been said with time, sve navedeno or sukladno tome",
   "Pick the second of two things with potonji",
   "Rephrase with odnosno and drugim riječima"
  ],
  "words": [
   [
    "time",
    "with that, thereby",
    "adv"
   ],
   [
    "navedeno",
    "the above, what has been stated",
    "n"
   ],
   [
    "sukladno tome",
    "accordingly",
    "phrase"
   ],
   [
    "odnosno",
    "or rather, that is; respectively",
    "conj"
   ],
   [
    "drugim riječima",
    "in other words",
    "phrase"
   ],
   [
    "prethodni",
    "previous",
    "adj"
   ],
   [
    "takozvani",
    "so-called",
    "adj"
   ],
   [
    "u osnovi",
    "basically",
    "phrase"
   ],
   [
    "sposobnost",
    "ability",
    "n"
   ],
   [
    "članak",
    "article",
    "n"
   ],
   [
    "trošak",
    "expense, cost",
    "n"
   ],
   [
    "obrazac",
    "form (to fill in)",
    "n"
   ],
   [
    "ispuniti",
    "to fill in; to fulfil",
    "v"
   ],
   [
    "mreža",
    "network, net",
    "n"
   ],
   [
    "utakmica",
    "match, game",
    "n"
   ],
   [
    "niz",
    "series, row",
    "n"
   ],
   [
    "bavi se",
    "deals with, is engaged in (+ instrumental)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reference words: time, takav, potonji, odnosno",
   "summary": "Potonji picks out the second of two: Ovaj se članak bavi potonjim. (This article is focused on the latter.)",
   "body": [
    "**Potonji** (the latter) keeps two options apart without naming them again: **U osnovi spadaju u dvije kategorije: ili radite dok putujete ili pokušajte srezati troškove. Ovaj se članak bavi potonjim.** It is bookish; in speech people say ovo drugo.",
    "**Time**, the instrumental of to, stands for the whole event just told: **Za Springbokse time je završio niz od pet gubitnih utakmica.** (For the Springboks, it ended a five-match losing streak.) **Sve navedeno** gathers up everything said so far: **S obzirom na sve navedeno, očekujte gubitak daha i pazite na strmijim dijelovima, posebno ako je mokro jer brzo postaje opasno.** (That said, expect to be out of breath …)",
    "**Takav** points back to a kind, not to one thing: **Za pridruživanje takvoj mreži obično treba ispuniti online obrazac, iako neke mreže nude ili zahtijevaju dodatnu provjeru.** (Joining such a network usually just requires filling out an online form …) It agrees like an adjective: takav zakon, takva mreža, takve stvari.",
    "**Odnosno** corrects or explains the word before it: **Vid, odnosno sposobnost vida ovisi o osjetilnim organima vizualnog sustava, odnosno očima.** (Vision, or the ability to see, depends on visual system sensory organs, or eyes.) After a list it means “respectively”: **na četvrtom, petom, odnosno šestom mjestu**. For a whole sentence, use **drugim riječima**."
   ],
   "ex": [
    [
     "U osnovi spadaju u dvije kategorije: ili radite dok putujete ili pokušajte srezati troškove. Ovaj se članak bavi potonjim.",
     "Basically, they fall into two categories: either work while you travel or try and limit your expenses. This article is focused on the latter."
    ],
    [
     "Za Springbokse time je završio niz od pet gubitnih utakmica.",
     "For the Springboks, it ended a five-match losing streak."
    ],
    [
     "Za pridruživanje takvoj mreži obično treba ispuniti online obrazac, iako neke mreže nude ili zahtijevaju dodatnu provjeru.",
     "Joining such a network usually just requires filling out an online form, although some networks offer or require additional verification."
    ],
    [
     "Vid, odnosno sposobnost vida ovisi o osjetilnim organima vizualnog sustava, odnosno očima.",
     "Vision, or the ability to see, depends on visual system sensory organs, or eyes."
    ],
    [
     "Primjećujem takve stvari.",
     "I notice things like that."
    ]
   ],
   "drills": [
    [
     "Write in Croatian: This article is focused on the latter.",
     [
      "Ovaj se članak bavi potonjim.",
      "Ovaj članak se bavi potonjim."
     ]
    ],
    [
     "Write in Croatian: I notice things like that.",
     [
      "Primjećujem takve stvari."
     ]
    ],
    [
     "Write in Croatian: given all of the above (start with s obzirom)",
     [
      "s obzirom na sve navedeno"
     ]
    ],
    [
     "Write in Croatian: in other words",
     [
      "drugim riječima"
     ]
    ],
    [
     "Write in Croatian, with the word for respectively: in fourth, fifth and sixth place respectively",
     [
      "na četvrtom, petom, odnosno šestom mjestu"
     ]
    ]
   ],
   "mistake": [
    "Ovaj se članak bavi s potonjim.",
    "Ovaj se članak bavi potonjim.",
    "Baviti se takes the instrumental without s."
   ]
  },
  "dialogue": {
   "title": "Prije nego što pošalješ članak",
   "lines": [
    [
     "A",
     "Pročitao sam tvoj članak. U osnovi je dobar, ali drugi dio nije jasan.",
     "I’ve read your article. Basically it’s good, but the second part isn’t clear."
    ],
    [
     "B",
     "Koji dio? Onaj o troškovima?",
     "Which part? The one about costs?"
    ],
    [
     "A",
     "Da. Spominješ hotel i kamp, a zatim pišeš da je „to“ jeftinije. Što je „to“?",
     "Yes. You mention a hotel and a campsite, and then you write that “it” is cheaper. What is “it”?"
    ],
    [
     "B",
     "Kamp, naravno. Mogu napisati „potonji“.",
     "The campsite, of course. I can write “the latter”."
    ],
    [
     "A",
     "Tako je. A na kraju ponavljaš prethodnu rečenicu.",
     "That’s right. And at the end you repeat the previous sentence."
    ],
    [
     "B",
     "Onda ću napisati „s obzirom na sve navedeno“.",
     "Then I’ll write “given all of the above”."
    ],
    [
     "A",
     "Može. Time će članak biti i kraći.",
     "Fine. That will also make the article shorter."
    ],
    [
     "B",
     "Drugim riječima, manje je više.",
     "In other words, less is more."
    ]
   ],
   "qs": [
    {
     "q": "Which is cheaper, the hotel or the campsite?",
     "a": [
      "the campsite",
      "campsite",
      "the camp"
     ]
    },
    {
     "q": "What does A say B does at the end of the article?",
     "a": [
      "repeats the previous sentence",
      "repeats a sentence",
      "she repeats the previous sentence"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Tvrdi, potvrđuje, opovrgava: reporting what sources say",
  "goal": "Pass on what a source says and show how far you vouch for it yourself.",
  "can": [
   "Choose between tvrditi (claim), potvrditi (confirm) and opovrgnuti (deny)",
   "Name the source with prema navodima + genitive",
   "Keep your distance with navodi se da"
  ],
  "words": [
   [
    "tvrdio",
    "claimed (tvrditi, to claim)",
    "v"
   ],
   [
    "potvrditi",
    "to confirm",
    "v"
   ],
   [
    "opovrgnuo",
    "denied, refuted (opovrgnuti)",
    "v"
   ],
   [
    "priopćili",
    "stated officially (they; priopćiti)",
    "v"
   ],
   [
    "istaknuo",
    "pointed out, stressed (istaknuti)",
    "v"
   ],
   [
    "najavio",
    "announced in advance (najaviti)",
    "v"
   ],
   [
    "upozoriti",
    "to warn",
    "v"
   ],
   [
    "prema navodima",
    "according to (+ genitive)",
    "phrase"
   ],
   [
    "navodi se",
    "it is stated, reportedly",
    "phrase"
   ],
   [
    "vlasti",
    "the authorities",
    "n"
   ],
   [
    "dužnosnik",
    "official",
    "n"
   ],
   [
    "uhićenje",
    "arrest",
    "n"
   ],
   [
    "optužbe",
    "accusations",
    "n"
   ],
   [
    "službeno",
    "officially",
    "adv"
   ],
   [
    "istraživati",
    "to investigate",
    "v"
   ],
   [
    "događaj",
    "event",
    "n"
   ],
   [
    "voditelj",
    "presenter; head, manager",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting verbs and sources",
   "summary": "The verb shows how far you trust a source: Tom je tvrdio da je to bila nesreća. (Tom claimed that it was an accident.)",
   "body": [
    "**Tvrditi** leaves it open whether the claim is true: **Tom je tvrdio da je to bila nesreća.** (Tom claimed that it was an accident.) **Potvrditi** presents the content as settled: **Vlasti su službeno samo potvrdile uhićenje.** Swap the two verbs and you have changed the news.",
    "**Opovrgnuti** takes an accusative noun: opovrgnuti **optužbe**. A long news sentence often pairs a denial with a counter-claim: **Voditelj, koji je uhićen na licu mjesta, opovrgnuo je optužbe za napad i tvrdio da je šipku primijenio kako bi se zaštitio od boca koje je na njega bacalo oko tridesetero ljudi.** (The presenter, who was arrested at the scene, denied the attack and claimed he used the pole to protect himself from bottles …)",
    "When an institution speaks, Croatian often uses **iz** + genitive with a plural verb: **Iz Američke mornarice također su priopćili da istražuju incident.** (The US Navy also said they were investigating the incident.) Nobody is named, but the statement is official. For a single speaker, **istaknuo je** stresses a point, **najavio je** announces a plan and **upozorio je** warns.",
    "**Prema navodima** + genitive names the source and leaves the responsibility with it: **Prema navodima dužnosnika, službeni događaj za obilježavanje godišnjice zakazan je za kasniji datum.** **Navodi se da** names nobody: **Navodi se da je stan u ulici Macbeth eksplodirao zbog curenja plina.** (According to reports, an apartment on Macbeth Street exploded due to a gas leak.)"
   ],
   "ex": [
    [
     "Tom je tvrdio da je to bila nesreća.",
     "Tom claimed that it was an accident."
    ],
    [
     "Vlasti su službeno samo potvrdile uhićenje.",
     "Officially, the authorities only confirmed the arrest."
    ],
    [
     "Iz Američke mornarice također su priopćili da istražuju incident.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Prema navodima dužnosnika, službeni događaj za obilježavanje godišnjice zakazan je za kasniji datum.",
     "According to officials, a formal anniversary event is scheduled for a later date."
    ],
    [
     "Navodi se da je stan u ulici Macbeth eksplodirao zbog curenja plina.",
     "According to reports, an apartment on Macbeth Street exploded due to a gas leak."
    ]
   ],
   "drills": [
    [
     "Say in Croatian: Tom claimed that it was an accident.",
     [
      "Tom je tvrdio da je to bila nesreća."
     ]
    ],
    [
     "Write in Croatian: Officially, the authorities only confirmed the arrest. Start with Vlasti.",
     [
      "Vlasti su službeno samo potvrdile uhićenje."
     ]
    ],
    [
     "Write in Croatian, using navodima: according to officials",
     [
      "prema navodima dužnosnika"
     ]
    ],
    [
     "Write in Croatian, about a man: he denied the accusations (start with the verb opovrgnuti)",
     [
      "opovrgnuo je optužbe"
     ]
    ],
    [
     "Write in Croatian: They are investigating the incident.",
     [
      "Istražuju incident.",
      "Oni istražuju incident."
     ]
    ]
   ],
   "mistake": [
    "Voditelj je opovrgnuo od optužbi.",
    "Voditelj je opovrgnuo optužbe.",
    "Opovrgnuti takes a direct object in the accusative, without a preposition."
   ]
  },
  "dialogue": {
   "title": "Što znamo o požaru?",
   "lines": [
    [
     "A",
     "Što znamo o požaru?",
     "What do we know about the fire?"
    ],
    [
     "B",
     "Vlasti su potvrdile da je počeo u dva ujutro. Nitko nije ozlijeđen.",
     "The authorities have confirmed that it began at two in the morning. Nobody is hurt."
    ],
    [
     "A",
     "A uzrok?",
     "And the cause?"
    ],
    [
     "B",
     "Jedan susjed tvrdi da je netko bacio cigaretu.",
     "A neighbour claims that somebody threw away a cigarette."
    ],
    [
     "A",
     "Je li policija to potvrdila?",
     "Have the police confirmed that?"
    ],
    [
     "B",
     "Nije. Priopćili su samo da istražuju događaj.",
     "No. They only stated that they are investigating the event."
    ],
    [
     "A",
     "Onda piši: „Prema navodima susjeda“. I nemoj pisati da znamo uzrok.",
     "Then write: “According to a neighbour”. And don’t write that we know the cause."
    ],
    [
     "B",
     "Dobro. Napisat ću i da je vlasnik opovrgnuo optužbe.",
     "All right. I’ll also write that the owner has denied the accusations."
    ]
   ],
   "qs": [
    {
     "q": "What have the authorities confirmed?",
     "a": [
      "that the fire began at two in the morning",
      "it began at two in the morning",
      "when the fire began"
     ]
    },
    {
     "q": "Who says that somebody threw away a cigarette?",
     "a": [
      "a neighbour",
      "one neighbour",
      "a neighbor"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Mi o vuku: proverbs and how they are built",
  "goal": "Recognise common Croatian proverbs, use them at the right moment and see the patterns they share.",
  "can": [
   "Comment on people with Kakav otac, takav sin and Jabuka ne pada daleko od stabla",
   "Use tko + present for a general truth",
   "Recognise proverbs that leave out the verb"
  ],
  "words": [
   [
    "poslovica",
    "proverb",
    "n"
   ],
   [
    "vuk",
    "wolf",
    "n"
   ],
   [
    "miš",
    "mouse",
    "n"
   ],
   [
    "kolo",
    "circle dance",
    "n"
   ],
   [
    "stablo",
    "tree",
    "n"
   ],
   [
    "jabuka",
    "apple",
    "n"
   ],
   [
    "vatra",
    "fire",
    "n"
   ],
   [
    "dim",
    "smoke",
    "n"
   ],
   [
    "svijeća",
    "candle",
    "n"
   ],
   [
    "tama",
    "darkness",
    "n"
   ],
   [
    "pero",
    "pen; feather",
    "n"
   ],
   [
    "mač",
    "sword",
    "n"
   ],
   [
    "kakav … takav",
    "like … like, as … so",
    "phrase"
   ],
   [
    "grabi",
    "grabs, scoops up",
    "v"
   ],
   [
    "šutnja",
    "silence",
    "n"
   ],
   [
    "hraniti",
    "to feed",
    "v"
   ],
   [
    "proklinjati",
    "to curse",
    "v"
   ]
  ],
  "grammar": {
   "title": "Patterns in proverbs: kakav … takav, tko, gdje … tu",
   "summary": "Matching pairs carry many proverbs: Kakav otac, takav sin. (Like father, like son.)",
   "body": [
    "Many proverbs rest on a **pair**: **kakav … takav** compares two people or things, with no verb at all: **Kakav otac, takav sin.** **Gdje … tu** links a cause and its sign: **Gdje je vatra, tu je i dim.** (Where there is smoke, there is fire; this Croatian version puts the fire first.) **Bolje … nego** weighs two options: **Bolje je upaliti svijeću nego proklinjati tamu.**",
    "**Tko** + present means “whoever”: **Tko rano rani, dvije sreće grabi.** (The early bird catches the worm; word for word: who rises early grabs two lots of luck.) No on is needed in the second half.",
    "The verb can disappear when everybody knows it. **Mi o vuku, a vuk na vrata.** leaves out “talk” and “comes”: we (are talking) about the wolf, and the wolf (is coming) to the door. Say it when the person you are discussing walks in.",
    "Word order is freer than in prose, for rhythm: **Ruka ruku mije.** puts the object before the verb. (One hand washes the other: you scratch my back, and I’ll scratch yours.) **Kad mačke nema, miševi kolo vode.** (When the cat’s away, the mice will play) has the genitive mačke, because what is absent is genitive with nema."
   ],
   "ex": [
    [
     "Kakav otac, takav sin.",
     "Like father, like son."
    ],
    [
     "Jabuka ne pada daleko od stabla.",
     "The apple does not fall far from the tree."
    ],
    [
     "Tko rano rani, dvije sreće grabi.",
     "The early bird catches the worm."
    ],
    [
     "Mi o vuku, a vuk na vrata.",
     "Speak of the devil."
    ],
    [
     "Kad mačke nema, miševi kolo vode.",
     "When the cat’s away, the mice will play."
    ],
    [
     "Bolje je upaliti svijeću nego proklinjati tamu.",
     "It is better to light a candle than to curse the darkness."
    ]
   ],
   "drills": [
    [
     "Somebody you were just talking about walks in. Say the proverb with the wolf.",
     [
      "Mi o vuku, a vuk na vrata."
     ]
    ],
    [
     "The manager is away and nobody is working. Say the proverb with the cat and the mice.",
     [
      "Kad mačke nema, miševi kolo vode."
     ]
    ],
    [
     "A boy is exactly as stubborn as his father. Say the proverb with kakav … takav.",
     [
      "Kakav otac, takav sin."
     ]
    ],
    [
     "Praise somebody who was first in the queue at six in the morning. Say the proverb with tko.",
     [
      "Tko rano rani, dvije sreće grabi."
     ]
    ],
    [
     "Say in Croatian: The pen is stronger than the sword.",
     [
      "Pero je jače od mača."
     ]
    ],
    [
     "Two people keep doing each other favours. Say the proverb with the hand.",
     [
      "Ruka ruku mije."
     ]
    ]
   ],
   "mistake": [
    "Kad mačka nema, miševi kolo vode.",
    "Kad mačke nema, miševi kolo vode.",
    "What is absent stands in the genitive with nema: nema mačke."
   ]
  },
  "dialogue": {
   "title": "Kad šefa nema",
   "lines": [
    [
     "A",
     "Gdje su svi? Već je deset sati!",
     "Where is everybody? It’s ten o’clock already!"
    ],
    [
     "B",
     "Šef je danas u Splitu. Kad mačke nema, miševi kolo vode.",
     "The boss is in Split today. When the cat’s away, the mice will play."
    ],
    [
     "A",
     "A ti si ovdje od sedam?",
     "And you have been here since seven?"
    ],
    [
     "B",
     "Tko rano rani, dvije sreće grabi. Već sam sve završio.",
     "The early bird catches the worm. I’ve already finished everything."
    ],
    [
     "A",
     "Tvoj otac je bio isti. Jabuka ne pada daleko od stabla.",
     "Your father was the same. The apple doesn’t fall far from the tree."
    ],
    [
     "B",
     "Hvala! Ali pazi, netko dolazi.",
     "Thanks! But watch out, somebody is coming."
    ],
    [
     "A",
     "To je šef! Nije otišao u Split!",
     "It’s the boss! He didn’t go to Split!"
    ],
    [
     "B",
     "Mi o vuku, a vuk na vrata.",
     "Speak of the devil."
    ]
   ],
   "qs": [
    {
     "q": "Why is nobody at work, according to B?",
     "a": [
      "the boss is away",
      "the boss is in Split",
      "because the boss is away"
     ]
    },
    {
     "q": "Who comes in at the end?",
     "a": [
      "the boss"
     ]
    }
   ]
  }
 }
]);
