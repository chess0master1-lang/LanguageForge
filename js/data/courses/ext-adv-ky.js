import { advBlock } from './_adv.js';

// Kyrgyz B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_KY = advBlock('ky', 25, [
 {
  "level": "A2",
  "title": "Ала алам: can, can’t and may I?",
  "goal": "Say what you can and cannot do with -а / -й + ал-, and ask permission with -сам болобу?",
  "can": [
   "Say what someone can do: сатып ала алабыз, сүйлөй алам",
   "Say what you couldn’t or can’t do: чече албадым, түшүндүрө албайм",
   "Ask permission and say what is possible: сүйлөсөм болобу?, окуса болот, мүмкүн эмес"
  ],
  "words": [
   [
    "муздаткыч",
    "refrigerator",
    "n",
    "muzdatkych"
   ],
   [
    "маселе",
    "problem",
    "n",
    "masele"
   ],
   [
    "эреже",
    "rule",
    "n",
    "ereje"
   ],
   [
    "роман",
    "novel",
    "n",
    "roman"
   ],
   [
    "французча",
    "in French",
    "adv",
    "frantsuzcha"
   ],
   [
    "программа",
    "program",
    "n",
    "programma"
   ],
   [
    "сатып алуу",
    "to buy",
    "v",
    "satyp aluu"
   ],
   [
    "чечүү",
    "to solve",
    "v",
    "chechüü"
   ],
   [
    "түшүндүрүү",
    "to explain",
    "v",
    "tüshündürüü"
   ],
   [
    "албайм",
    "I can’t",
    "v",
    "albaym"
   ],
   [
    "болобу",
    "is it all right? / may I?",
    "phrase",
    "bolobu"
   ],
   [
    "мүмкүн эмес",
    "impossible, cannot be done",
    "phrase",
    "mümkün emes"
   ],
   [
    "сөздүк",
    "dictionary",
    "n",
    "sözdük"
   ],
   [
    "кайдан",
    "from where, where",
    "adv",
    "kaydan"
   ]
  ],
  "grammar": {
   "title": "Ability and permission: -а ал- and -са болобу",
   "summary": "Put the verb in its -а / -й form and add ал- to say “can”: Биз муздаткыч сатып ала алабыз (We can buy a refrigerator).",
   "body": [
    "To say that someone **can** do something, Kyrgyz puts the main verb in its -а / -е / -й form and adds the verb **ал-**, which takes the person ending. In **Биз муздаткыч сатып ала алабыз** (We can buy a refrigerator), **сатып ала** is the verb “buy” and **алабыз** means “we can”. After a vowel the form is -й: **Куштар жыттай алышабы?** (Can birds smell?), where the question particle -бы from A1 sits on the end of **алышабы**.",
    "For **can’t**, the negative -ба- goes on **ал-**, not on the main verb: **Сизге эрежени түшүндүрө албайм** (I can’t explain the rule to you). In the past tense the same idea is **албадым**, “I couldn’t”: **Маселени чече албадым** (I couldn’t solve the problem).",
    "To ask whether something is allowed, use the -са form of the verb with your person ending and add **болобу?** (“is it all right?”): **Французча сүйлөсөм болобу?** (May I speak in French?). Without the question, **-са болот** says that something can be done: **Романды беш тилде окуса болот** (The novel can be read in five languages).",
    "When something cannot be done at all, Kyrgyz often uses **мүмкүн эмес** (“it is not possible”) after a verbal noun in -уу / -үү: **Бул программаны DOS режиминде иштетүү мүмкүн эмес** (This program cannot be run in DOS mode)."
   ],
   "ex": [
    [
     "Биз муздаткыч сатып ала алабыз.",
     "Biz muzdatkych satyp ala alabyz. — We can buy a refrigerator."
    ],
    [
     "Маселени чече албадым.",
     "Maseleni cheche albadym. — I couldn’t solve the problem."
    ],
    [
     "Сизге эрежени түшүндүрө албайм.",
     "Sizge erejeni tüshündürö albaym. — I can’t explain the rule to you."
    ],
    [
     "Французча сүйлөсөм болобу?",
     "Frantsuzcha süylösöm bolobu? — May I speak in French?"
    ],
    [
     "Романды беш тилде окуса болот.",
     "Romandy besh tilde okusa bolot. — The novel can be read in five languages."
    ],
    [
     "Бул программаны DOS режиминде иштетүү мүмкүн эмес.",
     "Bul programmany DOS rejiminde ishtetüü mümkün emes. — This program cannot be run in DOS mode."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: We can buy a refrigerator.",
     [
      "Биз муздаткыч сатып ала алабыз."
     ]
    ],
    [
     "Say in Kyrgyz: I couldn’t solve the problem.",
     [
      "Маселени чече албадым."
     ]
    ],
    [
     "Say in Kyrgyz, to one person you address politely (сиз): I can’t explain the rule to you.",
     [
      "Сизге эрежени түшүндүрө албайм."
     ]
    ],
    [
     "Ask in Kyrgyz: May I speak in French?",
     [
      "Французча сүйлөсөм болобу?"
     ]
    ],
    [
     "Ask in Kyrgyz: Can birds smell?",
     [
      "Куштар жыттай алышабы?"
     ]
    ],
    [
     "Say in Kyrgyz: The novel can be read in five languages.",
     [
      "Романды беш тилде окуса болот."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Жаңы компьютер керекпи?",
   "lines": [
    [
     "A",
     "Маселени чече албадым.",
     "Maseleni cheche albadym. — I couldn’t solve the problem."
    ],
    [
     "B",
     "Кандай маселе?",
     "Kanday masele? — What problem?"
    ],
    [
     "A",
     "Бул программаны DOS режиминде иштетүү мүмкүн эмес.",
     "Bul programmany DOS rejiminde ishtetüü mümkün emes. — This program cannot be run in DOS mode."
    ],
    [
     "B",
     "Мен да чече албайм.",
     "Men da cheche albaym. — I can’t solve it either."
    ],
    [
     "A",
     "Жок, биз муздаткыч сатып ала алабыз, бирок компьютер сатып ала албайбыз.",
     "Jok, biz muzdatkych satyp ala alabyz, birok kompyuter satyp ala albaybyz. — No, we can buy a refrigerator, but we can’t buy a computer."
    ],
    [
     "B",
     "Рахмат!",
     "Rakhmat! — Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "What couldn’t speaker A do?",
     "a": [
      "solve the problem",
      "run the program"
     ]
    },
    {
     "q": "What can they buy?",
     "a": [
      "a refrigerator",
      "a fridge"
     ]
    }
   ]
  },
  "text": {
   "title": "Жаңы тил",
   "kind": "Story",
   "paras": [
    [
     "Мен французча сүйлөй алам, бирок жаза албайм. Мага сөздүк керек.",
     "Men frantsuzcha süylöy alam, birok jaza albaym. Maga sözdük kerek. — I can speak French, but I can’t write it. I need a dictionary."
    ],
    [
     "Кайдан китеп сатып алсам болот? Романды беш тилде окуса болот.",
     "Kaydan kitep satyp alsam bolot? Romandy besh tilde okusa bolot. — Where can I buy books? The novel can be read in five languages."
    ],
    [
     "Мен роман сатып алдым. Азыр мен аны окуй алам.",
     "Men roman satyp aldym. Azyr men any okuy alam. — I bought a novel. Now I can read it."
    ]
   ],
   "qs": [
    {
     "q": "What can the writer do in French, and what can’t they do?",
     "a": [
      "speak but not write",
      "they can speak but cannot write"
     ]
    },
    {
     "q": "What does the writer need?",
     "a": [
      "a dictionary"
     ]
    },
    {
     "q": "What did the writer buy?",
     "a": [
      "a novel"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note about learning a new language: say what you can do, what you can’t do yet, and ask where you can buy books.",
   "sub": "Uses -а / -й + ал- for “can”, ал-ба- for “can’t”, and -сам болот or -сам болобу for a question.",
   "use": [
    "французча",
    "сөздүк"
   ],
   "model": [
    "Мен французча сүйлөй алам, бирок жаза албайм. Мага сөздүк керек. Кайдан китеп сатып алсам болот? Мен роман сатып алдым. Азыр мен аны окуй алам.",
    "The model contrasts алам and албайм in one sentence and asks a polite question with -сам болот."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Тапканын айтышты: reporting what people said",
  "goal": "Report what someone said with деп after a quote and with -ганын + айтты / билдирди.",
  "can": [
   "Report a statement with a quote and деп: …, – деп улантты",
   "Report a fact with -ганын айтты / -ганын билдирген: тапканын айтышты",
   "Report a negative statement: катталбаганын билдирген"
  ],
  "words": [
   [
    "айтты",
    "said, told",
    "v",
    "aytty"
   ],
   [
    "айтышты",
    "they said",
    "v",
    "aytyshty"
   ],
   [
    "билдирген",
    "reported, stated",
    "v",
    "bildirgen"
   ],
   [
    "кабарлаган",
    "reported, announced",
    "v",
    "kabarlagan"
   ],
   [
    "улантты",
    "continued",
    "v",
    "ulantty"
   ],
   [
    "полиция",
    "police",
    "n",
    "politsiya"
   ],
   [
    "сөөк",
    "body (of a dead person)",
    "n",
    "söök"
   ],
   [
    "коркунуч",
    "danger, threat",
    "n",
    "korkunuch"
   ],
   [
    "экипаж",
    "crew",
    "n",
    "ekipaj"
   ],
   [
    "билдирүү",
    "statement, message",
    "n",
    "bildirüü"
   ],
   [
    "териштирүү",
    "to investigate",
    "v",
    "terishtirüü"
   ],
   [
    "деп",
    "saying (quote marker)",
    "particle",
    "dep"
   ]
  ],
  "grammar": {
   "title": "Reported speech: деп and -ганын айтты",
   "summary": "Turn a statement into an object with -ганын and add a verb of saying: Алар бир нерсе тапканын айтышты (They said that they found something).",
   "body": [
    "The simplest way to report words is to give them, then add **деп** (“saying”) and a verb of saying. In **“Бул иш маанилүү. Биздин система талаптагыдай иштеп жатат”, - деп улантты** (He went on to say, “This case is serious…”) the quote comes first, then **деп улантты**. The reported words can also stand without quotation marks: **Аристархус деген киши … Күн системасы күндү айланат деп кабарлаган** (a man called Aristarchus said that the Solar System moved around the Sun).",
    "The second way turns the reported fact into a noun phrase. The verb takes the participle **-ган**, the possessive **-ы**, and the accusative **-н**: **тап-кан-ы-н**. Then comes **айтты** or **билдирди**: **Алар бир нерсе тапканын айтышты** (They said that they found something). The same pattern appears in **Полиция сөөк ал жерде бир күндөй турганын билдирген** (Police said that the body had been there for about a day).",
    "For an action still in progress, the -ганын ending goes on **жат-**: **АКШнын деңиздик аскер флоту инцидентти териштирип жатканын айтты** (The US Navy said they were investigating the incident). For a negative report, the negative **-ба-** comes before -ган: **катталбаганын билдирген** (said that … were not recorded), and with **тур-** the negative sits on the main verb: **коркунуч жаратпай турганын айтты** (said it poses no threat).",
    "The verb of saying agrees with its subject like any verb: **айтты** (he / she said), **айтышты** (they said). **Билдирген** and **кабарлаган** end in -ган and are common in news reports."
   ],
   "ex": [
    [
     "Алар бир нерсе тапканын айтышты.",
     "Alar bir nerse tapkanyn aytyshty. — They said that they found something."
    ],
    [
     "Полиция сөөк ал жерде бир күндөй турганын билдирген.",
     "Politsiya söök al jerde bir kündöy turganyn bildirgen. — Police said that the body appeared to have been there for about a day."
    ],
    [
     "АКШнын деңиздик аскер флоту инцидентти териштирип жатканын айтты.",
     "AKShnyn dengizdik asker flotu intsidentti terishtirip jatkanyn aytty. — The US Navy also said they were investigating the incident."
    ],
    [
     "Улуттук бороон-чапкын борбору (NHC) Джерринин учурда эч кандай коркунуч жаратпай турганын айтты.",
     "Uluttuk boroon-chapkyn borboru (NHC) Djerrinin uchurda ech kanday korkunuch jaratpay turganyn aytty. — The National Hurricane Center (NHC) says that at this point Jerry poses no threat to land."
    ],
    [
     "Түндүк Мариан аралдарындагы өзгөчө кырдаалдар боюнча башкармалык элде зыян тартуулар катталбаганын билдирген.",
     "Tündük Marian araldaryndagy özgöchö kyrdaaldar boyuncha bashkarmalyk elde zyyan tartuular kattalbaganyn bildirgen. — The Northern Marianas emergency management office said that there were no damages reported in the nation."
    ],
    [
     "\"Бул иш маанилүү. Биздин система талаптагыдай иштеп жатат\", - деп улантты.",
     "\"Bul ish maanilüü. Bizdin sistema talaptagyday ishtep jatat\", - dep ulantty. — He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: They said that they found something.",
     [
      "Алар бир нерсе тапканын айтышты."
     ]
    ],
    [
     "Say in Kyrgyz: Police said that the body had been there for about a day.",
     [
      "Полиция сөөк ал жерде бир күндөй турганын билдирген."
     ]
    ],
    [
     "Say in Kyrgyz: The US Navy said they were investigating the incident.",
     [
      "АКШнын деңиздик аскер флоту инцидентти териштирип жатканын айтты."
     ]
    ],
    [
     "Ask in Kyrgyz: What else did the police say?",
     [
      "Полиция дагы эмне деди?"
     ]
    ],
    [
     "Say in Kyrgyz: After that, the police said they were investigating the event.",
     [
      "Андан кийин полиция окуяны териштирип жатканын айтты."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Жаңылыктар",
   "lines": [
    [
     "A",
     "Жаңылыктарды көрөсүңбү?",
     "Jangylyktardy körösüngbü? — Do you watch the news?"
    ],
    [
     "B",
     "Ооба. Полиция сөөк ал жерде бир күндөй турганын билдирген.",
     "Ooba. Politsiya söök al jerde bir kündöy turganyn bildirgen. — Yes. Police said that the body had been there for about a day."
    ],
    [
     "A",
     "Полиция дагы эмне деди?",
     "Politsiya dagy emne dedi? — What else did the police say?"
    ],
    [
     "B",
     "Алар бир нерсе тапканын айтышты.",
     "Alar bir nerse tapkanyn aytyshty. — They said that they found something."
    ],
    [
     "A",
     "Андан кийин эмне болду?",
     "Andan kiyin emne boldu? — What happened after that?"
    ],
    [
     "B",
     "Андан кийин полиция окуяны териштирип жатканын айтты.",
     "Andan kiyin politsiya okuyany terishtirip jatkanyn aytty. — After that, the police said they were investigating the event."
    ]
   ],
   "qs": [
    {
     "q": "How long had the body been there, according to the police?",
     "a": [
      "about a day",
      "a day"
     ]
    },
    {
     "q": "What are the police doing now?",
     "a": [
      "investigating",
      "investigating the event"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Алгач, андан кийин: telling events in order",
  "goal": "Tell events in order with алгач / андан кийин and link them with -ганда, -гандан кийин, -га чейин and -ордон мурун.",
  "can": [
   "Order steps with алгач, адегенде, андан соң, андан кийин",
   "Say when and after: чыкканда, келген убакта, жеңгенден кийин",
   "Say before and until: сериалына чейин, конордон 10 мүнөт мурун"
  ],
  "words": [
   [
    "алгач",
    "first, at first",
    "adv",
    "algach"
   ],
   [
    "адегенде",
    "first, to begin with",
    "adv",
    "adegende"
   ],
   [
    "андан соң",
    "after that",
    "phrase",
    "andan song"
   ],
   [
    "андан кийин",
    "after that, then",
    "phrase",
    "andan kiyin"
   ],
   [
    "лампа",
    "lamp, light bulb",
    "n",
    "lampa"
   ],
   [
    "кабель",
    "cable",
    "n",
    "kabel"
   ],
   [
    "өчүргүч",
    "switch",
    "n",
    "öchürgüch"
   ],
   [
    "өчүрүү",
    "to switch off; to put out",
    "v",
    "öchürüü"
   ],
   [
    "кырсык",
    "accident",
    "n",
    "kyrsyk"
   ],
   [
    "куткаруу",
    "rescue",
    "n",
    "kutkaruu"
   ],
   [
    "жарылуу",
    "to explode",
    "v",
    "jaryluu"
   ],
   [
    "калем",
    "pencil",
    "n",
    "kalem"
   ]
  ],
  "grammar": {
   "title": "Time clauses: -ганда, -гандан кийин, -га чейин",
   "summary": "Add -гандан кийин to a verb to say “after doing”: Лампа жүз сааттан ашуун иштегенден кийин … жанбай калат (After a lamp has worked for over a hundred hours … it stops working).",
   "body": [
    "To list steps, Kyrgyz uses **алгач** or **адегенде** (“first”) and **андан соң** / **андан кийин** (“after that”). **Алгач кабелди ажыратуу же лампанын өчүргүчүн өчүрүү керек** (First, the switch must be turned off or the cable disconnected); **Трицератопс адегенде … жалбырактарды сыйрып, андан соң өзөгүн жеген ыктымал** (a Triceratops probably first stripped the leaves, then ate the trunk).",
    "**When** a clause is a time clause, the verb takes the participle **-ган** plus the locative **-да**: **Калем чыкканда, ал көп кишилерге жаккан** (When the pencil came out, many people liked it). A longer version is **-ган убакта**, “at the time when”: **Аткаминер квартирага келген убакта, ал квартира жарылып кетти** (When the official arrived, the apartment exploded).",
    "**After** is the ablative **-дан** plus **кийин**. With a noun: **кырсыктан кийин** (after the accident). With a verb, the -ган participle comes first: **Англия Данелауду кайра жеңгенден кийин, анда көпкө чейин тынчтык өкүм сүргөн** (After England reconquered the Danelaw, there was a long period of peace).",
    "**Before** and **until** use the dative **-га** plus **чейин**: **Саймон Симпсондор сериалына чейин … иштеген** (Before The Simpsons, Simon worked…). Before an action, the future participle -ор takes the ablative and **мурун**: **Экинчи жолу кайрылып конордон 10 мүнөт мурун ал жоголуп кеткен** (About ten minutes before it was due to land, it disappeared)."
   ],
   "ex": [
    [
     "Алгач кабелди ажыратуу же лампанын өчүргүчүн өчүрүү керек.",
     "Algach kabeldi ajyratuu je lampanyn öchürgüchün öchürüü kerek. — First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Калем чыкканда, ал көп кишилерге жаккан.",
     "Kalem chykkanda, al köp kishilerge jakkan. — When the pencil came out, it was a good friend to many people."
    ],
    [
     "Аткаминер квартирага келген убакта, ал квартира жарылып кетти.",
     "Atkaminer kvartiraga kelgen ubakta, al kvartira jarylyp ketti. — When the official arrived, the apartment exploded."
    ],
    [
     "Англия Данелауду кайра жеңгенден кийин, анда көпкө чейин тынчтык өкүм сүргөн.",
     "Angliya Danelaudu kayra jenggenden kiyin, anda köpkö cheyin tynchtyk öküm sürgön. — England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Экинчи жолу кайрылып конордон 10 мүнөт мурун ал жоголуп кеткен.",
     "Ekinchi jolu kayrylyp konordon 10 münöt murun al jogolup ketken. — About ten minutes before it was due to land from its second approach it disappeared."
    ],
    [
     "Гибсонду кырсыктан кийин ооруканага алып барышкан, бирок ал көп өтпөй жан берген.",
     "Gibsondu kyrsyktan kiyin oorukanaga alyp baryshkan, birok al köp ötpöy jan bergen. — After the accident occurred, Gibson was transported to a hospital but died shortly afterwards."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: When the official arrived, the apartment exploded.",
     [
      "Аткаминер квартирага келген убакта, ал квартира жарылып кетти."
     ]
    ],
    [
     "Say in Kyrgyz: When the pencil came out, many people liked it.",
     [
      "Калем чыкканда, ал көп кишилерге жаккан."
     ]
    ],
    [
     "Say in Kyrgyz: First, the cable must be disconnected or the lamp’s switch turned off.",
     [
      "Алгач кабелди ажыратуу же лампанын өчүргүчүн өчүрүү керек."
     ]
    ],
    [
     "Say in Kyrgyz: After that, we must buy a new lamp.",
     [
      "Андан кийин жаңы лампа сатып алуу керек."
     ]
    ],
    [
     "Say in Kyrgyz: The rescue team finally put out the fire at 23:35.",
     [
      "Өрттү акыры саат 23:35 болгондо куткаруу тобу өчүрдү."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Лампа жанбай калды",
   "lines": [
    [
     "A",
     "Лампа жанбай калды.",
     "Lampa janbay kaldy. — The lamp has stopped working."
    ],
    [
     "B",
     "Лампа жүз сааттан ашуун иштегенден кийин анын ичиндеги жылуулук жиби күйөт жана лампа жанбай калат.",
     "Lampa jüz saattan ashuun ishtegenden kiyin anyn ichindegi jyluuluk jibi küyöt jana lampa janbay kalat. — After hundreds of hours of operation the filament in the bulb burns out and the bulb no longer works."
    ],
    [
     "A",
     "Эмне кылуу керек?",
     "Emne kyluu kerek? — What needs to be done?"
    ],
    [
     "B",
     "Алгач кабелди ажыратуу же лампанын өчүргүчүн өчүрүү керек.",
     "Algach kabeldi ajyratuu je lampanyn öchürgüchün öchürüü kerek. — First, the switch needs to be turned off or the cable disconnected."
    ],
    [
     "A",
     "Андан кийин?",
     "Andan kiyin? — And after that?"
    ],
    [
     "B",
     "Андан кийин жаңы лампа сатып алуу керек.",
     "Andan kiyin jangy lampa satyp aluu kerek. — After that, you need to buy a new lamp."
    ],
    [
     "A",
     "Рахмат!",
     "Rakhmat! — Thanks!"
    ]
   ],
   "qs": [
    {
     "q": "Why did the lamp stop working?",
     "a": [
      "the filament burned out",
      "it worked for over a hundred hours"
     ]
    },
    {
     "q": "What is the first step?",
     "a": [
      "switch it off or disconnect the cable",
      "disconnect the cable"
     ]
    }
   ]
  },
  "text": {
   "title": "Квартирадагы жарылуу",
   "kind": "Article",
   "paras": [
    [
     "Аткаминер квартирага келген убакта, ал квартира жарылып кетти. Батирде бир да жан жок эле.",
     "Atkaminer kvartiraga kelgen ubakta, al kvartira jarylyp ketti. Batirde bir da jan jok ele. — When the official arrived, the apartment exploded. No one was inside the apartment."
    ],
    [
     "Өрттү акыры саат 23:35 болгондо куткаруу тобу өчүрдү. Эч ким жаракат алган жок.",
     "Örttü akyry saat 23:35 bolgondo kutkaruu tobu öchürdü. Ech kim jarakat algan jok. — Fire rescue crews eventually put out the fire at 23:35. No one was injured."
    ],
    [
     "Андан кийин полиция окуяны териштирип жатканын айтты.",
     "Andan kiyin politsiya okuyany terishtirip jatkanyn aytty. — After that, the police said they were investigating the event."
    ]
   ],
   "qs": [
    {
     "q": "What happened when the official arrived?",
     "a": [
      "the apartment exploded"
     ]
    },
    {
     "q": "When was the fire put out?",
     "a": [
      "at 23:35",
      "11:35 pm"
     ]
    },
    {
     "q": "What did the police do after that?",
     "a": [
      "investigated",
      "said they were investigating"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Болгондуктан, -дан улам: giving reasons",
  "goal": "Give reasons inside a sentence with -гандыктан, -дан улам, себеп болот and анын айынан.",
  "can": [
   "Give a reason with a clause in -гандыктан: сүрүлүү аз болгондуктан",
   "Give a cause with a noun and -дан улам: чарчоодон улам",
   "Name a cause with себеп болот and анын айынан"
  ],
  "words": [
   [
    "улам",
    "because of (after -дан)",
    "postp",
    "ulam"
   ],
   [
    "айынан",
    "because of, owing to",
    "postp",
    "ayynan"
   ],
   [
    "себеп болот",
    "causes, is the reason for",
    "phrase",
    "sebep bolot"
   ],
   [
    "сүрүлүү",
    "friction",
    "n",
    "sürülüü"
   ],
   [
    "тоңгон",
    "frozen, icy",
    "adj",
    "tonggon"
   ],
   [
    "кардуу",
    "snowy",
    "adj",
    "karduu"
   ],
   [
    "чарчоо",
    "tiredness, fatigue",
    "n",
    "charchoo"
   ],
   [
    "медаль",
    "medal",
    "n",
    "medal"
   ],
   [
    "асфальт",
    "asphalt",
    "n",
    "asfalt"
   ],
   [
    "бороондуу",
    "stormy",
    "adj",
    "boroonduu"
   ],
   [
    "даярдык",
    "preparation",
    "n",
    "dayardyk"
   ]
  ],
  "grammar": {
   "title": "Reasons: -гандыктан, -дан улам, себеп болот",
   "summary": "Add -гандыктан to a verb to give a reason: … сүрүлүү аз болгондуктан, … унааңыз асфальттагыдай жүрө албайт (… because friction is low, your car cannot drive as on asphalt).",
   "body": [
    "To give a reason as a whole clause, Kyrgyz builds on the participle **-ган**: **-ган + -дык + -тан** gives **-гандыктан**, “because”. The reason clause comes first: **Тоңгон жана кардуу жолдордо сүрүлүү аз болгондуктан, ал жерде унааңыз асфальттагыдай жүрө албайт** (On icy and snowy roads friction is low, so your car cannot drive as on bare asphalt). With a passive verb: **Күнүнө болгону он сегиз медаль берилгендиктен, бир нече өлкө медаль пьедесталына чыга алган жок** (With only eighteen medals a day, several countries failed to reach the podium).",
    "When the cause is a noun, put it in the ablative **-дан / -ден** and add **улам**, “because of”: **Өлүмдөрдүн көбү агымга каршы сүзүүдөгү чарчоодон улам болот** (Most deaths happen because of fatigue from swimming against the current). Another example: **Үстүңкү чыңалуудан улам болот ийнеси суунун үстүндө калкып турат** (The steel needle floats because of surface tension).",
    "To present something as the cause of a result, use the dative with **себеп болот**: **Суудагы уулуу заттардын жогорку концентрациясы көп балыктардын өлүмүнө себеп болот** (High concentrations of toxin in the water cause many fish to die). For an unwanted result, **анын айынан** means “because of it”: **Жайдын өтө узун күндөрү уйкунун жетишсиздигине алып келип, анын айынан ден соолукта көйгөйлөр жаралышы мүмкүн** (Very long summer days can lead to too little sleep, and health problems because of it).",
    "Across two sentences, the connector **ошондуктан** (taught at B2) still works; here the reason sits inside one sentence. **Эмне үчүн?** asks for a reason, as at A1."
   ],
   "ex": [
    [
     "Тоңгон жана кардуу жолдордо сүрүлүү аз болгондуктан, ал жерде унааңыз асфальттагыдай жүрө албайт.",
     "Tonggon jana karduu joldordo sürülüü az bolgonduktan, al jerde unaangyz asfalttagyday jürö albayt. — On icy and snowy roadways, friction is low and you cannot drive as if you were on bare asphalt."
    ],
    [
     "Күнүнө болгону он сегиз медаль берилгендиктен, бир нече өлкө медаль пьедесталына чыга алган жок.",
     "Kününö bolgonu on segiz medal berilgendikten, bir neche ölkö medal pedestalyna chyga algan jok. — With only eighteen medals available a day, a number of countries have failed to make the medal podium."
    ],
    [
     "Өлүмдөрдүн көбү агымга каршы сүзүүдөгү чарчоодон улам болот.",
     "Ölümdördün köbü agymga karshy süzüüdögü charchoodon ulam bolot. — Most deaths happen as result of fatigue trying to swim back against the current."
    ],
    [
     "Үстүңкү чыңалуудан улам болот ийнеси суунун үстүндө калкып турат.",
     "Üstüngkü chyngaluudan ulam bolot iynesi suunun üstündö kalkyp turat. — The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Суудагы уулуу заттардын жогорку концентрациясы көп балыктардын өлүмүнө себеп болот.",
     "Suudagy uuluu zattardyn jogorku kontsentratsiyasy köp balyktardyn ölümünö sebep bolot. — Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Жайдын өтө узун күндөрү уйкунун жетишсиздигине алып келип, анын айынан ден соолукта көйгөйлөр жаралышы мүмкүн.",
     "Jaydyn ötö uzun kündörü uykunun jetishsizdigine alyp kelip, anyn ayynan den soolukta köygöylör jaralyshy mümkün. — The very long days in the summer can lead to problems getting sufficient sleep and associated health issues."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Most deaths happen because of fatigue from swimming against the current.",
     [
      "Өлүмдөрдүн көбү агымга каршы сүзүүдөгү чарчоодон улам болот."
     ]
    ],
    [
     "Say in Kyrgyz: The steel needle floats on the water because of surface tension.",
     [
      "Үстүңкү чыңалуудан улам болот ийнеси суунун үстүндө калкып турат."
     ]
    ],
    [
     "Say in Kyrgyz: Because only eighteen medals are given a day, several countries could not reach the podium.",
     [
      "Күнүнө болгону он сегиз медаль берилгендиктен, бир нече өлкө медаль пьедесталына чыга алган жок."
     ]
    ],
    [
     "Say in Kyrgyz: High concentrations of poison in the water cause many fish to die.",
     [
      "Суудагы уулуу заттардын жогорку концентрациясы көп балыктардын өлүмүнө себеп болот."
     ]
    ],
    [
     "Say in Kyrgyz: That is why I am going on foot today.",
     [
      "Ошондуктан бүгүн жөө барам."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Кышкы жол",
   "lines": [
    [
     "A",
     "Эмне үчүн?",
     "Emne üchün? — Why?"
    ],
    [
     "B",
     "Тоңгон жана кардуу жолдордо сүрүлүү аз болгондуктан, ал жерде унааңыз асфальттагыдай жүрө албайт.",
     "Tonggon jana karduu joldordo sürülüü az bolgonduktan, al jerde unaangyz asfalttagyday jürö albayt. — On icy and snowy roads friction is low, so your car cannot drive as it does on asphalt."
    ],
    [
     "A",
     "Бороондуу мезгилде абдан көп кар жаап, эң кыска убакта тыгылып калууңуз мүмкүн.",
     "Boroonduu mezgilde abdan köp kar jaap, eng kyska ubakta tygylyp kaluunguz mümkün. — During blizzards enough snow can fall to get you stuck in very little time."
    ],
    [
     "B",
     "Ооба. Ошондуктан бүгүн жөө барам.",
     "Ooba. Oshonduktan bügün jöö baram. — Yes. That is why I am going on foot today."
    ],
    [
     "A",
     "Суук аба ырайы балким даярдык көрбөгөндөр туш боло турган жалгыз чыныгы коркунуч.",
     "Suuk aba yrayy balkim dayardyk körbögöndör tush bolo turgan jalgyz chynygy korkunuch. — Cold weather is perhaps the only real danger the unprepared will face."
    ],
    [
     "B",
     "Туура.",
     "Tuura. — Right."
    ]
   ],
   "qs": [
    {
     "q": "Why can’t a car drive normally on icy roads?",
     "a": [
      "friction is low",
      "low friction"
     ]
    },
    {
     "q": "How is speaker B travelling today?",
     "a": [
      "on foot",
      "walking"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a warning for travellers in winter (80–100 words): explain why driving is hard and what can happen in a storm.",
   "sub": "Gives at least one reason with -гандыктан, one cause with -дан улам or себеп болот, and a conclusion with ошондуктан.",
   "use": [
    "сүрүлүү",
    "бороондуу",
    "даярдык"
   ],
   "model": [
    "Урматтуу жолоочулар! Тоңгон жана кардуу жолдордо сүрүлүү аз болгондуктан, ал жерде унааңыз асфальттагыдай жүрө албайт. Унааны тез токтотуу да кыйын, ошондуктан жай айдаңыз. Бороондуу мезгилде абдан көп кар жаап, эң кыска убакта тыгылып калууңуз мүмкүн. Күчтүү шамалдан улам жол жакшы көрүнбөйт. Суук аба ырайы даярдык көрбөгөндөр үчүн өзгөчө коркунучтуу. Жолго чыгардан мурун аба ырайы жөнүндө маалыматты караңыз. Жылуу кийим, тамак жана суу алууну унутпаңыз. Эгер жолдо калсаңыз, унаадан алыс кетпеңиз жана жардам чакырыңыз. Бүгүн кечинде күчтүү бороон болушу мүмкүн. Ошондуктан жолго чыкпай, үйдө калганыңыз жакшы.",
    "The model states a reason with -гандыктан, names a cause with -дан улам, gives consequences with мүмкүн, and closes with ошондуктан."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Болгон эмесмин: experiences, since and not yet",
  "goal": "Talk about experiences and results so far with -ган эмес, -ган жок, бери, али and азырынча.",
  "can": [
   "Say you have never done something: болгон эмесмин, корккон эмес",
   "Say how long and since when: үч жылдан бери, андан бери, 1959-ж. бери",
   "Say “not yet” and “so far”: али учкуч эмес, азырынча белгисиз"
  ],
  "words": [
   [
    "бери",
    "since",
    "postp",
    "beri"
   ],
   [
    "азырынча",
    "so far, for now",
    "adv",
    "azyryncha"
   ],
   [
    "али",
    "yet, still",
    "adv",
    "ali"
   ],
   [
    "белгисиз",
    "unknown",
    "adj",
    "belgisiz"
   ],
   [
    "болгон эмесмин",
    "I have never been",
    "phrase",
    "bolgon emesmin"
   ],
   [
    "тастыкталган жок",
    "has not been confirmed",
    "phrase",
    "tastyktalgan jok"
   ],
   [
    "жаза",
    "punishment",
    "n",
    "jaza"
   ],
   [
    "үйрөнүү",
    "to learn",
    "v",
    "üyrönüü"
   ],
   [
    "учкуч",
    "pilot",
    "n",
    "uchkuch"
   ],
   [
    "бейтап",
    "patient",
    "n",
    "beytap"
   ],
   [
    "Германия",
    "Germany",
    "n",
    "Germaniya"
   ],
   [
    "Франция",
    "France",
    "n",
    "Frantsiya"
   ]
  ],
  "grammar": {
   "title": "Experience and results: -ган эмес, бери, али",
   "summary": "Use -ган эмес to say something has never happened: Мен али Францияда болгон эмесмин (I have never been to France yet).",
   "body": [
    "To say that something has **never** happened, put the verb in the participle **-ган** and add **эмес** with a person ending: **Мозасавр … башка эч кимден корккон эмес** (Mosasaurus feared nothing else); **Ал … эч кандай жаза тарткан эмес** (he was never punished). For yourself, **эмесмин**: **Мен али Францияда болгон эмесмин** (I have not been to France yet).",
    "To say that something has **not happened so far**, use **-ган жок**: **Азырынча H5N1 оорусуна тиешелүү шектер Дания жана Хорватияда тастыкталган жок** (So far, suspected H5N1 cases in Denmark and Croatia have not been confirmed). **Азырынча** means “so far, for now”: **анын аты аларга азырынча белгисиз** (his name is still unknown to them).",
    "**Since** is **бери** after the ablative: **Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү** (Since then, China’s economy has grown 90 times). With a verb, the -ган participle takes the ablative: **Видаль Каталан борборуна көчүп баргандан бери 49 оюнга … катышкан** (Since moving to the Catalan capital, Vidal had played 49 games). A year can stand before **бери** directly: **1959-ж. бери Самоанын расмий борбору болуп келген** (has been the official capital of Samoa since 1959), where **болуп келген** means “has been (all along)”.",
    "**Али** with a negative means “not yet”: **Том али учкуч эмес** (Tom isn’t a pilot yet). A past experience can also be stated plainly with -ган: **Бейтап … Нигерияда болгон** (The patient had been to Nigeria)."
   ],
   "ex": [
    [
     "Том али учкуч эмес.",
     "Tom ali uchkuch emes. — Tom isn’t a pilot yet."
    ],
    [
     "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү.",
     "Kytaydyn ekonomikasy al ubakyttan beri 90 esege östü. — Since then, China’s economic size has grown by 90 times."
    ],
    [
     "Апиа 1850-жж. негизделип, 1959-ж. бери Самоанын расмий борбору болуп келген.",
     "Apia 1850-jj. negizdelip, 1959-j. beri Samoanyn rasmiy borboru bolup kelgen. — Apia was founded in the 1850s and has been the official capital of Samoa since 1959."
    ],
    [
     "Азырынча H5N1 оорусуна тиешелүү шектер Дания жана Хорватияда тастыкталган жок.",
     "Azyryncha H5N1 oorusuna tieshelüü shekter Daniya jana Khorvatiyada tastyktalgan jok. — Suspected cases of H5N1 in Croatia and Denmark remain unconfirmed."
    ],
    [
     "Мозасавр өз доорунун эң кооптуу жырткычы болуп, ал башка эч кимден корккон эмес.",
     "Mozasavr öz doorunun eng kooptuu jyrtkychy bolup, al bashka ech kimden korkkon emes. — Mosasaurus was the apex predator of its time, so it feared nothing, except other mosasaurs."
    ],
    [
     "Бейтап Эбола вирусу жуккан учурлар катталган Нигерияда болгон.",
     "Beytap Ebola virusu jukkan uchurlar kattalgan Nigeriyada bolgon. — The patient had been to Nigeria, where some cases of the Ebola virus have occurred."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Tom isn’t a pilot yet.",
     [
      "Том али учкуч эмес."
     ]
    ],
    [
     "Say in Kyrgyz: I don’t know. I have not been to France yet.",
     [
      "Билбейм. Мен али Францияда болгон эмесмин."
     ]
    ],
    [
     "Say in Kyrgyz: I have been learning French for three years.",
     [
      "Мен француз тилин үч жылдан бери үйрөнүп жатам."
     ]
    ],
    [
     "Say in Kyrgyz: Since then, China’s economy has grown 90 times.",
     [
      "Кытайдын экономикасы ал убакыттан бери 90 эсеге өстү."
     ]
    ],
    [
     "Say in Kyrgyz: The patient had been to Nigeria, where cases of the Ebola virus were recorded.",
     [
      "Бейтап Эбола вирусу жуккан учурлар катталган Нигерияда болгон."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Француз тили",
   "lines": [
    [
     "A",
     "Бүгүн мектепте эмнени үйрөндүңүз?",
     "Bügün mektepte emneni üyröndüngüz? — What did you learn at school today?"
    ],
    [
     "B",
     "Француз тилин. Мен француз тилин үч жылдан бери үйрөнүп жатам.",
     "Frantsuz tilin. Men frantsuz tilin üch jyldan beri üyrönüp jatam. — French. I have been learning French for three years."
    ],
    [
     "A",
     "Францияга качан барасыз?",
     "Frantsiyaga kachan barasyz? — When will you go to France?"
    ],
    [
     "B",
     "Билбейм. Мен али Францияда болгон эмесмин.",
     "Bilbeym. Men ali Frantsiyada bolgon emesmin. — I don’t know. I have not been to France yet."
    ],
    [
     "A",
     "Германияга качан барасыз?",
     "Germaniyaga kachan barasyz? — When will you go to Germany?"
    ],
    [
     "B",
     "Германияда да болгон эмесмин.",
     "Germaniyada da bolgon emesmin. — I haven’t been to Germany either."
    ]
   ],
   "qs": [
    {
     "q": "How long has B been learning French?",
     "a": [
      "three years",
      "for three years"
     ]
    },
    {
     "q": "Has B been to France?",
     "a": [
      "no",
      "not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Сатылса керек: deduction and likelihood",
  "goal": "Draw conclusions and weigh likelihood with -са керек, -шы мүмкүн, ыктымал and -гандай сезилди.",
  "can": [
   "Make a confident guess with -са керек: сатылса керек, билип калсаңыз керек",
   "Say what may be or is likely: болушу мүмкүн, жеген ыктымал",
   "Say how something seemed: жок болгондой сезилди"
  ],
  "words": [
   [
    "ыктымал",
    "likely, probably",
    "adj",
    "yktymal"
   ],
   [
    "сезилди",
    "seemed, felt",
    "v",
    "sezildi"
   ],
   [
    "кофе",
    "coffee",
    "n",
    "kofe"
   ],
   [
    "товар",
    "goods, commodity",
    "n",
    "tovar"
   ],
   [
    "динозавр",
    "dinosaur",
    "n",
    "dinozavr"
   ],
   [
    "табылга",
    "find, discovery",
    "n",
    "tabylga"
   ],
   [
    "тумшук",
    "beak",
    "n",
    "tumshuk"
   ],
   [
    "жырткыч",
    "predator",
    "n",
    "jyrtkych"
   ],
   [
    "кемчилик",
    "shortcoming, limitation",
    "n",
    "kemchilik"
   ],
   [
    "адилеттүү",
    "fair, just",
    "adj",
    "adilettüü"
   ]
  ],
  "grammar": {
   "title": "Deduction: -са керек, -шы мүмкүн, ыктымал",
   "summary": "Use -са керек for a confident guess: аймагыңызда анын ар кандай түрү сатылса керек (many types are probably sold in your region).",
   "body": [
    "For a confident conclusion — “must be, surely” — Kyrgyz puts the verb in its **-са** form and adds **керек**: **Кофе дүйнөдө эң көп сатылган товарларга кирет жана аймагыңызда анын ар кандай түрү сатылса керек** (Coffee is one of the most traded goods, and many types are probably sold in your region). With a person ending: **… кемчиликтерин жакшы билип калсаңыз керек** (you probably already know its limitations). Here **керек** does not mean obligation; the **-са** form changes it into a guess.",
    "For a weaker possibility — “may, might” — use the verbal noun in **-ш** with a possessive ending plus **мүмкүн**: **Том эрте менен мында болушу мүмкүн** (Tom will probably be here in the morning). It can also be reported: **… оорунун күчөп кетишине тынчтык орнотуучулар себеп болушу мүмкүн экенин айтты** (stated that the outbreak was likely caused by the peacekeepers).",
    "**Ыктымал** (“likely”) follows a -ган participle for past events or a -ш form for possible ones: **Трицератопс … өзөгүн жеген ыктымал** (A Triceratops probably ate the trunk); **Муз үңкүрлөрүнүн тамдары менен чатырлары урап, жаракалар жабылып калышы ыктымал** (The walls and roofs of ice caves can collapse and cracks can close).",
    "To report an impression rather than a conclusion, use **-гандай сезилди**, “it seemed as if”: **Мага анын мааниси жок болгондой сезилди** (That didn’t seem to make sense to me). The negative **сезилбейт** works the same way: **Жер кыймылдагандай сезилбейт** (The Earth doesn’t feel as if it is moving)."
   ],
   "ex": [
    [
     "Кофе дүйнөдө эң көп сатылган товарларга кирет жана аймагыңызда анын ар кандай түрү сатылса керек.",
     "Kofe düynödö eng köp satylgan tovarlarga kiret jana aymagyngyzda anyn ar kanday türü satylsa kerek. — Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Өз авто унааңызды айдап жүрүп, анын ири унааларга салыштырмалуу кемчиликтерин жакшы билип калсаңыз керек.",
     "Öz avto unaangyzdy aydap jürüp, anyn iri unaalarga salyshtyrmaluu kemchilikterin jakshy bilip kalsangyz kerek. — Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Том эрте менен мында болушу мүмкүн.",
     "Tom erte menen mynda bolushu mümkün. — Tom will probably be here in the morning."
    ],
    [
     "Трицератопс адегенде күчтүү тумшугу менен жалбырактарды сыйрып, андан соң өзөгүн жеген ыктымал.",
     "Tritseratops adegende küchtüü tumshugu menen jalbyraktardy syyryp, andan song özögün jegen yktymal. — A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "Мага анын мааниси жок болгондой сезилди. Албетте, ал адилеттүү эмес болчу.",
     "Maga anyn maanisi jok bolgondoy sezildi. Albette, al adilettüü emes bolchu. — That didn't seem to make sense to me; it certainly wasn't fair."
    ]
   ],
   "drills": [
    [
     "Say in Kyrgyz: Tom will probably be here in the morning.",
     [
      "Том эрте менен мында болушу мүмкүн."
     ]
    ],
    [
     "Say in Kyrgyz: I don’t know, it may be hot.",
     [
      "Билбейм, ысык болушу мүмкүн."
     ]
    ],
    [
     "Say in Kyrgyz: That didn’t seem to make sense to me. Of course, it wasn’t fair.",
     [
      "Мага анын мааниси жок болгондой сезилди. Албетте, ал адилеттүү эмес болчу."
     ]
    ],
    [
     "Say in Kyrgyz: A Triceratops probably first stripped the leaves with its strong beak, then ate the trunk.",
     [
      "Трицератопс адегенде күчтүү тумшугу менен жалбырактарды сыйрып, андан соң өзөгүн жеген ыктымал."
     ]
    ],
    [
     "Say in Kyrgyz: So birds may be a group of dinosaurs.",
     [
      "Ошондуктан, куштар динозаврлардын бир тобу болушу мүмкүн."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Кофе кайдан?",
   "lines": [
    [
     "A",
     "Кофе ысыкпы?",
     "Kofe ysykpy? — Is the coffee hot?"
    ],
    [
     "B",
     "Билбейм, ысык болушу мүмкүн.",
     "Bilbeym, ysyk bolushu mümkün. — I don’t know, it may be hot."
    ],
    [
     "A",
     "Кайдан кофе сатып алсам болот?",
     "Kaydan kofe satyp alsam bolot? — Where can I buy coffee?"
    ],
    [
     "B",
     "Кофе дүйнөдө эң көп сатылган товарларга кирет жана аймагыңызда анын ар кандай түрү сатылса керек.",
     "Kofe düynödö eng köp satylgan tovarlarga kiret jana aymagyngyzda anyn ar kanday türü satylsa kerek. — Coffee is one of the world’s most traded goods, and many types are surely sold in your region."
    ],
    [
     "A",
     "Том кайда?",
     "Tom kayda? — Where is Tom?"
    ],
    [
     "B",
     "Том эрте менен мында болушу мүмкүн.",
     "Tom erte menen mynda bolushu mümkün. — Tom will probably be here in the morning."
    ]
   ],
   "qs": [
    {
     "q": "Is B sure the coffee is hot?",
     "a": [
      "no",
      "no, it may be hot"
     ]
    },
    {
     "q": "When might Tom be here?",
     "a": [
      "in the morning"
     ]
    }
   ]
  },
  "text": {
   "title": "Динозаврлар жана куштар",
   "kind": "Article",
   "paras": [
    [
     "Палеонтологдордун көпчүлүгү динозаврлардын бир тобу тирүү калып, бүгүнкү күндө да жашашат деп айтышат. Алар куштар деп эсептелинет.",
     "Paleontologdordun köpchülügü dinozavrlardyn bir tobu tirüü kalyp, bügünkü kündö da jashashat dep aytyshat. Alar kushtar dep eseptelinet. — Many palaeontologists say that one group of dinosaurs survived and is alive today. We call them birds."
    ],
    [
     "Трицератопс адегенде күчтүү тумшугу менен жалбырактарды сыйрып, андан соң өзөгүн жеген ыктымал. Мозасавр өз доорунун эң кооптуу жырткычы болуп, ал башка эч кимден корккон эмес.",
     "Tritseratops adegende küchtüü tumshugu menen jalbyraktardy syyryp, andan song özögün jegen yktymal. Mozasavr öz doorunun eng kooptuu jyrtkychy bolup, al bashka ech kimden korkkon emes. — A Triceratops probably first stripped off the leaves with its strong beak and then ate the trunk. Mosasaurus was the most dangerous predator of its time and feared no one else."
    ],
    [
     "Табылга куштардын мамыгынын эволюциясы жөнүндө түшүнүк берет. Ошондуктан, куштар динозаврлардын бир тобу болушу мүмкүн.",
     "Tabylga kushtardyn mamygynyn evolyutsiyasy jönündö tüshünük beret. Oshonduktan, kushtar dinozavrlardyn bir tobu bolushu mümkün. — The find gives insight into the evolution of feathers in birds. So birds may be a group of dinosaurs."
    ]
   ],
   "qs": [
    {
     "q": "What do many palaeontologists say about birds?",
     "a": [
      "they are a group of dinosaurs that survived",
      "birds are dinosaurs"
     ]
    },
    {
     "q": "What did a Triceratops probably use its beak for?",
     "a": [
      "to strip off leaves",
      "stripping leaves"
     ]
    },
    {
     "q": "How sure is the writer in the last sentence?",
     "a": [
      "not certain",
      "it is only possible"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Сен, сиз, силер, сиздер: register",
  "goal": "Choose between сен, сиз, силер and сиздер and match every ending to the register.",
  "can": [
   "Address one person informally or politely: көрдүңбү / көрдүңүзбү",
   "Address several people informally or politely: түшүнүшүңөрдү / түшүнүшүңүздөрдү",
   "Keep pronoun and endings in one register: Сиздерге … албайм, кош келиңиздер"
  ],
  "words": [
   [
    "силер",
    "you (plural, informal)",
    "pron",
    "siler"
   ],
   [
    "сиздер",
    "you (plural, polite)",
    "pron",
    "sizder"
   ],
   [
    "каалайм",
    "I want",
    "v",
    "kaalaym"
   ],
   [
    "кош келиңиздер",
    "welcome (to several people, polite)",
    "phrase",
    "kosh kelingizder"
   ],
   [
    "чоң киши",
    "adult, grown-up",
    "n",
    "chong kishi"
   ],
   [
    "үйрөндүңүздөр",
    "you (pl. polite) learned",
    "v",
    "üyröndüngüzdör"
   ],
   [
    "түшүнүшүңүздөрдү",
    "that you (pl. polite) understand",
    "v",
    "tüshünüshüngüzdördü"
   ],
   [
    "кызымды",
    "my daughter (object)",
    "n",
    "kyzymdy"
   ],
   [
    "көрдүңүзбү",
    "did you (polite) see?",
    "v",
    "kördüngüzbü"
   ],
   [
    "Силерге",
    "to you (pl. informal)",
    "pron",
    "Silerge"
   ],
   [
    "Сиздерге",
    "to you (pl. polite)",
    "pron",
    "Sizderge"
   ]
  ],
  "grammar": {
   "title": "Register: four ways to say “you”",
   "summary": "Kyrgyz has four words for “you”: сен, сиз, силер, сиздер — Түшүнүшүңүздөрдү каалайм (I want you all [polite] to understand).",
   "body": [
    "Kyrgyz marks both **number** and **politeness** in “you”. **Сен** is one person you know well; **сиз** is one person you address politely; **силер** is several people, informally; **сиздер** is several people, politely. The dative forms show the four clearly: **Сага / Сизге / Силерге / Сиздерге эрежени түшүндүрө албайм** (I can’t explain the rule to you).",
    "Verb endings follow the same choice. In the past tense: **Кызымды көрдүңбү?** (сен) but **Кызымды көрдүңүзбү?** (сиз) — “Did you see my daughter?” For several people politely: **Бүгүн мектепте эмнени үйрөндүңүздөр?** against singular polite **үйрөндүңүз**. In the present: **Жаңылыктарды көрөсүңбү?** (сен) and **Жаңылыктарды көрөсүзбү?** (сиз).",
    "Possessive endings on nouns and verbal nouns follow too. “I want you to understand” has four forms: **Түшүнүшүңдү каалайм** (сен), **Түшүнүшүңүздү каалайм** (сиз), **Түшүнүшүңөрдү каалайм** (силер), **Түшүнүшүңүздөрдү каалайм** (сиздер). The polite plural adds **-дөр / -дар** on top of the polite singular.",
    "Keep one register through a sentence. **Сен азыр чоң кишисиң** and **Сиз азыр чоң кишисиз** (Now you’re an adult) each match pronoun and ending; with **силер** the course corpus has **Силер азыр чоң киши болдуңар**. Greetings change too: **Кош келиңиз!** to one person, **Кош келиңиздер!** to a group. The polite forms are the safe choice with strangers, older people and in official writing."
   ],
   "ex": [
    [
     "Кызымды көрдүңүзбү?",
     "Kyzymdy kördüngüzbü? — Did you see my daughter?"
    ],
    [
     "Түшүнүшүңүздөрдү каалайм.",
     "Tüshünüshüngüzdördü kaalaym. — I want you to understand."
    ],
    [
     "Силерге эрежени түшүндүрө албайм.",
     "Silerge erejeni tüshündürö albaym. — I can't explain the rule to you."
    ],
    [
     "Бүгүн мектепте эмнени үйрөндүңүздөр?",
     "Bügün mektepte emneni üyröndüngüzdör? — What did you learn at school today?"
    ],
    [
     "Сиз азыр чоң кишисиз.",
     "Siz azyr chong kishisiz. — Now you're an adult."
    ],
    [
     "Силер азыр чоң киши болдуңар.",
     "Siler azyr chong kishi boldungar. — Now you're an adult."
    ]
   ],
   "drills": [
    [
     "Say to a close friend (сен): I want you to understand.",
     [
      "Түшүнүшүңдү каалайм."
     ]
    ],
    [
     "Say to one person you address politely (сиз): I want you to understand.",
     [
      "Түшүнүшүңүздү каалайм."
     ]
    ],
    [
     "Say to a group of friends (силер): I want you to understand.",
     [
      "Түшүнүшүңөрдү каалайм."
     ]
    ],
    [
     "Say to a group you address politely (сиздер): I want you to understand.",
     [
      "Түшүнүшүңүздөрдү каалайм."
     ]
    ],
    [
     "Ask a group you address politely (сиздер): What did you learn at school today?",
     [
      "Бүгүн мектепте эмнени үйрөндүңүздөр?"
     ]
    ],
    [
     "Ask a close friend (сен): Did you see my daughter?",
     [
      "Кызымды көрдүңбү?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Мектепте",
   "lines": [
    [
     "A",
     "Кош келиңиздер!",
     "Kosh kelingizder! — Welcome (to you all)!"
    ],
    [
     "B",
     "Рахмат!",
     "Rakhmat! — Thank you!"
    ],
    [
     "A",
     "Бүгүн мектепте эмнени үйрөндүңүздөр?",
     "Bügün mektepte emneni üyröndüngüzdör? — What did you all learn at school today?"
    ],
    [
     "B",
     "Сиздерге эрежени түшүндүрө албайм.",
     "Sizderge erejeni tüshündürö albaym. — I can’t explain the rule to you."
    ],
    [
     "A",
     "Түшүнүшүңүздөрдү каалайм.",
     "Tüshünüshüngüzdördü kaalaym. — I want you all to understand."
    ],
    [
     "B",
     "Кызымды көрдүңүзбү?",
     "Kyzymdy kördüngüzbü? — Did you see my daughter?"
    ],
    [
     "A",
     "Жок.",
     "Jok. — No."
    ]
   ],
   "qs": [
    {
     "q": "Is speaker A talking to one person or to several?",
     "a": [
      "several",
      "a group"
     ]
    },
    {
     "q": "Which form of “you” does A use?",
     "a": [
      "сиздер",
      "polite plural"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a polite welcome for a group of new learners (100–130 words): greet them, ask what they learned, and say that you want them to understand.",
   "sub": "Uses the polite plural (сиздер) consistently in pronouns, verb endings and the greeting.",
   "use": [
    "кош келиңиздер",
    "үйрөндүңүздөр",
    "түшүнүшүңүздөрдү"
   ],
   "model": [
    "Саламатсыздарбы! Кош келиңиздер! Мен бүгүн абдан кубанычтамын, анткени бизге жаңы окуучулар келди. Бүгүн мектепте эмнени үйрөндүңүздөр? Сиздерге кайсы эреже кыйын болду? Тил үйрөнүү ар дайым эле оңой эмес, бирок бул абдан кызыктуу иш. Мен сиздерге ар бир эрежени жөнөкөй сөздөр менен түшүндүрүп берем, анткени аны жакшы түшүнүшүңүздөрдү каалайм. Эгер бир нерсе түшүнүксүз болсо, мага айтыңыздар. Ката кетирүүдөн коркпоңуздар, анткени каталар да тил үйрөнүүгө жардам берет. Сиздерге күн сайын бир аз окуу жана көбүрөөк сүйлөө керек. Биз сабакта чогуу окуп, жаңы сөздөрдү үйрөнөбүз. Сабактан кийин да мага суроо берсеңиздер болот. Сиздердин оюңуздар мен үчүн абдан маанилүү. Эми мен сиздер жөнүндө көбүрөөк билгим келет. Сиздер кайдан келдиңиздер жана эмне үчүн кыргыз тилин үйрөнүп жатасыздар? Бүгүн келгениңиздер үчүн чоң рахмат! Сиздерге ийгилик каалайм!",
    "Every pronoun and ending stays in the polite plural, so the register never slips."
   ]
  },
  "situations": [
   {
    "prompt": "You are talking to a stranger and ask whether they saw your daughter.",
    "criteria": [
     "Uses the polite singular ending -ңүзбү",
     "Does not use -ңбү"
    ],
    "model": [
     "Кызымды көрдүңүзбү?",
     "Did you see my daughter?"
    ],
    "evidence": [
     "Кызымды көрдүңүзбү?",
     "Did you see my daughter?"
    ]
   },
   {
    "prompt": "You tell a person you have to treat politely that they are an adult now.",
    "criteria": [
     "Uses сиз with -сиз",
     "Does not use сен or -сиң"
    ],
    "model": [
     "Сиз азыр чоң кишисиз.",
     "Now you're an adult."
    ],
    "evidence": [
     "Сиз азыр чоң кишисиз.",
     "Now you're an adult."
    ]
   }
  ]
 }
]);
