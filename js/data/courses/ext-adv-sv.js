import { advBlock } from './_adv.js';

// Swedish B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SV = advBlock('sv', 31, [
 {
  "level": "B1",
  "title": "Om du vill: real conditions",
  "goal": "Set a real condition with om, put it before or after the main clause, and ask permission with Är det okej om …?",
  "can": [
   "Make a real condition with om: Jag gör det om de betalar mig",
   "Start with the om clause and put the verb next: Om skridskorna lutar till höger svänger åkaren åt höger",
   "Ask permission politely: Är det okej om jag sätter mig här?"
  ],
  "words": [
   [
    "okej",
    "OK, all right",
    "adj"
   ],
   [
    "nicka",
    "to nod; nod!",
    "v"
   ],
   [
    "håller med",
    "agree",
    "phrase"
   ],
   [
    "bokar om",
    "reschedule, rebook",
    "phrase"
   ],
   [
    "sätter mig",
    "sit down (I sit myself down)",
    "phrase"
   ],
   [
    "inbjuden",
    "invited",
    "adj"
   ],
   [
    "betalar",
    "pays, pay",
    "v"
   ],
   [
    "eftermiddagen",
    "the afternoon",
    "n"
   ],
   [
    "ring",
    "call! (imperative of ringa)",
    "v"
   ],
   [
    "kunde",
    "could",
    "v"
   ],
   [
    "lutar",
    "tilts, leans",
    "v"
   ],
   [
    "förstår",
    "understand, understands",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with om",
   "summary": "Om sets a condition that may well come true: Du kan gå om du vill (If you want, you can go).",
   "body": [
    "A real condition names something that may well happen and says what follows if it does. Swedish uses **om** ('if'). Both halves simply use the present tense, even when English means the future: **Jag gör det om de betalar mig** (I'll do it if they pay me). This fits the documented fact that Swedish has no inflectional future.",
    "The om clause can follow the main clause, which then keeps its ordinary word order: **Du kan gå om du vill** (If you want, you can go), **Nicka om du håller med** (Nod if you agree), **Nicka om du förstår mig** (Nod if you understand me).",
    "The om clause can also come first. It then fills the first position of the whole sentence, so the main clause starts with its verb and the subject follows: **Om skridskorna lutar till höger svänger åkaren åt höger** (If the skates tilt to the right, the skater turns right): **svänger** comes before **åkaren**. With a command, a resuming **så** often links the two halves: **Om du vill, så ring mig på eftermiddagen** (If you want to, call me this afternoon).",
    "To ask permission, put the condition into a question: **Är det okej om jag sätter mig här?** (Is it OK if I sit here?), **Är det okej med er om vi bokar om?** (Are you OK if we reschedule?).",
    "Keep two other uses of om apart. With a past modal the condition is unreal, not open: **Jag skulle hjälpa er om jag kunde** (I'd help you if I could). After a verb of asking, om means 'whether' and reports a question: **Tom frågade om han var inbjuden** (Tom asked if he was invited)."
   ],
   "ex": [
    [
     "Jag gör det om de betalar mig.",
     "I'll do it if they pay me."
    ],
    [
     "Du kan gå om du vill.",
     "If you want, you can go."
    ],
    [
     "Om du vill, så ring mig på eftermiddagen.",
     "If you want to, call me this afternoon."
    ],
    [
     "Nicka om du förstår mig.",
     "Nod if you understand me."
    ],
    [
     "Är det okej om jag sätter mig här?",
     "Is it OK if I sit here?"
    ],
    [
     "Jag skulle hjälpa er om jag kunde.",
     "I'd help you if I could."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Nod if you agree.",
     [
      "Nicka om du håller med."
     ]
    ],
    [
     "Say in Swedish: I'll do it if they pay me.",
     [
      "Jag gör det om de betalar mig."
     ]
    ],
    [
     "Say in Swedish: Is it OK if I sit here?",
     [
      "Är det okej om jag sätter mig här?"
     ]
    ],
    [
     "Say in Swedish: If you want, you can go.",
     [
      "Du kan gå om du vill."
     ]
    ],
    [
     "Say in Swedish, to several people: Are you OK if we reschedule?",
     [
      "Är det okej med er om vi bokar om?"
     ]
    ]
   ],
   "mistake": [
    "Om skridskorna lutar till höger åkaren svänger åt höger.",
    "Om skridskorna lutar till höger svänger åkaren åt höger.",
    "When the om clause comes first it takes the first position, so the verb of the main clause comes next and the subject after it."
   ]
  },
  "dialogue": {
   "title": "Bokar vi om?",
   "lines": [
    [
     "A",
     "Är det okej om jag sätter mig här?",
     "Is it OK if I sit here?"
    ],
    [
     "B",
     "Ja, det är okej.",
     "Yes, that's OK."
    ],
    [
     "A",
     "Jag har tyvärr inte tid på fredag. Är det okej med er om vi bokar om?",
     "Unfortunately I don't have time on Friday. Are you OK if we reschedule?"
    ],
    [
     "B",
     "Ja. Om du vill, så ring mig på eftermiddagen.",
     "Yes. If you want to, call me this afternoon."
    ],
    [
     "A",
     "Jag gör det om jag kan.",
     "I'll do it if I can."
    ],
    [
     "B",
     "Och om det regnar, så stannar vi hemma.",
     "And if it rains, we'll stay at home."
    ],
    [
     "A",
     "Jag håller med.",
     "I agree."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask first?",
     "a": [
      "If it is OK to sit there",
      "whether A can sit there"
     ]
    },
    {
     "q": "When should A call B?",
     "a": [
      "In the afternoon",
      "this afternoon"
     ]
    },
    {
     "q": "What will they do if it rains?",
     "a": [
      "Stay at home",
      "stay home"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Jag tycker att …: opinions with reasons",
  "goal": "Give an opinion with tycker att, a belief with tror att, a hope with hoppas att and a fact you know with vet att.",
  "can": [
   "Choose between tycker att, tror att and hoppas att",
   "Keep inte before the verb inside the att clause: att det inte är värt besväret",
   "Put the opinion first and add tycker jag: Det ser rätt ut tycker jag"
  ],
  "words": [
   [
    "hoppas",
    "hope",
    "v"
   ],
   [
    "situationen",
    "the situation",
    "n"
   ],
   [
    "dålig",
    "bad",
    "adj"
   ],
   [
    "upprymd",
    "excited",
    "adj"
   ],
   [
    "upptagen",
    "busy",
    "adj"
   ],
   [
    "attityd",
    "attitude",
    "n"
   ],
   [
    "värt",
    "worth",
    "adj"
   ],
   [
    "besväret",
    "the trouble, the bother",
    "n"
   ],
   [
    "ingalunda",
    "by no means",
    "adv"
   ],
   [
    "bemästra",
    "to master",
    "v"
   ],
   [
    "främmande",
    "foreign",
    "adj"
   ],
   [
    "raderna",
    "the lines",
    "n"
   ],
   [
    "fel",
    "wrong",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Opinion, belief and hope: tycker, tror, hoppas + att",
   "summary": "Tycker att gives your opinion: Melanie tycker att situationen är mycket dålig (Melanie thinks that the situation is very bad).",
   "body": [
    "Swedish splits English 'think' in two. **tycker att** gives a personal opinion or judgement: **Melanie tycker att situationen är mycket dålig** (Melanie thinks that the situation is very bad). **tror att** says what you believe is true without being sure: **Jag tror att Tom är upprymd** (I think that Tom is excited).",
    "Two more verbs follow the same pattern. **hoppas att** gives a hope: **Jag hoppas att det hjälper** (I hope that helps). **vet att** states something you know: **Jag vet att du är upptagen** (I know you're busy). Each is followed by **att** and a full clause.",
    "Inside the att clause the subordinate-clause rule applies: **inte** comes before the verb. The plain statement is **Det är inte värt besväret** (It's not worth the trouble), but reported as someone's opinion it becomes **Min vän tycker att det inte är värt besväret**.",
    "You can also give the opinion first and add the verb at the end, with the subject after it: **Det ser rätt ut tycker jag** (It seems right to me). To react to a person's manner rather than an idea, use gillar: **Jag gillar inte din attityd** (I don't like your attitude)."
   ],
   "ex": [
    [
     "Melanie tycker att situationen är mycket dålig.",
     "Melanie thinks that the situation is very bad."
    ],
    [
     "Jag tror att Tom är upprymd.",
     "I think that Tom is excited."
    ],
    [
     "Jag hoppas att det hjälper.",
     "I hope that helps."
    ],
    [
     "Jag vet att du är upptagen.",
     "I know you're busy."
    ],
    [
     "Det ser rätt ut tycker jag.",
     "It seems right to me."
    ],
    [
     "Det är ingalunda lätt att bemästra ett främmande språk.",
     "It's by no means easy to master a foreign language."
    ]
   ],
   "drills": [
    [
     "Say in Swedish, as an opinion: Melanie thinks that the situation is very bad.",
     [
      "Melanie tycker att situationen är mycket dålig."
     ]
    ],
    [
     "Say in Swedish, as a belief: I think that Tom is excited.",
     [
      "Jag tror att Tom är upprymd."
     ]
    ],
    [
     "Say in Swedish: I hope that helps.",
     [
      "Jag hoppas att det hjälper."
     ]
    ],
    [
     "Say in Swedish: I know you're busy.",
     [
      "Jag vet att du är upptagen."
     ]
    ],
    [
     "Say in Swedish: It's not worth the trouble.",
     [
      "Det är inte värt besväret."
     ]
    ],
    [
     "Say in Swedish: It's by no means easy to master a foreign language.",
     [
      "Det är ingalunda lätt att bemästra ett främmande språk."
     ]
    ]
   ],
   "mistake": [
    "Min vän tycker att det är inte värt besväret.",
    "Min vän tycker att det inte är värt besväret.",
    "In an att clause inte comes before the verb, not after it as in a main clause."
   ]
  },
  "dialogue": {
   "title": "Är det värt besväret?",
   "lines": [
    [
     "A",
     "Jag tycker att det är svårt att lära sig svenska.",
     "I think it's hard to learn Swedish."
    ],
    [
     "B",
     "Det är ingalunda lätt att bemästra ett främmande språk.",
     "It's by no means easy to master a foreign language."
    ],
    [
     "A",
     "Är det värt besväret?",
     "Is it worth the trouble?"
    ],
    [
     "B",
     "Ja, det tycker jag.",
     "Yes, I think so."
    ],
    [
     "A",
     "Jag behöver fler exempel för att veta hur detta ord används.",
     "I need more examples to know how this word is used."
    ],
    [
     "B",
     "Jag tror att det hjälper att läsa.",
     "I think reading helps."
    ],
    [
     "A",
     "Jag hoppas att det hjälper.",
     "I hope that helps."
    ]
   ],
   "qs": [
    {
     "q": "What does A think about learning Swedish?",
     "a": [
      "That it is hard",
      "it's difficult"
     ]
    },
    {
     "q": "What does A need to know how a word is used?",
     "a": [
      "More examples",
      "examples"
     ]
    },
    {
     "q": "What does B believe helps?",
     "a": [
      "Reading",
      "to read"
     ]
    }
   ]
  },
  "text": {
   "title": "Är det värt besväret?",
   "kind": "Opinion",
   "paras": [
    [
     "Det är ingalunda lätt att bemästra ett främmande språk. Man måste läsa mellan raderna.",
     "It's by no means easy to master a foreign language. You have to read between the lines."
    ],
    [
     "Jag behöver fler exempel för att veta hur detta ord används. Men jag tycker att det är värt besväret.",
     "I need more examples to know how this word is used. But I think it is worth the trouble."
    ],
    [
     "Min vän tycker att det inte är värt besväret. Jag tror att hon har fel. Jag hoppas att det hjälper att läsa.",
     "My friend thinks that it isn't worth the trouble. I think she is wrong. I hope that reading helps."
    ]
   ],
   "qs": [
    {
     "q": "Does the writer think mastering a foreign language is easy?",
     "a": [
      "No",
      "No, by no means"
     ]
    },
    {
     "q": "What does the writer's friend think?",
     "a": [
      "That it is not worth the trouble",
      "it isn't worth it"
     ]
    },
    {
     "q": "Does the writer agree with the friend?",
     "a": [
      "No",
      "No, the writer thinks she is wrong"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short opinion piece (80–150 words) on whether learning a foreign language is worth the trouble. Give your own opinion with tycker att, say what you believe with tror att, report someone who disagrees and end with a hope.",
   "sub": "A clear opinion with tycker att, a belief with tror att, an opposing view with inte before the verb in the att clause, and a closing hope with hoppas att.",
   "use": [
    "besväret",
    "främmande",
    "bemästra"
   ],
   "model": [
    "Det är inte lätt att bemästra ett främmande språk. Det tar många år, och man gör fel varje dag. Ändå tycker jag att det är värt besväret, för man får nya vänner och förstår andra länder bättre. Min bror tycker att det inte är värt besväret, eftersom alla kan engelska. Jag tror att han har fel. Många blir glada när man talar deras eget språk. Det har jag själv sett många gånger. Jag hoppas att han ändrar sig en dag.",
    "The model separates opinion (tycker), belief (tror) and hope (hoppas) and keeps inte before the verb in the att clause."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Har tåget redan farit? Results so far",
  "goal": "Talk about results so far with redan, än and fortfarande, and about missed chances with skulle ha and kunde ha.",
  "can": [
   "Say what is already done: Det sista tåget har redan farit",
   "Ask and deny with än: Vet Tom än? Jag har inte något namn än",
   "Say what should or could have happened: Jag skulle ha stannat, Ni kunde ha stuckit"
  ],
  "words": [
   [
    "kollat",
    "checked (supine of kolla)",
    "v"
   ],
   [
    "rättat",
    "corrected (supine of rätta)",
    "v"
   ],
   [
    "sett",
    "seen (supine of se)",
    "v"
   ],
   [
    "farit",
    "gone, left (supine of fara)",
    "v"
   ],
   [
    "fortfarande",
    "still",
    "adv"
   ],
   [
    "trygga",
    "safe (plural)",
    "adj"
   ],
   [
    "stannat",
    "stayed (supine of stanna)",
    "v"
   ],
   [
    "stuckit",
    "gone off, left (supine of sticka)",
    "v"
   ],
   [
    "skaffat",
    "got, acquired (supine of skaffa)",
    "v"
   ],
   [
    "sista",
    "last",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Results so far: redan, än, fortfarande and skulle ha",
   "summary": "Redan stresses a result that is already in place: Det sista tåget har redan farit (The last train has already gone).",
   "body": [
    "The perfect, **har** + supine, presents a result that matters now: **Vi har kollat** (We have checked), **Jag har rättat den** (I've corrected it), **Tom har sett dem** (Tom has seen them), **Jag har skaffat ett annat jobb** (I got another job).",
    "**redan** ('already') says the result is in place, often sooner than hoped. It stands after the finite verb and before the supine: **Det sista tåget har redan farit** (The last train has already gone).",
    "**än** ('yet') asks or denies whether something has happened so far and comes at the end of the clause: **Vet Tom än?** (Does Tom know yet?), **Är vi trygga än?** (Are we safe yet?), **Jag har inte något namn än** (I have no name yet). For a state that goes on, use **fortfarande** ('still'): **Jag har fortfarande tid** (I still have time).",
    "For a result that did not happen, put the infinitive **ha** + supine after a past modal: **Jag skulle ha stannat** (I should've stayed), **Ni kunde ha stuckit** (You could've gone). The modal carries the tense, so the form after it is **ha**, not **har**."
   ],
   "ex": [
    [
     "Vi har kollat.",
     "We have checked."
    ],
    [
     "Det sista tåget har redan farit.",
     "The last train has already gone."
    ],
    [
     "Vet Tom än?",
     "Does Tom know yet?"
    ],
    [
     "Jag har inte något namn än.",
     "I have no name yet."
    ],
    [
     "Jag har fortfarande tid.",
     "I still have time."
    ],
    [
     "Jag skulle ha stannat.",
     "I should've stayed."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: The last train has already gone.",
     [
      "Det sista tåget har redan farit."
     ]
    ],
    [
     "Say in Swedish: Does Tom know yet?",
     [
      "Vet Tom än?"
     ]
    ],
    [
     "Say in Swedish: I should've stayed.",
     [
      "Jag skulle ha stannat."
     ]
    ],
    [
     "Say in Swedish: I still have time.",
     [
      "Jag har fortfarande tid."
     ]
    ],
    [
     "Say in Swedish: You (plural) could've gone.",
     [
      "Ni kunde ha stuckit."
     ]
    ],
    [
     "Say in Swedish: I've corrected it.",
     [
      "Jag har rättat den."
     ]
    ]
   ],
   "mistake": [
    "Jag skulle har stannat.",
    "Jag skulle ha stannat.",
    "After a modal such as skulle the verb is in the infinitive, so it is ha, not har."
   ]
  },
  "dialogue": {
   "title": "Det sista tåget",
   "lines": [
    [
     "A",
     "Det sista tåget har redan farit.",
     "The last train has already gone."
    ],
    [
     "B",
     "Jaså? Har du kollat?",
     "Really? Have you checked?"
    ],
    [
     "A",
     "Ja, vi har kollat.",
     "Yes, we have checked."
    ],
    [
     "B",
     "Vi skulle ha stannat hemma.",
     "We should've stayed at home."
    ],
    [
     "A",
     "Vet Tom än?",
     "Does Tom know yet?"
    ],
    [
     "B",
     "Nej, men jag har fortfarande tid att ringa honom.",
     "No, but I still have time to call him."
    ]
   ],
   "qs": [
    {
     "q": "What has already happened?",
     "a": [
      "The last train has gone",
      "the last train left"
     ]
    },
    {
     "q": "What does B think they should have done?",
     "a": [
      "Stayed at home",
      "stayed home"
     ]
    },
    {
     "q": "Does Tom know yet?",
     "a": [
      "No",
      "Not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Tidigare den här veckan: news style",
  "goal": "Read and write Swedish news prose: fronted time and place, the s-passive, appositions and the dropped hade.",
  "can": [
   "Front a time phrase and keep the verb second: Tidigare den här veckan dödades tre personer",
   "Report events with the s-passive and impersonal passives: skadades, Det spekuleras i att …",
   "Pack facts into appositions and short subordinate clauses: efter att en granne ringt om en gasläcka"
  ],
  "words": [
   [
    "dödades",
    "was killed, were killed",
    "v"
   ],
   [
    "skadades",
    "was injured, were injured",
    "v"
   ],
   [
    "ytterligare",
    "a further, more",
    "adv"
   ],
   [
    "kollapsade",
    "collapsed",
    "v"
   ],
   [
    "tjänsteman",
    "official",
    "n"
   ],
   [
    "anlände",
    "arrived",
    "v"
   ],
   [
    "inträffade",
    "occurred",
    "v"
   ],
   [
    "bilolyckor",
    "car accidents",
    "n"
   ],
   [
    "spekuleras",
    "is speculated",
    "v"
   ],
   [
    "påstås",
    "is claimed, is suggested",
    "v"
   ],
   [
    "höjdes",
    "went up, were raised",
    "v"
   ],
   [
    "turnén",
    "the tour",
    "n"
   ],
   [
    "dussintals",
    "dozens of",
    "adj"
   ]
  ],
  "grammar": {
   "title": "News style: fronted time, s-passive and compact clauses",
   "summary": "News Swedish fronts the time and keeps the verb second: Förra året inträffade det många bilolyckor (A lot of car accidents occurred last year).",
   "body": [
    "News reports open with when or where, and the finite verb still takes second place, so the subject follows it: **Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades** (Earlier this week, a police helicopter crash killed three people and wounded three more). The time phrase fills first position and **dödades** comes at once. The same holds in **Förra året inträffade det många bilolyckor**.",
    "The **s-passive** keeps the people affected in focus when the cause or agent is unknown or less important: **dödades**, **skadades**, **Priserna höjdes** (Prices went up). English often turns such clauses into actives, as the gloss 'a crash killed three people' shows.",
    "Facts are packed into appositions and short clauses instead of new sentences. In **Ett vandrarhem kollapsade i Mekka, den heliga staden inom islam, cirka klockan 10 på morgonen lokal tid**, the apposition **den heliga staden inom islam** explains Mekka without a relative clause. In **En tjänsteman på gasföretaget anlände till platsen efter att en granne ringt om en gasläcka**, the subordinate clause has **ringt** with no **hade**: written Swedish can drop the auxiliary in a subordinate clause.",
    "Unconfirmed claims are attributed with impersonal passives that name no source: **Det spekuleras i att han kommer ställa upp i presidentvalet 2016** (He is speculated to make a run for president in 2016), **Det påstås att det snart kommer ett val** (It is suggested that there will soon be an election). Note **kommer ställa** without att here; the fuller written form keeps att, as in **han kommer att vinna** in the report on Vladimir."
   ],
   "ex": [
    [
     "Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades.",
     "Earlier this week, a police helicopter crash killed three people and wounded three more."
    ],
    [
     "Ett vandrarhem kollapsade i Mekka, den heliga staden inom islam, cirka klockan 10 på morgonen lokal tid.",
     "A hostel collapsed in Mecca, the holy city of Islam, at about 10 o'clock this morning local time."
    ],
    [
     "En tjänsteman på gasföretaget anlände till platsen efter att en granne ringt om en gasläcka.",
     "An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ],
    [
     "Förra året inträffade det många bilolyckor.",
     "A lot of car accidents occurred last year."
    ],
    [
     "Det spekuleras i att han kommer ställa upp i presidentvalet 2016.",
     "He is speculated to make a run for president in 2016."
    ]
   ],
   "drills": [
    [
     "Say in Swedish, starting with the time phrase: A lot of car accidents occurred last year.",
     [
      "Förra året inträffade det många bilolyckor."
     ]
    ],
    [
     "Say in Swedish with an s-passive: Prices went up.",
     [
      "Priserna höjdes."
     ]
    ],
    [
     "Say in Swedish with an impersonal passive: It is suggested that there will soon be an election.",
     [
      "Det påstås att det snart kommer ett val."
     ]
    ],
    [
     "Say in Swedish with an s-passive: The pencils are sold in dozens.",
     [
      "Pennorna säljs dussinvis."
     ]
    ],
    [
     "Say in Swedish, starting with the time phrase: Earlier this week, a police helicopter crash killed three people and wounded three more.",
     [
      "Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades."
     ]
    ]
   ],
   "mistake": [
    "Tidigare den här veckan tre personer dödades i en polishelikopterkrasch och ytterligare tre skadades.",
    "Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades.",
    "A fronted time phrase takes the first position, so the finite verb dödades must come second, before the subject tre personer."
   ]
  },
  "dialogue": {
   "title": "På redaktionen",
   "lines": [
    [
     "A",
     "Har du läst texten?",
     "Have you read the text?"
    ],
    [
     "B",
     "Ja. Den börjar: Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades.",
     "Yes. It begins: Earlier this week, a police helicopter crash killed three people and wounded three more."
    ],
    [
     "A",
     "Bra. Och den andra nyheten?",
     "Good. And the other news item?"
    ],
    [
     "B",
     "Ett vandrarhem kollapsade i Mekka, den heliga staden inom islam, cirka klockan 10 på morgonen lokal tid.",
     "A hostel collapsed in Mecca, the holy city of Islam, at about 10 o'clock this morning local time."
    ],
    [
     "A",
     "Och valet?",
     "And the election?"
    ],
    [
     "B",
     "Det påstås att det snart kommer ett val.",
     "It is suggested that there will soon be an election."
    ],
    [
     "A",
     "Bra. Jag har rättat den.",
     "Good. I've corrected it."
    ]
   ],
   "qs": [
    {
     "q": "How does the first report begin?",
     "a": [
      "With a time phrase",
      "Earlier this week"
     ]
    },
    {
     "q": "Where did the hostel collapse?",
     "a": [
      "In Mecca",
      "Mecca"
     ]
    },
    {
     "q": "How is the news about the election attributed?",
     "a": [
      "Impersonally, it is suggested",
      "with det påstås"
     ]
    }
   ]
  },
  "text": {
   "title": "Nyheter i korthet",
   "kind": "Article",
   "paras": [
    [
     "Tidigare den här veckan dödades tre personer i en polishelikopterkrasch och ytterligare tre skadades. Ett vandrarhem kollapsade i Mekka, den heliga staden inom islam, cirka klockan 10 på morgonen lokal tid.",
     "Earlier this week, a police helicopter crash killed three people and wounded three more. A hostel collapsed in Mecca, the holy city of Islam, at about 10 o'clock this morning local time."
    ],
    [
     "De har ställt in turnén efter det att sångaren Steven Tyler skadades av att ha fallit av scenen under uppträdandet den 5 augusti. En tjänsteman på gasföretaget anlände till platsen efter att en granne ringt om en gasläcka.",
     "They have cancelled the tour after lead singer Steven Tyler was injured after he fell off stage while performing on August 5. An official with the gas company was reporting to the scene after a neighbor called about a gas leak."
    ],
    [
     "Problemet började 1:a januari när dussintals boende i området började klaga till Obanazawas postkontor att de inte hade fått sina traditionella och regelbundna nyårskort.",
     "The issue started on January 1st when dozens of local residents started complaining to the Obanazawa Post Office that they hadn't received their traditional and regular New Year cards."
    ]
   ],
   "qs": [
    {
     "q": "Where did the hostel collapse?",
     "a": [
      "In Mecca",
      "Mecca"
     ]
    },
    {
     "q": "Why was the tour cancelled?",
     "a": [
      "The singer was injured falling off stage",
      "Steven Tyler fell off stage"
     ]
    },
    {
     "q": "What had the residents near Obanazawa not received?",
     "a": [
      "Their New Year cards",
      "New Year cards"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Vetenskapens huvudmål: scientific Swedish",
  "goal": "Read and produce scientific definitions, quantities and dependencies: är … som, består av, täckt av, beroende på, huruvida, gör att.",
  "can": [
   "Define a term: En cyklisk händelse är något som sker regelbundet om och om igen",
   "State composition and quantity: Cirka två tredjedelar av vår kropp består av vatten",
   "Express dependence and cause: beroende på, huruvida, Detta gör att …"
  ],
  "words": [
   [
    "huvudmål",
    "main goal",
    "n"
   ],
   [
    "vetenskapliga",
    "scientific",
    "adj"
   ],
   [
    "består",
    "consists, is made up",
    "v"
   ],
   [
    "cirka",
    "around, about",
    "adv"
   ],
   [
    "ungefär",
    "approximately",
    "adv"
   ],
   [
    "täckt",
    "covered",
    "adj"
   ],
   [
    "beroende på",
    "depending on",
    "prep"
   ],
   [
    "huruvida",
    "whether",
    "conj"
   ],
   [
    "mängd",
    "amount, variety",
    "n"
   ],
   [
    "cyklisk",
    "cyclical",
    "adj"
   ],
   [
    "regelbundet",
    "regularly",
    "adv"
   ],
   [
    "sker",
    "happens, takes place",
    "v"
   ],
   [
    "befolkning",
    "population",
    "n"
   ]
  ],
  "grammar": {
   "title": "Scientific Swedish: definitions, quantities and dependence",
   "summary": "Science defines with är … som: En cyklisk händelse är något som sker regelbundet om och om igen (A cyclical event is something that happens again and again regularly).",
   "body": [
    "Definitions use **är** + a general noun + a relative clause: **En cyklisk händelse är något som sker regelbundet om och om igen**. Generic statements about a kind use the definite singular or a bare plural: **Delfinen är ett mycket intelligent djur** (The dolphin is a very intelligent animal), **Valar är inte fiskar** (Whales are not fish). A definition by contrast uses **inte … utan**: **Scaffolding är inte en inlärningsmetod utan ett stöd till individer som lär sig något nytt**.",
    "Composition and quantity: **bestå av** says what something is made of: **Cirka två tredjedelar av vår kropp består av vatten**. Approximations take **cirka** or **ungefär**: **Ungefär 9,4% av jordens yta är täckt av skog**. The participle with **av** names what covers or causes: **täckt av skog**.",
    "Dependence and alternatives: **beroende på** ('depending on') and **huruvida** ('whether') belong to written registers: **Mutationer kan ha en mängd olika effekter beroende på typ av mutation, det drabbade genetiska materialets signifikans och huruvida de drabbade cellerna är könsceller**. In everyday Swedish, om carries the meaning 'whether', as in **Jag undrar om Tom och Mary klarade av att göra det själva**.",
    "Cause and condition: **gör att** ('causes, means that') links a cause to its effect: **Detta gör att skridskoåkaren svänger** (This causes the skater to turn), **Internationella sanktioner har gjort att nya flygplan inte kan köpas**. General rules use **om** with the verb before the subject in the main clause: **Om skridskorna lutar till höger svänger åkaren åt höger**.",
    "Compact noun phrases with the genitive (Genitive-Noun, as WALS documents for Swedish) name processes and goals: **Vetenskapens huvudmål är att ta reda på hur världen fungerar genom den vetenskapliga metoden**, **tidens gång**, **universums expansion**."
   ],
   "ex": [
    [
     "En cyklisk händelse är något som sker regelbundet om och om igen.",
     "A cyclical event is something that happens again and again regularly."
    ],
    [
     "Cirka två tredjedelar av vår kropp består av vatten.",
     "Around two-thirds of our body is made up of water."
    ],
    [
     "Ungefär 9,4% av jordens yta är täckt av skog.",
     "Forests cover around 9.4% of the earth's surface."
    ],
    [
     "Detta gör att skridskoåkaren svänger.",
     "This causes the skater to turn."
    ],
    [
     "Dess existens är känd enbart genom dess effekter på universums expansion.",
     "Its existence is known only because of its effects on the expansion of the universe."
    ],
    [
     "Delfinen är ett mycket intelligent djur.",
     "The dolphin is a very intelligent animal."
    ]
   ],
   "drills": [
    [
     "Say in Swedish: Around two-thirds of our body is made up of water.",
     [
      "Cirka två tredjedelar av vår kropp består av vatten."
     ]
    ],
    [
     "Say in Swedish with the passive täckt av: Forests cover around 9.4% of the earth's surface.",
     [
      "Ungefär 9,4% av jordens yta är täckt av skog."
     ]
    ],
    [
     "Say in Swedish: A cyclical event is something that happens again and again regularly.",
     [
      "En cyklisk händelse är något som sker regelbundet om och om igen."
     ]
    ],
    [
     "Say in Swedish: This causes the skater to turn.",
     [
      "Detta gör att skridskoåkaren svänger."
     ]
    ],
    [
     "Say in Swedish: Sweden's population is growing.",
     [
      "Sveriges befolkning växer."
     ]
    ],
    [
     "Say in Swedish, as a generic statement: The dolphin is a very intelligent animal.",
     [
      "Delfinen är ett mycket intelligent djur."
     ]
    ]
   ],
   "mistake": [
    "Cirka två tredjedelar av vår kropp består på vatten.",
    "Cirka två tredjedelar av vår kropp består av vatten.",
    "The verb is bestå av ('consist of'); the preposition is av, the same av that marks the part of a whole in två tredjedelar av."
   ]
  },
  "dialogue": {
   "title": "På seminariet",
   "lines": [
    [
     "A",
     "Vad är en cyklisk händelse?",
     "What is a cyclical event?"
    ],
    [
     "B",
     "En cyklisk händelse är något som sker regelbundet om och om igen.",
     "A cyclical event is something that happens again and again regularly."
    ],
    [
     "A",
     "Och vad är vetenskapens huvudmål?",
     "And what is science's main goal?"
    ],
    [
     "B",
     "Vetenskapens huvudmål är att ta reda på hur världen fungerar genom den vetenskapliga metoden.",
     "Science's main goal is to figure out the way the world works through the scientific method."
    ],
    [
     "A",
     "Är scaffolding en inlärningsmetod?",
     "Is scaffolding a method of learning?"
    ],
    [
     "B",
     "Scaffolding är inte en inlärningsmetod utan ett stöd till individer som lär sig något nytt, till exempel att använda ett nytt datorprogram eller att påbörja ett nytt projekt.",
     "Scaffolding is not a method of learning but an aid to individuals who are learning something new, for example using a new computer program or beginning a new project."
    ],
    [
     "A",
     "Det ser rätt ut tycker jag.",
     "It seems right to me."
    ]
   ],
   "qs": [
    {
     "q": "How does B define a cyclical event?",
     "a": [
      "Something that happens again and again regularly",
      "something that recurs regularly"
     ]
    },
    {
     "q": "Is scaffolding a method of learning?",
     "a": [
      "No, it is a support",
      "No, an aid"
     ]
    }
   ]
  },
  "text": {
   "title": "Hur vetenskapen arbetar",
   "kind": "Article",
   "paras": [
    [
     "Vetenskapens huvudmål är att ta reda på hur världen fungerar genom den vetenskapliga metoden. Faktum är att denna metod är vägledande i nästan all forskning.",
     "Science's main goal is to figure out the way the world works through the scientific method. This method in fact guides most scientific research."
    ],
    [
     "Du kan själv mäta tidens gång genom att observera upprepningen av en cyklisk händelse. En cyklisk händelse är något som sker regelbundet om och om igen.",
     "You can mark the passing of time yourself by observing the repetition of a cyclical event. A cyclical event is something that happens again and again regularly."
    ],
    [
     "Mutationer kan ha en mängd olika effekter beroende på typ av mutation, det drabbade genetiska materialets signifikans och huruvida de drabbade cellerna är könsceller.",
     "Mutations can have a variety of different effects depending on the type of mutation, the significance of the piece of genetic material affected and whether the cells affected are germ-line cells."
    ]
   ],
   "qs": [
    {
     "q": "What guides most scientific research?",
     "a": [
      "The scientific method",
      "this method"
     ]
    },
    {
     "q": "How can you measure the passing of time yourself?",
     "a": [
      "By observing a cyclical event",
      "by watching something that repeats regularly"
     ]
    },
    {
     "q": "Name one thing the effects of a mutation depend on.",
     "a": [
      "The type of mutation",
      "whether the cells are germ-line cells",
      "the significance of the genetic material"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Inte döden, utan att dö: rhetoric and allusion",
  "goal": "Recognise and use rhetorical patterns in Swedish: inte … utan antithesis, parallelism and chiasmus, and historical forms kept in slogans.",
  "can": [
   "Build an antithesis with inte … utan: Det är inte döden jag fruktar, utan att dö",
   "Use parallelism and reversal: En för alla och alla för en",
   "Recognise older forms in quoted slogans: Proletärer i alla länder, förenen eder!"
  ],
  "words": [
   [
    "fruktar",
    "fear",
    "v"
   ],
   [
    "döden",
    "death",
    "n"
   ],
   [
    "motto",
    "motto",
    "n"
   ],
   [
    "styr",
    "govern, rule",
    "v"
   ],
   [
    "ljud",
    "noise, sound",
    "n"
   ],
   [
    "proletärer",
    "proletarians, workers",
    "n"
   ],
   [
    "förenen",
    "unite! (old plural imperative)",
    "v"
   ],
   [
    "eder",
    "yourselves, you (old form of er)",
    "pron"
   ],
   [
    "självbiografi",
    "autobiography",
    "n"
   ],
   [
    "skönlitterära",
    "fictional, literary",
    "adj"
   ],
   [
    "öga",
    "eye",
    "n"
   ],
   [
    "tillåtas",
    "be allowed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Rhetorical patterns: antithesis, parallelism and quoted slogans",
   "summary": "After a negation, the corrective 'but' is utan: Det är inte döden jag fruktar, utan att dö (It is not death that I fear, but dying).",
   "body": [
    "Antithesis with **inte … utan**: after a negation, the 'but' that replaces the denied item is **utan**, not men: **Det är inte döden jag fruktar, utan att dö** (It is not death that I fear, but dying), **Vi ser inte saker som de är, utan som vi är** (We don't see things as they are, but as we are). The pattern sets two items against each other and puts the weight on the second.",
    "Parallelism repeats one frame: **Öga för öga, tand för tand** (An eye for an eye, a tooth for a tooth). Reversal turns the frame round: **En för alla och alla för en, det är vårt motto**. In **De som styr mest gör minst ljud ifrån sig** (They that govern the most make the least noise), **mest** and **minst** face each other from the same positions in their clauses.",
    "Paired sentences change only the key words, so the point lies in the swap: **En mans ansikte är hans självbiografi. En kvinnas ansikte är hennes skönlitterära verk.** Both sentences use the same Genitive-Noun frame, as WALS documents for Swedish; the joke is the step from autobiography to fiction.",
    "Slogans keep older layers of the language. **Proletärer i alla länder, förenen eder!** (Workers of the world, unite!) has the old plural imperative **förenen** and the pronoun **eder**, the older form of today's **er**. Modern Swedish imperatives have one form for singular and plural (WALS: second person number-neutral), so these forms mark the line as a quotation from another era.",
    "Satire can borrow an official tone: **Folk borde inte tillåtas invadera länder vars namn de inte kan uttala** (People shouldn't be allowed to invade countries whose names they can't pronounce correctly). The formal **vars** ('whose') and the s-passive **tillåtas** sound like a regulation, which clashes with the absurd criterion."
   ],
   "ex": [
    [
     "Det är inte döden jag fruktar, utan att dö.",
     "It is not death that I fear, but dying."
    ],
    [
     "Vi ser inte saker som de är, utan som vi är.",
     "We don't see things as they are, but as we are."
    ],
    [
     "Öga för öga, tand för tand.",
     "An eye for an eye, a tooth for a tooth."
    ],
    [
     "En för alla och alla för en, det är vårt motto.",
     "One for all, and all for one, this is our motto."
    ],
    [
     "De som styr mest gör minst ljud ifrån sig.",
     "They that govern the most make the least noise."
    ],
    [
     "Proletärer i alla länder, förenen eder!",
     "Workers of the world, unite!"
    ]
   ],
   "drills": [
    [
     "Say in Swedish: It is not death that I fear, but dying.",
     [
      "Det är inte döden jag fruktar, utan att dö."
     ]
    ],
    [
     "Say in Swedish: We don't see things as they are, but as we are.",
     [
      "Vi ser inte saker som de är, utan som vi är."
     ]
    ],
    [
     "Say in Swedish: An eye for an eye, a tooth for a tooth.",
     [
      "Öga för öga, tand för tand."
     ]
    ],
    [
     "Say in Swedish: One for all, and all for one, this is our motto.",
     [
      "En för alla och alla för en, det är vårt motto."
     ]
    ],
    [
     "Say in Swedish: They that govern the most make the least noise.",
     [
      "De som styr mest gör minst ljud ifrån sig."
     ]
    ],
    [
     "Quote the historical slogan in Swedish: Workers of the world, unite!",
     [
      "Proletärer i alla länder, förenen eder!"
     ]
    ]
   ],
   "mistake": [
    "Det är inte döden jag fruktar, men att dö.",
    "Det är inte döden jag fruktar, utan att dö.",
    "When the second item replaces something just denied with inte, Swedish uses utan; men only adds a contrast without cancelling the first part."
   ]
  },
  "dialogue": {
   "title": "Talet",
   "lines": [
    [
     "A",
     "Hur ska talet börja?",
     "How should the speech begin?"
    ],
    [
     "B",
     "En för alla och alla för en, det är vårt motto.",
     "One for all, and all for one, this is our motto."
    ],
    [
     "A",
     "Och sedan?",
     "And then?"
    ],
    [
     "B",
     "Vi ser inte saker som de är, utan som vi är.",
     "We don't see things as they are, but as we are."
    ],
    [
     "A",
     "Bra. Och slutet?",
     "Good. And the ending?"
    ],
    [
     "B",
     "De som styr mest gör minst ljud ifrån sig.",
     "They that govern the most make the least noise."
    ],
    [
     "A",
     "Det är insidan som räknas.",
     "It's the inside that counts."
    ]
   ],
   "qs": [
    {
     "q": "How does the speech begin?",
     "a": [
      "With the motto one for all and all for one",
      "one for all, all for one"
     ]
    },
    {
     "q": "Which line uses inte … utan?",
     "a": [
      "We don't see things as they are, but as we are",
      "Vi ser inte saker som de är, utan som vi är"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech (80–150 words) to open a debate on learning languages. Open with a well-known saying or motto, use at least one inte … utan antithesis, and close with a paradox or reversal.",
   "sub": "A quoted motto or proverb, a correct inte … utan antithesis, a parallel or reversed pair, and a closing line whose force comes from contrast.",
   "use": [
    "motto",
    "styr",
    "ljud"
   ],
   "model": [
    "Mina damer och herrar! En för alla och alla för en: det är ett motto som de flesta av oss känner till. Men hur ska vi kunna hålla ihop om vi inte förstår varandra? Det sägs att vi inte ser saker som de är, utan som vi är. Den som lär sig ett främmande språk får därför inte bara nya ord, utan också nya ögon. Det är ingalunda lätt att bemästra ett språk, och ingen ordbok kan läsa mellan raderna åt oss, men det är värt besväret. Vi formar språket, och språket formar oss. Låt oss nu börja debatten, och låt oss minnas att de som styr mest ofta gör minst ljud ifrån sig. Den som vill lära sig tala måste nämligen först lära sig att tiga.",
    "The model opens with a motto built on a reversal, uses utan after a negation and men for a plain contrast, adds a reversed pair (vi formar språket, och språket formar oss) and ends on a paradox."
   ]
  }
 }
]);
