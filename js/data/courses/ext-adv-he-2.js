import { advBlock } from './_adv.js';

// Hebrew (Modern) B1–C2 depth block: 5 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_HE_2 = advBlock('he', 37, [
 {
  "level": "A1",
  "title": "לא, אינני, איש לא: saying no",
  "goal": "Negate a sentence with לא and אינני, and say “no one” and “nothing” with איש לא, אף אחד לא and כלום.",
  "can": [
   "I can negate with לא: אני לא יכול לדבר אנגלית.",
   "I can say אינני חולה and אינני צריך כסף.",
   "I can say that no one did something: איש לא הגיע; לא ראיתי כלום."
  ],
  "words": [
   [
    "אינני",
    "I am not, I do not",
    "verb",
    "eineni"
   ],
   [
    "איש",
    "no one (with לא)",
    "pron",
    "ish"
   ],
   [
    "אף אחד",
    "anyone, no one (with לא)",
    "pron",
    "áf ekhád"
   ],
   [
    "כלום",
    "anything, nothing",
    "pron",
    "k'lum"
   ],
   [
    "חולה",
    "sick",
    "adj",
    "kholé"
   ],
   [
    "צעיר",
    "young",
    "adj",
    "tsa'ír"
   ],
   [
    "בטוח",
    "sure",
    "adj",
    "bat'uakh"
   ],
   [
    "כסף",
    "money",
    "n",
    "késef"
   ],
   [
    "סוכר",
    "sugar",
    "n",
    "sukar"
   ],
   [
    "אוכל",
    "food",
    "n",
    "okhel"
   ],
   [
    "רע",
    "bad",
    "adj",
    "ra"
   ],
   [
    "מת",
    "died, dead",
    "verb",
    "met"
   ]
  ],
  "grammar": {
   "title": "Saying no: לא, אינני, איש לא",
   "summary": "Hebrew puts לא before what it negates: אני לא יכול לדבר אנגלית means “I can’t speak English”.",
   "body": [
    "Put **לא** before the word you negate. **הוא לא צעיר** (“He isn’t young”), **אתה לא פה** (“You’re not here”), **אני לא יכול לדבר אנגלית** (“I can’t speak English”). In the past it works the same way: **לא ראיתי כלום** (“I saw nothing”) and **לא ידעתי כלום** (“I didn’t know anything”) use **כלום** after the negative verb.",
    "The word **אינני** says “I am not” or “I do not” in one word, with no separate אני: **אינני חולה** (“I’m not sick”), **אינני בטוח לגבי זה** (“I’m not sure about it”), **אינני צריך כסף** (“I don’t need money”). The corpus glosses אינני and אני לא in the same way, as in **אני לא יודע מה קרה לך** (“I don’t know what happened to you”).",
    "For “no one” put **איש לא** or **אף אחד לא** before the verb: **איש לא הגיע** (“No one came”), **איש לא מאמין לתום** (“Nobody believes Tom”), **אף אחד לא מת** (“Nobody dies”). “There is no …” is **אין**: **אין פה סוכר** (“There is no sugar here”), **אין לי חברים** (“I have no friends”)."
   ],
   "ex": [
    [
     "אני לא יכול לדבר אנגלית.",
     "ani lo yakhol ledaber anglit. — I can't speak English."
    ],
    [
     "אינני חולה.",
     "eineni khole. — I'm not sick."
    ],
    [
     "איש לא הגיע.",
     "ish lo higi’a. — No one came."
    ],
    [
     "אף אחד לא מת.",
     "af ekhad lo met. — Nobody dies."
    ],
    [
     "לא ראיתי כלום.",
     "lo ra’iti klum. — I didn't see a thing."
    ],
    [
     "אינני צריך כסף.",
     "eineni tsarikh kesef. — I don't need money."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: I can’t speak English.",
     [
      "אני לא יכול לדבר אנגלית."
     ]
    ],
    [
     "Say in Hebrew: I’m not sick.",
     [
      "אינני חולה."
     ]
    ],
    [
     "Say in Hebrew: No one came.",
     [
      "איש לא הגיע."
     ]
    ],
    [
     "Say in Hebrew: I saw nothing.",
     [
      "לא ראיתי כלום."
     ]
    ],
    [
     "Say in Hebrew: I don’t need money.",
     [
      "אינני צריך כסף."
     ]
    ],
    [
     "Say in Hebrew: I have no friends.",
     [
      "אין לי חברים."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "איש לא",
   "lines": [
    [
     "A",
     "מי עשה את זה?",
     "mi asa et ze? — Who did it?"
    ],
    [
     "B",
     "אני לא עשיתי כלום!",
     "ani lo asiti klum! — I didn't do anything!"
    ],
    [
     "A",
     "איש לא מאמין לתום.",
     "ish lo ma’amin le-Tom. — Nobody believes Tom."
    ],
    [
     "B",
     "לא ידעתי כלום.",
     "lo yada’ti klum. — I didn't know anything."
    ],
    [
     "A",
     "אינני בטוח לגבי זה.",
     "eineni batu’akh legabei ze. — I'm not sure about it."
    ],
    [
     "B",
     "אין לי חברים.",
     "ein li khaverim. — I have no friends."
    ],
    [
     "A",
     "אין דבר.",
     "ein davar. — Never mind."
    ],
    [
     "B",
     "לא רע.",
     "lo ra. — It's not bad."
    ]
   ],
   "qs": [
    {
     "q": "What does B say he did?",
     "a": [
      "nothing"
     ]
    },
    {
     "q": "What does A say nobody does?",
     "a": [
      "believe tom"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short negative sentences in Hebrew: say that you are not sick, that you cannot speak English, that you saw nothing and that no one came. Use אינני at least once and איש לא or אף אחד לא once.",
   "sub": "Each sentence is negative: לא before the word negated, אינני once, and איש לא or אף אחד לא for “no one”.",
   "use": [
    "אינני",
    "איש",
    "כלום"
   ],
   "model": [
    "אינני חולה. אני לא יכול לדבר אנגלית. אין לי כסף איתי. לא ראיתי כלום. איש לא מאמין לתום.",
    "Every sentence is negative, using אינני, לא, אין and איש לא."
   ]
  }
 },
 {
  "level": "A2",
  "title": "תמיד, בדרך כלל, לעתים קרובות: habits",
  "goal": "Say how often you do things with תמיד, בדרך כלל, לעתים קרובות, לפעמים and כל יום.",
  "can": [
   "I can say what I always do: אני תמיד מנסה.",
   "I can say what I usually or often do: בדרך כלל אני הולך ברגל; אני רואה אותו לעתים קרובות.",
   "I can say what I do every day, week or evening with כל."
  ],
  "words": [
   [
    "תמיד",
    "always",
    "adv",
    "tamíd"
   ],
   [
    "בדרך כלל",
    "usually",
    "adv",
    "bederekh klal"
   ],
   [
    "לעתים קרובות",
    "often",
    "adv",
    "le’itim krovot"
   ],
   [
    "לפעמים",
    "sometimes",
    "adv",
    "lif'amím"
   ],
   [
    "כל יום",
    "every day",
    "phrase",
    "kol yom"
   ],
   [
    "כל שבוע",
    "every week",
    "phrase",
    "kol shavua"
   ],
   [
    "כל ערב",
    "every evening",
    "phrase",
    "kol erev"
   ],
   [
    "ברגל",
    "on foot",
    "adv",
    "baregel"
   ],
   [
    "מנסה",
    "tries",
    "verb",
    "menase"
   ],
   [
    "עסוק",
    "busy",
    "adj",
    "asúk"
   ],
   [
    "בוכה",
    "cries",
    "verb",
    "boke"
   ],
   [
    "צודק",
    "right",
    "adj",
    "tsodek"
   ],
   [
    "בחוץ",
    "outside",
    "adv",
    "bakhúts"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: תמיד, בדרך כלל, לעתים קרובות",
   "summary": "אני תמיד מנסה means “I always try”, and בדרך כלל אני הולך ברגל means “I usually walk”.",
   "body": [
    "**תמיד** (“always”) can stand before or after what it describes: **אני תמיד מנסה** (“I always try”), **תום תמיד עסוק** (“Tom is always busy”), **הוא תמיד עובד קשה** (“He always works hard”), and with the adverb last, **תום צודק תמיד** (“Tom is always right”).",
    "**בדרך כלל** (“usually”) opens the sentence: **בדרך כלל אני הולך ברגל** (“I usually walk”), **בדרך כלל אני אוכל בחוץ** (“I usually eat outside”). **לעתים קרובות** (“often”) is placed at the end: **אני רואה אותו לעתים קרובות** (“I often see him”), **תום בוכה לעתים קרובות** (“Tom often cries”). **לפעמים** (“sometimes”) opens: **לפעמים זה קורה** (“Sometimes it happens”).",
    "Add **כל** to a time word for “every”: **אתה לומד כל יום?** (“Do you study every day?”), **אני עושה זאת כל שבוע** (“I do that every week”), **אני בבית כל ערב** (“I am at home every evening”)."
   ],
   "ex": [
    [
     "אני תמיד מנסה.",
     "ani tamid menase. — I always try."
    ],
    [
     "תום צודק תמיד.",
     "Tom tsodek tamid. — Tom is always right."
    ],
    [
     "בדרך כלל אני הולך ברגל.",
     "bederekh klal ani holekh baregel. — I usually walk."
    ],
    [
     "אני רואה אותו לעתים קרובות.",
     "ani ro’e oto le’itim krovot. — I often see him."
    ],
    [
     "לפעמים זה קורה.",
     "lif’amim ze kore. — Sometimes it happens."
    ],
    [
     "אני עושה זאת כל שבוע.",
     "ani oseh zot kol shavua. — I do that every week."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: I always try.",
     [
      "אני תמיד מנסה."
     ]
    ],
    [
     "Say in Hebrew: I usually walk.",
     [
      "בדרך כלל אני הולך ברגל."
     ]
    ],
    [
     "Say in Hebrew: I often see him.",
     [
      "אני רואה אותו לעתים קרובות."
     ]
    ],
    [
     "Say in Hebrew: Sometimes it happens.",
     [
      "לפעמים זה קורה."
     ]
    ],
    [
     "Say in Hebrew: Do you study every day?",
     [
      "אתה לומד כל יום?"
     ]
    ],
    [
     "Say in Hebrew: I am at home every evening.",
     [
      "אני בבית כל ערב."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "כל יום",
   "lines": [
    [
     "A",
     "אתה לומד כל יום?",
     "ata lomed kol yom? — Do you study every day?"
    ],
    [
     "B",
     "אני תמיד מנסה.",
     "ani tamid menase. — I always try."
    ],
    [
     "A",
     "תום תמיד עסוק.",
     "Tom tamid asuk. — Tom is always busy."
    ],
    [
     "B",
     "אני רואה אותו לעתים קרובות.",
     "ani ro’e oto le’itim krovot. — I often see him."
    ],
    [
     "A",
     "בדרך כלל אני הולך ברגל.",
     "bederekh klal ani holekh baregel. — I usually walk."
    ],
    [
     "B",
     "אני בבית כל ערב.",
     "ani babayit kol erev. — I am at home every evening."
    ],
    [
     "A",
     "אני עושה זאת כל שבוע.",
     "ani oseh zot kol shavua. — I do that every week."
    ],
    [
     "B",
     "לפעמים זה קורה.",
     "lif’amim ze kore. — Sometimes it happens."
    ]
   ],
   "qs": [
    {
     "q": "How often does B try?",
     "a": [
      "always"
     ]
    },
    {
     "q": "Who is always busy?",
     "a": [
      "tom"
     ]
    }
   ]
  },
  "text": {
   "title": "בדרך כלל",
   "kind": "Story",
   "paras": [
    [
     "בדרך כלל אני הולך ברגל. אני רואה אותו לעתים קרובות.",
     "bederekh klal ani holekh baregel. ani ro’e oto le’itim krovot. — I usually walk. I often see him."
    ],
    [
     "הוא תמיד עובד קשה. תום תמיד עסוק.",
     "hu tamid oved kashe. Tom tamid asuk. — He always works hard. Tom is always busy."
    ],
    [
     "אני עושה זאת כל שבוע. אני בבית כל ערב.",
     "ani oseh zot kol shavua. ani babayit kol erev. — I do that every week. I am at home every evening."
    ]
   ],
   "qs": [
    {
     "q": "How does the speaker usually travel?",
     "a": [
      "on foot",
      "walks"
     ]
    },
    {
     "q": "When is the speaker at home?",
     "a": [
      "every evening"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five sentences in Hebrew about your habits. Say what you always do, what you usually do, what you often see and what you do every week or evening. Use תמיד, בדרך כלל and one כל phrase.",
   "sub": "One sentence each with תמיד, בדרך כלל, לעתים קרובות and a כל phrase.",
   "use": [
    "תמיד",
    "בדרך כלל",
    "כל שבוע"
   ],
   "model": [
    "בדרך כלל אני הולך ברגל. אני תמיד מנסה. אני רואה אותו לעתים קרובות. אני בבית כל ערב. אני עושה זאת כל שבוע.",
    "Each habit is marked with an adverb of frequency or a כל phrase."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal and informal register: האם questions",
  "goal": "Ask yes/no questions in the formal way with האם and in the informal way with intonation alone, and tell the two apart.",
  "can": [
   "I can ask a formal question: האם זה שלך?",
   "I can ask the same question informally: זה שלך?",
   "I can pair formal and informal versions of the same question."
  ],
  "words": [
   [
    "מתנגד",
    "objects",
    "adj",
    "mitnaged"
   ],
   [
    "קשה",
    "difficult",
    "adj",
    "kashé"
   ],
   [
    "מדי",
    "too",
    "adv",
    "midéi"
   ],
   [
    "באמת",
    "really",
    "adv",
    "be'emét"
   ],
   [
    "למכירה",
    "for sale",
    "phrase",
    "limkhirá"
   ],
   [
    "מישהו",
    "someone, anyone",
    "pron",
    "míshehu"
   ],
   [
    "כאן",
    "here",
    "adv",
    "kán"
   ],
   [
    "מדבר",
    "speaks",
    "verb",
    "medaber"
   ],
   [
    "חברים",
    "friends",
    "n",
    "khaverim"
   ],
   [
    "לומד",
    "studies",
    "verb",
    "lomed"
   ]
  ],
  "grammar": {
   "title": "Register: formal האם and plain intonation",
   "summary": "האם זה שלך? and זה שלך? both mean “Is it yours?”, the first formal and the second plain.",
   "body": [
    "A yes/no question can be asked with rising intonation alone: **זה שלך?** (“Is it yours?”), **אתה לומד אנגלית?** (“Are you studying English?”), **זה קשה מדי?** (“Is that too difficult?”). The same questions with **האם** in front are the formal choice: **האם זה שלך?**, **האם אתה לומד אנגלית?**, **האם זה קשה מדי?**.",
    "The corpus pairs show that only האם is added; nothing else changes: **האם אתה מתנגד?** and **אתה מתנגד?** both mean “Do you object?”, **האם הם באמת חברים?** and **הם באמת חברים?** both mean “Are they really friends?”, **האם זה למכירה?** and **זה למכירה?** both mean “Is that for sale?”.",
    "Hebrew has no polite or familiar word for “you”; the documented feature is “no politeness distinction” in pronouns. Register therefore shows in small words like האם. Use האם in formal questions and drop it when talking casually: **האם מישהו כאן מדבר אנגלית?** and **מישהו כאן מדבר אנגלית?** (“Does anyone here speak English?”)."
   ],
   "ex": [
    [
     "האם זה שלך?",
     "ha’im ze shelkha? — Is it yours?"
    ],
    [
     "זה שלך?",
     "ze shelkha? — Is it yours?"
    ],
    [
     "האם אתה מתנגד?",
     "ha’im ata mitnaged? — Do you object?"
    ],
    [
     "אתה מתנגד?",
     "ata mitnaged? — Do you object?"
    ],
    [
     "האם זה למכירה?",
     "ha’im ze lemekhira? — Is that for sale?"
    ],
    [
     "זה למכירה?",
     "ze lemekhira? — Is that for sale?"
    ]
   ],
   "drills": [
    [
     "Say in Hebrew, formally: Is it yours?",
     [
      "האם זה שלך?"
     ]
    ],
    [
     "Say in Hebrew, informally: Is it yours?",
     [
      "זה שלך?"
     ]
    ],
    [
     "Say in Hebrew, formally: Do you object?",
     [
      "האם אתה מתנגד?"
     ]
    ],
    [
     "Say in Hebrew, informally: Do you object?",
     [
      "אתה מתנגד?"
     ]
    ],
    [
     "Say in Hebrew, formally: Is that for sale?",
     [
      "האם זה למכירה?"
     ]
    ],
    [
     "Say in Hebrew, informally: Are they really friends?",
     [
      "הם באמת חברים?"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "האם או לא?",
   "lines": [
    [
     "A",
     "האם מישהו כאן מדבר אנגלית?",
     "ha’im mishehu kan medaber anglit? — Does anyone here speak English?"
    ],
    [
     "B",
     "מישהו כאן מדבר אנגלית?",
     "mishehu kan medaber anglit? — Does anyone here speak English?"
    ],
    [
     "A",
     "האם זה שלך?",
     "ha’im ze shelkha? — Is it yours?"
    ],
    [
     "B",
     "זה שלך?",
     "ze shelkha? — Is it yours?"
    ],
    [
     "A",
     "האם אתה מתנגד?",
     "ha’im ata mitnaged? — Do you object?"
    ],
    [
     "B",
     "אתה מתנגד?",
     "ata mitnaged? — Do you object?"
    ],
    [
     "A",
     "האם זה קשה מדי?",
     "ha’im ze kashe midai? — Is that too difficult?"
    ],
    [
     "B",
     "זה קשה מדי?",
     "ze kashe midai? — Is it too difficult?"
    ]
   ],
   "qs": [
    {
     "q": "Which speaker uses the formal marker האם?",
     "a": [
      "a"
     ]
    },
    {
     "q": "What does B do with each question?",
     "a": [
      "repeats it without האם",
      "asks it informally"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are reading questions from an official questionnaire and want to ask whether someone objects. Use the formal marker.",
    "criteria": [
     "Starts the question with האם",
     "Uses אתה with מתנגד",
     "Phrases it as a question"
    ],
    "model": [
     "האם אתה מתנגד?",
     "ha’im ata mitnaged? — Do you object?"
    ],
    "evidence": [
     "האם אתה לומד אנגלית?",
     "ha’im ata lomed anglit? — Are you studying English?"
    ]
   },
   {
    "prompt": "A friend holds a bag and you want to ask casually whether it is theirs. Use only intonation.",
    "criteria": [
     "Does not use האם",
     "Uses זה and שלך",
     "Phrases it as a question"
    ],
    "model": [
     "זה שלך?",
     "ze shelkha? — Is it yours?"
    ],
    "evidence": [
     "האם זה שלך?",
     "ha’im ze shelkha? — Is it yours?"
    ]
   },
   {
    "prompt": "You are asking a formal question to a colleague at an official meeting: is something for sale? Use the formal marker.",
    "criteria": [
     "Starts the question with האם",
     "Uses למכירה",
     "Phrases it as a question"
    ],
    "model": [
     "האם זה למכירה?",
     "ha’im ze lemekhira? — Is that for sale?"
    ],
    "evidence": [
     "האם זה שלך?",
     "ha’im ze shelkha? — Is it yours?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Polite register: בבקשה, אנא, אפשר, תוכל",
  "goal": "Make requests polite with בבקשה and אנא, and ask permission or help with אפשר and תוכל.",
  "can": [
   "I can soften a request: תן לי קפה בבקשה.",
   "I can ask permission: אפשר לעזור לך? אפשר לקבל משהו לאכול?",
   "I can ask for repetition: תוכל לחזור על זה, בבקשה?"
  ],
  "words": [
   [
    "אנא",
    "please",
    "particle",
    "ana"
   ],
   [
    "אפשר",
    "may, can",
    "adv",
    "ifshér"
   ],
   [
    "תוכל",
    "can you",
    "verb",
    "tukhal"
   ],
   [
    "מוכן",
    "ready, willing",
    "adj",
    "muˈꭓan"
   ],
   [
    "חזק",
    "loud, strong",
    "adv",
    "khazak"
   ],
   [
    "סליחה",
    "excuse me",
    "phrase",
    "slikhá"
   ],
   [
    "לקבל",
    "to receive",
    "verb",
    "lekabel"
   ],
   [
    "לאכול",
    "to eat",
    "verb",
    "le’ekhol"
   ],
   [
    "לכאן",
    "this way",
    "adv",
    "lekhan"
   ]
  ],
  "grammar": {
   "title": "Register: polite requests with בבקשה and אפשר",
   "summary": "תן לי קפה בבקשה means “Give me a coffee, please”, a polite version of the plain request.",
   "body": [
    "A plain request is just the imperative: **תן לנו לצאת.** (“Let us out.”). Adding **בבקשה** makes it polite, at the end or the start: **תן לי קפה בבקשה.** (“Give me a coffee, please.”), **בבקשה, תגיד לי.** (“Please, tell me.”), **תעשה את זה שוב בבקשה.** (“Please do that again.”). **אנא** also means “please” at the start: **אנא, עשה זאת.** (“Please do that.”), **אנא תעשה את זה עוד פעם.** (“Please do that again.”).",
    "Ask for permission or offer help with **אפשר** plus an infinitive: **אפשר לעזור לך?** (“Can I help you?”), **אפשר לקבל משהו לאכול?** (“Can I have something to eat?”), **אפשר לדבר איתך, תום?** (“Could I talk to you, Tom?”). To ask someone else, use **תוכל** or **אתה מוכן** with בבקשה: **תוכל לחזור על זה, בבקשה?** (“Could you please repeat that?”), **אתה מוכן לדבר יותר חזק בבקשה?** (“Can you speak louder, please?”).",
    "Politeness also lives in short words: **מי זה, סליחה?** (“Who is this, please?”), **תודה לכם!** (“Thank you!”), **לכאן בבקשה, תום.** (“This way please, Tom.”). Hebrew has no polite pronoun for “you” (documented: no politeness distinction in pronouns), so these words and question forms carry the register."
   ],
   "ex": [
    [
     "תן לנו לצאת.",
     "ten lanu latset. — Let us out."
    ],
    [
     "תן לי קפה בבקשה.",
     "ten li kafe bevakasha. — Give me a coffee, please."
    ],
    [
     "אנא, עשה זאת.",
     "ana, ase zot. — Please do that."
    ],
    [
     "אפשר לעזור לך?",
     "efshar la’azor lekha? — Can I help you?"
    ],
    [
     "תוכל לחזור על זה, בבקשה?",
     "tukhal lakhzor al ze, bevakasha? — Could you please repeat that?"
    ],
    [
     "אתה מוכן לדבר יותר חזק בבקשה?",
     "ata mukhan ledaber yoter khazak bevakasha? — Can you speak louder, please?"
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: Give me a coffee, please.",
     [
      "תן לי קפה בבקשה."
     ]
    ],
    [
     "Say in Hebrew: Please do that.",
     [
      "אנא, עשה זאת."
     ]
    ],
    [
     "Say in Hebrew: Can I help you?",
     [
      "אפשר לעזור לך?"
     ]
    ],
    [
     "Say in Hebrew: Can I have something to eat?",
     [
      "אפשר לקבל משהו לאכול?"
     ]
    ],
    [
     "Say in Hebrew: Could you please repeat that?",
     [
      "תוכל לחזור על זה, בבקשה?"
     ]
    ],
    [
     "Say in Hebrew: Can you speak louder, please?",
     [
      "אתה מוכן לדבר יותר חזק בבקשה?"
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "בבקשה",
   "lines": [
    [
     "A",
     "אפשר לעזור לך?",
     "efshar la’azor lekha? — Can I help you?"
    ],
    [
     "B",
     "אפשר לקבל משהו לאכול?",
     "efshar lekabel mashehu le’ekhol? — Can I have something to eat?"
    ],
    [
     "A",
     "לכאן בבקשה, תום.",
     "lekhan bevakasha, Tom. — This way please, Tom."
    ],
    [
     "B",
     "תן לי קפה בבקשה.",
     "ten li kafe bevakasha. — Give me a coffee, please."
    ],
    [
     "A",
     "בבקשה, תגיד לי.",
     "bevakasha, tagid li. — Please, tell me."
    ],
    [
     "B",
     "תוכל לחזור על זה, בבקשה?",
     "tukhal lakhzor al ze, bevakasha? — Could you please repeat that?"
    ],
    [
     "A",
     "אתה מוכן לדבר יותר חזק בבקשה?",
     "ata mukhan ledaber yoter khazak bevakasha? — Can you speak louder, please?"
    ],
    [
     "B",
     "תודה לכם!",
     "toda lakhem! — Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does B ask for?",
     "a": [
      "something to eat",
      "coffee"
     ]
    },
    {
     "q": "What does B say at the end?",
     "a": [
      "thank you"
     ]
    }
   ]
  },
  "text": {
   "title": "אנא",
   "kind": "Story",
   "paras": [
    [
     "אפשר לעזור לך? אפשר לקבל משהו לאכול?",
     "efshar la’azor lekha? efshar lekabel mashehu le’ekhol? — Can I help you? Can I have something to eat?"
    ],
    [
     "אנא, עשה זאת. תעשה את זה שוב בבקשה.",
     "ana, ase zot. ta’ase et ze shuv bevakasha. — Please do that. Please do that again."
    ],
    [
     "מי זה, סליחה? תודה לכם!",
     "mi ze, slikha? toda lakhem! — Who is this, please? Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What does the first paragraph offer?",
     "a": [
      "help"
     ]
    },
    {
     "q": "Which words mean please in the second paragraph?",
     "a": [
      "ana, bevakasha",
      "אנא, בבקשה"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are in a café and want to order a coffee from the waiter. Ask politely.",
    "criteria": [
     "Uses בבקשה",
     "Says קפה",
     "Does not give a bare order"
    ],
    "model": [
     "תן לי קפה בבקשה.",
     "ten li kafe bevakasha. — Give me a coffee, please."
    ],
    "evidence": [
     "תן לי קפה בבקשה.",
     "ten li kafe bevakasha. — Give me a coffee, please."
    ]
   },
   {
    "prompt": "You did not hear what a stranger said and want to ask them politely to repeat it.",
    "criteria": [
     "Uses תוכל with an infinitive",
     "Uses בבקשה",
     "Phrases it as a question"
    ],
    "model": [
     "תוכל לחזור על זה, בבקשה?",
     "tukhal lakhzor al ze, bevakasha? — Could you please repeat that?"
    ],
    "evidence": [
     "תוכל לחזור על זה, בבקשה?",
     "tukhal lakhzor al ze, bevakasha? — Could you please repeat that?"
    ]
   },
   {
    "prompt": "You are in a meeting and cannot hear a colleague. Ask politely for louder speech.",
    "criteria": [
     "Uses אתה מוכן",
     "Includes יותר חזק",
     "Ends with בבקשה"
    ],
    "model": [
     "אתה מוכן לדבר יותר חזק בבקשה?",
     "ata mukhan ledaber yoter khazak bevakasha? — Can you speak louder, please?"
    ],
    "evidence": [
     "אתה מוכן לדבר יותר חזק בבקשה?",
     "ata mukhan ledaber yoter khazak bevakasha? — Can you speak louder, please?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "בנוסף ל-, חוץ מ-, בניגוד ל-: adding and contrasting",
  "goal": "Add, exclude, contrast and give causes with בנוסף ל-, חוץ מ-, בניגוד ל- and כתוצאה מ-.",
  "can": [
   "I can add information: בנוסף לאנגלית הוא מדבר צרפתית.",
   "I can contrast: בניגוד לך, אני מסוגל לזהות את הטעויות שלי.",
   "I can give a result: הוא איחר כתוצאה מהתאונה."
  ],
  "words": [
   [
    "חוץ מ-",
    "apart from, besides",
    "prep",
    "khuts mi-"
   ],
   [
    "בניגוד ל-",
    "in contrast with",
    "prep",
    "benigud le-"
   ],
   [
    "כתוצאה",
    "as a result",
    "n",
    "ketotsa’a"
   ],
   [
    "תאונה",
    "accident",
    "n",
    "t'uná"
   ],
   [
    "בחינה",
    "examination",
    "n",
    "b'khiná"
   ],
   [
    "נכשל",
    "failed",
    "verb",
    "nikhshál"
   ],
   [
    "סופר",
    "writer",
    "n",
    "sofer"
   ],
   [
    "מפורסם",
    "famous",
    "adj",
    "mefursam"
   ],
   [
    "טעויות",
    "mistakes",
    "n",
    "ta’uyot"
   ],
   [
    "איחר",
    "was late",
    "verb",
    "ikhér"
   ],
   [
    "לרקוד",
    "to dance",
    "verb",
    "lirkod"
   ]
  ],
  "grammar": {
   "title": "Adding, excluding and contrasting",
   "summary": "בנוסף לאנגלית הוא מדבר צרפתית means “In addition to English, he can speak French”.",
   "body": [
    "Use **בנוסף ל-** with a noun to add something: **בנוסף לאנגלית הוא מדבר צרפתית.** (“In addition to English, he can speak French.”), **בנוסף לסינית, דודתי מדברת אנגלית.** (“In addition to Chinese, my aunt can speak English.”). To add a whole point, use **בנוסף לכך**: **בנוסף לכך, הוא נכשל בבחינה.** (“In addition to that, he failed the examination.”). With a verbal noun: **בנוסף להיותו רופא, הוא היה גם סופר מפורסם.** (“In addition to being a doctor, he was a very famous novelist.”).",
    "**חוץ מ-** is used the same way: **חוץ מאנגלית הוא מכיר גם גרמנית וצרפתית.** (“In addition to English, he knows German and French.”). The form **חוץ מזה** introduces a further point: **חוץ מזה אינני יודע לרקוד.** (“Furthermore, I don’t know how to dance.”).",
    "**בניגוד ל-** marks contrast, with the person as a suffix: **בניגוד לך, אני מסוגל לזהות את הטעויות שלי.** (“In contrast with you, I am able to recognize my mistakes.”). **כתוצאה מ-** gives the cause of something: **הוא איחר כתוצאה מהתאונה.** (“He was late as a result of the accident.”)."
   ],
   "ex": [
    [
     "בנוסף לאנגלית הוא מדבר צרפתית.",
     "benosaf le’anglit hu medaber tsarfatit. — In addition to English, he can speak French."
    ],
    [
     "בנוסף לכך, הוא נכשל בבחינה.",
     "benosaf lekhakh, hu nikhshal babekhina. — In addition to that, he failed the examination."
    ],
    [
     "חוץ מאנגלית הוא מכיר גם גרמנית וצרפתית.",
     "khuts me’anglit hu makir gam germanit vetsarfatit. — In addition to English, he knows German and French."
    ],
    [
     "חוץ מזה אינני יודע לרקוד.",
     "khuts mize eineni yode’a lirkod. — Furthermore, I don't know how to dance."
    ],
    [
     "בניגוד לך, אני מסוגל לזהות את הטעויות שלי.",
     "benigud lekha, ani mesugal lezahot et hata’uyot sheli. — In contrast with you, I am able to recognize my mistakes."
    ],
    [
     "הוא איחר כתוצאה מהתאונה.",
     "hu ikher ketotsa’a mehate’una. — He was late as a result of the accident."
    ]
   ],
   "drills": [
    [
     "Say in Hebrew: In addition to English, he can speak French.",
     [
      "בנוסף לאנגלית הוא מדבר צרפתית."
     ]
    ],
    [
     "Say in Hebrew: In addition to that, he failed the examination.",
     [
      "בנוסף לכך, הוא נכשל בבחינה."
     ]
    ],
    [
     "Say in Hebrew: Furthermore, I don’t know how to dance.",
     [
      "חוץ מזה אינני יודע לרקוד."
     ]
    ],
    [
     "Say in Hebrew: In contrast with you, I am able to recognize my mistakes.",
     [
      "בניגוד לך, אני מסוגל לזהות את הטעויות שלי."
     ]
    ],
    [
     "Say in Hebrew: He was late as a result of the accident.",
     [
      "הוא איחר כתוצאה מהתאונה."
     ]
    ],
    [
     "Say in Hebrew: In addition to being a doctor, he was a very famous novelist.",
     [
      "בנוסף להיותו רופא, הוא היה גם סופר מפורסם."
     ]
    ]
   ],
   "mistake": null
  },
  "dialogue": {
   "title": "בנוסף לכך",
   "lines": [
    [
     "A",
     "הוא איחר כתוצאה מהתאונה.",
     "hu ikher ketotsa’a mehate’una. — He was late as a result of the accident."
    ],
    [
     "B",
     "בנוסף לכך, הוא נכשל בבחינה.",
     "benosaf lekhakh, hu nikhshal babekhina. — In addition to that, he failed the examination."
    ],
    [
     "A",
     "בנוסף לאנגלית הוא מדבר צרפתית.",
     "benosaf le’anglit hu medaber tsarfatit. — In addition to English, he can speak French."
    ],
    [
     "B",
     "חוץ מאנגלית הוא מכיר גם גרמנית וצרפתית.",
     "khuts me’anglit hu makir gam germanit vetsarfatit. — In addition to English, he knows German and French."
    ],
    [
     "A",
     "בנוסף להיותו רופא, הוא היה גם סופר מפורסם.",
     "benosaf lehiyoto rofe, hu haya gam sofer mefursam. — In addition to being a doctor, he was a very famous novelist."
    ],
    [
     "B",
     "בניגוד לך, אני מסוגל לזהות את הטעויות שלי.",
     "benigud lekha, ani mesugal lezahot et hata’uyot sheli. — In contrast with you, I am able to recognize my mistakes."
    ],
    [
     "A",
     "חוץ מזה אינני יודע לרקוד.",
     "khuts mize eineni yode’a lirkod. — Furthermore, I don't know how to dance."
    ],
    [
     "B",
     "בנוסף לסינית, דודתי מדברת אנגלית.",
     "benosaf lesinit, dodati medaberet anglit. — In addition to Chinese, my aunt can speak English."
    ]
   ],
   "qs": [
    {
     "q": "Why was he late?",
     "a": [
      "the accident"
     ]
    },
    {
     "q": "What else did he fail?",
     "a": [
      "the examination"
     ]
    }
   ]
  },
  "text": {
   "title": "חוץ מזה",
   "kind": "Story",
   "paras": [
    [
     "הוא איחר כתוצאה מהתאונה. בנוסף לכך, הוא נכשל בבחינה.",
     "hu ikher ketotsa’a mehate’una. benosaf lekhakh, hu nikhshal babekhina. — He was late as a result of the accident. In addition to that, he failed the examination."
    ],
    [
     "בנוסף לאנגלית הוא מדבר צרפתית. חוץ מאנגלית הוא מכיר גם גרמנית וצרפתית.",
     "benosaf le’anglit hu medaber tsarfatit. khuts me’anglit hu makir gam germanit vetsarfatit. — In addition to English, he can speak French. In addition to English, he knows German and French."
    ],
    [
     "בנוסף להיותו רופא, הוא היה גם סופר מפורסם. בניגוד לך, אני מסוגל לזהות את הטעויות שלי.",
     "benosaf lehiyoto rofe, hu haya gam sofer mefursam. benigud lekha, ani mesugal lezahot et hata’uyot sheli. — In addition to being a doctor, he was a very famous novelist. In contrast with you, I am able to recognize my mistakes."
    ]
   ],
   "qs": [
    {
     "q": "Which languages does he know besides English?",
     "a": [
      "german and french",
      "french and german"
     ]
    },
    {
     "q": "What was he as well as a doctor?",
     "a": [
      "a novelist",
      "a writer"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a paragraph of 120–150 words in Hebrew about one person’s day and abilities. Give a cause with כתוצאה מ-, add a point with בנוסף ל-, add another with חוץ מ-, and end with a contrast using בניגוד ל-.",
   "sub": "Uses כתוצאה מ-, בנוסף ל-, חוץ מ- and בניגוד ל- once each in correct form.",
   "use": [
    "כתוצאה",
    "בניגוד ל-"
   ],
   "model": [
    "מרי היא מתרגמת, ואתמול עבר עליה יום ארוך במיוחד. היא יצאה מהבית מוקדם, אך כתוצאה מהתאונה שהייתה בכביש הראשי היא איחרה כמעט בשעה לפגישה חשובה. הלקוחות כבר היו חסרי סבלנות, אבל היא ביקשה סליחה, ישבה לידם ומיד התחילה לעבוד. במשך שלוש שעות תרגמה את השיחה מאנגלית לעברית ובחזרה, כמעט בלי לעצור. בנוסף לאנגלית היא מדברת צרפתית וספרדית, ולכן ביקשו ממנה להישאר גם אחר הצהריים כדי לתרגם כמה מכתבים. בערב חזרה הביתה עייפה, ובכל זאת בישלה ארוחה לכל המשפחה. חוץ מזה היא יודעת לנגן בפסנתר, וגם אתמול היא ניגנה חצי שעה לפני השינה. אבל מה שמרשים אותי יותר מכול הוא לא הכישרון שלה, אלא היחס שלה לטעויות. כשהיא טועה, היא אומרת זאת מיד, מתקנת וממשיכה הלאה. בניגוד לי, היא מסוגלת לזהות את הטעויות שלה ואפילו לצחוק עליהן.",
    "Cause, addition, further point and contrast each have their own marker."
   ]
  }
 }
]);
