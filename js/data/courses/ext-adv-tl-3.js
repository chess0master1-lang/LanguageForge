import { advBlock } from './_adv.js';

// Tagalog B1–C2 depth block: 13 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TL_3 = advBlock('tl', 38, [
 {
  "level": "A1",
  "title": "Ang pamilya ko: family and people",
  "goal": "You can name the people in your family and talk about one person or several.",
  "can": [
   "Say more than one with mga: ang mga aso ko",
   "Name two people together with sina: sina Nanay at Lola",
   "Say how many you have: Mayroon akong dalawang pusa."
  ],
  "words": [
   [
    "lolo",
    "grandfather",
    "n"
   ],
   [
    "lola",
    "grandmother",
    "n"
   ],
   [
    "ate",
    "older sister",
    "n"
   ],
   [
    "kuya",
    "older brother",
    "n"
   ],
   [
    "anak",
    "child (son or daughter)",
    "n"
   ],
   [
    "asawa",
    "husband or wife",
    "n"
   ],
   [
    "magulang",
    "parent",
    "n"
   ],
   [
    "pinsan",
    "cousin",
    "n"
   ],
   [
    "kaibigan",
    "friend",
    "n"
   ],
   [
    "aso",
    "dog",
    "n"
   ],
   [
    "pusa",
    "cat",
    "n"
   ],
   [
    "abala",
    "busy",
    "adj"
   ],
   [
    "sina",
    "marks two or more named people",
    "particle"
   ],
   [
    "mga",
    "makes a noun plural",
    "particle"
   ]
  ],
  "grammar": {
   "title": "More than one: mga and sina",
   "summary": "Put mga before a noun to make it plural: Puti ang mga aso ko. (My dogs are white.)",
   "body": [
    "A Tagalog noun does not have to change to show “more than one”. The small word **mga** goes in front of it. Compare **Puti ang aso ko.** (My dog is white.) with **Puti ang mga aso ko.** (My dogs are white.) The word is written **mga** but said “manga”.",
    "**Mga** can also start the sentence when you say what people are: **Mga pinsan ko sila.** (They are my cousins.)",
    "With names and family titles used as names, one person takes **si** and two or more people together take **sina**: **Abala sina Nanay at Lola.** (My mother and grandmother are busy.)",
    "To say how many, put the number before the noun. In the example the number has a linking **-ng** and there is no **mga** after it: **Mayroon akong dalawang pusa.** (I have two cats.)",
    "**Magulang** is a parent, so your two parents are **mga magulang**: **Napakahigpit ng mga magulang ko.** (My parents are very strict.)"
   ],
   "ex": [
    [
     "Puti ang aso ko.",
     "My dog is white."
    ],
    [
     "Puti ang mga aso ko.",
     "My dogs are white."
    ],
    [
     "Mga pinsan ko sila.",
     "They are my cousins."
    ],
    [
     "Abala sina Nanay at Lola.",
     "My mother and grandmother are busy."
    ],
    [
     "Mayroon akong dalawang pusa.",
     "I have two cats."
    ],
    [
     "May dalawang anak na babae sila.",
     "They have two daughters."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: My dogs are white.",
     [
      "Puti ang mga aso ko."
     ]
    ],
    [
     "Say in Tagalog: They are my cousins.",
     [
      "Mga pinsan ko sila."
     ]
    ],
    [
     "Say in Tagalog (use Nanay and Lola): My mother and grandmother are busy.",
     [
      "Abala sina Nanay at Lola."
     ]
    ],
    [
     "Say in Tagalog (start with Mayroon): I have two cats.",
     [
      "Mayroon akong dalawang pusa."
     ]
    ],
    [
     "Say in Tagalog (start with Asawa): This is my wife.",
     [
      "Asawa ko ito."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sino sila?",
   "lines": [
    [
     "A",
     "Sino sila?",
     "Who are they?"
    ],
    [
     "B",
     "Mga pinsan ko sila.",
     "They are my cousins."
    ],
    [
     "A",
     "Malaki ba ang pamilya ninyo?",
     "Is your family large?"
    ],
    [
     "B",
     "Oo, malaki ang pamilya namin.",
     "Yes, our family is large."
    ],
    [
     "A",
     "Sino ang ate mo?",
     "Who is your older sister?"
    ],
    [
     "B",
     "Si Maria ang ate ko. Abala siya ngayon.",
     "Maria is my older sister. She is busy now."
    ],
    [
     "A",
     "May pusa ba kayo?",
     "Do you have a cat?"
    ],
    [
     "B",
     "Oo, mayroon kaming dalawang pusa.",
     "Yes, we have two cats."
    ]
   ],
   "qs": [
    {
     "q": "Who are the people speaker A asks about?",
     "a": [
      "cousins",
      "B’s cousins"
     ]
    },
    {
     "q": "How many cats does B’s family have?",
     "a": [
      "two",
      "2"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang pamilya namin",
   "kind": "Article",
   "paras": [
    [
     "Malaki ang pamilya namin. May tatlo akong ate. Abala sina Nanay at Tatay.",
     "Our family is big. I have three older sisters. Mum and Dad are busy."
    ],
    [
     "Nakatira sa bahay namin ang lolo ko. Mahilig siyang bumiyahe sa tren. Tinutulungan ko siya.",
     "My grandfather lives in our house. He likes travelling by train. I help him."
    ],
    [
     "Mayroon kaming dalawang pusa. Puti ang mga pusa namin. Masaya ang pamilya namin.",
     "We have two cats. Our cats are white. Our family is happy."
    ]
   ],
   "qs": [
    {
     "q": "How many older sisters does the writer have?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "What does the grandfather like?",
     "a": [
      "travelling by train",
      "trains",
      "train travel"
     ]
    },
    {
     "q": "What colour are the cats?",
     "a": [
      "white"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write five or six short sentences about your family or a family you know: who the people are, how many, and one thing about a person or a pet.",
   "sub": "A good answer names at least three people, uses mga or sina once, and gives one number.",
   "use": [
    "ate",
    "kuya",
    "lolo"
   ],
   "model": [
    "Malaki ang pamilya namin. Abala sina Nanay at Tatay. May tatlo akong ate at isang kuya. Nakatira ang lolo ko sa bahay namin. Mga kaibigan ko ang mga pinsan ko. Mayroon kaming dalawang pusa.",
    "Short complete sentences, sina for two people, mga for several, and numbers before the noun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Aalis kami bukas: plans and trips",
  "goal": "You can talk about your plans and arrange a visit.",
  "can": [
   "Say what will happen with aalis, uuwi, babalik",
   "Say when with mamaya and sa susunod na linggo",
   "Ask who is coming along: Sino sa inyo ang sasama sa akin?"
  ],
  "words": [
   [
    "aalis",
    "will leave",
    "v"
   ],
   [
    "uuwi",
    "will go home",
    "v"
   ],
   [
    "babalik",
    "will come back",
    "v"
   ],
   [
    "sasama",
    "will come along",
    "v"
   ],
   [
    "bibisitahin",
    "will visit (someone)",
    "v"
   ],
   [
    "magbubukas",
    "will open",
    "v"
   ],
   [
    "tutuloy",
    "will stay (at a place)",
    "v"
   ],
   [
    "mamaya",
    "later today",
    "adv"
   ],
   [
    "mamayang gabi",
    "tonight",
    "adv"
   ],
   [
    "susunod",
    "next",
    "adj"
   ],
   [
    "biyahe",
    "trip, journey",
    "n"
   ],
   [
    "otel",
    "hotel",
    "n"
   ],
   [
    "museo",
    "museum",
    "n"
   ],
   [
    "Pasko",
    "Christmas",
    "n"
   ]
  ],
  "grammar": {
   "title": "Plans: aalis, uuwi, magbubukas",
   "summary": "For something not yet begun, the verb repeats its first syllable: Uuwi ka ba sa Pasko? (Will you be home for Christmas?)",
   "body": [
    "You know **kakain** (will eat). Other everyday verbs show a plan in the same way: the first syllable of the root is said twice and there is no **-um-**. From **uwi** comes **uuwi**: **Uuwi ka ba sa Pasko?** From **alis** comes **aalis**: **Aalis ako.** (I am leaving.)",
    "With a **mag-** verb, **mag-** stays and the syllable after it is repeated: **bukas** gives **magbubukas**. **Magbubukas ang bagong museo sa susunod na Lunes.** (The new museum opens next Monday.)",
    "When the verb focuses on the person you visit or call, the ending **-in** or **-an** stays and the syllable is repeated too: **Bibisitahin mo ba kami?** (Will you come to see us?) and **Tatawagan ko siya mamaya.** (I will call him later.)",
    "Time words complete the plan. **Mamaya** is later the same day, as in **Tatawagan ko siya mamaya.**, and **sa susunod na** plus a time word is “next …”: **Pupunta ka ba sa Australia sa susunod na taon?**"
   ],
   "ex": [
    [
     "Uuwi ka ba sa Pasko?",
     "Will you be home for Christmas?"
    ],
    [
     "Magbubukas ang bagong museo sa susunod na Lunes.",
     "The new museum opens next Monday."
    ],
    [
     "Bibisitahin mo ba kami?",
     "Will you come to see us?"
    ],
    [
     "Tatawagan ko siya mamaya.",
     "I will call him later."
    ],
    [
     "Sino sa inyo ang sasama sa akin?",
     "Which of you will come with me?"
    ],
    [
     "Pupunta ka ba sa Australia sa susunod na taon?",
     "Will you go to Australia next year?"
    ]
   ],
   "drills": [
    [
     "Say in Tagalog to a friend: Will you be home for Christmas?",
     [
      "Uuwi ka ba sa Pasko?",
      "Uuwi ka ba para sa Pasko?"
     ]
    ],
    [
     "Say in Tagalog: The new museum opens next Monday.",
     [
      "Magbubukas ang bagong museo sa susunod na Lunes."
     ]
    ],
    [
     "Say in Tagalog (use mamaya): I will call him later.",
     [
      "Tatawagan ko siya mamaya."
     ]
    ],
    [
     "Say in Tagalog to one friend: Will you come to see us?",
     [
      "Bibisitahin mo ba kami?"
     ]
    ],
    [
     "Say in Tagalog to a group: Which of you will come with me?",
     [
      "Sino sa inyo ang sasama sa akin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Uuwi ka ba sa Pasko?",
   "lines": [
    [
     "A",
     "Uuwi ka ba sa Pasko?",
     "Will you be home for Christmas?"
    ],
    [
     "B",
     "Oo. Aalis ako bukas ng umaga.",
     "Yes. I am leaving tomorrow morning."
    ],
    [
     "A",
     "Kailan ka babalik?",
     "When will you be back?"
    ],
    [
     "B",
     "Babalik ako sa susunod na linggo.",
     "I will be back next week."
    ],
    [
     "A",
     "Bibisitahin mo ba kami?",
     "Will you come to see us?"
    ],
    [
     "B",
     "Oo, tatawagan kita mamayang gabi.",
     "Yes, I will call you tonight."
    ],
    [
     "A",
     "Tapos ka na bang mag-empake para sa biyahe mo?",
     "Have you finished packing for your trip?"
    ],
    [
     "B",
     "Hindi pa. Marami pa akong gagawin.",
     "Not yet. I still have a lot to do."
    ]
   ],
   "qs": [
    {
     "q": "When is B leaving?",
     "a": [
      "tomorrow morning"
     ]
    },
    {
     "q": "When will B be back?",
     "a": [
      "next week"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang biyahe namin",
   "kind": "Letter",
   "paras": [
    [
     "Aalis kami bukas ng umaga. Sasama sa amin si Lola. Mahaba ang biyahe sa bus.",
     "We are leaving tomorrow morning. Grandma will come with us. The bus trip is long."
    ],
    [
     "Tutuloy kami sa isang otel malapit sa dagat. Magbubukas ang bagong museo sa susunod na Lunes. Pupunta kami roon.",
     "We will stay at a hotel near the sea. The new museum opens next Monday. We will go there."
    ],
    [
     "Babalik kami sa susunod na linggo. Tatawagan ko kayo mamayang gabi.",
     "We will be back next week. I will call you tonight."
    ]
   ],
   "qs": [
    {
     "q": "Who is travelling with the writer?",
     "a": [
      "grandma",
      "grandmother",
      "Lola"
     ]
    },
    {
     "q": "Where is the hotel?",
     "a": [
      "near the sea",
      "close to the sea",
      "by the sea"
     ]
    },
    {
     "q": "What opens next Monday?",
     "a": [
      "the new museum",
      "a museum",
      "museum"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a message to a friend about a trip you are planning (6–8 sentences): when you leave, who is coming, where you will stay and when you will be back.",
   "sub": "A good answer has at least three plan verbs (aalis, sasama, tutuloy, babalik) and two time expressions.",
   "use": [
    "aalis",
    "babalik",
    "otel"
   ],
   "model": [
    "Kumusta ka? Aalis ako bukas ng umaga. Sasama sa akin ang ate ko. Tutuloy kami sa isang otel malapit sa istasyon. Pupunta kami sa bagong museo sa Lunes. Babalik ako sa susunod na linggo. May pasalubong ako para sa iyo! Tatawagan kita mamayang gabi.",
    "Each step of the plan has its own sentence, and the plan verbs all show an action that has not begun."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite and informal questions: Sino ka ba? Sino po kayo?",
  "goal": "You can ask the same everyday question informally to a friend and politely to a stranger or an older person.",
  "can": [
   "Ask a friend with ka ba and mo ba",
   "Ask politely with po ba kayo and po ba ninyo",
   "Change register when you turn from one person to another"
  ],
  "words": [
   [
    "resibo",
    "receipt",
    "n"
   ],
   [
    "mensahe",
    "message",
    "n"
   ],
   [
    "selpon",
    "mobile phone",
    "n"
   ],
   [
    "telepono",
    "telephone",
    "n"
   ],
   [
    "keso",
    "cheese",
    "n"
   ],
   [
    "atay",
    "liver",
    "n"
   ],
   [
    "estante",
    "shelf",
    "n"
   ],
   [
    "sira",
    "broken, out of order",
    "adj"
   ],
   [
    "heto",
    "here is, here are",
    "particle"
   ],
   [
    "ibalik",
    "return, put back",
    "v"
   ],
   [
    "naitago",
    "kept, put away",
    "v"
   ],
   [
    "natanggap",
    "received",
    "v"
   ],
   [
    "makatanggap",
    "to receive",
    "v"
   ]
  ],
  "grammar": {
   "title": "Informal ka ba, mo ba and polite po ba kayo, po ba ninyo",
   "summary": "A friend hears Sino ka ba? and a stranger hears Sino po kayo? Both ask “Who are you?”",
   "body": [
    "To a friend, “you” is **ka** or **mo**. The polite form uses **kayo** in place of **ka** and **ninyo** (often shortened to **niyo**) in place of **mo**, and adds **po**. Compare **Sino ka ba?** with **Sino po kayo?**",
    "Watch the word order. The short words **ka** and **mo** come before **ba**: **Mahilig ka ba sa keso?** In the polite examples **po** comes before **ba**, and **kayo** or **ninyo** after it: **Mahilig po ba kayo sa atay?**",
    "Every “you” and “your” in the sentence changes together. **Naitago mo ba ang resibo mo?** becomes **Naitago po ba ninyo ang resibo ninyo?** (Did you keep your receipt?)",
    "Statements and instructions work the same way: **Heto ang resibo mo.** is for a friend, and **Heto po ang resibo niyo.** is for a customer or an older person. Compare also **Ibalik mo ang mga librong iyan sa estante.** and **Ibalik niyo po ang mga librong iyan sa estante.**",
    "The same change works in longer questions: **Madalas ka bang makatanggap ng text mula kay Tom?** and **Madalas po ba kayong makatanggap ng text mula kay Tom?** (Do you often get text messages from Tom?) A sentence without “you” only needs **po**: **Nasaan po ang selpon ko?** To ask an older person about a telephone, say **Mayroon po ba kayong telepono?**"
   ],
   "ex": [
    [
     "Sino ka ba?",
     "Who are you? (informal)"
    ],
    [
     "Sino po kayo?",
     "Who are you? (polite)"
    ],
    [
     "Mahilig ka ba sa keso?",
     "Do you like cheese? (informal)"
    ],
    [
     "Mahilig po ba kayo sa atay?",
     "Do you like liver? (polite)"
    ],
    [
     "Naitago mo ba ang resibo mo?",
     "Did you keep your receipt? (informal)"
    ],
    [
     "Naitago po ba ninyo ang resibo ninyo?",
     "Did you keep your receipt? (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a stranger politely: Who are you?",
     [
      "Sino po kayo?"
     ]
    ],
    [
     "Ask a friend: Do you like cheese?",
     [
      "Mahilig ka ba sa keso?"
     ]
    ],
    [
     "Ask a friend (use naitago): Did you keep your receipt?",
     [
      "Naitago mo ba ang resibo mo?"
     ]
    ],
    [
     "Ask an older customer politely (use naitago): Did you keep your receipt?",
     [
      "Naitago po ba ninyo ang resibo ninyo?",
      "Naitago niyo po ba ang resibo niyo?"
     ]
    ],
    [
     "Hand an older customer the receipt politely: Here’s your receipt.",
     [
      "Heto po ang resibo niyo.",
      "Heto po ang resibo ninyo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa tindahan",
   "lines": [
    [
     "A",
     "Magandang umaga po. Matutulungan po ba ninyo ako?",
     "Good morning. Can you help me?"
    ],
    [
     "B",
     "Opo. Ano po ang problema?",
     "Yes. What is the problem?"
    ],
    [
     "A",
     "Sira po ang lampara.",
     "The lamp is broken."
    ],
    [
     "B",
     "Naitago po ba ninyo ang resibo ninyo?",
     "Did you keep your receipt?"
    ],
    [
     "A",
     "Sandali lang po. Tom, naitago mo ba ang resibo?",
     "One moment. (to a friend) Tom, did you keep the receipt?"
    ],
    [
     "C",
     "Oo. Heto ang resibo mo.",
     "Yes. Here’s your receipt."
    ],
    [
     "A",
     "Salamat, Tom. Heto po ang resibo ko.",
     "Thanks, Tom. (to the clerk) Here is my receipt."
    ],
    [
     "B",
     "Maraming salamat po.",
     "Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "What is broken?",
     "a": [
      "the lamp",
      "a lamp",
      "lamp"
     ]
    },
    {
     "q": "Who has the receipt?",
     "a": [
      "Tom",
      "the friend"
     ]
    }
   ]
  },
  "text": {
   "title": "Dalawang mensahe",
   "kind": "Letter",
   "paras": [
    [
     "Ana, bago ko lang natanggap ang iyong mensahe. Nasa bahay ka ba ngayon? Tatawagan kita mamaya.",
     "Ana, I just got your message. Are you at home now? I will call you later."
    ],
    [
     "Magandang umaga po, Ginang Jackson. Natanggap ko po ang mensahe ninyo kahapon. Nasa bahay po ba kayo ngayon?",
     "Good morning, Mrs Jackson. I received your message yesterday. Are you at home now?"
    ],
    [
     "Tatawagan ko po kayo mamaya. Maraming salamat po.",
     "I will call you later. Thank you very much."
    ]
   ],
   "qs": [
    {
     "q": "Which person is addressed informally?",
     "a": [
      "Ana"
     ]
    },
    {
     "q": "When did Mrs Jackson’s message arrive?",
     "a": [
      "yesterday"
     ]
    },
    {
     "q": "What will the writer do later?",
     "a": [
      "call",
      "phone them",
      "call them",
      "call her"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "An older man you do not know comes to your door. Ask him who he is, politely.",
    "criteria": [
     "Uses kayo, not ka",
     "Includes po",
     "Asks who he is"
    ],
    "model": [
     "Sino po kayo?",
     "Who are you?"
    ],
    "evidence": [
     "Sino po kayo?",
     "Who are you? (polite)"
    ]
   },
   {
    "prompt": "You work in a shop. First ask your friend and workmate Tom whether he kept his receipt; then ask an elderly customer the same thing.",
    "criteria": [
     "Uses mo with Tom",
     "Uses po and ninyo (or niyo) with the customer",
     "Changes both “you” and “your” each time"
    ],
    "model": [
     "Naitago mo ba ang resibo mo? Naitago po ba ninyo ang resibo ninyo?",
     "Did you keep your receipt? (to Tom) Did you keep your receipt? (to the customer)"
    ],
    "evidence": [
     "Naitago po ba ninyo ang resibo ninyo?",
     "Did you keep your receipt? (polite)"
    ]
   },
   {
    "prompt": "You are cooking for your friend’s grandmother, whom you have just met. Ask her politely whether she likes liver.",
    "criteria": [
     "Includes po before ba",
     "Uses kayo after ba",
     "Asks about liking liver"
    ],
    "model": [
     "Mahilig po ba kayo sa atay?",
     "Do you like liver?"
    ],
    "evidence": [
     "Mahilig po ba kayo sa atay?",
     "Do you like liver? (polite)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Dati at ngayon: habits and change",
  "goal": "You can describe how often you do things and how your life has changed.",
  "can": [
   "Say how often with palagi, madalas, minsan, bihira",
   "Say used to with dati and no longer with hindi na",
   "Say what someone or something became with naging"
  ],
  "words": [
   [
    "dati",
    "before, formerly, used to",
    "adv"
   ],
   [
    "palagi",
    "always",
    "adv"
   ],
   [
    "madalas",
    "often, usually",
    "adv"
   ],
   [
    "minsan",
    "sometimes",
    "adv"
   ],
   [
    "paminsan-minsan",
    "every now and then",
    "adv"
   ],
   [
    "bihira",
    "rarely",
    "adv"
   ],
   [
    "araw-araw",
    "every day",
    "adv"
   ],
   [
    "linggo-linggo",
    "every week",
    "adv"
   ],
   [
    "taon-taon",
    "every year",
    "adv"
   ],
   [
    "hindi na",
    "no longer, not any more",
    "phrase"
   ],
   [
    "naging",
    "became",
    "v"
   ],
   [
    "nagbago",
    "changed",
    "v"
   ],
   [
    "nasanay",
    "got used to",
    "v"
   ],
   [
    "magpuyat",
    "to stay up late",
    "v"
   ],
   [
    "pahayagan",
    "newspaper",
    "n"
   ]
  ],
  "grammar": {
   "title": "How often and how things changed: madalas, bihira, dati, naging",
   "summary": "A frequency word comes first and the short pronoun follows it: Bihira siyang lumabas kapag Linggo. (She rarely goes out on Sundays.)",
   "body": [
    "In these examples the frequency word comes first. The short pronoun comes straight after it and carries the linker **-ng**: **Madalas akong magbasa ng komiks sa bakanteng oras ko sa trabaho.** **Bihira siyang lumabas kapag Linggo.** **Palagi** is used in the same way: **Palagi kang kumakanta.** (You always sing.)",
    "Say a time noun twice to mean “every”: **araw-araw**, **linggo-linggo**, **taon-taon**. **Ginagawa nila ito linggo-linggo.** (They do it each week.)",
    "**Dati** means that something was true earlier: **Guro ako dati.** (I used to be a teacher.) **Hindi na** says that it has stopped: **Hindi na siya roon nakatira.** (He does not live there any more.)",
    "For the change itself, use **naging** (became) before the new state: **Naging pari ang kapatid ko.** (My brother has become a priest.) When you have adapted, say **nasanay na**: **Nasanay na akong manirahan dito.**"
   ],
   "ex": [
    [
     "Madalas akong magbasa ng komiks sa bakanteng oras ko sa trabaho.",
     "I often read comic books in my spare time at work."
    ],
    [
     "Bihira siyang lumabas kapag Linggo.",
     "She rarely goes out on Sundays."
    ],
    [
     "Ginagawa nila ito linggo-linggo.",
     "They do it each week."
    ],
    [
     "Guro ako dati.",
     "I used to be a teacher."
    ],
    [
     "Hindi na siya roon nakatira.",
     "He does not live there any more."
    ],
    [
     "Nasanay na akong manirahan dito.",
     "I have got used to living here."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog (put dati last): I used to be a teacher.",
     [
      "Guro ako dati."
     ]
    ],
    [
     "Say in Tagalog: She rarely goes out on Sundays.",
     [
      "Bihira siyang lumabas kapag Linggo."
     ]
    ],
    [
     "Say in Tagalog: They do it each week.",
     [
      "Ginagawa nila ito linggo-linggo."
     ]
    ],
    [
     "Say in Tagalog: I have got used to living here.",
     [
      "Nasanay na akong manirahan dito."
     ]
    ],
    [
     "Say in Tagalog (start with Hindi na): I’m not hungry any more.",
     [
      "Hindi na ako gutom."
     ]
    ],
    [
     "Say in Tagalog: My brother has become a priest.",
     [
      "Naging pari ang kapatid ko."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Nasanay na ako",
   "lines": [
    [
     "A",
     "Nasanay ka na ba rito?",
     "Have you got used to it here?"
    ],
    [
     "B",
     "Oo, nasanay na akong manirahan dito.",
     "Yes, I have got used to living here."
    ],
    [
     "A",
     "Ano ang trabaho mo dati?",
     "What was your job before?"
    ],
    [
     "B",
     "Guro ako dati. Ngayon, nagtatrabaho ako para sa isang pahayagan.",
     "I used to be a teacher. Now I work for a newspaper."
    ],
    [
     "A",
     "Madalas ka bang magpuyat?",
     "Do you often stay up late?"
    ],
    [
     "B",
     "Minsan. Bihira akong lumabas kapag Linggo.",
     "Sometimes. I rarely go out on Sundays."
    ],
    [
     "A",
     "Hindi ka nagbago.",
     "You haven’t changed at all."
    ]
   ],
   "qs": [
    {
     "q": "What was B’s job before?",
     "a": [
      "teacher",
      "a teacher"
     ]
    },
    {
     "q": "Where does B work now?",
     "a": [
      "a newspaper",
      "at a newspaper",
      "for a newspaper"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–120 words comparing your life some years ago with your life now: work or study, how often you do certain things, one thing you no longer do and one thing you have got used to.",
   "sub": "A good answer uses dati and hindi na, at least three frequency words, and says what changed.",
   "use": [
    "dati",
    "madalas",
    "nasanay"
   ],
   "model": [
    "Guro ako dati sa isang malaking paaralan sa siyudad. Madalas akong magpuyat dahil sa trabaho, at bihira akong lumabas kapag Linggo. Palagi akong pagod noon. Ngayon, nagtatrabaho ako para sa isang maliit na pahayagan. Hindi na ako nakatira sa siyudad, at hindi na ako nagpupuyat. Noong una, nahirapan ako dahil masyadong tahimik dito, pero nasanay na akong manirahan malapit sa dagat. Naglalangoy ako araw-araw bago pumasok sa trabaho. Paminsan-minsan, naglalaro ako ng tenis bilang libangan. Mas maliit ang suweldo ko ngayon, pero mas marami akong oras para sa pamilya ko.",
    "Contrasts before and now clearly, with dati and noon for the old situation, hindi na for what has stopped and nasanay na for the new habit."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Pinapunta ako rito: making, letting and telling people to do things",
  "goal": "You can report who made, allowed, advised or persuaded someone to do something.",
  "can": [
   "Say who sent or allowed someone: pinapunta, pinayagan",
   "Report an order or advice: inutusan, sinabihan, pinayuhan",
   "Report a negative instruction with na huwag"
  ],
  "words": [
   [
    "pinapunta",
    "sent, made (someone) go",
    "v"
   ],
   [
    "papuntahin",
    "let or make (someone) go",
    "v"
   ],
   [
    "payagan",
    "allow (someone)",
    "v"
   ],
   [
    "pinayagan",
    "allowed (someone)",
    "v"
   ],
   [
    "hayaan",
    "let (someone), leave be",
    "v"
   ],
   [
    "sinabihan",
    "told (someone to do something)",
    "v"
   ],
   [
    "inutusan",
    "ordered, commanded",
    "v"
   ],
   [
    "pinayuhan",
    "advised",
    "v"
   ],
   [
    "kinumbinsi",
    "persuaded",
    "v"
   ],
   [
    "pinilit",
    "forced, pressured",
    "v"
   ],
   [
    "hiniling",
    "asked for, requested",
    "v"
   ],
   [
    "bawasan",
    "reduce, cut down on",
    "v"
   ],
   [
    "pumirma",
    "to sign",
    "v"
   ],
   [
    "walang bisa",
    "invalid, not in force",
    "phrase"
   ],
   [
    "pag-isipan",
    "think over",
    "v"
   ]
  ],
  "grammar": {
   "title": "Causing, letting and telling: pina-, payagan, sinabihan",
   "summary": "The person who causes the action takes ni or ng, and the person who acts is the topic: Pinapunta po ako rito ni Tom. (Tom made me come here.)",
   "body": [
    "In **Pinapunta po ako rito ni Tom.** the one who goes is **ako**, the topic form, and the one who caused it is **ni Tom**. **Pinapunta** is the completed form. The instruction form is **papuntahin**: **Papuntahin niyo po ako sa tindahan.** (Let me go to the store.)",
    "Permission works the same way. In **Pinayagan ako ng boss ko na umuwi nang maaga ngayong araw.** the person allowed is the topic (**ako**), the one who allows takes **ng**, and the permitted action follows **na** in its basic form.",
    "Verbs of telling also make the listener the topic: **Inutusan kaming mag-imbestiga.** (We’ve been ordered to investigate.) **Pinayuhan siya ng doktor na bawasan ang alak.** In the first sentence the linker is **-ng** joined to the pronoun (**kami** gives **kaming**).",
    "To report “not to”, put **huwag** after the linker: **Sinabihan ko si Tom na huwag mag-alala.** (I told Tom not to worry.)",
    "**Payagan** asks for permission: **Payagan mo akong pumunta sa tindahan.** **Kinumbinsi** follows the same pattern as the other verbs: **Kinumbinsi namin siyang huwag nang umalis.** (We persuaded him not to go.) With **hiniling** (requested), the person asked takes **sa**: **Hiniling ng babae sa kanyang tatay na basahin ang libro para sa kanya.**"
   ],
   "ex": [
    [
     "Pinapunta po ako rito ni Tom.",
     "Tom made me come here."
    ],
    [
     "Papuntahin niyo po ako sa tindahan.",
     "Let me go to the store."
    ],
    [
     "Pinayagan ako ng boss ko na umuwi nang maaga ngayong araw.",
     "My boss let me leave early today."
    ],
    [
     "Inutusan kaming mag-imbestiga.",
     "We’ve been ordered to investigate."
    ],
    [
     "Pinayuhan siya ng doktor na bawasan ang alak.",
     "The doctor advised him to ease up on alcohol."
    ],
    [
     "Sinabihan ko si Tom na huwag mag-alala.",
     "I told Tom not to worry."
    ]
   ],
   "drills": [
    [
     "Say politely in Tagalog (use po): Tom made me come here.",
     [
      "Pinapunta po ako rito ni Tom."
     ]
    ],
    [
     "Say in Tagalog (use sinabihan): I told Tom not to worry.",
     [
      "Sinabihan ko si Tom na huwag mag-alala."
     ]
    ],
    [
     "Say in Tagalog (we, not including the listener): We’ve been ordered to investigate.",
     [
      "Inutusan kaming mag-imbestiga.",
      "Inutusan kaming magsiyasat."
     ]
    ],
    [
     "Say in Tagalog: The doctor advised him to ease up on alcohol.",
     [
      "Pinayuhan siya ng doktor na bawasan ang alak."
     ]
    ],
    [
     "Say in Tagalog (use pinilit and iyan): Tom pressured me to do that.",
     [
      "Pinilit ako ni Tom na gawin iyan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ang kontrata",
   "lines": [
    [
     "A",
     "Bakit po kayo narito?",
     "Why are you here?"
    ],
    [
     "B",
     "Pinapunta po ako rito ni Tom.",
     "Tom sent me here."
    ],
    [
     "A",
     "Binasa po ba ninyo ang kontrata?",
     "Did you read the contract?"
    ],
    [
     "B",
     "Opo. Pinilit po ako ni Tom na pumirma.",
     "Yes. Tom pressured me to sign."
    ],
    [
     "A",
     "Kung pinilit po kayong pumirma, walang bisa ang kontrata.",
     "If you were forced to sign, the contract is invalid."
    ],
    [
     "B",
     "Sinabihan po ako ni Tom na huwag mag-alala.",
     "Tom told me not to worry."
    ],
    [
     "A",
     "Huwag po kayong gumawa ng desisyon ngayon.",
     "Do not make a decision now."
    ],
    [
     "B",
     "Bigyan po ninyo ako ng oras para pag-isipan ito.",
     "Give me time to think it over."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom pressure B to do?",
     "a": [
      "sign the contract",
      "sign"
     ]
    },
    {
     "q": "What would make the contract invalid?",
     "a": [
      "being forced to sign",
      "B was forced to sign",
      "force",
      "forcing someone to sign"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A relative saw a doctor and then spoke to their boss. Write 80–120 words telling the family what each person advised, allowed or told your relative (not) to do.",
   "sub": "A good answer uses at least three different reporting verbs, marks the adviser with ng or ni, and reports one negative instruction with huwag.",
   "use": [
    "pinayuhan",
    "sinabihan",
    "pinayagan"
   ],
   "model": [
    "Magandang gabi sa inyong lahat. Pumunta si Tatay sa doktor kaninang umaga. Mabuti naman ang lagay niya, pero kailangan niyang magpahinga. Pinayuhan siya ng doktor na bawasan ang alak at maglakad tuwing umaga. Sinabihan din siya ng doktor na huwag magpuyat. Pagkatapos, kinausap ni Tatay ang boss niya. Pinayagan siya ng boss niya na umuwi nang maaga ngayong linggo, at sinabihan siyang huwag munang magbuhat ng mabibigat na kahon. Sinabihan ko naman si Nanay na huwag mag-alala. Hayaan muna nating magpahinga si Tatay, at huwag natin siyang tawagan kapag gabi na.",
    "Each report keeps the listener as the topic and the speaker in the ng form, with huwag for what not to do."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Si Tom ang pumili: saying exactly who and what",
  "goal": "You can correct, contrast and stress exactly who did something or what matters.",
  "can": [
   "Stress the doer: Si Tom ang pumili ng mga kulay.",
   "Contrast two people: Ikaw ang mahal niya, hindi ako.",
   "Point to what matters: Iyan po ang trabahong kailangan nating tutukan muna."
  ],
  "words": [
   [
    "pumili",
    "to choose; chose",
    "v"
   ],
   [
    "may-ari",
    "owner",
    "n"
   ],
   [
    "kumatawan",
    "represented; to represent",
    "v"
   ],
   [
    "pagtitipon",
    "gathering, meeting",
    "n"
   ],
   [
    "tutukan",
    "focus on",
    "v"
   ],
   [
    "pansin",
    "attention",
    "n"
   ],
   [
    "pinagtutuunan ng pansin",
    "being focused on",
    "phrase"
   ],
   [
    "pangunahin",
    "main",
    "adj"
   ],
   [
    "patakaran",
    "policy, rule",
    "n"
   ],
   [
    "bentaha",
    "advantage",
    "n"
   ],
   [
    "palatuntunan",
    "programme, schedule",
    "n"
   ],
   [
    "nagbantay",
    "watched over, looked after",
    "v"
   ],
   [
    "administrador",
    "administrator",
    "n"
   ]
  ],
  "grammar": {
   "title": "Emphasis with ang: Si Tom ang pumili",
   "summary": "Put the person you want to stress first and the rest after ang: Si Tom ang pumili ng mga kulay. (It was Tom who chose the colours.)",
   "body": [
    "A neutral Tagalog sentence usually starts with the verb. To stress who did it, begin with the person and turn the rest into “the one who …” with **ang**: **Si Tom ang pumili ng mga kulay.**",
    "Pronouns in first position take the full topic form: **Ako ang gumagawa ng palatuntunan.** (I’m the one who makes the schedule.) “You” is then **ikaw**, not **ka**: **Ikaw ang mahal niya, hindi ako.**",
    "The same frame stresses a thing. **Hindi doktor ang kailangan ni Tom. Pari ang kailangan niya.** The first sentence rejects one idea and the second supplies the right one.",
    "With **ito**, **iyan** and **iyon** you can point to what has just been said: **Iyan po ang trabahong kailangan nating tutukan muna.** (That’s the work we need to focus on first.)",
    "Use the frame to give credit or to name the key point: **Si Tom ang nagbantay sa aso ko habang wala ako.** (Tom looked after my dog while I was away.) **Iyan ang pangunahin kong pinagtutuunan ng pansin.** (That’s my main focus.) **Iyon ang bentaha.** (That was the advantage.)"
   ],
   "ex": [
    [
     "Si Tom ang pumili ng mga kulay.",
     "It was Tom who chose the colours."
    ],
    [
     "Ako ang gumagawa ng palatuntunan.",
     "I’m the one who makes the schedule."
    ],
    [
     "Ikaw ang mahal niya, hindi ako.",
     "It’s you that she loves, not me."
    ],
    [
     "Hindi doktor ang kailangan ni Tom. Pari ang kailangan niya.",
     "Tom doesn’t need a doctor. He needs a priest."
    ],
    [
     "Iyan po ang trabahong kailangan nating tutukan muna.",
     "That’s the work we need to focus on first."
    ],
    [
     "Siya ang kumatawan sa klase niya sa pagtitipon.",
     "He represented his class at the meeting."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog, stressing Tom: It was Tom who chose the colours.",
     [
      "Si Tom ang pumili ng mga kulay."
     ]
    ],
    [
     "Say in Tagalog (use palatuntunan): I’m the one who makes the schedule.",
     [
      "Ako ang gumagawa ng palatuntunan."
     ]
    ],
    [
     "Say in Tagalog: It’s you that she loves, not me.",
     [
      "Ikaw ang mahal niya, hindi ako."
     ]
    ],
    [
     "Say in Tagalog (our = yours and mine): This is our policy.",
     [
      "Ito ang patakaran natin."
     ]
    ],
    [
     "Say in Tagalog, stressing Tom (restaurant = kainan): Tom is the owner of this restaurant.",
     [
      "Si Tom ang may-ari ng kainang ito."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sino ang pumili?",
   "lines": [
    [
     "A",
     "Sino ang pumili ng mga kulay?",
     "Who chose the colours?"
    ],
    [
     "B",
     "Si Tom ang pumili ng mga kulay.",
     "It was Tom who chose the colours."
    ],
    [
     "A",
     "Siya ba ang may-ari?",
     "Is he the owner?"
    ],
    [
     "B",
     "Hindi. Si Tom ang administrador. Si Mary ang may-ari.",
     "No. Tom is the administrator. Mary is the owner."
    ],
    [
     "A",
     "Pera ba ang kailangan natin?",
     "Is it money that we need?"
    ],
    [
     "B",
     "Hindi pera ang kailangan natin. Oras ang kailangan natin.",
     "It isn’t money that we need. It’s time that we need."
    ],
    [
     "A",
     "Iyan ang dapat nating pinagtutuunan ng pansin ngayon.",
     "That’s what we should be focused on now."
    ]
   ],
   "qs": [
    {
     "q": "Who is the owner?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "According to B, what is needed?",
     "a": [
      "time"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ang pagpupuyat at ang paninigarilyo: turning actions into nouns",
  "goal": "You can talk about activities as topics: smoking, studying, staying up late.",
  "can": [
   "Form action nouns such as pag-inom, pagpupuyat and paninigarilyo",
   "Give the object of the action with ng: pag-aaral ng matematika",
   "Judge an activity: Masama sa kalusugan ang pagpupuyat."
  ],
  "words": [
   [
    "paninigarilyo",
    "smoking",
    "n"
   ],
   [
    "pag-inom",
    "drinking",
    "n"
   ],
   [
    "pag-aaral",
    "studying, study",
    "n"
   ],
   [
    "pag-iisip",
    "thinking",
    "n"
   ],
   [
    "paglalayag",
    "sailing",
    "n"
   ],
   [
    "pagpupuyat",
    "staying up late",
    "n"
   ],
   [
    "paglutas",
    "solving",
    "n"
   ],
   [
    "pagbagsak",
    "failure, fall",
    "n"
   ],
   [
    "pagtitiwala",
    "trust",
    "n"
   ],
   [
    "kalusugan",
    "health",
    "n"
   ],
   [
    "kayamanan",
    "wealth",
    "n"
   ],
   [
    "kakulangan",
    "lack, shortage",
    "n"
   ],
   [
    "panganib",
    "danger, risk",
    "n"
   ],
   [
    "eksperto",
    "expert",
    "n"
   ],
   [
    "bitawan",
    "let go of, give up",
    "v"
   ],
   [
    "itigil",
    "stop (something)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Action nouns: pag-inom, paglalayag, paninigarilyo",
   "summary": "Pag- turns an action into a noun: Isa po sa mga libangan ko ang paglalayag. (Sailing is one of my hobbies.)",
   "body": [
    "For many **-um-** verbs, the action noun is **pag-** plus the root: **uminom** (to drink) gives **pag-inom**. A hyphen separates **pag-** from a vowel. **Dapat mong bitawan ang paninigarilyo at pag-inom.**",
    "For many **mag-** verbs, the first syllable of the root is also repeated: **magpuyat** (to stay up late) gives **pagpupuyat**, and **paglalayag** (sailing) is built in the same way. **Sa palagay ko masama sa kalusugan ang pagpupuyat.**",
    "**Manigarilyo** (to smoke) changes its **m-** to **p-** and repeats a syllable: **paninigarilyo**. **Tumigil na rin po sa wakas si Tom sa paninigarilyo.**",
    "The thing acted on follows with **ng**: **pag-aaral ng matematika** (the study of mathematics), **paglutas ng ganitong uri ng mga problema** (solving such problems). The whole phrase then takes **ang**, **ng** or **sa** like any noun.",
    "These nouns are common when you talk about results and relationships: **Nagsisisihan sina Tom at Mary sa pagbagsak ng kanilang proyekto.** (Tom and Mary blamed each other for the failure of their project.) **Inabuso ni Tom ang pagtitiwala natin.** (Tom abused our trust.)"
   ],
   "ex": [
    [
     "Dapat mong bitawan ang paninigarilyo at pag-inom.",
     "You should quit smoking and drinking."
    ],
    [
     "Isa po sa mga libangan ko ang paglalayag.",
     "Sailing is one of my hobbies."
    ],
    [
     "Sa palagay ko masama sa kalusugan ang pagpupuyat.",
     "In my opinion, staying up late is bad for your health."
    ],
    [
     "Kaya pong baguhin ng pag-aaral ng matematika ang paraan ninyo ng pag-iisip.",
     "Studying mathematics can change your way of thinking."
    ],
    [
     "Isa siyang eksperto sa paglutas ng ganitong uri ng mga problema.",
     "He is an expert at solving such problems."
    ],
    [
     "Tumigil na rin po sa wakas si Tom sa paninigarilyo.",
     "Tom has finally stopped smoking."
    ]
   ],
   "drills": [
    [
     "Give the noun for uminom: drinking",
     [
      "pag-inom"
     ]
    ],
    [
     "Give the noun for magpuyat: staying up late",
     [
      "pagpupuyat"
     ]
    ],
    [
     "Say politely in Tagalog (use po): Sailing is one of my hobbies.",
     [
      "Isa po sa mga libangan ko ang paglalayag."
     ]
    ],
    [
     "Say in Tagalog (start Sa palagay ko): In my opinion, staying up late is bad for your health.",
     [
      "Sa palagay ko masama sa kalusugan ang pagpupuyat."
     ]
    ],
    [
     "Tell a friend in Tagalog (use dapat, bitawan): You should quit smoking and drinking.",
     [
      "Dapat mong bitawan ang paninigarilyo at pag-inom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kalusugan muna",
   "lines": [
    [
     "A",
     "Pagod ka ba? Madalas ka bang magpuyat?",
     "Are you tired? Do you often stay up late?"
    ],
    [
     "B",
     "Oo, dahil sa pag-aaral.",
     "Yes, because of studying."
    ],
    [
     "A",
     "Sa palagay ko masama sa kalusugan ang pagpupuyat.",
     "In my opinion, staying up late is bad for your health."
    ],
    [
     "B",
     "Alam ko. Sinabihan din ako ng doktor na itigil na ang paninigarilyo.",
     "I know. The doctor also told me to stop smoking."
    ],
    [
     "A",
     "Kaya mo ba iyon?",
     "Can you do that?"
    ],
    [
     "B",
     "Oo, kaya kong magbago.",
     "Yes, I can change."
    ],
    [
     "A",
     "Tama. Kalusugan muna bago kayamanan.",
     "Right. Health before wealth."
    ]
   ],
   "qs": [
    {
     "q": "Why does B stay up late?",
     "a": [
      "studying",
      "because of studying",
      "to study"
     ]
    },
    {
     "q": "What did the doctor tell B to stop?",
     "a": [
      "smoking"
     ]
    }
   ]
  },
  "text": {
   "title": "Kalusugan muna bago kayamanan",
   "kind": "Opinion",
   "paras": [
    [
     "Sa palagay ko masama sa kalusugan ang pagpupuyat. Pinalalaki ng kakulangan sa tulog ang panganib ng atake sa puso.",
     "In my opinion, staying up late is bad for your health. Lack of sleep increases the risk of a heart attack."
    ],
    [
     "Masama rin sa kalusugan ang paninigarilyo. Sinabihan ng doktor si Ginoong Smith na itigil na ang paninigarilyo. Tumigil na rin siya sa wakas.",
     "Smoking is bad for your health too. The doctor told Mr Smith to give up smoking. He has finally stopped."
    ],
    [
     "Hindi madali ang buhay, pero kaya nating magbago. Kalusugan muna bago kayamanan.",
     "Life is not easy, but we can change. Health before wealth."
    ]
   ],
   "qs": [
    {
     "q": "What does lack of sleep increase?",
     "a": [
      "the risk of a heart attack",
      "risk of heart attack",
      "heart attack risk"
     ]
    },
    {
     "q": "Did Mr Smith stop smoking?",
     "a": [
      "yes",
      "yes, finally",
      "he did"
     ]
    },
    {
     "q": "What comes before wealth?",
     "a": [
      "health"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Naturang, gayundin, samantala: linking sentences into one text",
  "goal": "You can refer back to what was said and join sentences so that a text holds together.",
  "can": [
   "Refer back with naturang, nito and ang mga ito",
   "Add a parallel point with gayundin or gayon din",
   "Correct an impression with sa katotohanan"
  ],
  "words": [
   [
    "naturang",
    "the said, the aforementioned",
    "adj"
   ],
   [
    "gayundin",
    "likewise, also",
    "adv"
   ],
   [
    "gayon din",
    "so too, likewise",
    "phrase"
   ],
   [
    "samantala",
    "meanwhile",
    "adv"
   ],
   [
    "sa katotohanan",
    "in fact, in reality",
    "phrase"
   ],
   [
    "dahil dito",
    "because of this",
    "phrase"
   ],
   [
    "aksidente",
    "accident",
    "n"
   ],
   [
    "nasaktan",
    "was hurt, got injured",
    "v"
   ],
   [
    "sugat",
    "wound",
    "n"
   ],
   [
    "mangati",
    "to itch",
    "v"
   ],
   [
    "naghihilom",
    "is healing",
    "v"
   ],
   [
    "pamamaga",
    "swelling",
    "n"
   ],
   [
    "mabawasan",
    "to be reduced",
    "v"
   ],
   [
    "klima",
    "climate",
    "n"
   ],
   [
    "bakterya",
    "bacteria",
    "n"
   ],
   [
    "dumami",
    "to multiply, to grow in number",
    "v"
   ],
   [
    "pulot-pukyutan",
    "honey",
    "n"
   ]
  ],
  "grammar": {
   "title": "Referring back and linking: naturang, nito, gayundin, samantala",
   "summary": "Naturang points back to a thing already named: Hindi nasaktan si Zayat sa naturang aksidente. (Zayat was unhurt in the accident.)",
   "body": [
    "In reports, **naturang** before a noun means “the one just mentioned”: **Hindi nasaktan si Zayat sa naturang aksidente.** The accident has already been described, so the reader knows which one.",
    "**Nito** (of this) can pick up a whole sentence, and **ang mga ito** (these) picks up a plural noun. Both appear here: **Normal lang na mangati ang mga sugat. Ang ibig sabihin lang nito ay naghihilom na ang mga ito.** **Nito** is the itching; **ang mga ito** are the wounds.",
    "**Gayundin** opens a sentence that adds a similar point. Inside a sentence, **gayon din** stands for everything you would otherwise repeat: **Kung mahilig ang mga tao sa pulot-pukyutan, gayon din ang mga oso.** (As people like honey, so do bears.)",
    "**Samantala** moves to something happening at the same time: **Samantala, hiwain mo ang tinapay sa cubes at prituhin ang mga ito sa mainit na mantika.** **Sa katotohanan** replaces an impression with the facts: **Mukhang bata siya, pero sa katotohanan, mas matanda siya sa iyo.**"
   ],
   "ex": [
    [
     "Hindi nasaktan si Zayat sa naturang aksidente.",
     "Zayat was unhurt in the accident."
    ],
    [
     "Normal lang na mangati ang mga sugat. Ang ibig sabihin lang nito ay naghihilom na ang mga ito.",
     "It’s normal for wounds to itch. That just means they’re healing."
    ],
    [
     "Kung mahilig ang mga tao sa pulot-pukyutan, gayon din ang mga oso.",
     "As people like honey, so likewise do bears."
    ],
    [
     "Mukhang bata siya, pero sa katotohanan, mas matanda siya sa iyo.",
     "She looks young, but actually she’s older than you are."
    ],
    [
     "Gayundin, sa mas maiinit na klima, parehong mas mabilis dumami at mas matagal mabuhay ang bakterya sa labas ng katawan.",
     "Also, in warmer climates bacteria both grow more quickly and survive longer outside the body."
    ],
    [
     "Samantala, hiwain mo ang tinapay sa cubes at prituhin ang mga ito sa mainit na mantika.",
     "In the meantime, cut the bread into cubes and fry them in hot oil."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog (refer back to an accident already mentioned): Zayat was unhurt in the accident.",
     [
      "Hindi nasaktan si Zayat sa naturang aksidente."
     ]
    ],
    [
     "Say in Tagalog (use gayon din): As people like honey, so likewise do bears.",
     [
      "Kung mahilig ang mga tao sa pulot-pukyutan, gayon din ang mga oso."
     ]
    ],
    [
     "Say in Tagalog (use Mukhang and sa katotohanan): She looks young, but actually she’s older than you are.",
     [
      "Mukhang bata siya, pero sa katotohanan, mas matanda siya sa iyo."
     ]
    ],
    [
     "Say in Tagalog (start with Normal lang): It’s normal for wounds to itch.",
     [
      "Normal lang na mangati ang mga sugat."
     ]
    ],
    [
     "Give the two-word link that means “because of this”.",
     [
      "dahil dito"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ang banggaan",
   "lines": [
    [
     "A",
     "Ano po ang nangyari kanina?",
     "What happened earlier today?"
    ],
    [
     "B",
     "May banggaan po kanina sa Ruta Bilang 66.",
     "There was a crash on Route 66 today."
    ],
    [
     "A",
     "May mga nasaktan po ba?",
     "Was anyone injured?"
    ],
    [
     "B",
     "Nasaktan po ako, pero hindi nasaktan si Tom sa naturang aksidente.",
     "I was hurt, but Tom was unhurt in the accident."
    ],
    [
     "A",
     "Kumusta po ang sugat ninyo?",
     "How is your wound?"
    ],
    [
     "B",
     "Mabuti na po. Nabawasan na ang pamamaga.",
     "It’s good now. The swelling has gone down."
    ],
    [
     "A",
     "Ang ibig sabihin po nito ay naghihilom na ang sugat.",
     "That means the wound is healing."
    ]
   ],
   "qs": [
    {
     "q": "Who was not hurt?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What has gone down?",
     "a": [
      "the swelling",
      "swelling"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang mga sugat",
   "kind": "Article",
   "paras": [
    [
     "Normal lang na mangati ang mga sugat. Ang ibig sabihin lang nito ay naghihilom na ang mga ito.",
     "It’s normal for wounds to itch. That just means they’re healing."
    ],
    [
     "Maglagay ng yelo sa bahaging may sugat para mabawasan ang pamamaga. Samantala, huwag hawakan ang sugat.",
     "Apply some ice to the injured area to reduce swelling. Meanwhile, do not touch the wound."
    ],
    [
     "Sa mas maiinit na klima, parehong mas mabilis dumami at mas matagal mabuhay ang bakterya sa labas ng katawan. Dahil dito, dapat malinis ang sugat.",
     "In warmer climates bacteria both grow more quickly and survive longer outside the body. Because of this, the wound must be clean."
    ]
   ],
   "qs": [
    {
     "q": "What does itching mean, according to the text?",
     "a": [
      "the wound is healing",
      "healing",
      "that they are healing"
     ]
    },
    {
     "q": "What is the ice for?",
     "a": [
      "to reduce swelling",
      "reducing swelling",
      "swelling"
     ]
    },
    {
     "q": "Where do bacteria grow more quickly?",
     "a": [
      "in warmer climates",
      "warm climates",
      "warmer climates"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Formal and informal register at work: panukala, kontrata, desisyon",
  "goal": "You can discuss a proposal formally with a client and informally with a colleague in the same conversation.",
  "can": [
   "Discuss a proposal formally with po and ninyo",
   "Put the same point informally to a colleague with ka and mo",
   "Write a formal reply with inyong before the noun"
  ],
  "words": [
   [
    "panukala",
    "proposal",
    "n"
   ],
   [
    "maituturing",
    "can be considered",
    "v"
   ],
   [
    "desisyon",
    "decision",
    "n"
   ],
   [
    "proyekto",
    "project",
    "n"
   ],
   [
    "kontrata",
    "contract",
    "n"
   ],
   [
    "pirmahan",
    "sign (something)",
    "v"
   ],
   [
    "pinansiyal",
    "financial",
    "adj"
   ],
   [
    "komite",
    "committee",
    "n"
   ],
   [
    "inaprubahan",
    "approved",
    "v"
   ],
   [
    "napilitan",
    "was forced, felt obliged",
    "v"
   ],
   [
    "pumayag",
    "to agree, to consent",
    "v"
   ],
   [
    "iaanunsiyo",
    "will announce",
    "v"
   ],
   [
    "ikinagagalak",
    "be pleased about (formal)",
    "v"
   ],
   [
    "inyong",
    "your (polite or plural, before the noun)",
    "adj"
   ],
   [
    "maigi",
    "carefully, well",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Formal and informal register at work: one message, two listeners",
   "summary": "A colleague hears Maituturing mo ba itong isang magandang panukala? and a client hears Maituturing niyo po ba itong isang magandang panukala?",
   "body": [
    "Changing register means changing every form that points to the listener, not only adding **po**. Compare **Maituturing mo ba itong isang magandang panukala?** with **Maituturing niyo po ba itong isang magandang panukala?**",
    "Criticism shows the contrast most clearly. To a colleague: **Sana hindi ka gumawa ng sarili mong desisyon.** To a superior: **Sana hindi po kayo gumawa ng sarili ninyong desisyon.** **Ka** becomes **kayo** and **mong** becomes **ninyong**.",
    "You can also include yourself with **natin** or **nating**, so that advice does not sound like an order: **Dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito.** (We must consider the financial aspects of this project.)",
    "“Your” can stand after the noun (**ang panukala ninyo**) or before it as **inyong**: **Di ko makakalimutan ang inyong kagandahang-loob.** (I shall never forget your kindness.) The form before the noun suits a formal letter or message.",
    "**Po** shows respect to the listener, not to the person talked about. A written report can say **Inaprubahan ng komite ang panukala.** (The committee approved the proposal.) Speaking to a superior, you add **po**: **Napilitan po akong pumayag sa kanyang panukala.** (I was forced to accept her proposal.)"
   ],
   "ex": [
    [
     "Maituturing mo ba itong isang magandang panukala?",
     "Would you consider this a good proposal? (informal)"
    ],
    [
     "Maituturing niyo po ba itong isang magandang panukala?",
     "Would you consider this a good proposal? (formal)"
    ],
    [
     "Sana hindi ka gumawa ng sarili mong desisyon.",
     "I wish that you hadn’t made the decision on your own. (informal)"
    ],
    [
     "Sana hindi po kayo gumawa ng sarili ninyong desisyon.",
     "I wish that you hadn’t made the decision on your own. (formal)"
    ],
    [
     "Dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito.",
     "We must consider the financial aspects of this project."
    ],
    [
     "Di ko makakalimutan ang inyong kagandahang-loob.",
     "I shall never forget your kindness."
    ]
   ],
   "drills": [
    [
     "Ask a client formally: Would you consider this a good proposal?",
     [
      "Maituturing niyo po ba itong isang magandang panukala?",
      "Maituturing po ba ninyo itong isang magandang panukala?"
     ]
    ],
    [
     "Ask a close colleague: Would you consider this a good proposal?",
     [
      "Maituturing mo ba itong isang magandang panukala?"
     ]
    ],
    [
     "Tell a close colleague (start with Sana): I wish that you hadn’t made the decision on your own.",
     [
      "Sana hindi ka gumawa ng sarili mong desisyon."
     ]
    ],
    [
     "Tell your superior formally (start with Sana): I wish that you hadn’t made the decision on your own.",
     [
      "Sana hindi po kayo gumawa ng sarili ninyong desisyon."
     ]
    ],
    [
     "Say formally in a meeting: We must consider the financial aspects of this project.",
     [
      "Dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito.",
      "Dapat po nating ikonsidera ang mga aspektong pinansiyal ng proyektong ito."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ang panukala",
   "lines": [
    [
     "A",
     "Ikinagagalak ko po kayong makilala, Ginoong Jackson.",
     "Pleased to meet you, Mr Jackson."
    ],
    [
     "B",
     "Ikinagagalak ko rin po kayong makilala.",
     "Pleased to meet you too."
    ],
    [
     "A",
     "Maituturing niyo po ba itong isang magandang panukala?",
     "Would you consider this a good proposal?"
    ],
    [
     "B",
     "Opo, pero dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito.",
     "Yes, but we must consider the financial aspects of this project."
    ],
    [
     "A",
     "Iaanunsiyo po namin ang aming desisyon bukas.",
     "We’ll announce our decision tomorrow."
    ],
    [
     "A",
     "Tom, maituturing mo ba itong isang magandang panukala?",
     "(to a colleague) Tom, would you consider this a good proposal?"
    ],
    [
     "C",
     "Oo, pero basahin mo nang maigi ang kontrata bago mo pirmahan.",
     "Yes, but read the contract carefully before you sign it."
    ]
   ],
   "qs": [
    {
     "q": "What does Mr Jackson want to consider?",
     "a": [
      "the financial aspects",
      "financial aspects",
      "money",
      "the financial aspects of the project"
     ]
    },
    {
     "q": "What does Tom advise?",
     "a": [
      "read the contract carefully",
      "reading the contract before signing",
      "read the contract before signing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A client you have met once, Mr Jackson, has sent you a proposal. Write a formal reply of 80–150 words: thank him, give a first opinion, raise one concern and ask for time to think.",
   "sub": "A good answer keeps po, inyong and ninyo throughout, includes one concern phrased with nating or natin, and never slips into ka or mo.",
   "use": [
    "panukala",
    "pinansiyal",
    "inyong"
   ],
   "model": [
    "Magandang umaga po, Ginoong Jackson. Natanggap ko po ang inyong panukala kahapon. Maraming salamat po sa inyong tiwala. Binasa ko po ito nang mabuti, at sa tingin ko po ay magandang panukala ito. Malinaw po ang mga layunin, at nakikita ko po ang pakinabang nito para sa aming kompanya. Gayunpaman, dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito, lalo na po ang gastos sa unang taon. Kung maaari po, nais ko sanang makita ang mas detalyadong badyet. Bigyan po sana ninyo ako ng dalawang linggo para pag-isipan ito at makausap ang aking mga kasamahan. Tatawag po ako sa inyong opisina pagkatapos. Di ko po makakalimutan ang inyong kagandahang-loob. Lubos na gumagalang, Ana Reyes",
    "Keeps one formal register from greeting to close, and raises the concern as a shared task with nating."
   ]
  },
  "situations": [
   {
    "prompt": "You present a plan to an older client you have just met. Ask for the client’s opinion of it.",
    "criteria": [
     "Uses niyo or ninyo, not mo",
     "Includes po",
     "Asks whether it is a good proposal"
    ],
    "model": [
     "Maituturing niyo po ba itong isang magandang panukala?",
     "Would you consider this a good proposal?"
    ],
    "evidence": [
     "Maituturing niyo po ba itong isang magandang panukala?",
     "Would you consider this a good proposal? (formal)"
    ]
   },
   {
    "prompt": "A close colleague agreed to something without asking the team. In private, tell your colleague you wish that had not happened; then say the same respectfully to the director, who did likewise.",
    "criteria": [
     "Uses ka and mo with the colleague",
     "Uses po, kayo and ninyo with the director",
     "Softens the criticism with sana both times"
    ],
    "model": [
     "Sana hindi ka gumawa ng sarili mong desisyon. Sana hindi po kayo gumawa ng sarili ninyong desisyon.",
     "I wish that you hadn’t made the decision on your own. (first to the colleague, then to the director)"
    ],
    "evidence": [
     "Sana hindi po kayo gumawa ng sarili ninyong desisyon.",
     "I wish that you hadn’t made the decision on your own. (formal)"
    ]
   },
   {
    "prompt": "In a formal meeting the chair asks for an answer at once. Ask the chair respectfully for time to think the proposal over.",
    "criteria": [
     "Includes po",
     "Uses ninyo or niyo for the chair",
     "Asks for time rather than refusing"
    ],
    "model": [
     "Bigyan po ninyo ako ng oras para pag-isipan ito.",
     "Give me time to think it over."
    ],
    "evidence": [
     "Dapat po nating isipin ang mga aspektong pinansiyal ng proyektong ito.",
     "We must consider the financial aspects of this project."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Higit pitumpung porsiyento: describing data and trends",
  "goal": "You can report figures, proportions and changes precisely.",
  "can": [
   "State a share: higit pitumpung porsiyento ng mga residente",
   "Say how much something changed: Lumiit ng sampung porsiyento ang kita ko.",
   "Describe the pace of a trend with mabilis na"
  ],
  "words": [
   [
    "porsiyento",
    "per cent",
    "n"
   ],
   [
    "residente",
    "resident, inhabitant",
    "n"
   ],
   [
    "pabor",
    "in favour",
    "adj"
   ],
   [
    "programa",
    "programme",
    "n"
   ],
   [
    "populasyon",
    "population",
    "n"
   ],
   [
    "bilang",
    "number",
    "n"
   ],
   [
    "miyembro",
    "member",
    "n"
   ],
   [
    "kita",
    "income",
    "n"
   ],
   [
    "kalahati",
    "half",
    "n"
   ],
   [
    "halos",
    "almost, nearly",
    "adv"
   ],
   [
    "higit",
    "more than",
    "adv"
   ],
   [
    "lumiit",
    "shrank, decreased",
    "v"
   ],
   [
    "tumaas",
    "rose, went up",
    "v"
   ],
   [
    "bumaba",
    "fell, went down",
    "v"
   ],
   [
    "lumalaki",
    "is growing",
    "v"
   ],
   [
    "merkado",
    "market",
    "n"
   ],
   [
    "manonood",
    "viewer, audience member",
    "n"
   ],
   [
    "nilisan",
    "left, deserted",
    "v"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: porsiyento, lumiit, tumaas, mabilis na lalaki",
   "summary": "The amount of change follows the verb: Lumiit ng sampung porsiyento ang kita ko. (My income has decreased ten per cent.)",
   "body": [
    "A share is **porsiyento ng** plus the whole group. **Higit** before the number means “more than”: **Higit pitumpung porsiyento ng mga residente ang pabor sa programa.** The part comes first and what is said about it follows **ang**.",
    "**Halos** (almost) makes a proportion approximate: **Halos kalahati ng mga manonood ay babae.** (Around half of the audience were female.)",
    "Verbs of change open the sentence, the amount comes next and the thing that changes takes **ang**: **Lumiit ng sampung porsiyento ang kita ko.** Without an amount, the verb is enough: **Lumiit ang populasyon ng nayong ito.** **Tumaas po ang kanilang sahod.** The opposite of **tumaas** is **bumaba**: **Bakit bumaba ang tasa ng krimen?** (Why has the crime rate decreased?)",
    "For the pace of a trend, put **mabilis na** before the verb: **Mabilis na lumalaki ang merkadong iyon.** is happening now, and **Mabilis na lalaki ang bilang ng mga miyembro.** is a forecast."
   ],
   "ex": [
    [
     "Higit pitumpung porsiyento ng mga residente ang pabor sa programa.",
     "More than 70 per cent of the inhabitants are in favour of the programme."
    ],
    [
     "Lumiit ng sampung porsiyento ang kita ko.",
     "My income has decreased ten per cent."
    ],
    [
     "Halos kalahati ng mga manonood ay babae.",
     "Around half of the audience were female."
    ],
    [
     "Lumiit ang populasyon ng nayong ito.",
     "The population of this village had decreased."
    ],
    [
     "Mabilis na lumalaki ang merkadong iyon.",
     "That market has been rapidly expanding."
    ],
    [
     "Mabilis na lalaki ang bilang ng mga miyembro.",
     "The number of members will grow quickly."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: My income has decreased ten per cent.",
     [
      "Lumiit ng sampung porsiyento ang kita ko."
     ]
    ],
    [
     "Say in Tagalog (start with Halos): Around half of the audience were female.",
     [
      "Halos kalahati ng mga manonood ay babae."
     ]
    ],
    [
     "Say in Tagalog: The population of this village had decreased.",
     [
      "Lumiit ang populasyon ng nayong ito."
     ]
    ],
    [
     "Say in Tagalog: The number of members will grow quickly.",
     [
      "Mabilis na lalaki ang bilang ng mga miyembro."
     ]
    ],
    [
     "Say in Tagalog (start with Higit): More than 70 per cent of the inhabitants are in favour of the programme.",
     [
      "Higit pitumpung porsiyento ng mga residente ang pabor sa programa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ang programa",
   "lines": [
    [
     "A",
     "Lumiit ang populasyon ng nayong ito, hindi ba?",
     "The population of this village has decreased, hasn’t it?"
    ],
    [
     "B",
     "Oo. Nilisan ng mga residente ang nayon.",
     "Yes. The inhabitants left the village."
    ],
    [
     "A",
     "Pabor ba ang mga residente sa bagong programa?",
     "Are the inhabitants in favour of the new programme?"
    ],
    [
     "B",
     "Oo. Higit pitumpung porsiyento ng mga residente ang pabor sa programa.",
     "Yes. More than 70 per cent of the inhabitants are in favour of the programme."
    ],
    [
     "A",
     "Tumaas ba ang kanilang sahod?",
     "Did their wages go up?"
    ],
    [
     "B",
     "Oo, tumaas ang kanilang sahod.",
     "Yes, their wages went up."
    ],
    [
     "A",
     "Mabuti. Mabilis na lalaki ang bilang ng mga miyembro.",
     "Good. The number of members will grow quickly."
    ]
   ],
   "qs": [
    {
     "q": "How many inhabitants support the programme?",
     "a": [
      "more than 70 per cent",
      "over 70%",
      "more than 70%",
      "70 percent"
     ]
    },
    {
     "q": "What happened to wages?",
     "a": [
      "they went up",
      "went up",
      "rose",
      "increased"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang nayon",
   "kind": "Article",
   "paras": [
    [
     "Lumiit ang populasyon ng nayong ito. Nilisan ng mga residente ang nayon dahil walang trabaho.",
     "The population of this village decreased. The inhabitants left the village because there was no work."
    ],
    [
     "Ngayon, may bagong programa ang nayon. Higit pitumpung porsiyento ng mga residente ang pabor sa programa. Halos kalahati ng mga miyembro ay babae.",
     "Now the village has a new programme. More than 70 per cent of the inhabitants are in favour of the programme. Almost half of the members are women."
    ],
    [
     "Tumaas na ang kita ng mga miyembro. Mabilis na lalaki ang bilang ng mga miyembro. Sana bumalik ang mga dating residente.",
     "The members’ income has gone up. The number of members will grow quickly. I hope the former residents come back."
    ]
   ],
   "qs": [
    {
     "q": "Why did people leave the village?",
     "a": [
      "there was no work",
      "no work",
      "no jobs"
     ]
    },
    {
     "q": "What share of the members are women?",
     "a": [
      "almost half",
      "nearly half",
      "about half"
     ]
    },
    {
     "q": "What does the writer hope?",
     "a": [
      "the former residents come back",
      "that former residents return",
      "people come back"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Lakas ng loob, matigas ang ulo: idioms of heart, mind and head",
  "goal": "You can understand and use fixed expressions built on loob, isip, ulo and bibig.",
  "can": [
   "Describe hurt feelings and courage with loob",
   "Talk about hesitating and forgetting with isip",
   "Use matigas ang ulo and nakatikom ang bibig in context"
  ],
  "words": [
   [
    "masama ang loob",
    "upset, hurt",
    "phrase"
   ],
   [
    "lakas ng loob",
    "courage",
    "phrase"
   ],
   [
    "kagandahang-loob",
    "kindness, generosity",
    "n"
   ],
   [
    "magandang-loob",
    "generous heart, kindness",
    "n"
   ],
   [
    "matigas ang ulo",
    "stubborn (literally, hard-headed)",
    "phrase"
   ],
   [
    "nawala sa isip",
    "slipped one’s mind",
    "phrase"
   ],
   [
    "nagdalawang-isip",
    "hesitated, had second thoughts",
    "v"
   ],
   [
    "nagdadalawang-isip",
    "is having second thoughts",
    "v"
   ],
   [
    "nakatikom ang bibig",
    "lips are sealed",
    "phrase"
   ],
   [
    "nagbagong-buhay",
    "turned over a new leaf",
    "v"
   ],
   [
    "kausapin",
    "talk to (someone)",
    "v"
   ],
   [
    "sumagot",
    "to answer; answered",
    "v"
   ],
   [
    "sikreto",
    "secret",
    "n"
   ]
  ],
  "grammar": {
   "title": "Fixed expressions with loob, isip, ulo and bibig",
   "summary": "Feelings are described through the inner self, loob: Masama ang loob nila. (They’re upset.)",
   "body": [
    "**Loob** literally means “inside” and names a person’s inner self. With **masama** (bad) it describes hurt feelings: **Masama ang loob nila.** (They’re upset.) The person whose feelings they are follows in the **ng** form.",
    "**Lakas ng loob** (strength of inner self) is courage. With **walang … para** it says that someone does not dare: **Walang lakas ng loob si Tom para kausapin si Mary.** (Tom didn’t have the courage to speak to Mary.)",
    "**Isip** (mind) gives several expressions. To have “two minds” is to hesitate: **Siya’y nagdalawang-isip bago sumagot.** What “gets lost from the mind” is what you lose track of: **Nawala sa isip namin ang oras.** (We lost track of time.)",
    "A hard head is stubbornness: **Alam mong matigas ang ulo ko.** A closed mouth keeps a secret: **Huwag kang mag-alala. Nakatikom ang bibig ko.** (Don’t worry. My lips are sealed.)",
    "Two more are worth knowing. **Si Tom ay nagdadalawang-isip.** (Tom is having second thoughts.) is the ongoing form of **nagdalawang-isip**, and **kagandahang-loob** is kindness you are grateful for: **Di ko makakalimutan ang inyong kagandahang-loob.**"
   ],
   "ex": [
    [
     "Masama ang loob nila.",
     "They’re upset."
    ],
    [
     "Walang lakas ng loob si Tom para kausapin si Mary.",
     "Tom didn’t have the courage to speak to Mary."
    ],
    [
     "Siya'y nagdalawang-isip bago sumagot.",
     "He hesitated before answering."
    ],
    [
     "Nawala sa isip namin ang oras.",
     "We lost track of time."
    ],
    [
     "Alam mong matigas ang ulo ko.",
     "You know that I’m very stubborn."
    ],
    [
     "Huwag kang mag-alala. Nakatikom ang bibig ko.",
     "Don’t worry. My lips are sealed."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog with loob: They’re upset.",
     [
      "Masama ang loob nila."
     ]
    ],
    [
     "Say in Tagalog (we, not including the listener): We lost track of time.",
     [
      "Nawala sa isip namin ang oras."
     ]
    ],
    [
     "Say in Tagalog: Tom didn’t have the courage to speak to Mary.",
     [
      "Walang lakas ng loob si Tom para kausapin si Mary."
     ]
    ],
    [
     "Tell a friend in Tagalog: You know that I’m very stubborn.",
     [
      "Alam mong matigas ang ulo ko."
     ]
    ],
    [
     "Say in Tagalog with bibig: My lips are sealed.",
     [
      "Nakatikom ang bibig ko."
     ]
    ],
    [
     "Say in Tagalog with nagbagong-buhay: I’ve turned over a new leaf.",
     [
      "Nagbagong-buhay na ako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Masama ang loob ni Tom",
   "lines": [
    [
     "A",
     "Parang masama ang loob ni Tom.",
     "Tom seems upset."
    ],
    [
     "B",
     "Oo. Matigas ang ulo ko kahapon.",
     "Yes. I was stubborn yesterday."
    ],
    [
     "A",
     "Bakit hindi mo siya kausapin?",
     "Why don’t you talk to him?"
    ],
    [
     "B",
     "Wala akong lakas ng loob para gawin iyon.",
     "I don’t have the courage to do that."
    ],
    [
     "A",
     "May magandang-loob si Tom. Kaya mo iyan.",
     "Tom has a generous heart. You can do it."
    ],
    [
     "B",
     "Sige. Pero sikreto ito.",
     "All right. But this is a secret."
    ],
    [
     "A",
     "Huwag kang mag-alala. Nakatikom ang bibig ko.",
     "Don’t worry. My lips are sealed."
    ]
   ],
   "qs": [
    {
     "q": "Who seems upset?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "What does B lack?",
     "a": [
      "courage",
      "the courage to talk to Tom"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Hangga’t, nang hindi, maliban na lang kung: long sentences with conditions",
  "goal": "You can set precise limits and conditions inside one long sentence.",
  "can": [
   "Say until or as long as with hangga’t",
   "Say without doing with nang hindi",
   "Add an exception or a trigger with maliban na lang kung, kung sakaling and sa oras na"
  ],
  "words": [
   [
    "hangga't",
    "as long as; until (with hindi)",
    "conj"
   ],
   [
    "nang hindi",
    "without (doing)",
    "phrase"
   ],
   [
    "maliban na lang kung",
    "unless",
    "phrase"
   ],
   [
    "kung sakaling",
    "in case",
    "phrase"
   ],
   [
    "sa oras na",
    "as soon as",
    "phrase"
   ],
   [
    "ipapaalam",
    "will let (someone) know",
    "v"
   ],
   [
    "nagpapaalam",
    "say goodbye; ask permission",
    "v"
   ],
   [
    "makapagpasiya",
    "to be able to decide",
    "v"
   ],
   [
    "inaasahan",
    "expected",
    "adj"
   ],
   [
    "tumigil",
    "to stop",
    "v"
   ],
   [
    "malalaman",
    "will know, will find out",
    "v"
   ],
   [
    "sinusubukan",
    "is trying",
    "v"
   ],
   [
    "babayaran",
    "will be paid",
    "v"
   ],
   [
    "nagmamahalan",
    "love each other",
    "v"
   ],
   [
    "kumokonsulta",
    "is consulting",
    "v"
   ]
  ],
  "grammar": {
   "title": "Limits and exceptions: hangga’t, nang hindi, maliban na lang kung",
   "summary": "Hangga’t with hindi means “until”: Huwag kang tumigil hangga't hindi ko sinasabi sa iyo. (Don’t stop until I tell you.)",
   "body": [
    "On its own **hangga't** means “as long as”: **Hangga't nagmamahalan tayo, magiging ayos lang ang lahat.** With **hindi** it means “until”, literally “as long as … not”: **Huwag kang tumigil hangga't hindi ko sinasabi sa iyo.**",
    "**Nang hindi** plus a verb means “without doing”. The subject is not repeated when it is the same person: **Umalis siya nang hindi nagpapaalam.** (She went out without saying goodbye.) It also carries a reproach: **Paano mo nagawang magsabi ng oo nang hindi kumokonsulta sa akin?** (How could you say yes without consulting me?)",
    "**Maliban na lang kung** states the one exception to a plan: **Gagawin ko iyon bukas maliban na lang kung may mangyaring hindi inaasahan.** (I’ll do that tomorrow unless something unexpected turns up.)",
    "**Kung sakaling** prepares for something that may happen: **Kung sakaling aalis ka bago mag-alas singko, sabihin mo sa akin.** **Sa oras na** names the moment that triggers the action: **Ipapaalam namin sa iyo sa oras na makapagpasiya kami kung ano ang gagawin.**"
   ],
   "ex": [
    [
     "Hangga't nagmamahalan tayo, magiging ayos lang ang lahat.",
     "As long as we love each other, we’ll be all right."
    ],
    [
     "Huwag kang tumigil hangga't hindi ko sinasabi sa iyo.",
     "Don’t stop until I tell you."
    ],
    [
     "Umalis siya nang hindi nagpapaalam.",
     "She went out without saying goodbye."
    ],
    [
     "Gagawin ko iyon bukas maliban na lang kung may mangyaring hindi inaasahan.",
     "I’ll do that tomorrow unless something unexpected turns up."
    ],
    [
     "Kung sakaling aalis ka bago mag-alas singko, sabihin mo sa akin.",
     "In case you go out before five, just let me know."
    ],
    [
     "Ipapaalam namin sa iyo sa oras na makapagpasiya kami kung ano ang gagawin.",
     "We’ll let you know as soon as we’ve decided what to do."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: She went out without saying goodbye.",
     [
      "Umalis siya nang hindi nagpapaalam."
     ]
    ],
    [
     "Tell a friend in Tagalog: Don’t stop until I tell you.",
     [
      "Huwag kang tumigil hangga't hindi ko sinasabi sa iyo."
     ]
    ],
    [
     "Say in Tagalog (use iyon): I’ll do that tomorrow unless something unexpected turns up.",
     [
      "Gagawin ko iyon bukas maliban na lang kung may mangyaring hindi inaasahan."
     ]
    ],
    [
     "Say in Tagalog (we = you and I): As long as we love each other, we’ll be all right.",
     [
      "Hangga't nagmamahalan tayo, magiging ayos lang ang lahat."
     ]
    ],
    [
     "Say in Tagalog (use iyan and babayaran): I won’t do that unless I get paid.",
     [
      "Hindi ko gagawin iyan maliban na lang kung babayaran ako."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Bago mag-alas singko",
   "lines": [
    [
     "A",
     "Aalis ka na ba?",
     "Are you leaving already?"
    ],
    [
     "B",
     "Hindi pa. Hindi ako aalis nang hindi nagpapaalam.",
     "Not yet. I won’t leave without saying goodbye."
    ],
    [
     "A",
     "Kung sakaling aalis ka bago mag-alas singko, sabihin mo sa akin.",
     "In case you go out before five, just let me know."
    ],
    [
     "B",
     "Sige. Gagawin mo ba iyon ngayon?",
     "All right. Will you do that today?"
    ],
    [
     "A",
     "Gagawin ko iyon bukas maliban na lang kung may mangyaring hindi inaasahan.",
     "I’ll do that tomorrow unless something unexpected turns up."
    ],
    [
     "B",
     "Kaya mo ba iyon?",
     "Can you do it?"
    ],
    [
     "A",
     "Hindi ko malalaman kung kaya ko hangga't hindi ko sinusubukan.",
     "I won’t know whether I can do it until I try."
    ]
   ],
   "qs": [
    {
     "q": "By what time should A be told if B leaves?",
     "a": [
      "before five",
      "five o’clock",
      "before 5"
     ]
    },
    {
     "q": "When will A do the work?",
     "a": [
      "tomorrow",
      "tomorrow, unless something unexpected happens"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Binubuo, tinatawag, ibig sabihin: defining and explaining",
  "goal": "You can define a term, say what something consists of and give examples in academic style.",
  "can": [
   "Name a term with tinatawag na",
   "Explain a meaning with ang ibig sabihin",
   "Say what something consists of with binubuo ng and give examples with gaya ng"
  ],
  "words": [
   [
    "binubuo",
    "made up, consisting",
    "v"
   ],
   [
    "tinatawag",
    "is called",
    "v"
   ],
   [
    "ibig sabihin",
    "meaning",
    "phrase"
   ],
   [
    "nanggaling",
    "came from, originated",
    "v"
   ],
   [
    "gaya ng",
    "such as, like",
    "phrase"
   ],
   [
    "halimbawa",
    "example; for example",
    "n"
   ],
   [
    "selula",
    "cell",
    "n"
   ],
   [
    "yunit",
    "unit",
    "n"
   ],
   [
    "organismo",
    "organism",
    "n"
   ],
   [
    "nabubuhay",
    "living",
    "adj"
   ],
   [
    "mikrobyo",
    "microbe, germ",
    "n"
   ],
   [
    "nakakahawang sakit",
    "infectious disease",
    "phrase"
   ],
   [
    "amag",
    "mould, fungus",
    "n"
   ],
   [
    "leon",
    "lion",
    "n"
   ],
   [
    "grupo",
    "group",
    "n"
   ],
   [
    "konsepto",
    "concept",
    "n"
   ],
   [
    "karamihan",
    "most, the majority",
    "n"
   ]
  ],
  "grammar": {
   "title": "Definitions: tinatawag na, ang ibig sabihin, binubuo ng, gaya ng",
   "summary": "Binubuo ng states what something consists of: Binubuo ng walong miyembro ang kumite. (The committee consists of eight members.)",
   "body": [
    "To introduce a term, describe the thing and add **na tinatawag na**: **Ang mga leon ang pinakamapagkaibigang pusa, na namumuhay sa malalaking grupo na tinatawag na mga pride.** (Lions are the most social cats, living in large groups called prides.)",
    "To explain a word, say where it comes from and what it means: **Ang selula ay nanggaling sa salitang Latin na cella na ang ibig sabihin ay maliit na silid.**",
    "**Binubuo ng** lists parts. In conversation and narrative it can open the sentence: **Binubuo ng walong miyembro ang kumite.** Academic prose often puts the topic first with **ay**: **lahat ng organismo ay binubuo ng isa o mahigit pang selula**.",
    "**Gaya ng** adds examples to a general statement: **Ang nakakahawang sakit ay dala ng mikrobyo, gaya ng virus, bakterya, amag, o iba pang parasito.**"
   ],
   "ex": [
    [
     "Binubuo ng walong miyembro ang kumite.",
     "The committee consists of eight members."
    ],
    [
     "Ang mga leon ang pinakamapagkaibigang pusa, na namumuhay sa malalaking grupo na tinatawag na mga pride.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Ang selula ay nanggaling sa salitang Latin na cella na ang ibig sabihin ay maliit na silid.",
     "Cell comes from the Latin word cella, which means small room."
    ],
    [
     "Ang nakakahawang sakit ay dala ng mikrobyo, gaya ng virus, bakterya, amag, o iba pang parasito.",
     "An infectious disease is one that is caused by a pathogen, such as a virus, bacterium, fungus or other parasite."
    ],
    [
     "Ang selula ang pangunahing yunit ng lahat ng bagay na nabubuhay, at lahat ng organismo ay binubuo ng isa o mahigit pang selula.",
     "The cell is the basic unit of all living things, and all organisms are composed of one or more cells."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: The committee consists of eight members.",
     [
      "Binubuo ng walong miyembro ang kumite."
     ]
    ],
    [
     "Say in Tagalog (start Ang selula ay): Cell comes from the Latin word cella, which means small room.",
     [
      "Ang selula ay nanggaling sa salitang Latin na cella na ang ibig sabihin ay maliit na silid."
     ]
    ],
    [
     "Tell a friend in Tagalog: Give examples.",
     [
      "Magbigay ka ng mga halimbawa."
     ]
    ],
    [
     "Give the two-word expression for “such as”.",
     [
      "gaya ng"
     ]
    ],
    [
     "Say politely in Tagalog: I understand the concept.",
     [
      "Naiintindihan ko po ang konsepto."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Sa klase",
   "lines": [
    [
     "A",
     "Ano po ang ibig sabihin ng selula?",
     "What does selula mean?"
    ],
    [
     "B",
     "Ang selula ay nanggaling sa salitang Latin na cella na ang ibig sabihin ay maliit na silid.",
     "Cell comes from the Latin word cella, which means small room."
    ],
    [
     "A",
     "May selula po ba ang lahat ng hayop?",
     "Do all animals have cells?"
    ],
    [
     "B",
     "Oo. Binubuo ng maraming selula ang mga hayop.",
     "Yes. Animals are made of many cells."
    ],
    [
     "A",
     "Gayon din po ba ang mga halaman?",
     "Is it the same with plants?"
    ],
    [
     "B",
     "Oo. Lahat ng organismo ay binubuo ng isa o mahigit pang selula.",
     "Yes. All organisms are composed of one or more cells."
    ],
    [
     "A",
     "Naiintindihan ko po ang konsepto.",
     "I understand the concept."
    ]
   ],
   "qs": [
    {
     "q": "What does cella mean?",
     "a": [
      "small room",
      "a small room"
     ]
    },
    {
     "q": "What are all organisms composed of?",
     "a": [
      "one or more cells",
      "cells"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang selula",
   "kind": "Article",
   "paras": [
    [
     "Ang selula ay nanggaling sa salitang Latin na cella na ang ibig sabihin ay maliit na silid.",
     "Cell comes from the Latin word cella, which means small room."
    ],
    [
     "Ang selula ang pangunahing yunit ng lahat ng bagay na nabubuhay, at lahat ng organismo ay binubuo ng isa o mahigit pang selula.",
     "The cell is the basic unit of all living things, and all organisms are composed of one or more cells."
    ],
    [
     "Binubuo ng maraming selula ang mga hayop. Kumakain sila ng mga bagay at tinutunaw ang mga iyon sa loob. Karamihan sa mga hayop ay nakakagalaw.",
     "Animals are made of many cells. They eat things and digest them inside. Most animals can move."
    ]
   ],
   "qs": [
    {
     "q": "Which language does the word come from?",
     "a": [
      "Latin"
     ]
    },
    {
     "q": "What is the basic unit of all living things?",
     "a": [
      "the cell",
      "cell",
      "cells"
     ]
    },
    {
     "q": "What can most animals do?",
     "a": [
      "move"
     ]
    }
   ]
  }
 }
]);
