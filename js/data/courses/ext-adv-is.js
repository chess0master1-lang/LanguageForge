import { advBlock } from './_adv.js';

// Icelandic B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_IS = advBlock('is', 28, [
 {
  "level": "B1",
  "title": "Ef þú vilt…: real conditions",
  "goal": "Set out real, open conditions with ef and ask whether someone minds if you do something.",
  "can": [
   "Make a real condition with ef + the ordinary present: Engar áhyggjur ef þú getur það ekki",
   "Put the main verb before its subject after an ef clause: Ef þú vilt taka, verðurðu fyrst að læra að gefa",
   "Ask permission with Er þér sama ef …? and use short forms such as ef svo er"
  ],
  "words": [
   [
    "engar",
    "no (feminine plural)",
    "pron"
   ],
   [
    "áhyggjur",
    "worries",
    "n"
   ],
   [
    "sama",
    "all the same, indifferent",
    "adj"
   ],
   [
    "seinna",
    "later",
    "adv"
   ],
   [
    "rangt",
    "wrong",
    "adj"
   ],
   [
    "leiðréttu",
    "correct (command)",
    "v"
   ],
   [
    "fyrst",
    "first",
    "adv"
   ],
   [
    "læra",
    "learn",
    "v"
   ],
   [
    "gefa",
    "give",
    "v"
   ],
   [
    "taka",
    "take",
    "v"
   ],
   [
    "svo",
    "so",
    "adv"
   ],
   [
    "nú",
    "now",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Real conditions with ef",
   "summary": "A real condition uses ef with the ordinary present: Engar áhyggjur ef þú getur það ekki (don't worry if you can't).",
   "body": [
    "A real condition is one that may well happen. Icelandic introduces it with **ef** (if) and keeps the verb in its ordinary present form, exactly as in a main clause: **Engar áhyggjur ef þú getur það ekki** (don't worry if you can't). Here **getur** is the same form you would use in Þú getur það (you can do it).",
    "When the **ef** clause comes first, the main clause starts with its verb and the subject follows: **Ef þú vilt taka, verðurðu fyrst að læra að gefa** (if you wish to take, you must first learn to give). **Verðurðu** is verður + þú, so the verb stands before 'you'. Keep this order whenever the condition opens the sentence.",
    "To ask whether someone minds, use **Er þér sama ef …?** (literally 'is it the same to you if …?'): **Er þér sama ef ég geri það seinna?** (do you mind if I do it later?). The attested sentence **Er þér sama þótt ég reyki?** shows that þótt is also used in this frame; the answer pattern is **Mér er sama þótt þú reykir** (I don't mind if you smoke).",
    "Everyday speech also has **ef að** for ef, as in **Leiðréttu mig ef að ég hef rangt fyrir mér** (correct me if I'm wrong). Short fixed forms are common too: **Ef ekki nú, hvenær þá?** (if not now, then when?) and **ef svo er** (if so): **Hvað lásu þau ef svo er?** (if so, what did they read?)."
   ],
   "ex": [
    [
     "Engar áhyggjur ef þú getur það ekki.",
     "Don't worry if you can't."
    ],
    [
     "Ef þú vilt taka, verðurðu fyrst að læra að gefa.",
     "If you wish to take, you must first learn to give."
    ],
    [
     "Er þér sama ef ég geri það seinna?",
     "Do you mind if I do it later?"
    ],
    [
     "Leiðréttu mig ef að ég hef rangt fyrir mér.",
     "Correct me if I'm wrong."
    ],
    [
     "Ef ekki nú, hvenær þá?",
     "If not now, then when?"
    ],
    [
     "Hvað lásu þau ef svo er?",
     "If so, what did they read?"
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: Don't worry if you can't.",
     [
      "Engar áhyggjur ef þú getur það ekki."
     ]
    ],
    [
     "Say in Icelandic, using ef: Do you mind if I do it later?",
     [
      "Er þér sama ef ég geri það seinna?"
     ]
    ],
    [
     "Say in Icelandic: Correct me if I'm wrong.",
     [
      "Leiðréttu mig ef að ég hef rangt fyrir mér.",
      "Leiðréttu mig ef ég hef rangt fyrir mér."
     ]
    ],
    [
     "Say in Icelandic: If not now, then when?",
     [
      "Ef ekki nú, hvenær þá?"
     ]
    ],
    [
     "Say in Icelandic: If so, what did they read?",
     [
      "Hvað lásu þau ef svo er?"
     ]
    ],
    [
     "Say in Icelandic: If you wish to take, you must first learn to give.",
     [
      "Ef þú vilt taka, verðurðu fyrst að læra að gefa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Not now, later",
   "lines": [
    [
     "A",
     "Er þér sama ef ég geri það seinna?",
     "Do you mind if I do it later?"
    ],
    [
     "B",
     "Ef ekki nú, hvenær þá?",
     "If not now, then when?"
    ],
    [
     "A",
     "Ég er svo þreytt...",
     "I am so tired..."
    ],
    [
     "B",
     "Engar áhyggjur ef þú getur það ekki.",
     "Don't worry if you can't."
    ],
    [
     "A",
     "Ég hef gert mitt besta.",
     "I've done my best."
    ],
    [
     "B",
     "Ég veit það.",
     "I know."
    ]
   ],
   "qs": [
    {
     "q": "Why does A want to do it later?",
     "a": [
      "She is tired",
      "Because she is so tired"
     ]
    },
    {
     "q": "What does B say if A can't do it?",
     "a": [
      "Don't worry",
      "No worries"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Ég hef gert það: experiences and results",
  "goal": "Say what you have done or been doing and what has just happened, with hafa, vera búinn að and vera + participle.",
  "can": [
   "Use hef / hefur + supine: Ég hef gert það, Ég hef verið upptekinn",
   "Use vera búinn / búin að + infinitive with the right gender: Ég er búin að vera upptekin",
   "Describe a result state: Hún er nýfarin, Sumarið virðist loksins vera komið"
  ],
  "words": [
   [
    "hef",
    "have (I)",
    "v"
   ],
   [
    "gert",
    "done",
    "v"
   ],
   [
    "búinn",
    "done, finished (masculine)",
    "adj"
   ],
   [
    "búin",
    "done, finished (feminine)",
    "adj"
   ],
   [
    "upptekinn",
    "busy (masculine)",
    "adj"
   ],
   [
    "upptekin",
    "busy (feminine)",
    "adj"
   ],
   [
    "nýfarin",
    "just left (feminine)",
    "adj"
   ],
   [
    "hitt",
    "met",
    "v"
   ],
   [
    "áður",
    "before",
    "adv"
   ],
   [
    "loksins",
    "at last",
    "adv"
   ],
   [
    "komið",
    "come, arrived",
    "v"
   ],
   [
    "söknuðum",
    "missed (we)",
    "v"
   ],
   [
    "virðist",
    "seems",
    "v"
   ],
   [
    "besta",
    "best",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Have done, have been doing, has just happened",
   "summary": "The perfect is hafa + a supine form: Ég hef gert það (I've done so).",
   "body": [
    "For something you have done, use a form of **hafa** (have) with the supine of the main verb: **Ég hef gert það** (I've done so), **Ég hef gert mitt besta** (I've done my best). In a question the verb comes first: **Hef ég ekki hitt þig áður?** (haven't I met you before?). Over a long stretch of time the same pattern appears with hefur: **Tom hefur alltaf staðið sig vel í hverri vinnu sem hann hefur haft** (Tom has always performed well in every job he has had).",
    "Icelandic has a second, very common way to say what you have been doing: **vera búinn að** + infinitive (literally 'be finished with'). **Ég er búinn að vera upptekinn** and **Ég hef verið upptekinn** both mean 'I have been busy'.",
    "**Búinn** is an adjective, so it agrees with the speaker, just like the adjective after it: a man says **Ég er búinn að vera upptekinn**, a woman says **Ég er búin að vera upptekin**. The same agreement shows in **Hún er nýfarin** (she's just left), where nýfarin is feminine to match hún.",
    "A finished change can also be shown with vera + participle, describing the state that results: **Sumarið virðist loksins vera komið** (summer seems to have come at last). Note that English 'have' is sometimes a simple past in Icelandic: **Við söknuðum þín** is glossed 'we've missed you'."
   ],
   "ex": [
    [
     "Ég hef gert það.",
     "I've done so."
    ],
    [
     "Ég er búinn að vera upptekinn.",
     "I have been busy."
    ],
    [
     "Ég er búin að vera upptekin.",
     "I have been busy."
    ],
    [
     "Hef ég ekki hitt þig áður?",
     "Haven't I met you before?"
    ],
    [
     "Hún er nýfarin.",
     "She's just left."
    ],
    [
     "Sumarið virðist loksins vera komið.",
     "Summer seems to have come at last."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I've done my best.",
     [
      "Ég hef gert mitt besta."
     ]
    ],
    [
     "A man says, using vera búinn að: I have been busy.",
     [
      "Ég er búinn að vera upptekinn."
     ]
    ],
    [
     "A woman says, using vera búin að: I have been busy.",
     [
      "Ég er búin að vera upptekin."
     ]
    ],
    [
     "Say in Icelandic: Haven't I met you before?",
     [
      "Hef ég ekki hitt þig áður?"
     ]
    ],
    [
     "Say in Icelandic: She's just left.",
     [
      "Hún er nýfarin."
     ]
    ],
    [
     "Say in Icelandic: We've missed you.",
     [
      "Við söknuðum þín."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where have you been?",
   "lines": [
    [
     "A",
     "Hæ. Við söknuðum þín.",
     "Hi. We've missed you."
    ],
    [
     "B",
     "Ég er búin að vera upptekin.",
     "I have been busy."
    ],
    [
     "A",
     "Sumarið virðist loksins vera komið.",
     "Summer seems to have come at last."
    ],
    [
     "B",
     "Það er svo satt.",
     "That's so true."
    ],
    [
     "A",
     "Hvert ætlarðu að fara í fríinu?",
     "Where are you going to spend the vacation?"
    ],
    [
     "B",
     "Það veit ég ekki.",
     "I don't know that."
    ]
   ],
   "qs": [
    {
     "q": "Why has A not seen B?",
     "a": [
      "She has been busy",
      "Busy"
     ]
    },
    {
     "q": "What does A say about summer?",
     "a": [
      "It seems to have come at last",
      "It has finally come"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Þú ættir að…: advice and obligation",
  "goal": "Give and ask for advice with ætti að and state what must be done with verða að.",
  "can": [
   "Advise with ætti / ættir að + infinitive: Þú ættir að fara heim",
   "Ask for advice: Hvað ætti ég að gera?, Af hverju ætti ég að borga?",
   "State an obligation with verða að: Þú verður að svara fyrir framkomu þína, Það verður að gera þetta"
  ],
  "words": [
   [
    "ættir",
    "should (you)",
    "v"
   ],
   [
    "ætti",
    "should (I, he, she)",
    "v"
   ],
   [
    "sjá um",
    "take care of",
    "phrase"
   ],
   [
    "veika",
    "sick",
    "adj"
   ],
   [
    "borga",
    "pay",
    "v"
   ],
   [
    "bíða",
    "wait",
    "v"
   ],
   [
    "pakka",
    "pack",
    "v"
   ],
   [
    "svara",
    "answer, account for",
    "v"
   ],
   [
    "framkomu",
    "conduct",
    "n"
   ],
   [
    "sparibúin",
    "dressed up",
    "adj"
   ],
   [
    "heim",
    "home (towards)",
    "adv"
   ],
   [
    "dimmt",
    "dark",
    "adj"
   ],
   [
    "verður",
    "must",
    "v"
   ],
   [
    "verðum",
    "must (we)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Should and must",
   "summary": "Advice uses ætti að + infinitive: Þú ættir að fara heim (you'd better go home).",
   "body": [
    "To give advice, use **ætti að** + infinitive. The form changes with the person: **ég ætti**, **þú ættir**, **hann ætti**. Examples: **Þú ættir að sjá um veika móður þína** (you should take care of your sick mother), **Hann ætti að koma** (he should come), **Ég ætti að fara að pakka** (I should go pack).",
    "Asking for advice uses the same form with the verb before the subject: **Hvað ætti ég að gera?** (what should I do?). With **af hverju** (why) it often sounds like a protest: **Af hverju ætti ég að borga?** (why should I pay?), **Af hverju ætti ég að bíða?** (why should I wait?).",
    "Advice is usually given with a reason in the sentence before it: **Það er að verða dimmt. Þú ættir að fara heim.** (It's getting dark. You'd better go home.) The polite reply **Ég ætti að halda það** means 'I should think so'.",
    "For something that must be done, not just advised, use **verða að**: **Þú verður að svara fyrir framkomu þína** (you must account for your conduct), **Verðum við að vera sparibúin?** (must we dress up?). With **það** as subject it states a duty without naming who: **Það verður að gera þetta** (this must be done)."
   ],
   "ex": [
    [
     "Þú ættir að sjá um veika móður þína.",
     "You should take care of your sick mother."
    ],
    [
     "Hvað ætti ég að gera?",
     "What should I do?"
    ],
    [
     "Af hverju ætti ég að borga?",
     "Why should I pay?"
    ],
    [
     "Það er að verða dimmt. Þú ættir að fara heim.",
     "It's getting dark. You'd better go home."
    ],
    [
     "Þú verður að svara fyrir framkomu þína.",
     "You must account for your conduct."
    ],
    [
     "Það verður að gera þetta.",
     "This must be done."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: You should take care of your sick mother.",
     [
      "Þú ættir að sjá um veika móður þína."
     ]
    ],
    [
     "Say in Icelandic: What should I do?",
     [
      "Hvað ætti ég að gera?"
     ]
    ],
    [
     "Say in Icelandic: Why should I wait?",
     [
      "Af hverju ætti ég að bíða?"
     ]
    ],
    [
     "Say in Icelandic: I should go pack.",
     [
      "Ég ætti að fara að pakka."
     ]
    ],
    [
     "Say in Icelandic, with það as subject: This must be done.",
     [
      "Það verður að gera þetta."
     ]
    ],
    [
     "Say in Icelandic: Must we dress up?",
     [
      "Verðum við að vera sparibúin?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Time to go",
   "lines": [
    [
     "A",
     "Hvað ætti ég að gera?",
     "What should I do?"
    ],
    [
     "B",
     "Það er að verða dimmt. Þú ættir að fara heim.",
     "It's getting dark. You'd better go home."
    ],
    [
     "A",
     "Ég ætti að fara að pakka.",
     "I should go pack."
    ],
    [
     "B",
     "Vinsamlegast mundu að póstleggja bréfin.",
     "Please remember to mail the letters."
    ],
    [
     "A",
     "Ég hef gert það.",
     "I've done so."
    ],
    [
     "B",
     "Ég vona það.",
     "I hope so."
    ]
   ],
   "qs": [
    {
     "q": "Why should A go home?",
     "a": [
      "It's getting dark",
      "Because it is getting dark"
     ]
    },
    {
     "q": "What does B ask A to remember?",
     "a": [
      "To mail the letters",
      "Mailing the letters"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note (50–80 words) to a friend who has a lot to do this evening. Give advice with ætti að, say what must be done with verða að, and give a reason for at least one piece of advice.",
   "sub": "A good answer gives two or three pieces of advice with þú ættir að, one obligation with verður að, and a reason such as the time of day.",
   "use": [
    "ættir",
    "verður"
   ],
   "model": [
    "Kæra Anna! Það er að verða dimmt, svo að þú ættir að fara heim. Þú ættir að borða eitthvað áður en þú ferð, því að kvöldið verður langt. Þú verður að hringja í móður þína, því að hún er veik. Vinsamlegast mundu líka að póstleggja bréfin. Þú ættir ekki að gera allt í kvöld. Gleymdu ekki að læsa dyrunum og farðu vel með þig!",
    "The model gives advice with ættir að, a duty with verður að, reasons with því að, and two friendly reminders."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Á hverjum degi: habits, frequency and change",
  "goal": "Describe what you do regularly, how often, what someone used to do, and what has changed.",
  "can": [
   "Describe habits with the present and á hverjum degi, um helgar, einu sinni í viku",
   "Say what someone used to do with áður fyrr + past",
   "Place alltaf, oft and sjaldan after the verb, and say no longer with ekki lengur"
  ],
  "words": [
   [
    "á hverjum degi",
    "every day",
    "phrase"
   ],
   [
    "alltaf",
    "always",
    "adv"
   ],
   [
    "sjaldan",
    "rarely",
    "adv"
   ],
   [
    "áður fyrr",
    "formerly, used to",
    "phrase"
   ],
   [
    "um helgar",
    "at weekends",
    "phrase"
   ],
   [
    "einu sinni í viku",
    "once a week",
    "phrase"
   ],
   [
    "árlega",
    "every year",
    "adv"
   ],
   [
    "hjálpaði",
    "helped",
    "v"
   ],
   [
    "horfi",
    "watch (I)",
    "v"
   ],
   [
    "drekkurðu",
    "do you drink",
    "v"
   ],
   [
    "búðinni",
    "the shop",
    "n"
   ],
   [
    "opin",
    "open",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and change",
   "summary": "A habit uses the plain present and a time phrase: Ég horfi á sjónvarpið á hverjum degi (I watch TV every day).",
   "body": [
    "Icelandic describes habits with the ordinary present tense plus a time phrase such as **á hverjum degi** (every day): **Ég horfi á sjónvarpið á hverjum degi** (I watch TV every day). To ask about a habit, put the verb first after the question word: **Hvenær drekkurðu kaffi?** (when do you drink coffee?).",
    "For a past habit that has stopped (English 'used to'), use the past tense with **áður fyrr** (formerly): **Robert hjálpaði áður fyrr föður sínum í búðinni um helgar** (Robert used to help his father in the store on weekends). **Um helgar** means 'at weekends'.",
    "Short frequency words such as **alltaf** (always), **oft** (often) and **sjaldan** (rarely) come straight after the verb: **Við erum alltaf opin** (we're open 24/7), **Hann fór oft í helli** (he used to frequent a cave), **Þeir ráðast samt sjaldan á menn** (they rarely attack humans, however).",
    "Longer phrases such as **einu sinni í viku** (once a week) go at the end: **… að skrifa heim til foreldra sinna að minnsta kosti einu sinni í viku** (to write home to his parents at least once a week). When a frequency word opens the sentence, the verb comes before the subject: **Árlega slasast tugir gesta** (each year dozens of visitors are injured).",
    "To say a habit or belief has changed, use **ekki lengur** (no longer): **fólk trúir því ekki lengur að þær séu tákn um að guðirnir séu því reiðir** (people no longer believe it is a sign that the gods are angry with them)."
   ],
   "ex": [
    [
     "Ég horfi á sjónvarpið á hverjum degi.",
     "I watch TV every day."
    ],
    [
     "Robert hjálpaði áður fyrr föður sínum í búðinni um helgar.",
     "Robert used to help his father in the store on weekends."
    ],
    [
     "Við erum alltaf opin.",
     "We're open 24/7."
    ],
    [
     "Hákarlar eru til. Þeir ráðast samt sjaldan á menn.",
     "Sharks do exist, however they rarely attack humans."
    ],
    [
     "Sama hversu upptekinn hann var meðan hann bjó í útlöndum, misfórst honum það aldrei að skrifa heim til foreldra sinna að minnsta kosti einu sinni í viku.",
     "No matter how busy he was while living abroad, he never failed to write home to his parents at least once a week."
    ],
    [
     "Árlega slasast tugir gesta vegna þess að þeir halda ekki viðeigandi fjarlægð.",
     "Each year, dozens of visitors are injured because they didn't keep a proper distance."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I watch TV every day.",
     [
      "Ég horfi á sjónvarpið á hverjum degi."
     ]
    ],
    [
     "Say in Icelandic: When do you drink coffee?",
     [
      "Hvenær drekkurðu kaffi?"
     ]
    ],
    [
     "Say in Icelandic: We're open 24/7.",
     [
      "Við erum alltaf opin."
     ]
    ],
    [
     "Say in Icelandic: Robert used to help his father in the store on weekends.",
     [
      "Robert hjálpaði áður fyrr föður sínum í búðinni um helgar."
     ]
    ],
    [
     "Say in Icelandic, about sharks: They rarely attack humans, however.",
     [
      "Þeir ráðast samt sjaldan á menn."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "At the café",
   "lines": [
    [
     "A",
     "Hvenær drekkurðu kaffi?",
     "When do you drink coffee?"
    ],
    [
     "B",
     "Á hverjum degi.",
     "Every day."
    ],
    [
     "A",
     "Hvenær get ég komið?",
     "When can I come?"
    ],
    [
     "B",
     "Hvenær sem er dagsins. Við erum alltaf opin.",
     "Any time of day. We're open 24/7."
    ],
    [
     "A",
     "Árin fljúga hjá.",
     "The years pass by quickly."
    ],
    [
     "B",
     "Það er svo satt.",
     "That's so true."
    ]
   ],
   "qs": [
    {
     "q": "How often does B drink coffee?",
     "a": [
      "Every day",
      "Daily"
     ]
    },
    {
     "q": "When can A come?",
     "a": [
      "Any time of day",
      "Any time"
     ]
    }
   ]
  },
  "text": {
   "title": "Robert",
   "kind": "Story",
   "paras": [
    [
     "Robert hjálpaði áður fyrr föður sínum í búðinni um helgar. Árin fljúga hjá.",
     "Robert used to help his father in the store on weekends. The years pass by quickly."
    ],
    [
     "Sama hversu upptekinn hann var meðan hann bjó í útlöndum, misfórst honum það aldrei að skrifa heim til foreldra sinna að minnsta kosti einu sinni í viku. Hann hefur alltaf staðið sig vel í hverri vinnu sem hann hefur haft.",
     "No matter how busy he was while living abroad, he never failed to write home to his parents at least once a week. He has always performed well in every job he has had."
    ],
    [
     "Með nýju vinnunni hefur hann tekið á sig meiri ábyrgð. Við söknuðum hans.",
     "With his new job, he's taken on more responsibility. We missed him."
    ]
   ],
   "qs": [
    {
     "q": "What did Robert use to do at weekends?",
     "a": [
      "He helped his father in the store",
      "Helped his father"
     ]
    },
    {
     "q": "How often did he write home while abroad?",
     "a": [
      "At least once a week",
      "Once a week"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ég vildi óska…: wishes and unreal conditions",
  "goal": "Express wishes and regrets and talk about situations that are not real, using the subjunctive.",
  "can": [
   "Wish with Ég vildi óska að / Ég vildi að + subjunctive: væri, gæti, hefði komið",
   "Make an unreal condition with ef + subjunctive or by putting the verb first: Væri þessi gítar ekki svona dýr gæti ég keypt hann",
   "Soften requests and suggestions: Væri þér sama þótt ég reykti?, Mundirðu ekki frekar vilja …?"
  ],
  "words": [
   [
    "vildi",
    "wanted, would like",
    "v"
   ],
   [
    "óska",
    "wish",
    "v"
   ],
   [
    "gæti",
    "could",
    "v"
   ],
   [
    "ung",
    "young (feminine)",
    "adj"
   ],
   [
    "ungur",
    "young (masculine)",
    "adj"
   ],
   [
    "aftur",
    "again",
    "adv"
   ],
   [
    "hjálpað",
    "helped",
    "v"
   ],
   [
    "keypt",
    "bought",
    "v"
   ],
   [
    "ósanngjarnt",
    "unfair",
    "adj"
   ],
   [
    "færum",
    "treated, went (we, unreal)",
    "v"
   ],
   [
    "frekar",
    "rather",
    "adv"
   ],
   [
    "eyða",
    "spend",
    "v"
   ],
   [
    "reykti",
    "smoked (unreal)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal conditions",
   "summary": "A wish takes the subjunctive: Ég vildi óska að ég væri ung (I wish I were young).",
   "body": [
    "To wish for something that is not the case, use **Ég vildi óska að** (I wish that) or the shorter **Ég vildi að**, followed by a subjunctive verb such as **væri** or **gæti**: **Ég vildi óska að ég væri ung** (I wish I were young), **Ég vildi að ég gæti hjálpað þér** (I wish I could help you). Add **aftur** for 'again': **Ég vildi óska að ég væri ungur aftur**.",
    "To regret something in the past, use **hefði** + supine after the wish: **Ég vildi óska þess að hún hefði komið í gærkveldi** (I wish she had come last night). The attested sentence also shows the variant **óska þess að**.",
    "An unreal condition can use **ef** with the subjunctive in both halves: **Það væri ósanngjarnt ef við færum svo illa með hann** (it would be unfair if we treated him so badly). It can also drop ef and put the subjunctive verb first: **Væri þessi gítar ekki svona dýr gæti ég keypt hann** (if that guitar were not so expensive, I could buy it).",
    "The same forms make requests and suggestions gentler. Compare **Er þér sama þótt ég reyki?** (do you mind if I smoke?) with the more tentative **Væri þér sama þótt ég reykti?** (would you mind if I smoke?), and the suggestion **Mundirðu ekki frekar vilja eyða tímanum þínum í eitthvað sem þér finnst skemmtilegt?** (wouldn't you rather spend your time doing something you enjoy?)."
   ],
   "ex": [
    [
     "Ég vildi óska að ég væri ung.",
     "I wish I were young."
    ],
    [
     "Ég vildi að ég gæti hjálpað þér.",
     "I wish I could help you."
    ],
    [
     "Ég vildi óska þess að hún hefði komið í gærkveldi.",
     "I wish she had come last night."
    ],
    [
     "Væri þessi gítar ekki svona dýr gæti ég keypt hann.",
     "If that guitar were not so expensive, I could buy it."
    ],
    [
     "Það væri ósanngjarnt ef við færum svo illa með hann.",
     "It would be unfair if we treated him so badly."
    ],
    [
     "Væri þér sama þótt ég reykti?",
     "Would you mind if I smoke?"
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: I wish I could help you.",
     [
      "Ég vildi að ég gæti hjálpað þér."
     ]
    ],
    [
     "A woman says, with vildi óska: I wish I were young.",
     [
      "Ég vildi óska að ég væri ung."
     ]
    ],
    [
     "Say in Icelandic: I wish she had come last night.",
     [
      "Ég vildi óska þess að hún hefði komið í gærkveldi."
     ]
    ],
    [
     "Say in Icelandic, without ef: If that guitar were not so expensive, I could buy it.",
     [
      "Væri þessi gítar ekki svona dýr gæti ég keypt hann."
     ]
    ],
    [
     "Say in Icelandic: It would be unfair if we treated him so badly.",
     [
      "Það væri ósanngjarnt ef við færum svo illa með hann."
     ]
    ],
    [
     "Say in Icelandic, the tentative form: Would you mind if I smoked?",
     [
      "Væri þér sama þótt ég reykti?"
     ]
    ]
   ],
   "mistake": [
    "Ég vildi óska að ég er ung.",
    "Ég vildi óska að ég væri ung.",
    "After vildi óska að the wished-for state takes the subjunctive væri, not the indicative er, as in Ég vildi að ég gæti hjálpað þér."
   ]
  },
  "dialogue": {
   "title": "If only",
   "lines": [
    [
     "A",
     "Hvers óskarðu?",
     "What's your wish?"
    ],
    [
     "B",
     "Ég vildi óska að ég væri ungur aftur.",
     "I wish I was young again."
    ],
    [
     "A",
     "Mundirðu ekki frekar vilja eyða tímanum þínum í eitthvað sem þér finnst skemmtilegt?",
     "Wouldn't you rather spend your time doing something you enjoy?"
    ],
    [
     "B",
     "Væri þessi gítar ekki svona dýr gæti ég keypt hann.",
     "If that guitar were not so expensive, I could buy it."
    ],
    [
     "A",
     "Ég vildi að ég gæti hjálpað þér.",
     "I wish I could help you."
    ],
    [
     "B",
     "Við lifum, ekki eins og okkur langar til, heldur eins og við getum.",
     "We live, not as we wish to, but as we can."
    ]
   ],
   "qs": [
    {
     "q": "What does B wish?",
     "a": [
      "To be young again",
      "That he were young again"
     ]
    },
    {
     "q": "Why can't B buy the guitar?",
     "a": [
      "It is too expensive",
      "Because it is so expensive"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short reflection (70–100 words) on things you wish were different. Include at least one wish with vildi óska að, one thing you could do if circumstances were different, and one judgement with væri … ef.",
   "sub": "A good answer uses the subjunctive throughout the unreal parts (væri, gæti, færum), one condition without ef, and ends with a general thought.",
   "use": [
    "óska",
    "gæti"
   ],
   "model": [
    "Ég vildi óska að ég væri ung aftur. Þá hefði ég meiri tíma til að læra á gítar. Í gær sá ég fallegan gítar í búð. Væri hann ekki svona dýr gæti ég keypt hann. Ég vildi líka að ég gæti hjálpað bróður mínum meira. Hann er veikur og býr langt í burtu. Ef ég hefði bíl færi ég til hans um hverja helgi. Það væri ósanngjarnt ef við gleymdum honum. En við lifum, ekki eins og okkur langar til, heldur eins og við getum.",
    "The model keeps every unreal clause in the subjunctive and varies between ef and verb-first conditions. A man would write ungur."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Það hlýtur að vera: deduction and probability",
  "goal": "Draw confident conclusions with hlýtur að, talk about what must have happened, and weigh how likely something is.",
  "can": [
   "Conclude with hlýtur að + infinitive: Það hlýtur að vera þannig",
   "Conclude about the past with hlýtur að hafa + supine: Þú hlýtur að hafa vakað lengi frameftir",
   "Predict and weigh likelihood: Það mun örugglega rigna, Það er líklegt að það rigni á morgun"
  ],
  "words": [
   [
    "hlýtur",
    "must (conclusion)",
    "v"
   ],
   [
    "þannig",
    "so, that way",
    "adv"
   ],
   [
    "flón",
    "fool",
    "n"
   ],
   [
    "vakað",
    "stayed awake",
    "v"
   ],
   [
    "lengi",
    "long, for a long time",
    "adv"
   ],
   [
    "örugglega",
    "definitely",
    "adv"
   ],
   [
    "líklegt",
    "likely",
    "adj"
   ],
   [
    "rigni",
    "rain (unreal, after líklegt að)",
    "v"
   ],
   [
    "varðbergi",
    "guard, alert",
    "n"
   ],
   [
    "hættum",
    "dangers",
    "n"
   ],
   [
    "reikningurinn",
    "the bill",
    "n"
   ],
   [
    "greiðast",
    "be paid",
    "v"
   ]
  ],
  "grammar": {
   "title": "Must be, must have been, is likely to",
   "summary": "A confident conclusion uses hlýtur að: Það hlýtur að vera þannig (that must be so).",
   "body": [
    "When you conclude that something must be true, use **hlýtur að** + infinitive: **Það hlýtur að vera þannig** (that must be so), **Hún hlýtur að vera flón að segja það** (she must be a fool to say so). This 'must' is a deduction from evidence, not an order.",
    "To conclude about the past, put **hafa** + supine after hlýtur að: **Þú hlýtur að hafa vakað lengi frameftir** (you must have stayed up late). Compare the present conclusion above: only **hafa vakað** moves the guess into the past.",
    "Do not confuse this with **verða að**, which states a requirement: **Reikningurinn verður að greiðast í dag** (the bill must be paid today), **Við verðum að vera á varðbergi gagnvart hættum** (we must be alert to dangers). Hlýtur says 'surely it is so'; verður says 'it has to be done'.",
    "For a prediction, use **mun** with a strengthening adverb: **Það mun örugglega rigna** (it'll definitely rain). To say something is probable, use **Það er líklegt að** with a subjunctive verb: **Það er líklegt að það rigni á morgun** (it is likely to rain tomorrow), **Það er líklegt að hún komi** (it is probable that she will come)."
   ],
   "ex": [
    [
     "Það hlýtur að vera þannig.",
     "That must be so."
    ],
    [
     "Hún hlýtur að vera flón að segja það.",
     "She must be a fool to say so."
    ],
    [
     "Þú hlýtur að hafa vakað lengi frameftir.",
     "You must have stayed up late."
    ],
    [
     "Reikningurinn verður að greiðast í dag.",
     "The bill must be paid today."
    ],
    [
     "Það mun örugglega rigna.",
     "It'll definitely rain."
    ],
    [
     "Það er líklegt að það rigni á morgun.",
     "It is likely to rain tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Icelandic: That must be so.",
     [
      "Það hlýtur að vera þannig."
     ]
    ],
    [
     "Say in Icelandic: You must have stayed up late.",
     [
      "Þú hlýtur að hafa vakað lengi frameftir."
     ]
    ],
    [
     "Say in Icelandic: She must be a fool to say so.",
     [
      "Hún hlýtur að vera flón að segja það."
     ]
    ],
    [
     "Say in Icelandic, with mun: It'll definitely rain.",
     [
      "Það mun örugglega rigna."
     ]
    ],
    [
     "Say in Icelandic: It is likely to rain tomorrow.",
     [
      "Það er líklegt að það rigni á morgun."
     ]
    ],
    [
     "Say in Icelandic: The bill must be paid today.",
     [
      "Reikningurinn verður að greiðast í dag."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A late night",
   "lines": [
    [
     "A",
     "Þú ert svo fölur.",
     "You look so pale."
    ],
    [
     "B",
     "Ég hef verið upptekinn.",
     "I have been busy."
    ],
    [
     "A",
     "Þú hlýtur að hafa vakað lengi frameftir.",
     "You must have stayed up late."
    ],
    [
     "B",
     "Ég ætti að halda það.",
     "I should think so."
    ],
    [
     "A",
     "Það er líklegt að það rigni á morgun.",
     "It is likely to rain tomorrow."
    ],
    [
     "B",
     "Það mun örugglega rigna.",
     "It'll definitely rain."
    ]
   ],
   "qs": [
    {
     "q": "What does A conclude about B?",
     "a": [
      "That he must have stayed up late",
      "He stayed up late"
     ]
    },
    {
     "q": "What weather do they expect tomorrow?",
     "a": [
      "Rain",
      "It will rain"
     ]
    }
   ]
  },
  "text": {
   "title": "Hættur: weighing the risks",
   "kind": "Article",
   "paras": [
    [
     "Kalt veðurfar er sennilega eina raunverulega hættan sem steðjar að þeim sem eru vanbúnir. Við verðum að vera á varðbergi gagnvart hættum.",
     "Cold weather is perhaps the only real danger the unprepared will face. We must be alert to dangers."
    ],
    [
     "Líklegt er að allir sem keyra í mikilli hæð yfir sjávarmáli eða yfir fjallaskörð lendi í miklum snjó, krapa og kulda á leið sinni. Það er líklegt að það rigni á morgun.",
     "Anyone who's going to drive at high latitudes or over mountain passes should consider the possibility of snow, ice, or freezing temperatures. It is likely to rain tomorrow."
    ],
    [
     "Hákarlar eru til. Þeir ráðast samt sjaldan á menn. Flestir hákarlar eru hræddir við menn og myndu synda burt.",
     "Sharks do exist, however they rarely attack humans. Most sharks are scared of humans and would swim away."
    ]
   ],
   "qs": [
    {
     "q": "What is said to be the only real danger for the unprepared?",
     "a": [
      "Cold weather",
      "The cold"
     ]
    },
    {
     "q": "Do sharks often attack humans?",
     "a": [
      "No, rarely",
      "Rarely"
     ]
    }
   ]
  }
 }
]);
