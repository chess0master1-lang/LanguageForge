import { advBlock } from './_adv.js';

// Macedonian B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MK = advBlock('mk', 28, [
 {
  "level": "A2",
  "title": "Јави ми се: calls, messages and letters",
  "goal": "Phone someone, leave and pass on messages, and talk about letters you write and receive.",
  "can": [
   "Say Ѝ се јавив вчера and Јави му се на Том with се and the indirect form",
   "Ask for and leave a message: Остави ми порака",
   "Talk about letters: Добив писмо од брат ми"
  ],
  "words": [
   [
    "се јави",
    "to call, phone; to pick up (the phone)",
    "v",
    "se javi"
   ],
   [
    "порака",
    "message",
    "n",
    "poraka"
   ],
   [
    "писмо",
    "letter",
    "n",
    "pismo"
   ],
   [
    "телефон",
    "telephone",
    "n",
    "telefon"
   ],
   [
    "пишува",
    "to write, be writing",
    "v",
    "pišuva"
   ],
   [
    "прати",
    "to send",
    "v",
    "prati"
   ],
   [
    "остави",
    "to leave",
    "v",
    "ostavi"
   ],
   [
    "добие",
    "to get, receive",
    "v",
    "dobie"
   ],
   [
    "телефонски број",
    "phone number",
    "phrase",
    "telefonski broj"
   ],
   [
    "грешен број",
    "wrong number",
    "phrase",
    "grešen broj"
   ],
   [
    "попладнево",
    "this afternoon",
    "adv",
    "popladnevo"
   ],
   [
    "Те бараат на телефон.",
    "There is a call for you.",
    "phrase",
    "Te baraat na telefon."
   ]
  ],
  "grammar": {
   "title": "Calling and writing to someone: се јави, пишува",
   "summary": "Calling someone takes се and the indirect form of the person: Ѝ се јавив вчера. — I called her yesterday.",
   "body": [
    "To phone someone, Macedonian uses the reflexive verb **се јави**, and the person you call goes in the indirect form (**ми, ти, му, ѝ, ни, им**), not the direct го / ја: **Ѝ се јавив вчера** (I called her yesterday), **Им се јавив попладнево** (I called them this afternoon). With a name, the clitic is doubled with **на**: **Јави му се на Том** (Call Tom).",
    "The two short words stand together before the verb, the indirect form first: **Мораш да му се јавиш** (You have to call him), **Ќе му се јавиш ли?** (Are you going to call him?). In a command they follow the verb: **Јави ми се ако ги најдеш** (Call me if you find them). On its own, **Јави се на телефон** means \"pick up the phone\".",
    "A message is **порака** and a letter is **писмо**; with the article they become **пораката** and **писмото**: **Ја чув пораката** (I heard the message), **Еве го писмото од нив** (Here is the letter from them). Writing to someone also uses the indirect form: **Ќе ти напишам порака** (I'll write you a note), **Ќе му напишам писмо на Том** (I'm going to write Tom a letter).",
    "To say you got a message, use **добив** or **ми стигна**: **Добив писмо од брат ми** (I received a letter from my brother), **Ми стигна порака од неа** (I got a message from her). To ask someone to leave one: **Остави ми порака, те молам** (Leave a message, please)."
   ],
   "ex": [
    [
     "Ѝ се јавив вчера.",
     "Ì se javiv včera. — I called her yesterday."
    ],
    [
     "Јави му се на Том.",
     "Javi mu se na Tom. — Call Tom."
    ],
    [
     "Мораш да му се јавиш.",
     "Moraš da mu se javiš. — You have to call him."
    ],
    [
     "Остави ми порака, те молам.",
     "Ostavi mi poraka, te molam. — Leave a message, please."
    ],
    [
     "Добив писмо од брат ми.",
     "Dobiv pismo od brat mi. — I received a letter from my brother."
    ],
    [
     "Ќе ти напишам порака.",
     "Ḱe ti napišam poraka. — I'll write you a note."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: \"I called her yesterday.\"",
     [
      "Ѝ се јавив вчера."
     ]
    ],
    [
     "Say in Macedonian (a command to one person): \"Call Tom.\"",
     [
      "Јави му се на Том."
     ]
    ],
    [
     "Say in Macedonian: \"We should call them.\"",
     [
      "Треба да им се јавиме."
     ]
    ],
    [
     "Say in Macedonian: \"Leave a message, please.\"",
     [
      "Остави ми порака, те молам."
     ]
    ],
    [
     "Say in Macedonian: \"I received a letter from my brother.\"",
     [
      "Добив писмо од брат ми."
     ]
    ],
    [
     "Say in Macedonian: \"There's a call for you.\"",
     [
      "Те бараат на телефон."
     ]
    ]
   ],
   "mistake": [
    "Ја јавив вчера.",
    "Ѝ се јавив вчера.",
    "Се јави takes се and the indirect form of the person called (ѝ), not the direct object ја."
   ]
  },
  "dialogue": {
   "title": "Му се јави ли?",
   "lines": [
    [
     "A",
     "Му се јави ли воопшто?",
     "Mu se javi li voopšto? — Did you ever call him?"
    ],
    [
     "B",
     "Не. Тогаш не можев да зборувам на телефон.",
     "Ne. Togaš ne možev da zboruvam na telefon. — No. I couldn't talk on the phone at that time."
    ],
    [
     "A",
     "Мораш да му се јавиш.",
     "Moraš da mu se javiš. — You have to call him."
    ],
    [
     "B",
     "Ќе му напишам писмо на Том.",
     "Ḱe mu napišam pismo na Tom. — I'm going to write Tom a letter."
    ],
    [
     "A",
     "Писмо? Може ли сега да му се јавиме?",
     "Pismo? Može li sega da mu se javime? — A letter? Can we call him now?"
    ],
    [
     "B",
     "Добро, ќе му се јавам.",
     "Dobro, ḱe mu se javam. — All right, I'll call him."
    ],
    [
     "A",
     "Ако не се јави, остави му порака.",
     "Ako ne se javi, ostavi mu poraka. — If he doesn't pick up, leave him a message."
    ]
   ],
   "qs": [
    {
     "q": "Why did B not call Tom earlier?",
     "a": [
      "B could not talk on the phone at that time",
      "could not talk on the phone then"
     ]
    },
    {
     "q": "What should B do if Tom does not pick up?",
     "a": [
      "leave him a message",
      "leave a message"
     ]
    }
   ]
  },
  "text": {
   "title": "Писмо за баба",
   "kind": "Story",
   "paras": [
    [
     "Том е во својата соба и ѝ пишува писмо на баба си. Тој нема телефон, па не може да ѝ се јави.",
     "Tom e vo svojata soba i ì pišuva pismo na baba si. Toj nema telefon, pa ne može da ì se javi. — Tom is in his room, writing a letter to his grandmother. He has no phone, so he can't call her."
    ],
    [
     "Во писмото ѝ пишува дека е добро и дека многу му недостига. Потоа го прати писмото.",
     "Vo pismoto ì pišuva deka e dobro i deka mnogu mu nedostiga. Potoa go prati pismoto. — In the letter he writes to her that he is well and that he misses her a lot. Then he sent the letter."
    ],
    [
     "После една недела, Том доби писмо од неа. Во писмото пишуваше: „Јави ми се!“",
     "Posle edna nedela, Tom dobi pismo od nea. Vo pismoto pišuvaše: „Javi mi se!“ — A week later, Tom received a letter from her. The letter said: \"Call me!\""
    ]
   ],
   "qs": [
    {
     "q": "Why does Tom write a letter instead of calling?",
     "a": [
      "he has no phone",
      "he does not have a telephone"
     ]
    },
    {
     "q": "What did his grandmother write back?",
     "a": [
      "Call me",
      "that he should call her"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You tried to phone a friend this afternoon but could not reach them. Write them a short message (6–8 sentences): say that you called, that you have news, and ask them to call you back or leave you a message.",
   "sub": "A good answer uses се јави with the indirect form (ти се јавив), mentions a порака or писмо, and asks for a call back with јави ми се.",
   "use": [
    "порака",
    "попладнево",
    "се јави"
   ],
   "model": [
    "Здраво, Ана! Ти се јавив попладнево, но не се јави. Имам добра вест. Штотуку добив порака од брат ми: ќе дојде кај нас во сабота! Ќе ти раскажам сѐ за тоа подоцна. Ако сакаш, јави ми се вечерва. Ако не можеш, остави ми порака, те молам. Се гледаме наскоро!",
    "The model places the clitics correctly (ти се јавив, јави ми се) and keeps every sentence short and clear."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Прво, потоа, пред да: telling a story in order",
  "goal": "Tell what happened in the right order, with first, then, before, after and finally.",
  "can": [
   "Order events with прво … потоа and конечно",
   "Use пред да + present form: пред да дојде",
   "Use откако and после: откако се пресели, после вечера"
  ],
  "words": [
   [
    "прво",
    "first",
    "adv",
    "prvo"
   ],
   [
    "потоа",
    "then, afterwards",
    "adv",
    "potoa"
   ],
   [
    "после",
    "after; later",
    "prep",
    "posle"
   ],
   [
    "пред да",
    "before (+ clause)",
    "conj",
    "pred da"
   ],
   [
    "откако",
    "after; since",
    "conj",
    "otkako"
   ],
   [
    "конечно",
    "finally, at last",
    "adv",
    "konečno"
   ],
   [
    "помине",
    "to pass (of time)",
    "v",
    "pomine"
   ],
   [
    "пресели",
    "to move (house)",
    "v",
    "preseli"
   ],
   [
    "избега",
    "to run away, escape",
    "v",
    "izbega"
   ],
   [
    "замине",
    "to leave, go away",
    "v",
    "zamine"
   ],
   [
    "вечера",
    "dinner",
    "n",
    "večera"
   ],
   [
    "одлука",
    "decision",
    "n",
    "odluka"
   ],
   [
    "престане",
    "to stop",
    "v",
    "prestane"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: прво, потоа, пред да, откако",
   "summary": "Пред да takes a present form even for past events: Тоа се случи пред да го запознаам Том. — It happened before I met Tom.",
   "body": [
    "Put events in order with **прво** (first) and **потоа** (then): **Прво морам да зборувам со Том пред да донесам одлука** (I need to talk to Tom first before I make a decision); **Том ја бакна Мери во образ и потоа си замина** (Tom gave Mary a kiss on the cheek and then he left).",
    "**Пред да** (before) is followed by a present-tense form of the verb, even when the story is in the past: **Тоа се случи пред да го запознаам Том** (It happened before I met Tom), **Том живееше со вујко си пред да дојде во Бостон** (Tom lived with his uncle before he came to Boston). English uses the past here; Macedonian keeps the да-form.",
    "**Откако** (after, since) introduces a whole clause: **Три недели поминаа откако Том се пресели во Бостон** (It's been three weeks since Tom moved to Boston). Before a noun or pronoun use **после**: **после вечера** (after dinner), **Том си отиде после мене** (Tom left after me). **После** alone means \"later\": **Ќе ти покажам после** (I'll show you later).",
    "Close the story with **конечно** (finally) or **после тоа** (after that): **Конечно го достигнавме врвот** (We've finally reached the summit); **После тоа што се случи таа ноќ, таа престана да ми зборува** (After what happened that night, she stopped talking to me)."
   ],
   "ex": [
    [
     "Прво морам да зборувам со Том пред да донесам одлука.",
     "Prvo moram da zboruvam so Tom pred da donesam odluka. — I need to talk to Tom first before I make a decision."
    ],
    [
     "Тоа се случи пред да го запознаам Том.",
     "Toa se sluči pred da go zapoznaam Tom. — It happened before I met Tom."
    ],
    [
     "Ме предаде и потоа избега.",
     "Me predade i potoa izbega. — You betrayed me and then you escaped."
    ],
    [
     "Три недели поминаа откако Том се пресели во Бостон.",
     "Tri nedeli pominaa otkako Tom se preseli vo Boston. — It's been three weeks since Tom moved to Boston."
    ],
    [
     "После вечера, планирам да се избањам и да си легнам.",
     "Posle večera, planiram da se izbanjam i da si legnam. — After dinner, I plan to take a bath and go to sleep."
    ],
    [
     "Конечно го достигнавме врвот.",
     "Konečno go dostignavme vrvot. — We've finally reached the summit."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: \"You betrayed me and then you escaped.\"",
     [
      "Ме предаде и потоа избега."
     ]
    ],
    [
     "Say in Macedonian: \"It happened before I met Tom.\"",
     [
      "Тоа се случи пред да го запознаам Том."
     ]
    ],
    [
     "Say in Macedonian: \"I'm going to rest before I go out.\"",
     [
      "Ќе се одморам пред да излезам."
     ]
    ],
    [
     "Say in Macedonian: \"We've finally reached the summit.\"",
     [
      "Конечно го достигнавме врвот."
     ]
    ],
    [
     "Say in Macedonian: \"Tom left after me.\"",
     [
      "Том си отиде после мене."
     ]
    ],
    [
     "Say in Macedonian: \"Ten years have passed already since my mother died.\"",
     [
      "Веќе поминаа десет години откако почина мајка ми."
     ]
    ]
   ],
   "mistake": [
    "Тоа се случи пред да го запознав Том.",
    "Тоа се случи пред да го запознаам Том.",
    "After пред да Macedonian uses the present (да-) form, even about the past."
   ]
  },
  "dialogue": {
   "title": "Што се случи?",
   "lines": [
    [
     "A",
     "Што се случи?",
     "Što se sluči? — What happened?"
    ],
    [
     "B",
     "Том ја бакна Мери во образ и потоа си замина.",
     "Tom ja bakna Meri vo obraz i potoa si zamina. — Tom gave Mary a kiss on the cheek and then he left."
    ],
    [
     "A",
     "Без прво да ѝ каже нешто?",
     "Bez prvo da ì kaže nešto? — Without telling her anything first?"
    ],
    [
     "B",
     "Да. После тоа што се случи таа ноќ, таа престана да му зборува.",
     "Da. Posle toa što se sluči taa noḱ, taa prestana da mu zboruva. — Yes. After what happened that night, she stopped talking to him."
    ],
    [
     "A",
     "Кога се случи тоа?",
     "Koga se sluči toa? — When did that happen?"
    ],
    [
     "B",
     "Пред три недели. Потоа Том се пресели во Бостон.",
     "Pred tri nedeli. Potoa Tom se preseli vo Boston. — Three weeks ago. Then Tom moved to Boston."
    ],
    [
     "A",
     "А Мери?",
     "A Meri? — And Mary?"
    ],
    [
     "B",
     "Конечно му се јави вчера.",
     "Konečno mu se javi včera. — She finally called him yesterday."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do before he left?",
     "a": [
      "kissed Mary on the cheek",
      "gave Mary a kiss on the cheek"
     ]
    },
    {
     "q": "Where did Tom move afterwards?",
     "a": [
      "Boston",
      "to Boston"
     ]
    }
   ]
  },
  "text": {
   "title": "Од Бостон до Чикаго",
   "kind": "Story",
   "paras": [
    [
     "Том живееше со вујко си пред да дојде во Бостон. Тој знаеше да чита и пред да тргне на школо.",
     "Tom živeeše so vujko si pred da dojde vo Boston. Toj znaeše da čita i pred da trgne na školo. — Tom lived with his uncle before he came to Boston. He could read even before he started going to school."
    ],
    [
     "Прво работеше во една продавница после школо. Потоа спечали многу пари во Бостон и се врати да живее во Чикаго.",
     "Prvo raboteše vo edna prodavnica posle školo. Potoa spečali mnogu pari vo Boston i se vrati da živee vo Čikago. — First he worked in a shop after school. Then he made a lot of money in Boston and moved back to live in Chicago."
    ],
    [
     "Скоро три години имаат поминато откако се врати. Сега му е многу подобро.",
     "Skoro tri godini imaat pominato otkako se vrati. Sega mu e mnogu podobro. — It's been almost three years since he went back. He is much better off now."
    ]
   ],
   "qs": [
    {
     "q": "Who did Tom live with before he came to Boston?",
     "a": [
      "his uncle",
      "with his uncle"
     ]
    },
    {
     "q": "Where did Tom go back to live?",
     "a": [
      "Chicago",
      "in Chicago"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Рече дека, праша дали: reporting what people said",
  "goal": "Report what someone said or asked, with рече дека, кажа дека and праша дали / каде / колку.",
  "can": [
   "Report statements with рече дека and ми кажа дека",
   "Report yes/no questions with праша дали",
   "Report questions with a question word: го праша каде бил"
  ],
  "words": [
   [
    "рече",
    "to say",
    "v",
    "reče"
   ],
   [
    "каже",
    "to tell, say",
    "v",
    "kaže"
   ],
   [
    "праша",
    "to ask (a question)",
    "v",
    "praša"
   ],
   [
    "изјави",
    "to state, declare",
    "v",
    "izjavi"
   ],
   [
    "тврди",
    "to claim",
    "v",
    "tvrdi"
   ],
   [
    "зафатен",
    "busy",
    "adj",
    "zafaten"
   ],
   [
    "затворен",
    "closed",
    "adj",
    "zatvoren"
   ],
   [
    "готви",
    "to cook",
    "v",
    "gotvi"
   ],
   [
    "прошетка",
    "walk, stroll",
    "n",
    "prošetka"
   ],
   [
    "доручек",
    "breakfast",
    "n",
    "doruček"
   ],
   [
    "секое утро",
    "every morning",
    "phrase",
    "sekoe utro"
   ],
   [
    "разбира",
    "to understand",
    "v",
    "razbira"
   ]
  ],
  "grammar": {
   "title": "Reported statements and questions: рече дека, праша дали",
   "summary": "Report a statement with дека and keep the speaker's tense: Том ми кажа дека е зафатен. — Tom told me he was busy.",
   "body": [
    "A reported statement is introduced by **рече дека** or **кажа дека** (said / told that): **Том рече дека ќе чека** (Tom said he would wait). Macedonian keeps the tense the speaker used, where English shifts it back: **Том ми кажа дека е зафатен** (Tom told me he was busy) has present **е**; **Таа ни кажа дека патот е затворен** (She told us the road was closed).",
    "With **кажа** the listener is usually named with a short indirect form, **ми, ни, ѝ**: **Том ми кажа дека е од големо семејство** (Tom told me he came from a large family). **Рече дека** often stands without one: **Том рече дека Мери е тука доле** (Tom said Mary was down here). For a formal statement use **изјави дека** or **тврди дека**: **Том изјави дека не разбира француски**.",
    "A reported yes/no question uses **дали** (whether): **Том ме праша дали би сакал да готвам** (Tom asked me if I would like to cook); **Ме праша дали ми се готви нешто** (She asked if I felt like cooking something). The person asked is the direct object: **ме, го, ја**.",
    "A reported question with a question word keeps that word: **Го праша ли Том каде бил?** (Did you ask Tom where he'd been?), **Том ја праша Мери колку јазика знае** (Tom asked Mary how many languages she could speak), **Го прашав што правел вчера** (I asked him what he did yesterday)."
   ],
   "ex": [
    [
     "Том рече дека ќе чека.",
     "Tom reče deka ḱe čeka. — Tom said he would wait."
    ],
    [
     "Том ми кажа дека е зафатен.",
     "Tom mi kaža deka e zafaten. — Tom told me he was busy."
    ],
    [
     "Таа ни кажа дека патот е затворен.",
     "Taa ni kaža deka patot e zatvoren. — She told us the road was closed."
    ],
    [
     "Том ме праша дали би сакал да готвам.",
     "Tom me praša dali bi sakal da gotvam. — Tom asked me if I would like to cook."
    ],
    [
     "Том ја праша Мери колку јазика знае.",
     "Tom ja praša Meri kolku jazika znae. — Tom asked Mary how many languages she could speak."
    ],
    [
     "Том изјави дека не разбира француски.",
     "Tom izjavi deka ne razbira francuski. — Tom said that he didn't understand French."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: \"Tom said he would wait.\"",
     [
      "Том рече дека ќе чека."
     ]
    ],
    [
     "Say in Macedonian (use кажа): \"Tom told me he was busy.\"",
     [
      "Том ми кажа дека е зафатен."
     ]
    ],
    [
     "Say in Macedonian: \"She asked if I felt like cooking something.\"",
     [
      "Ме праша дали ми се готви нешто."
     ]
    ],
    [
     "Say in Macedonian: \"Did you ask Tom where he'd been?\"",
     [
      "Го праша ли Том каде бил?"
     ]
    ],
    [
     "Say in Macedonian: \"Tom said he didn't see anything.\"",
     [
      "Том рече дека ништо не видел."
     ]
    ],
    [
     "Say in Macedonian: \"Tom claims that you stole his bicycle.\"",
     [
      "Том тврди дека си му го украл велосипедот."
     ]
    ]
   ],
   "mistake": [
    "Том ме праша ако би сакал да готвам.",
    "Том ме праша дали би сакал да готвам.",
    "A reported yes/no question uses дали (whether), not ако, which introduces a condition."
   ]
  },
  "dialogue": {
   "title": "Што ти кажа?",
   "lines": [
    [
     "A",
     "Том рече дека ќе чека.",
     "Tom reče deka ḱe čeka. — Tom said he would wait."
    ],
    [
     "B",
     "А Мери? Што ти кажа таа?",
     "A Meri? Što ti kaža taa? — And Mary? What did she tell you?"
    ],
    [
     "A",
     "Таа ни кажа дека патот е затворен.",
     "Taa ni kaža deka patot e zatvoren. — She told us the road was closed."
    ],
    [
     "B",
     "Го праша ли Том каде бил?",
     "Go praša li Tom kade bil? — Did you ask Tom where he'd been?"
    ],
    [
     "A",
     "Да. Том рече дека оди на прошетка секое утро пред доручек.",
     "Da. Tom reče deka odi na prošetka sekoe utro pred doruček. — Yes. Tom said that he takes a walk every morning before breakfast."
    ],
    [
     "B",
     "А мене ме праша дали би сакал да готвам.",
     "A mene me praša dali bi sakal da gotvam. — And he asked me if I would like to cook."
    ],
    [
     "A",
     "И што му рече?",
     "I što mu reče? — And what did you tell him?"
    ],
    [
     "B",
     "Му реков дека не ми се готви.",
     "Mu rekov deka ne mi se gotvi. — I told him I didn't feel like cooking."
    ]
   ],
   "qs": [
    {
     "q": "What did Mary say about the road?",
     "a": [
      "it was closed",
      "that the road was closed"
     ]
    },
    {
     "q": "What does Tom do every morning before breakfast?",
     "a": [
      "takes a walk",
      "he goes for a walk"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Мора, смее, треба: must, may and should",
  "goal": "Say what you must, need not, may, must not and should do.",
  "can": [
   "Contrast не мораш (no need) with не смееш (not allowed)",
   "Ask permission with Смеам ли да …?",
   "Give advice with би требало да and regret with требаше"
  ],
  "words": [
   [
    "мора",
    "to have to, must",
    "v",
    "mora"
   ],
   [
    "смее",
    "to be allowed, may",
    "v",
    "smee"
   ],
   [
    "треба",
    "to need; should",
    "v",
    "treba"
   ],
   [
    "би требало",
    "should, ought to",
    "phrase",
    "bi trebalo"
   ],
   [
    "требаше",
    "should have; was supposed to",
    "v",
    "trebaše"
   ],
   [
    "дозвола",
    "permission; licence",
    "n",
    "dozvola"
   ],
   [
    "кикирики",
    "peanuts",
    "n",
    "kikiriki"
   ],
   [
    "месо",
    "meat",
    "n",
    "meso"
   ],
   [
    "простор",
    "space",
    "n",
    "prostor"
   ],
   [
    "алергичен",
    "allergic",
    "adj",
    "alergičen"
   ],
   [
    "остане",
    "to stay",
    "v",
    "ostane"
   ],
   [
    "спие",
    "to sleep",
    "v",
    "spie"
   ]
  ],
  "grammar": {
   "title": "Must, need not, may, should: мора, смее, би требало",
   "summary": "Не мораш means there is no need, не смееш means it is forbidden: Не смееш да седиш таму. — You can't sit there.",
   "body": [
    "**Мора да** + present form means \"must, have to\": **Морам да одам** (I must go), **Мораш да го пробаш ова** (You must try this). The negative **не мора** means \"don't have to\": **Не мора да бидеш сам** (You don't have to be alone), **Ако не сакаш да го направиш тоа, не мораш** (If you don't want to do it, you don't need to).",
    "**Смее** means \"be allowed\": ask permission with **Смеам ли да …?** — **Смеам ли да речам нешто?** (Can I say something?). The negative **не смее** forbids: **Не смееш да седиш таму** (You can't sit there), **Не смеам да јадам кикирики** (I can't eat peanuts). So **не мораш** removes an obligation, while **не смееш** sets a ban.",
    "**Треба да** expresses need: **Треба да го прашаш Том** (You should ask Tom). **Не треба да** means \"no need\": **Не треба да одиш** (You don't need to go), **Не треба да ми го враќаш** (I don't need it back).",
    "Soft advice uses **би требало да**: **Би требало да спиеш** (You should sleep), **Не би требало да јадеш толку многу црвено месо** (You shouldn't eat so much red meat). **Требаше** looks back at what should (not) have happened: **Не требаше да го направам тоа без твоја дозвола** (I shouldn't have done that without your permission)."
   ],
   "ex": [
    [
     "Морам да одам.",
     "Moram da odam. — I must go."
    ],
    [
     "Не мора да бидеш сам.",
     "Ne mora da bideš sam. — You don't have to be alone."
    ],
    [
     "Не смееш да седиш таму.",
     "Ne smeeš da sediš tamu. — You can't sit there."
    ],
    [
     "Смеам ли да речам нешто?",
     "Smeam li da rečam nešto? — Can I say something?"
    ],
    [
     "Не треба да одиш.",
     "Ne treba da odiš. — You don't need to go."
    ],
    [
     "Би требало да спиеш.",
     "Bi trebalo da spieš. — You should sleep."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian (use мора): \"You must try this.\"",
     [
      "Мораш да го пробаш ова."
     ]
    ],
    [
     "Say in Macedonian (use мора): \"You don't have to be alone.\"",
     [
      "Не мора да бидеш сам.",
      "Не мораш да бидеш сам."
     ]
    ],
    [
     "Say in Macedonian (it is forbidden): \"You can't sit there.\"",
     [
      "Не смееш да седиш таму."
     ]
    ],
    [
     "Say in Macedonian (you are not allowed): \"I can't eat peanuts.\"",
     [
      "Не смеам да јадам кикирики."
     ]
    ],
    [
     "Say in Macedonian (use треба): \"You don't need to go.\"",
     [
      "Не треба да одиш."
     ]
    ],
    [
     "Say in Macedonian (use би требало): \"You shouldn't eat so much red meat.\"",
     [
      "Не би требало да јадеш толку многу црвено месо."
     ]
    ]
   ],
   "mistake": [
    "Не смееш да кажеш ништо, ако не ти се кажува.",
    "Не мораш да кажеш ништо, ако не ти се кажува.",
    "Не смееш forbids; to say there is no obligation use не мораш."
   ]
  },
  "dialogue": {
   "title": "Кај лекар",
   "lines": [
    [
     "A",
     "Смеам ли да јадам?",
     "Smeam li da jadam? — Can I eat?"
    ],
    [
     "B",
     "Да, но не би требало да јадеш толку многу црвено месо.",
     "Da, no ne bi trebalo da jadeš tolku mnogu crveno meso. — Yes, but you shouldn't eat so much red meat."
    ],
    [
     "A",
     "А кикирики?",
     "A kikiriki? — And peanuts?"
    ],
    [
     "B",
     "Алергичен си на кикирики, нели?",
     "Alergičen si na kikiriki, neli? — You're allergic to peanuts, aren't you?"
    ],
    [
     "A",
     "Да, не смеам да јадам кикирики.",
     "Da, ne smeam da jadam kikiriki. — Yes, I can't eat peanuts."
    ],
    [
     "B",
     "Би требало да спиеш повеќе.",
     "Bi trebalo da spieš poveḱe. — You should sleep more."
    ],
    [
     "A",
     "Мора ли да останам во кревет?",
     "Mora li da ostanam vo krevet? — Do I have to stay in bed?"
    ],
    [
     "B",
     "Не мораш. Сега смееш да одиш дома.",
     "Ne moraš. Sega smeeš da odiš doma. — You don't have to. You can go home now."
    ]
   ],
   "qs": [
    {
     "q": "What should A eat less of?",
     "a": [
      "red meat",
      "meat"
     ]
    },
    {
     "q": "Does A have to stay in bed?",
     "a": [
      "no",
      "no, A can go home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Никогаш не сум бил…: experiences and results",
  "goal": "Talk about experiences and results: what you have, have never, have not yet and have just done.",
  "can": [
   "Use сум + -л form: никогаш не сум бил, сум бил во брак",
   "Ask Си … ли некогаш …? (Have you ever …?)",
   "Use сѐ уште не (not yet) and штотуку (just)"
  ],
  "words": [
   [
    "штотуку",
    "just (a moment ago)",
    "adv",
    "štotuku"
   ],
   [
    "сѐ уште",
    "still; (with не) not yet",
    "adv",
    "sè ušte"
   ],
   [
    "некогаш",
    "ever; sometimes",
    "adv",
    "nekogaš"
   ],
   [
    "досега",
    "so far, until now",
    "adv",
    "dosega"
   ],
   [
    "искуство",
    "experience",
    "n",
    "iskustvo"
   ],
   [
    "последен пат",
    "the last time",
    "phrase",
    "posleden pat"
   ],
   [
    "гладен",
    "hungry",
    "adj",
    "gladen"
   ],
   [
    "брод",
    "ship, boat",
    "n",
    "brod"
   ],
   [
    "заврши",
    "to finish",
    "v",
    "završi"
   ],
   [
    "размислува",
    "to think about, consider",
    "v",
    "razmisluva"
   ],
   [
    "олку",
    "so, this (much)",
    "adv",
    "olku"
   ],
   [
    "почетокот",
    "the beginning",
    "n",
    "početokot"
   ]
  ],
  "grammar": {
   "title": "Experiences and results: сум + -л form, сѐ уште не, штотуку",
   "summary": "An experience without a date uses сум + the -л form: Никогаш не сум бил во Бостон. — I've never been to Boston.",
   "body": [
    "To talk about an experience without saying when, use **сум, си, сме …** with the -л form of the verb: **Никогаш не сум бил во Бостон** (I've never been to Boston), **Сум бил во брак** (I've been married). The -л form agrees with the subject: **бил, била, биле**. With никогаш the verb is still negated with **не**.",
    "In the third person there is no auxiliary, only the -л form: **Том добро направил** (Tom has done well), **Никогаш не се сретнале** (They've never met).",
    "Ask about experience with **ли** and **некогаш** (ever): **Си размислувал ли некогаш да напишеш книга?** (Have you ever thought about writing a book?). For the most recent time: **Кога последен пат си јадел?** (When's the last time you ate?).",
    "**Сѐ уште не** means \"not yet\": **Сѐ уште не сум бил таму** (I haven't been there yet), **Сѐ уште не сум завршил** (I'm not through yet). **Штотуку** with the aorist means \"just\": **Штотуку зготвив вечера** (I just made dinner), **Штотуку јадев, така што не сум гладен** (I've just eaten so I'm not hungry)."
   ],
   "ex": [
    [
     "Никогаш не сум бил во Бостон.",
     "Nikogaš ne sum bil vo Boston. — I've never been to Boston."
    ],
    [
     "Сум бил во брак.",
     "Sum bil vo brak. — I've been married."
    ],
    [
     "Сѐ уште не сум бил таму.",
     "Sè ušte ne sum bil tamu. — I haven't been there yet."
    ],
    [
     "Си размислувал ли некогаш да напишеш книга?",
     "Si razmisluval li nekogaš da napišeš kniga? — Have you ever thought about writing a book?"
    ],
    [
     "Штотуку јадев, така што не сум гладен.",
     "Štotuku jadev, taka što ne sum gladen. — I've just eaten so I'm not hungry."
    ],
    [
     "Том добро направил.",
     "Tom dobro napravil. — Tom has done well."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian: \"I've never been to Boston.\"",
     [
      "Никогаш не сум бил во Бостон."
     ]
    ],
    [
     "Say in Macedonian: \"I haven't been there yet.\"",
     [
      "Сѐ уште не сум бил таму."
     ]
    ],
    [
     "Say in Macedonian: \"I just made dinner.\"",
     [
      "Штотуку зготвив вечера."
     ]
    ],
    [
     "Say in Macedonian: \"I've never eaten horsemeat.\"",
     [
      "Никогаш не сум јадел месо од коњ."
     ]
    ],
    [
     "Say in Macedonian: \"Have you ever thought about writing a book?\"",
     [
      "Си размислувал ли некогаш да напишеш книга?"
     ]
    ],
    [
     "Say in Macedonian: \"They've never met.\"",
     [
      "Никогаш не се сретнале."
     ]
    ]
   ],
   "mistake": [
    "Никогаш сум бил во Бостон.",
    "Никогаш не сум бил во Бостон.",
    "Никогаш needs не before the verb: Macedonian uses double negation."
   ]
  },
  "dialogue": {
   "title": "Сакаш ли да јадеш?",
   "lines": [
    [
     "A",
     "Сакаш ли да јадеш? Штотуку зготвив вечера.",
     "Sakaš li da jadeš? Štotuku zgotviv večera. — Do you want to eat? I just made dinner."
    ],
    [
     "B",
     "Штотуку јадев, така што не сум гладен.",
     "Štotuku jadev, taka što ne sum gladen. — I've just eaten so I'm not hungry."
    ],
    [
     "A",
     "Никогаш не сум те видел олку зафатен.",
     "Nikogaš ne sum te videl olku zafaten. — I've never seen you so busy."
    ],
    [
     "B",
     "Сѐ уште не сум завршил.",
     "Sè ušte ne sum završil. — I'm not through yet."
    ],
    [
     "A",
     "Си јадел ли некогаш месо од коњ?",
     "Si jadel li nekogaš meso od konj? — Have you ever eaten horsemeat?"
    ],
    [
     "B",
     "Не, никогаш не сум јадел месо од коњ. А ти?",
     "Ne, nikogaš ne sum jadel meso od konj. A ti? — No, I've never eaten horsemeat. And you?"
    ],
    [
     "A",
     "Сум јадел. Не е лошо.",
     "Sum jadel. Ne e lošo. — I have. It's not bad."
    ]
   ],
   "qs": [
    {
     "q": "Why is B not hungry?",
     "a": [
      "B has just eaten",
      "he has just eaten"
     ]
    },
    {
     "q": "Has B ever eaten horsemeat?",
     "a": [
      "no",
      "never"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph (80–150 words) about your experiences: places you have and have never been, things you have not done yet, and something you have just done.",
   "sub": "A good answer uses сум + -л form (сум бил, не сум јадел), никогаш не, сѐ уште не and штотуку with the aorist.",
   "use": [
    "штотуку",
    "сѐ уште",
    "брод"
   ],
   "model": [
    "Никогаш не сум бил во Бостон, а сѐ уште не сум бил ни на брод. Сум бил во Лондон и таму многу ми се допадна. Сум бил и во Охрид, но сѐ уште не сум пливал во езерото. Никогаш не сум јадел месо од коњ. Сѐ уште не сум научил да возам, па секогаш патувам со автобус или со воз. Вчера купив билет за Рим, бидејќи никогаш не сум бил во Италија. Штотуку зготвив вечера, но не сум гладен, па прво ќе го спакувам куферот. Сѐ уште немам доволно искуство, но ова е само почетокот.",
    "The model mixes never, not yet and just, and keeps не before every negated verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Да бев богат…: unreal conditions and wishes",
  "goal": "Talk about unreal situations, regrets and wishes, and give advice with на твое место.",
  "can": [
   "Build unreal conditions: Да бев богат, ќе учев во странство",
   "Express wishes and regrets with камоли да: Камоли да имав кола",
   "Advise with На твое место јас би …"
  ],
  "words": [
   [
    "богат",
    "rich",
    "adj",
    "bogat"
   ],
   [
    "странство",
    "abroad, foreign countries",
    "n",
    "stranstvo"
   ],
   [
    "камоли",
    "if only, I wish",
    "particle",
    "kamoli"
   ],
   [
    "на твое место",
    "if I were you, in your place",
    "phrase",
    "na tvoe mesto"
   ],
   [
    "пречи",
    "to bother, get in the way",
    "v",
    "preči"
   ],
   [
    "лотарија",
    "lottery",
    "n",
    "lotarija"
   ],
   [
    "сила на волја",
    "willpower",
    "phrase",
    "sila na volja"
   ],
   [
    "диета",
    "diet",
    "n",
    "dieta"
   ],
   [
    "жива",
    "alive (feminine)",
    "adj",
    "živa"
   ],
   [
    "патувајќи",
    "travelling",
    "v",
    "patuvajḱi"
   ],
   [
    "тешко",
    "hard, difficult",
    "adv",
    "teško"
   ],
   [
    "посреќни",
    "happier (plural)",
    "adj",
    "posreḱni"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions and wishes: да + past form, ќе + imperfect, камоли",
   "summary": "An unreal condition has да + past form and ќе + imperfect: Да бев богат, ќе учев во странство. — If I were rich, I would study abroad.",
   "body": [
    "For a situation that is not real, start the if-clause with **да** and a past form, and put **ќе** + imperfect in the result: **Да бев богат, ќе учев во странство, но не сум, па не можам** (If I were rich, I would study abroad, but as it is I can't). Compare the real condition with **ако**: **Ако добијам на лотарија, ќе ти купам кола** (If I win the lottery, I'll buy you a car).",
    "The same pattern can look back at the past; the negative result is **немаше да**: **Да знаев дека ќе ти пречи, немаше да го направам** (If I had known it was going to bother you, I wouldn't have done it). Context decides the time: **Да беше сѐ уште жива мајка ми, ќе ми помогнеше** (If my mother were still alive, she would have helped me).",
    "Wishes use **камоли да** + past form: **Камоли да имав кола** (I wish I had a car), **Камоли Том да беше тука** (I wish Tom was here). A regret about the past is negated: **Камоли да не го удрев Том** (I wish I hadn't hit Tom).",
    "Advice: **На твое место јас би му верувал** (If I were you, I would trust him), **Јас би се грижел на твое место** (I'd be worried if I were you). An impersonal judgement uses **ќе беше**: **Убаво ќе беше да беше така** (It would be nice if that were so), **Подобро ќе беше Том да не ѝ купеше пиштол на Мери** (It would've been better if Tom hadn't bought Mary a gun)."
   ],
   "ex": [
    [
     "Да бев богат, ќе учев во странство, но не сум, па не можам.",
     "Da bev bogat, ḱe učev vo stranstvo, no ne sum, pa ne možam. — If I were rich, I would study abroad, but as it is I can't."
    ],
    [
     "Да знаев дека ќе ти пречи, немаше да го направам.",
     "Da znaev deka ḱe ti preči, nemaše da go napravam. — If I had known it was going to bother you, I wouldn't have done it."
    ],
    [
     "Камоли да имав кола.",
     "Kamoli da imav kola. — I wish I had a car."
    ],
    [
     "Камоли да не го удрев Том.",
     "Kamoli da ne go udrev Tom. — I wish I hadn't hit Tom."
    ],
    [
     "На твое место јас би му верувал.",
     "Na tvoe mesto jas bi mu veruval. — If I were you, I would trust him."
    ],
    [
     "Убаво ќе беше да беше така.",
     "Ubavo ḱe beše da beše taka. — It would be nice if that were so."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian (use камоли): \"I wish I had a car.\"",
     [
      "Камоли да имав кола."
     ]
    ],
    [
     "Say in Macedonian (use камоли): \"I wish Tom was here.\"",
     [
      "Камоли Том да беше тука."
     ]
    ],
    [
     "Say in Macedonian: \"If I were you, I would trust him.\"",
     [
      "На твое место јас би му верувал."
     ]
    ],
    [
     "Say in Macedonian: \"If I had known it was going to bother you, I wouldn't have done it.\"",
     [
      "Да знаев дека ќе ти пречи, немаше да го направам."
     ]
    ],
    [
     "Say in Macedonian (use камоли): \"I wish I hadn't hit Tom.\"",
     [
      "Камоли да не го удрев Том."
     ]
    ],
    [
     "Say in Macedonian: \"It would be nice if that were so.\"",
     [
      "Убаво ќе беше да беше така."
     ]
    ]
   ],
   "mistake": [
    "Да бев богат, ќе учам во странство.",
    "Да бев богат, ќе учев во странство.",
    "In an unreal condition the result clause takes ќе + imperfect (учев), not ќе + present."
   ]
  },
  "dialogue": {
   "title": "Камоли да имав кола",
   "lines": [
    [
     "A",
     "Камоли да имав кола.",
     "Kamoli da imav kola. — I wish I had a car."
    ],
    [
     "B",
     "Ако добијам на лотарија, ќе ти купам кола.",
     "Ako dobijam na lotarija, ḱe ti kupam kola. — If I win the lottery, I'll buy you a car."
    ],
    [
     "A",
     "Да бев богат, ќе учев во странство.",
     "Da bev bogat, ḱe učev vo stranstvo. — If I were rich, I would study abroad."
    ],
    [
     "B",
     "Да бев богат, ќе си го минував времето патувајќи.",
     "Da bev bogat, ḱe si go minuvav vremeto patuvajḱi. — If I were rich, I'd pass my time travelling."
    ],
    [
     "A",
     "Камо ли Том да беше тука со нас денес.",
     "Kamo li Tom da beše tuka so nas denes. — I wish Tom was here with us today."
    ],
    [
     "B",
     "Убаво ќе беше да ни се јавуваше.",
     "Ubavo ḱe beše da ni se javuvaše. — It would be nice if he called us."
    ],
    [
     "A",
     "Ќе му се јавам попладнево.",
     "Ḱe mu se javam popladnevo. — I'll call him this afternoon."
    ]
   ],
   "qs": [
    {
     "q": "What would B do if he were rich?",
     "a": [
      "travel",
      "spend his time travelling"
     ]
    },
    {
     "q": "What does B say would be nice?",
     "a": [
      "if Tom called them",
      "if Tom phoned them"
     ]
    }
   ]
  },
  "text": {
   "title": "Да бев богат…",
   "kind": "Opinion",
   "paras": [
    [
     "Да сакавме само да бидеме среќни, лесно ќе беше; но ние сакаме да бидеме посреќни од другите луѓе, а тоа е скоро секогаш тешко, затоа што сметаме дека другите луѓе се посреќни одошто се навистина.",
     "Da sakavme samo da bideme sreḱni, lesno ḱe beše; no nie sakame da bideme posreḱni od drugite luǵe, a toa e skoro sekogaš teško, zatoa što smetame deka drugite luǵe se posreḱni odošto se navistina. — If we only wanted to be happy, it would be easy; but we want to be happier than other people, and that is almost always difficult, since we think them happier than they are."
    ],
    [
     "Многумина велат: „Камоли да имав кола.“ Или: „Да бев богат, ќе си го минував времето патувајќи.“",
     "Mnogumina velat: „Kamoli da imav kola.“ Ili: „Da bev bogat, ḱe si go minuvav vremeto patuvajḱi.“ — Many people say: \"I wish I had a car.\" Or: \"If I were rich, I'd pass my time travelling.\""
    ],
    [
     "Човек никогаш не знае колку вредело нешто пред да го изгуби. Затоа, на твое место јас не би се грижел толку многу за тоа што го немаш.",
     "Čovek nikogaš ne znae kolku vredelo nešto pred da go izgubi. Zatoa, na tvoe mesto jas ne bi se grižel tolku mnogu za toa što go nemaš. — You never realize the value of something till you lose it. So, if I were you, I wouldn't worry so much about what you don't have."
    ]
   ],
   "qs": [
    {
     "q": "Why, according to the text, is it hard to be happier than other people?",
     "a": [
      "we think others are happier than they really are",
      "because we think other people are happier than they are"
     ]
    },
    {
     "q": "What does the writer advise at the end?",
     "a": [
      "not to worry so much about what you do not have",
      "not to worry about what you don't have"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ме замоли да…: reporting requests and advice",
  "goal": "Report requests, orders, advice and pressure: who asked, told or made whom do what.",
  "can": [
   "Report requests with замоли да and замоли да не",
   "Separate a reported command (рече да) from a statement (рече дека)",
   "Use побара (ask for), натера да (make someone) and предложи да (suggest)"
  ],
  "words": [
   [
    "замоли",
    "to ask (someone to do something)",
    "v",
    "zamoli"
   ],
   [
    "побара",
    "to ask for; to look for",
    "v",
    "pobara"
   ],
   [
    "натера",
    "to make, get (someone to do)",
    "v",
    "natera"
   ],
   [
    "предложи",
    "to suggest",
    "v",
    "predloži"
   ],
   [
    "совет",
    "advice",
    "n",
    "sovet"
   ],
   [
    "мислење",
    "opinion",
    "n",
    "mislenje"
   ],
   [
    "лична услуга",
    "personal favour",
    "phrase",
    "lična usluga"
   ],
   [
    "се меша",
    "to interfere, get involved",
    "v",
    "se meša"
   ],
   [
    "исчисти",
    "to clean (up)",
    "v",
    "isčisti"
   ],
   [
    "објасни",
    "to explain",
    "v",
    "objasni"
   ],
   [
    "вистина",
    "truth",
    "n",
    "vistina"
   ],
   [
    "настојуваш",
    "you insist",
    "v",
    "nastojuvaš"
   ]
  ],
  "grammar": {
   "title": "Reported requests and advice: замоли да, побара, натера да",
   "summary": "A reported request is замоли + person + да: Го замолив да ја отвори вратата. — I asked him to open the door.",
   "body": [
    "To report a request, use **замоли** with the person as direct object and **да** + present form: **Го замолив да ја отвори вратата** (I asked him to open the door). A request not to do something puts **не** after да: **Го замолив да не вози брзо** (I asked him not to drive fast), **Ја замолив да не се меша во тоа** (I asked her to stay out of it).",
    "**Побара** means \"ask for\" something, with the person in the indirect form: **Том ѝ побара помош на Мери** (Tom asked Mary for some help), **Том ми побара мислење** (Tom asked for my opinion), **Никој не ми побара совет** (Nobody asked for my advice). It also means \"look for\": **Сега ќе ја побарам** (I'm going to look for her now).",
    "A reported order or piece of advice takes **да** after **рече** or **кажа**, while a reported statement takes **дека**: **Том ми рече да се соочам со вистината** (Tom told me to face the truth) and **Том ни кажа да замолчиме** (Tom told us to stop talking), but **Том ми кажа дека не треба да го правам ова** (Tom told me that I shouldn't be doing this).",
    "To make or get someone to do something use **натера** + **да**: **Том ме натера да му помогнам** (Tom made me help him), **Го натерав брат ми да ми ја исчисти собата** (I had my brother clean my room). A suggestion: **Ти предложи да го посетам Том** (You were the one who suggested I visit Tom); following advice: **Му го послушав советот** (I acted on his advice)."
   ],
   "ex": [
    [
     "Го замолив да ја отвори вратата.",
     "Go zamoliv da ja otvori vratata. — I asked him to open the door."
    ],
    [
     "Ја замолив да не се меша во тоа.",
     "Ja zamoliv da ne se meša vo toa. — I asked her to stay out of it."
    ],
    [
     "Том ѝ побара помош на Мери.",
     "Tom ì pobara pomoš na Meri. — Tom asked Mary for some help."
    ],
    [
     "Том ми рече да се соочам со вистината.",
     "Tom mi reče da se soočam so vistinata. — Tom told me to face the truth."
    ],
    [
     "Том ме натера да му помогнам.",
     "Tom me natera da mu pomognam. — Tom made me help him."
    ],
    [
     "Ти предложи да го посетам Том.",
     "Ti predloži da go posetam Tom. — You were the one who suggested I visit Tom."
    ]
   ],
   "drills": [
    [
     "Say in Macedonian (use замоли): \"I asked him not to drive fast.\"",
     [
      "Го замолив да не вози брзо."
     ]
    ],
    [
     "Say in Macedonian (use побара): \"Tom asked for my opinion.\"",
     [
      "Том ми побара мислење."
     ]
    ],
    [
     "Say in Macedonian (use кажа): \"Tom told us to stop talking.\"",
     [
      "Том ни кажа да замолчиме."
     ]
    ],
    [
     "Say in Macedonian (a command to one person): \"Tell Tom to write me.\"",
     [
      "Кажи му на Том да ми пише."
     ]
    ],
    [
     "Say in Macedonian (use натера): \"I had my brother clean my room.\"",
     [
      "Го натерав брат ми да ми ја исчисти собата."
     ]
    ],
    [
     "Say in Macedonian (a command to one person): \"Ask him to explain it.\"",
     [
      "Замоли го да објасни."
     ]
    ]
   ],
   "mistake": [
    "Том ми рече дека се соочам со вистината.",
    "Том ми рече да се соочам со вистината.",
    "A reported command takes да; дека introduces a reported statement."
   ]
  },
  "dialogue": {
   "title": "Лична услуга",
   "lines": [
    [
     "A",
     "Имам да ти побарам лична услуга.",
     "Imam da ti pobaram lična usluga. — I have a personal favour to ask."
    ],
    [
     "B",
     "Кажи.",
     "Kaži. — Go on."
    ],
    [
     "A",
     "Том ме замоли да дојдам и да му помогнам, но не можам.",
     "Tom me zamoli da dojdam i da mu pomognam, no ne možam. — Tom asked me to come over and help him, but I can't."
    ],
    [
     "B",
     "Зошто не го замолиш брат си?",
     "Zošto ne go zamoliš brat si? — Why don't you ask your brother?"
    ],
    [
     "A",
     "Го замолив, ама не сака да работи.",
     "Go zamoliv, ama ne saka da raboti. — I asked him, but he doesn't want to work."
    ],
    [
     "B",
     "Добро. Ќе одам, ако настојуваш.",
     "Dobro. Ḱe odam, ako nastojuvaš. — All right. I'll go if you insist."
    ],
    [
     "A",
     "Благодарам! Само замоли го да ти објасни што треба да се прави.",
     "Blagodaram! Samo zamoli go da ti objasni što treba da se pravi. — Thanks! Just ask him to explain to you what needs to be done."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom ask A to do?",
     "a": [
      "come over and help him",
      "to come and help him"
     ]
    },
    {
     "q": "Why can't A's brother help?",
     "a": [
      "he doesn't want to work",
      "he does not want to work"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write to a friend (80–150 words) about a busy day: report who asked you to do what, who asked for your opinion, and what advice you were given and followed.",
   "sub": "A good answer reports requests with замоли да, asks with побара, separates рече да (command) from рече дека (statement), and says whether you followed the advice.",
   "use": [
    "замоли",
    "побара",
    "мислење"
   ],
   "model": [
    "Здраво, Ана! Вчера имав многу напорен ден. Наутро Том ме замоли да дојдам и да му помогнам. Потоа ми побара мислење за неговата нова работа. Го замолив да ми објасни што го мачи. Тој ми рече дека шефот бара премногу од него. Јас му реков отворено да разговара со шефот. Попладне мојата шефица ме замоли да останам подолго и ми рече да го завршам извештајот. Вечерта бев многу уморен, па ѝ побарав совет на сестра ми. Таа ми рече да го исклучам телефонот и да се одморам. Ѝ го послушав советот и рано си легнав. А како помина твојот ден?",
    "The model keeps requests (замоли да), asking for something (побара) and a reported command (рече да) clearly apart."
   ]
  }
 }
]);
