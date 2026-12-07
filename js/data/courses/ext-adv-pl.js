import { advBlock } from './_adv.js';

// Polish B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PL = advBlock('pl', 33, [
 {
  "level": "B1",
  "title": "Jeśli…: real conditions",
  "goal": "You can state real conditions with jeśli and skoro and tell them apart from czy meaning whether.",
  "can": [
   "I can say what to do if something happens: Jeśli jesteś w niebezpieczeństwie, krzycz!",
   "I can link two futures: Jeśli ty nie pójdziesz, ja też nie pójdę.",
   "I can use czy, not jeśli, for whether: Nie wiem, czy mam czas."
  ],
  "words": [
   [
    "jeśli",
    "if (real condition)",
    "conj"
   ],
   [
    "skoro",
    "since, given that",
    "conj"
   ],
   [
    "niebezpieczeństwie",
    "danger (locative: w niebezpieczeństwie, in danger)",
    "n"
   ],
   [
    "pomoc",
    "help",
    "n"
   ],
   [
    "krzycz",
    "shout! (imperative)",
    "v"
   ],
   [
    "wołaj",
    "call! (imperative)",
    "v"
   ],
   [
    "natarczywy",
    "pushy",
    "adj"
   ],
   [
    "pytań",
    "questions (genitive plural)",
    "n"
   ],
   [
    "więcej",
    "more",
    "adv"
   ],
   [
    "pójdziesz",
    "you will go",
    "v"
   ],
   [
    "pójdę",
    "I will go",
    "v"
   ],
   [
    "nic wspólnego",
    "nothing to do with, nothing in common",
    "phrase"
   ],
   [
    "martwić się",
    "to worry",
    "v"
   ]
  ],
  "grammar": {
   "title": "Real conditions with jeśli and skoro",
   "summary": "A real condition starts with jeśli and a present or future verb: Jeśli nie masz więcej pytań, idź tam (If you have no further questions, go there).",
   "body": [
    "**Jeśli** means 'if' for a condition that can really happen. The verb in the jeśli clause is an ordinary present or future form, not a conditional: **Jeśli jesteś w niebezpieczeństwie, krzycz \"POMOCY!\"** (If you are in danger, shout 'HELP!') uses the plain present **jesteś**.",
    "The result clause after the comma is often an imperative giving advice for that situation: **Jeśli ktoś jest natarczywy, wołaj o pomoc!** (If someone is being pushy, call for help!). The imperatives **krzycz**, **wołaj** and **idź** all appear in this position.",
    "With perfective verbs the result is a future: **Jeśli ty nie pójdziesz, ja też nie pójdę** (If you're not going, neither am I). **Pójdziesz** and **pójdę** are future forms, and each half is negated with **nie** directly before the verb, as Polish always places its negative particle.",
    "**Skoro** also introduces a condition, but one already known to be true, close to English 'since': **Skoro nie masz z tym nic wspólnego, nie musisz się martwić** (Since you have nothing to do with this matter, you don't have to worry).",
    "Do not use jeśli when English 'if' means 'whether'. After 'I don't know' Polish uses **czy**: **Nie wiem, czy mam czas** (I don't know if I have the time). Jeśli is only for conditions."
   ],
   "ex": [
    [
     "Jeśli jesteś w niebezpieczeństwie, krzycz \"POMOCY!\".",
     "If you are in danger, shout \"HELP!\"."
    ],
    [
     "Jeśli ktoś jest natarczywy, wołaj o pomoc!",
     "If someone is being pushy, call for help!"
    ],
    [
     "Jeśli nie masz więcej pytań, idź tam.",
     "If you have no further questions, go there."
    ],
    [
     "Jeśli ty nie pójdziesz, ja też nie pójdę.",
     "If you're not going, neither am I."
    ],
    [
     "Skoro nie masz z tym nic wspólnego, nie musisz się martwić.",
     "Since you have nothing to do with this matter, you don't have to worry."
    ],
    [
     "Nie wiem, czy mam czas.",
     "I don't know if I have the time."
    ]
   ],
   "drills": [
    [
     "Say in Polish: If someone is being pushy, call for help!",
     [
      "Jeśli ktoś jest natarczywy, wołaj o pomoc!"
     ]
    ],
    [
     "Say in Polish: If you have no further questions, go there.",
     [
      "Jeśli nie masz więcej pytań, idź tam."
     ]
    ],
    [
     "Say in Polish: If you're not going, neither am I.",
     [
      "Jeśli ty nie pójdziesz, ja też nie pójdę.",
      "Jeśli nie pójdziesz, ja też nie pójdę."
     ]
    ],
    [
     "Say in Polish: I don't know if (whether) I have the time.",
     [
      "Nie wiem, czy mam czas."
     ]
    ],
    [
     "Say in Polish, starting with skoro: Since you have nothing to do with this matter, you don't have to worry.",
     [
      "Skoro nie masz z tym nic wspólnego, nie musisz się martwić."
     ]
    ]
   ],
   "mistake": [
    "Nie wiem, jeśli mam czas.",
    "Nie wiem, czy mam czas.",
    "After nie wiem, 'if' means 'whether', so Polish needs czy; jeśli only introduces a condition."
   ]
  },
  "dialogue": {
   "title": "Przed wycieczką",
   "lines": [
    [
     "A",
     "Jeśli jesteś w niebezpieczeństwie, krzycz \"POMOCY!\".",
     "If you are in danger, shout \"HELP!\"."
    ],
    [
     "B",
     "Nie rozumiem po polsku.",
     "I do not understand Polish."
    ],
    [
     "A",
     "Spróbuję powiedzieć to po angielsku.",
     "I'll try to say it in English."
    ],
    [
     "B",
     "A jeśli ktoś jest natarczywy?",
     "And if someone is being pushy?"
    ],
    [
     "A",
     "Jeśli ktoś jest natarczywy, wołaj o pomoc!",
     "If someone is being pushy, call for help!"
    ],
    [
     "B",
     "Dzięki. Nie mam więcej pytań.",
     "Thanks. I have no more questions."
    ],
    [
     "A",
     "Jeśli nie masz więcej pytań, idź tam.",
     "If you have no further questions, go there."
    ]
   ],
   "qs": [
    {
     "q": "What should you shout if you are in danger?",
     "a": [
      "Help",
      "POMOCY"
     ]
    },
    {
     "q": "What should you do if someone is pushy?",
     "a": [
      "Call for help",
      "call for help"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Musisz, powinieneś: obligation and advice",
  "goal": "You can say what someone must, need not and should do, and ask to be allowed to do something.",
  "can": [
   "I can state necessity with muszę, musisz, musimy + infinitive.",
   "I can give advice with powinieneś to a man and powinnaś to a woman.",
   "I can say 'you don't have to' with nie musisz and ask permission with pozwól mi."
  ],
  "words": [
   [
    "musisz",
    "you must",
    "v"
   ],
   [
    "muszę",
    "I must",
    "v"
   ],
   [
    "musimy",
    "we have to",
    "v"
   ],
   [
    "powinieneś",
    "you should (to a man)",
    "v"
   ],
   [
    "powinnaś",
    "you should (to a woman)",
    "v"
   ],
   [
    "odmówić",
    "to decline",
    "v"
   ],
   [
    "wychodzić",
    "to leave, to go out",
    "v"
   ],
   [
    "gotowi",
    "ready (plural)",
    "adj"
   ],
   [
    "prysznic",
    "shower",
    "n"
   ],
   [
    "zaprosiłem",
    "I invited (man speaking)",
    "v"
   ],
   [
    "obiad",
    "dinner, lunch",
    "n"
   ],
   [
    "czeka",
    "is waiting",
    "v"
   ],
   [
    "pozwól",
    "let, allow (imperative)",
    "v"
   ],
   [
    "kontynuować",
    "to continue",
    "v"
   ]
  ],
  "grammar": {
   "title": "Must, need not and should: musieć and powinien",
   "summary": "Musieć expresses necessity and powinien gives advice: Powinieneś jeść (You should eat).",
   "body": [
    "**Musieć** ('must, have to') is followed by an infinitive, and its ending shows the person: **Musisz iść** (You must go), **Muszę odmówić** (I must decline), **Musimy wygrać** (We have to win).",
    "Negated with **nie** before the verb, **nie musisz** means 'you don't have to', not 'you mustn't': **Skoro nie masz z tym nic wspólnego, nie musisz się martwić** (… you don't have to worry).",
    "Advice uses **powinien**, whose form agrees with the gender of the person addressed: to a man **Powinieneś jeść**, to a woman **Powinnaś jeść**. Both mean 'You should eat'.",
    "Musieć also states an arrangement that cannot wait: **Gotowi czy nie, musimy już wychodzić** (Ready or not, we have to leave right now), **Muszę wziąć prysznic** (I need to take a shower).",
    "To ask permission, use the imperative **pozwól** with the dative **mi** and an infinitive: **Pozwól mi kontynuować** (Let me continue)."
   ],
   "ex": [
    [
     "Musisz iść.",
     "You must go."
    ],
    [
     "Muszę odmówić.",
     "I must decline."
    ],
    [
     "Powinieneś jeść.",
     "You should eat."
    ],
    [
     "Powinnaś jeść.",
     "You should eat."
    ],
    [
     "Gotowi czy nie, musimy już wychodzić.",
     "Ready or not, we have to leave right now."
    ],
    [
     "Pozwól mi kontynuować.",
     "Let me continue."
    ]
   ],
   "drills": [
    [
     "Say in Polish: You must go.",
     [
      "Musisz iść."
     ]
    ],
    [
     "Say in Polish to a woman: You should eat.",
     [
      "Powinnaś jeść."
     ]
    ],
    [
     "Say in Polish to a man: You should eat.",
     [
      "Powinieneś jeść."
     ]
    ],
    [
     "Say in Polish: I must decline.",
     [
      "Muszę odmówić."
     ]
    ],
    [
     "Say in Polish: Ready or not, we have to leave right now.",
     [
      "Gotowi czy nie, musimy już wychodzić."
     ]
    ],
    [
     "Say in Polish: Let me continue.",
     [
      "Pozwól mi kontynuować."
     ]
    ]
   ],
   "mistake": [
    "Powinieneś jeść. (said to a woman)",
    "Powinnaś jeść.",
    "Powinien agrees with the person addressed: powinnaś for a woman, powinieneś for a man."
   ]
  },
  "dialogue": {
   "title": "Zaproszenie na obiad",
   "lines": [
    [
     "A",
     "Zaprosiłem Toma na obiad.",
     "I asked Tom to come over for dinner."
    ],
    [
     "B",
     "Muszę odmówić. Boli mnie gardło.",
     "I must decline. I have a sore throat."
    ],
    [
     "A",
     "Powinnaś jeść.",
     "You should eat."
    ],
    [
     "B",
     "Nie sądzę.",
     "I don't think so."
    ],
    [
     "A",
     "Musisz iść. Tom czeka.",
     "You must go. Tom is waiting."
    ],
    [
     "B",
     "Dobra. Muszę wziąć prysznic.",
     "So be it. I need to take a shower."
    ],
    [
     "A",
     "Gotowi czy nie, musimy już wychodzić.",
     "Ready or not, we have to leave right now."
    ]
   ],
   "qs": [
    {
     "q": "Who was invited to dinner?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Why does B want to decline at first?",
     "a": [
      "She has a sore throat",
      "a sore throat"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Już, jeszcze nie, kiedyś: experiences and results",
  "goal": "You can talk about results and life experiences with past forms and już, jeszcze nie, kiedyś and nigdy.",
  "can": [
   "I can state a result with a perfective past: Wróciłem, Lód stopniał.",
   "I can say 'not yet' with jeszcze nie and 'never' with nigdy nie.",
   "I can ask Leciałaś już kiedyś samolotem? and say Udało ci się!"
  ],
  "words": [
   [
    "jeszcze nie",
    "not yet",
    "phrase"
   ],
   [
    "kiedyś",
    "ever, once",
    "adv"
   ],
   [
    "nigdy",
    "never",
    "adv"
   ],
   [
    "wróciłem",
    "I have returned (man speaking)",
    "v"
   ],
   [
    "lód",
    "ice",
    "n"
   ],
   [
    "stopniał",
    "has melted",
    "v"
   ],
   [
    "spotkałem",
    "I met (man speaking)",
    "v"
   ],
   [
    "wcześniej",
    "before, earlier",
    "adv"
   ],
   [
    "leciałaś",
    "you flew (to a woman)",
    "v"
   ],
   [
    "samolotem",
    "by plane",
    "n"
   ],
   [
    "udało ci się",
    "you've done it, you managed",
    "phrase"
   ],
   [
    "gotowy",
    "ready (man)",
    "adj"
   ],
   [
    "w zeszłym miesiącu",
    "last month",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Results and experiences without a perfect tense",
   "summary": "Polish has no perfect tense; a perfective past states a result: Lód stopniał (The ice has melted).",
   "body": [
    "Polish has no separate present perfect. English 'has done' is expressed with a past form, usually of a perfective verb, which presents the action as completed: **Wróciłem** (I have returned), **Lód stopniał** (The ice has melted).",
    "**Już** ('already') stresses that the result is in place: **Spotkałem ją już wcześniej** (I have met her before), **Późno już** (It's already late).",
    "**Jeszcze nie** means 'not yet', with nie directly before the verb: **Jeszcze nie jestem gotowy** (I'm not ready yet).",
    "To ask about life experience, put **już kiedyś** with a past form: **Leciałaś już kiedyś samolotem?** (Have you ever travelled by plane?). With **nigdy** ('never') the verb keeps its **nie**: **Nigdy nie miałem wąsów** (I've never had a mustache).",
    "Success is expressed impersonally with **udało się** and the dative of the person: **Udało ci się!** (You've done it!)."
   ],
   "ex": [
    [
     "Wróciłem.",
     "I have returned."
    ],
    [
     "Lód stopniał.",
     "The ice has melted."
    ],
    [
     "Spotkałem ją już wcześniej.",
     "I have met her before."
    ],
    [
     "Jeszcze nie jestem gotowy.",
     "I'm not ready yet."
    ],
    [
     "Leciałaś już kiedyś samolotem?",
     "Have you ever travelled by plane?"
    ],
    [
     "Nigdy nie miałem wąsów.",
     "I've never had a mustache."
    ]
   ],
   "drills": [
    [
     "Say in Polish (a man speaking): I have returned.",
     [
      "Wróciłem."
     ]
    ],
    [
     "Say in Polish: The ice has melted.",
     [
      "Lód stopniał."
     ]
    ],
    [
     "Say in Polish (a man speaking): I have met her before.",
     [
      "Spotkałem ją już wcześniej.",
      "Spotkałem ją wcześniej."
     ]
    ],
    [
     "Say in Polish (a man speaking): I'm not ready yet.",
     [
      "Jeszcze nie jestem gotowy.",
      "Nie jestem jeszcze gotowy."
     ]
    ],
    [
     "Ask a woman in Polish: Have you ever travelled by plane?",
     [
      "Leciałaś już kiedyś samolotem?",
      "Leciałaś kiedyś samolotem?"
     ]
    ],
    [
     "Say in Polish: You've done it!",
     [
      "Udało ci się!"
     ]
    ]
   ],
   "mistake": [
    "Nigdy miałem wąsów.",
    "Nigdy nie miałem wąsów.",
    "With nigdy the verb still needs nie: Polish uses double negation."
   ]
  },
  "dialogue": {
   "title": "Leciałaś już kiedyś?",
   "lines": [
    [
     "A",
     "Leciałaś już kiedyś samolotem?",
     "Have you ever travelled by plane?"
    ],
    [
     "B",
     "Nie, jeszcze nie. A ty?",
     "No, not yet. And you?"
    ],
    [
     "A",
     "Byłem w Ameryce w zeszłym miesiącu.",
     "I was in America last month."
    ],
    [
     "B",
     "To było wspaniałe?",
     "Was it awesome?"
    ],
    [
     "A",
     "Tak, to było wspaniałe. Wróciłem w piątek.",
     "Yes, it was awesome. I came back on Friday."
    ],
    [
     "B",
     "Udało ci się!",
     "You've done it!"
    ]
   ],
   "qs": [
    {
     "q": "Has B ever travelled by plane?",
     "a": [
      "No",
      "Not yet"
     ]
    },
    {
     "q": "Where was A last month?",
     "a": [
      "In America",
      "America"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kiedy, po, wreszcie: telling a story in order",
  "goal": "You can narrate past events in sequence with kiedy, po + locative, ledwo … a and wreszcie.",
  "can": [
   "I can ask and say when something happened: Kiedy to się stało?",
   "I can order events with po + locative: Przyszedł po twoim wyjściu.",
   "I can chain and close a story: Przyjechałem za późno i spóźniłem się na pociąg; Wreszcie dotarli do małej wsi."
  ],
  "words": [
   [
    "kiedy",
    "when",
    "conj"
   ],
   [
    "po",
    "after (with locative)",
    "prep"
   ],
   [
    "wyjściu",
    "leaving (locative of wyjście)",
    "n"
   ],
   [
    "przyszedł",
    "he came",
    "v"
   ],
   [
    "ledwo",
    "hardly, barely",
    "adv"
   ],
   [
    "otworzyła",
    "she opened",
    "v"
   ],
   [
    "wybiegł",
    "ran out",
    "v"
   ],
   [
    "wreszcie",
    "finally",
    "adv"
   ],
   [
    "w końcu",
    "finally, in the end",
    "phrase"
   ],
   [
    "dotarli",
    "they reached",
    "v"
   ],
   [
    "wsi",
    "village (genitive of wieś)",
    "n"
   ],
   [
    "przyjechałem",
    "I arrived (man speaking)",
    "v"
   ],
   [
    "spóźniłem się",
    "I was late, I missed (man speaking)",
    "v"
   ],
   [
    "pobrali się",
    "they got married",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: kiedy, po and wreszcie",
   "summary": "Po with the locative orders two events: Przyszedł po twoim wyjściu (He came after you left).",
   "body": [
    "**Kiedy** ('when') opens time questions and time clauses: **Kiedy to się stało?** (When did this occur?), **Kiedy dorosnę, chcę zostać królem** (When I grow up, I want to be king).",
    "**Po** with the locative means 'after': **Przyszedł po twoim wyjściu** (He came after you left), literally 'after your leaving'. Polish often uses such a noun where English uses a clause.",
    "A chain of perfective past verbs joined by commas and **i** tells events one after another, each finished before the next: **Po wojnie zakochali się w sobie, pobrali się i założyli rodzinę** (After the war, they fell in love, got married, and started a family); **Przyjechałem za późno i spóźniłem się na pociąg** (I arrived too late and missed the train).",
    "**Ledwo** … **a** marks one event following immediately on another: **Ledwo otworzyła drzwi, a z domu wybiegł biały pies** (She had hardly opened the door when a white dog rushed out of the house).",
    "Close the story with **wreszcie** or **w końcu** ('finally'): **Wreszcie dotarli do małej wsi** (They finally reached a small village), **W końcu przyszła moja kolej** (My turn finally came)."
   ],
   "ex": [
    [
     "Kiedy to się stało?",
     "When did this occur?"
    ],
    [
     "Przyszedł po twoim wyjściu.",
     "He came after you left."
    ],
    [
     "Po wojnie zakochali się w sobie, pobrali się i założyli rodzinę.",
     "After the war, they fell in love, got married, and started a family."
    ],
    [
     "Ledwo otworzyła drzwi, a z domu wybiegł biały pies.",
     "She had hardly opened the door when a white dog rushed out of the house."
    ],
    [
     "Przyjechałem za późno i spóźniłem się na pociąg.",
     "I arrived too late and missed the train."
    ],
    [
     "Wreszcie dotarli do małej wsi.",
     "They finally reached a small village."
    ]
   ],
   "drills": [
    [
     "Say in Polish: He came after you left.",
     [
      "Przyszedł po twoim wyjściu."
     ]
    ],
    [
     "Ask in Polish: When did this occur?",
     [
      "Kiedy to się stało?"
     ]
    ],
    [
     "Say in Polish: They finally reached a small village.",
     [
      "Wreszcie dotarli do małej wsi.",
      "W końcu dotarli do małej wsi."
     ]
    ],
    [
     "Say in Polish (a man speaking): I arrived too late and missed the train.",
     [
      "Przyjechałem za późno i spóźniłem się na pociąg."
     ]
    ],
    [
     "Say in Polish: When I grow up, I want to be king.",
     [
      "Kiedy dorosnę, chcę zostać królem."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Co poszło nie tak?",
   "lines": [
    [
     "A",
     "Co poszło nie tak?",
     "What went wrong?"
    ],
    [
     "B",
     "Przyjechałem za późno i spóźniłem się na pociąg.",
     "I arrived too late and missed the train."
    ],
    [
     "A",
     "Kiedy to się stało?",
     "When did this occur?"
    ],
    [
     "B",
     "W piątek.",
     "On Friday."
    ],
    [
     "A",
     "A Tom?",
     "And Tom?"
    ],
    [
     "B",
     "Tom nie mógł znaleźć kluczy.",
     "Tom couldn't find his keys."
    ],
    [
     "A",
     "Przyszedł po twoim wyjściu.",
     "He came after you left."
    ]
   ],
   "qs": [
    {
     "q": "What happened to B?",
     "a": [
      "He arrived too late and missed the train",
      "He missed the train"
     ]
    },
    {
     "q": "Why was Tom late?",
     "a": [
      "He couldn't find his keys",
      "his keys"
     ]
    }
   ]
  },
  "text": {
   "title": "Biały pies",
   "kind": "Story",
   "paras": [
    [
     "Po wojnie zakochali się w sobie, pobrali się i założyli rodzinę. Wreszcie dotarli do małej wsi.",
     "After the war, they fell in love, got married, and started a family. They finally reached a small village."
    ],
    [
     "Ledwo otworzyła drzwi, a z domu wybiegł biały pies. Zobaczywszy psa, kot uciekł.",
     "She had hardly opened the door when a white dog rushed out of the house. Seeing the dog, the cat ran away."
    ],
    [
     "Poniedziałek był wyjątkowy. Grupa ludzi czekała na zewnątrz. To było wspaniałe.",
     "Monday was special. A bunch of people were standing outside waiting. It was awesome."
    ]
   ],
   "qs": [
    {
     "q": "What did the couple do after the war?",
     "a": [
      "They fell in love, got married and started a family",
      "They got married"
     ]
    },
    {
     "q": "What ran out of the house?",
     "a": [
      "A white dog",
      "a dog"
     ]
    },
    {
     "q": "What did the cat do?",
     "a": [
      "It ran away",
      "ran away"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short account (80–150 words) of a day when things went wrong. Tell the events in order: what happened first, what came after, and how it ended.",
   "sub": "A good answer uses past forms in sequence, at least one time expression (kiedy, po, w piątek) and closes with w końcu or wreszcie.",
   "use": [
    "przyjechałem",
    "spóźniłem się",
    "w końcu"
   ],
   "model": [
    "W poniedziałek wszystko szło źle. Rano nie usłyszałem budzika i wstałem dopiero o ósmej. Kiedy przyjechałem na dworzec, było już za późno: spóźniłem się na pociąg. Następny przyjechał po godzinie, ale był pełen ludzi i musiałem stać. Potem zaczął padać deszcz, a ja nie miałem parasola. Do biura przyszedłem cały mokry. Szef tylko się roześmiał i zrobił mi herbatę. Wypiłem ją powoli i od razu poczułem się lepiej. Było mi ciepło. W końcu usiadłem przy biurku i wtedy zauważyłem, że zapomniałem okularów.",
    "The model tells the events in order with perfective past forms, links them with kiedy, po, potem and wtedy, and closes the story with w końcu."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Z ostatniej chwili: journalistic style",
  "goal": "You can read and reproduce the compressed style of Polish news reports: adverbial participles, attribution and nominal style.",
  "can": [
   "I can recognise and use -ąc and -wszy adverbial participles: rozpoczynając, zobaczywszy.",
   "I can attribute a claim with wg, ostrzega, że and iż, and keep distance with the conditional.",
   "I can read nominal-style leads such as Krytyka … dotycząca działań …"
  ],
  "words": [
   [
    "przybył",
    "arrived (formal)",
    "v"
   ],
   [
    "rozpoczynając",
    "beginning (adverbial participle)",
    "v"
   ],
   [
    "zobaczywszy",
    "having seen (anterior adverbial participle)",
    "v"
   ],
   [
    "uciekł",
    "ran away",
    "v"
   ],
   [
    "ostrzega",
    "warns",
    "v"
   ],
   [
    "gwarancji",
    "guarantee (genitive)",
    "n"
   ],
   [
    "iż",
    "that (formal)",
    "conj"
   ],
   [
    "wg",
    "according to (abbreviation)",
    "prep"
   ],
   [
    "umożliwiłby",
    "would enable",
    "v"
   ],
   [
    "krytyka",
    "criticism",
    "n"
   ],
   [
    "dotycząca",
    "concerning",
    "adj"
   ],
   [
    "ustanowi",
    "will set (a record)",
    "v"
   ],
   [
    "pobije",
    "will break (a record)",
    "v"
   ],
   [
    "nawiedziło",
    "struck, shook (of a disaster)",
    "v"
   ]
  ],
  "grammar": {
   "title": "News style: adverbial participles, attribution and nominal style",
   "summary": "News Polish compresses events with adverbial participles: Zobaczywszy psa, kot uciekł (Seeing the dog, the cat ran away).",
   "body": [
    "Journalistic Polish packs a simultaneous event into an adverbial participle in **-ąc**: **Amerykański prezydent George W. Bush przybył do Singapuru rankiem 16 listopada, tym samym rozpoczynając zaplanowaną na cały tydzień wizytę w Azji** (… beginning a week-long tour of Asia). **Rozpoczynając** has no subject of its own; it shares the subject of **przybył**.",
    "An event completed before the main one takes the anterior participle in **-wszy**, a form of written and literary style: **Zobaczywszy psa, kot uciekł** (Seeing the dog, the cat ran away). Here too the cat is the subject of both actions.",
    "Reports attribute claims rather than assert them: **Ostrzega, że nikt nie jest w stanie dać gwarancji, iż …** (It warns no one can guarantee that …) uses the formal **iż** for the second 'that'. In **NextGen jest systemem, który wg FAA umożliwiłby samolotom loty na krótszych trasach …** the source is named with **wg**, and the conditional **umożliwiłby** ('would allow') keeps the claim at a distance as the agency's own.",
    "Leads prefer nominal style, turning actions into nouns: **Krytyka liberałów dotycząca działań w ramach rekonstrukcji koncentrowała się na udzielaniu kontraktów …** (Liberal criticism of the reconstruction effort has focused on the awarding of … contracts …): **krytyka**, **działań** and **udzielaniu** carry the content that verbs would carry in speech.",
    "Forecasts use perfective futures: **Stardust ustanowi nowy rekord …, a tym samym pobije rekord ustanowiony w maju 1969 roku …** (Stardust will set a new all-time record …, breaking the previous record set in May of 1969 …)."
   ],
   "ex": [
    [
     "Amerykański prezydent George W. Bush przybył do Singapuru rankiem 16 listopada, tym samym rozpoczynając zaplanowaną na cały tydzień wizytę w Azji.",
     "U.S. President George W. Bush arrived in Singapore the morning of November 16, beginning a week-long tour of Asia."
    ],
    [
     "Zobaczywszy psa, kot uciekł.",
     "Seeing the dog, the cat ran away."
    ],
    [
     "NextGen jest systemem, który wg FAA umożliwiłby samolotom loty na krótszych trasach, miliony galonów paliwa oszczędności i zredukowanie emisji dwutlenku węgla.",
     "NextGen is a system the FAA claims would allow aircraft to fly shorter routes and save millions of gallons of fuel each year and cut carbon emissions."
    ],
    [
     "Krytyka liberałów dotycząca działań w ramach rekonstrukcji koncentrowała się na udzielaniu kontraktów na rekonstrukcję osobom postrzeganym jako powiązane z Waszyngtonem.",
     "Liberal criticism of the reconstruction effort has focused on the awarding of reconstruction contracts to perceived Washington insiders."
    ],
    [
     "Trzęsienie ziemi o sile 5 stopni w skali Richtera nawiedziło Tokyo.",
     "An earthquake of magnitude 5 shook Tokyo."
    ]
   ],
   "drills": [
    [
     "Write in literary style, with a -wszy participle: Seeing the dog, the cat ran away.",
     [
      "Zobaczywszy psa, kot uciekł."
     ]
    ],
    [
     "Write the news lead in Polish: An earthquake of magnitude 5 shook Tokyo.",
     [
      "Trzęsienie ziemi o sile 5 stopni w skali Richtera nawiedziło Tokyo."
     ]
    ],
    [
     "Write in Polish: The decision isn't yet final.",
     [
      "Decyzja jeszcze nie jest ostateczna.",
      "Decyzja nie jest jeszcze ostateczna."
     ]
    ],
    [
     "Write in Polish: They won the battle at the cost of many lives.",
     [
      "Oni wygrali bitwę kosztem wielu zabitych.",
      "Wygrali bitwę kosztem wielu zabitych."
     ]
    ],
    [
     "Write in Polish: The truth will come out one day.",
     [
      "Prawda wyjdzie na jaw pewnego dnia."
     ]
    ]
   ],
   "mistake": [
    "NextGen jest systemem, który wg FAA umożliwi samolotom loty na krótszych trasach.",
    "NextGen jest systemem, który wg FAA umożliwiłby samolotom loty na krótszych trasach, miliony galonów paliwa oszczędności i zredukowanie emisji dwutlenku węgla.",
    "When the report only relays a source's claim (wg FAA), the conditional umożliwiłby keeps the paper's distance; the plain future umożliwi would present the claim as established fact."
   ]
  },
  "dialogue": {
   "title": "W redakcji",
   "lines": [
    [
     "A",
     "Trzęsienie ziemi o sile 5 stopni w skali Richtera nawiedziło Tokyo.",
     "An earthquake of magnitude 5 shook Tokyo."
    ],
    [
     "B",
     "Kiedy to się stało?",
     "When did this occur?"
    ],
    [
     "A",
     "Nie wiem, czy to prawda.",
     "I don't know if it's true."
    ],
    [
     "B",
     "Zostawmy tę sprawę na później.",
     "Let's leave that matter for later."
    ],
    [
     "A",
     "Stardust ustanowi nowy rekord szybkości powrotu statku kosmicznego na Ziemię.",
     "Stardust will set a new all-time record for being the fastest spacecraft to return to Earth."
    ],
    [
     "B",
     "A tym samym pobije rekord ustanowiony w maju 1969 roku.",
     "And thereby break the record set in May of 1969."
    ],
    [
     "A",
     "Myślę, że jest w porządku.",
     "I think it's OK."
    ]
   ],
   "qs": [
    {
     "q": "What shook Tokyo?",
     "a": [
      "An earthquake",
      "an earthquake of magnitude 5"
     ]
    },
    {
     "q": "What will Stardust break?",
     "a": [
      "A record",
      "the record set in May 1969"
     ]
    }
   ]
  },
  "text": {
   "title": "Wiadomości w skrócie",
   "kind": "Article",
   "paras": [
    [
     "Amerykański prezydent George W. Bush przybył do Singapuru rankiem 16 listopada, tym samym rozpoczynając zaplanowaną na cały tydzień wizytę w Azji. Trzęsienie ziemi o sile 5 stopni w skali Richtera nawiedziło Tokyo.",
     "U.S. President George W. Bush arrived in Singapore the morning of November 16, beginning a week-long tour of Asia. An earthquake of magnitude 5 shook Tokyo."
    ],
    [
     "Stardust ustanowi nowy rekord szybkości powrotu statku kosmicznego na Ziemię, a tym samym pobije rekord ustanowiony w maju 1969 roku przez moduł dowodzenia Apollo X. NextGen jest systemem, który wg FAA umożliwiłby samolotom loty na krótszych trasach, miliony galonów paliwa oszczędności i zredukowanie emisji dwutlenku węgla.",
     "Stardust will set a new all-time record for being the fastest spacecraft to return to Earth, breaking the previous record set in May of 1969 during the return of the Apollo X command module. NextGen is a system the FAA claims would allow aircraft to fly shorter routes and save millions of gallons of fuel each year and cut carbon emissions."
    ],
    [
     "Krytyka liberałów dotycząca działań w ramach rekonstrukcji koncentrowała się na udzielaniu kontraktów na rekonstrukcję osobom postrzeganym jako powiązane z Waszyngtonem. Decyzja jeszcze nie jest ostateczna.",
     "Liberal criticism of the reconstruction effort has focused on the awarding of reconstruction contracts to perceived Washington insiders. The decision isn't yet final."
    ]
   ],
   "qs": [
    {
     "q": "Where did President Bush arrive?",
     "a": [
      "In Singapore",
      "Singapore"
     ]
    },
    {
     "q": "According to whom would NextGen allow shorter routes?",
     "a": [
      "The FAA",
      "FAA"
     ]
    },
    {
     "q": "What did the liberal criticism focus on?",
     "a": [
      "The awarding of reconstruction contracts",
      "contracts"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "To, jest organem, zamienia się: scientific Polish",
  "goal": "You can read and write definitions and impersonal descriptions in the register of Polish science writing.",
  "can": [
   "I can define with X to Y and classify with jest + instrumental: Mózg jest organem.",
   "I can use the generic we (znajdziemy, przebywamy) and impersonal się (zamienia się je).",
   "I can express cause with pod wpływem and purpose with służy do."
  ],
  "words": [
   [
    "zakaźna",
    "contagious",
    "adj"
   ],
   [
    "przenoszona",
    "transmitted",
    "adj"
   ],
   [
    "zakażonej",
    "infected (feminine genitive)",
    "adj"
   ],
   [
    "organem",
    "organ (instrumental)",
    "n"
   ],
   [
    "znajdziemy",
    "we (will) find, one finds",
    "v"
   ],
   [
    "posiadają",
    "possess, have",
    "v"
   ],
   [
    "przestarzałe",
    "obsolete",
    "adj"
   ],
   [
    "zamienia się",
    "is converted, one converts",
    "v"
   ],
   [
    "pod wpływem",
    "under the influence of",
    "phrase"
   ],
   [
    "emitują",
    "emit",
    "v"
   ],
   [
    "służy",
    "serves",
    "v"
   ],
   [
    "porównywania",
    "comparing (genitive)",
    "n"
   ],
   [
    "powodowany",
    "caused",
    "adj"
   ],
   [
    "meduzy",
    "jellyfish (plural)",
    "n"
   ]
  ],
  "grammar": {
   "title": "Scientific Polish: definitions, the generic we and impersonal się",
   "summary": "Scientific Polish defines with to and the nominative: Choroba zakaźna to choroba łatwo przenoszona … (A contagious disease is a disease which is easily transmitted …).",
   "body": [
    "Definitions use **to** in place of 'is', with both nouns in the nominative: **Choroba zakaźna to choroba łatwo przenoszona, jeżeli przebywamy blisko osoby zakażonej**. Classification can also use **jest** with the instrumental: **Mózg jest organem, który …** (organem is instrumental).",
    "Science writing speaks for everyone with a generic 'we': **przebywamy** in the definition above, and **znajdziemy** in **Mózg jest organem, który znajdziemy tylko u zwierząt, a i tak nie u wszystkich, np. meduzy nie posiadają mózgu** (Only animals have brains (though not even all animals do; jellyfish, for example, do not have brains)). English prefers a passive or a plain statement here.",
    "Impersonal **się** removes the agent: **Obserwatoria z czasów przednowożytnych są już dziś przestarzałe i zamienia się je na muzea lub ośrodki edukacyjne** (… and remain as museums, or sites of education). The verb stays singular and the object **je** stays accusative.",
    "Cause is expressed with **pod wpływem** + genitive: **W tym rezonansie atomy emitują delikatne sygnały radiowe pod wpływem oddziaływania pola magnetycznego i fal radiowych**. Purpose uses **służy do** + a genitive verbal noun: **Czas służy nam również do porównywania okresu trwania wydarzeń** (Time is also how we compare the duration of events).",
    "A hypothesis takes a conditional passive with the agent in the instrumental: **Poszukiwany przez zespół efekt byłby powodowany siłami pływowymi …** (The effect the team was looking for would be caused by tidal forces …)."
   ],
   "ex": [
    [
     "Choroba zakaźna to choroba łatwo przenoszona, jeżeli przebywamy blisko osoby zakażonej.",
     "A contagious disease is a disease which is easily transmitted by being in the vicinity of an infected person."
    ],
    [
     "Mózg jest organem, który znajdziemy tylko u zwierząt, a i tak nie u wszystkich, np. meduzy nie posiadają mózgu.",
     "Only animals have brains (though not even all animals do; jellyfish, for example, do not have brains)."
    ],
    [
     "Obserwatoria z czasów przednowożytnych są już dziś przestarzałe i zamienia się je na muzea lub ośrodki edukacyjne.",
     "Pre-modern observatories are usually obsolete today, and remain as museums, or sites of education."
    ],
    [
     "W tym rezonansie atomy emitują delikatne sygnały radiowe pod wpływem oddziaływania pola magnetycznego i fal radiowych.",
     "In this resonance, magnetic field and radio waves cause atoms to give off tiny radio signals."
    ],
    [
     "Czas służy nam również do porównywania okresu trwania wydarzeń (ich długości w czasie).",
     "Time is also how we compare the duration (length) of events."
    ],
    [
     "Poszukiwany przez zespół efekt byłby powodowany siłami pływowymi pomiędzy ciemną materią galaktyki a ciemną materią Drogi Mlecznej.",
     "The effect the team was looking for would be caused by tidal forces between the galaxy's dark matter and the Milky Way's dark matter."
    ]
   ],
   "drills": [
    [
     "Write the definition in Polish, using to: A contagious disease is a disease which is easily transmitted by being in the vicinity of an infected person.",
     [
      "Choroba zakaźna to choroba łatwo przenoszona, jeżeli przebywamy blisko osoby zakażonej."
     ]
    ],
    [
     "Write in Polish with służy: Time is also how we compare the duration (length) of events.",
     [
      "Czas służy nam również do porównywania okresu trwania wydarzeń (ich długości w czasie).",
      "Czas służy nam również do porównywania okresu trwania wydarzeń."
     ]
    ],
    [
     "Write in Polish: Gas was escaping from a crack in the pipe.",
     [
      "Gaz uciekał przez pęknięcie w rurze."
     ]
    ],
    [
     "Write in Polish: Sharks eat fish.",
     [
      "Rekiny jedzą ryby."
     ]
    ],
    [
     "Write in Polish: Army ant colonies march and nest in different phases as well.",
     [
      "Kolonie mrówek wojskowych maszerują i zakładają gniazda również w innych fazach."
     ]
    ]
   ],
   "mistake": [
    "Choroba zakaźna to chorobą łatwo przenoszoną.",
    "Choroba zakaźna to choroba łatwo przenoszona, jeżeli przebywamy blisko osoby zakażonej.",
    "After the defining to, the noun stays in the nominative (choroba); the instrumental belongs after jest, as in Mózg jest organem."
   ]
  },
  "dialogue": {
   "title": "Na wykładzie",
   "lines": [
    [
     "A",
     "Mózg jest organem, który znajdziemy tylko u zwierząt.",
     "The brain is an organ that we find only in animals."
    ],
    [
     "B",
     "U wszystkich zwierząt?",
     "In all animals?"
    ],
    [
     "A",
     "Nie u wszystkich, np. meduzy nie posiadają mózgu.",
     "Not in all; jellyfish, for example, do not have brains."
    ],
    [
     "B",
     "Niemożliwe!",
     "No way!"
    ],
    [
     "A",
     "Wygląda na to, że wszyscy się mylicie.",
     "It appears that you are all mistaken."
    ],
    [
     "B",
     "Pomyliliśmy się.",
     "We've made a mistake."
    ],
    [
     "A",
     "Nie przejmuj się. To zdarza się każdemu.",
     "Never mind. It happens to everyone."
    ]
   ],
   "qs": [
    {
     "q": "Which animals have no brain, according to the lecturer?",
     "a": [
      "Jellyfish",
      "meduzy"
     ]
    },
    {
     "q": "How does the lecturer react to the students' mistake?",
     "a": [
      "It happens to everyone",
      "Never mind"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write three or four encyclopedia-style definitions (80–150 words in all) from different fields of science, in the impersonal register of Polish reference works.",
   "sub": "A good answer defines with X to Y or jest + instrumental, uses the generic we or impersonal się, and avoids the first person singular.",
   "use": [
    "zakaźna",
    "organem",
    "służy"
   ],
   "model": [
    "Choroba zakaźna to choroba, którą wywołują na przykład wirusy lub bakterie. Wiele takich chorób łatwo się przenosi, jeżeli przebywamy blisko osoby zakażonej.\n\nMózg jest organem, który znajdziemy tylko u zwierząt, a i tak nie u wszystkich, np. meduzy nie posiadają mózgu. U człowieka odpowiada on między innymi za myślenie, pamięć i ruch.\n\nCzas jest wielkością fizyczną, którą mierzymy w sekundach. Służy nam do określania kolejności wydarzeń, a także do porównywania okresu ich trwania (ich długości w czasie).\n\nWoda to związek chemiczny wodoru i tlenu. W temperaturze zera stopni Celsjusza zamienia się w lód, a w temperaturze stu stopni wrze i zamienia się w parę. Wartości te podaje się dla normalnego ciśnienia: wysoko w górach woda wrze w niższej temperaturze.",
    "Four fields (medicine, biology, physics, chemistry). The model uses both defining patterns (to + nominative, jest + instrumental), the generic we and impersonal się (podaje się), as reference works do."
   ]
  }
 },
 {
  "level": "C2",
  "title": "To Tom zaczął: rhetoric and emphasis",
  "goal": "You can give a speech or argument rhetorical force with fronting, to-clefts, im … tym, tak … że aż and repetition.",
  "can": [
   "I can stress a person with a to-cleft: To Tom zaczął bójkę.",
   "I can front a judgement: Nieprawdą jest mówienie, że …",
   "I can build climax and proportion with nie tylko … też, im … tym and tak … że aż."
  ],
  "words": [
   [
    "bójkę",
    "fight (accusative)",
    "n"
   ],
   [
    "nieprawdą",
    "untruth (instrumental: nieprawdą jest, it is false)",
    "n"
   ],
   [
    "mówienie",
    "saying, speaking",
    "n"
   ],
   [
    "niebieski",
    "blue",
    "adj"
   ],
   [
    "im … tym",
    "the more … the more",
    "conj"
   ],
   [
    "odra",
    "measles",
    "n"
   ],
   [
    "zachorujesz",
    "you fall ill",
    "v"
   ],
   [
    "żywy",
    "living, alive",
    "adj"
   ],
   [
    "martwy",
    "dead",
    "adj"
   ],
   [
    "lew",
    "lion",
    "n"
   ],
   [
    "aż",
    "even, so much that",
    "particle"
   ],
   [
    "drżał",
    "was shivering",
    "v"
   ],
   [
    "nie tylko",
    "not only",
    "phrase"
   ],
   [
    "zagłosuj",
    "vote! (imperative)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Rhetorical emphasis: to-clefts, fronting, im … tym and repetition",
   "summary": "A speaker puts the key person in focus with to: To Tom zaczął bójkę (It was Tom who started the fight).",
   "body": [
    "Basic Polish word order is SVO, so moving an element out of its usual place draws attention to it. The particle **to** in front makes a cleft: **To Tom zaczął bójkę** (It was Tom who started the fight). No relative pronoun is needed, unlike English 'it was … who'.",
    "A judgement can open the sentence in the instrumental: **Nieprawdą jest mówienie, że śnieg jest niebieski** (It is false to say that snow is blue). The predicate **nieprawdą** comes first and the subject, the verbal noun **mówienie**, follows the verb.",
    "Proportion uses **im** … **tym** with comparatives on both sides: **Miłość jest jak odra. Im jesteś starszy, gdy zachorujesz, tym gorszy atak** (Love is like the measles. The older you get it, the worse the attack). Aphorisms with **niż** compress a whole argument: **Lepszy żywy pies niż martwy lew** (A living dog is better than a dead lion).",
    "Repetition and accumulation build climax: **Nie, nie i jeszcze raz nie!** (No, no, and furthermore, no!); **Nie tylko Jim, jego rodzice też są chorzy** (Not only Jim but his parents are sick), where **nie tylko** … **też** adds the stronger item last.",
    "An extreme degree is marked with **tak** … **że** and the particle **aż**: **Było tak zimno, że aż drżał** (It was so cold that he was shivering)."
   ],
   "ex": [
    [
     "To Tom zaczął bójkę.",
     "It was Tom who started the fight."
    ],
    [
     "Nieprawdą jest mówienie, że śnieg jest niebieski.",
     "It is false to say that snow is blue."
    ],
    [
     "Miłość jest jak odra. Im jesteś starszy, gdy zachorujesz, tym gorszy atak.",
     "Love is like the measles. The older you get it, the worse the attack."
    ],
    [
     "Lepszy żywy pies niż martwy lew.",
     "A living dog is better than a dead lion."
    ],
    [
     "Nie, nie i jeszcze raz nie!",
     "No, no, and furthermore, no!"
    ],
    [
     "Było tak zimno, że aż drżał.",
     "It was so cold that he was shivering."
    ]
   ],
   "drills": [
    [
     "Stress who did it, in Polish: It was Tom who started the fight.",
     [
      "To Tom zaczął bójkę."
     ]
    ],
    [
     "Say in Polish, predicate first: It is false to say that snow is blue.",
     [
      "Nieprawdą jest mówienie, że śnieg jest niebieski."
     ]
    ],
    [
     "Say the proverb in Polish: A living dog is better than a dead lion.",
     [
      "Lepszy żywy pies niż martwy lew."
     ]
    ],
    [
     "Say in Polish: No, no, and furthermore, no!",
     [
      "Nie, nie i jeszcze raz nie!"
     ]
    ],
    [
     "Say in Polish: It was so cold that he was shivering.",
     [
      "Było tak zimno, że aż drżał."
     ]
    ],
    [
     "Say in Polish: Not only Jim but his parents are sick.",
     [
      "Nie tylko Jim, jego rodzice też są chorzy."
     ]
    ]
   ],
   "mistake": [
    "Im jesteś stary, gdy zachorujesz, tym zły atak.",
    "Im jesteś starszy, gdy zachorujesz, tym gorszy atak.",
    "Im … tym needs comparative forms on both sides (starszy, gorszy), just as English needs 'the older … the worse'."
   ]
  },
  "dialogue": {
   "title": "Przed wyborami",
   "lines": [
    [
     "A",
     "Zagłosuj na nią.",
     "Vote for her."
    ],
    [
     "B",
     "Nie, nie i jeszcze raz nie! Nigdy nie ufaj politykom.",
     "No, no, and furthermore, no! Never trust a politician."
    ],
    [
     "A",
     "Lepszy żywy pies niż martwy lew.",
     "A living dog is better than a dead lion."
    ],
    [
     "B",
     "To nie jest śmieszne.",
     "That's not funny."
    ],
    [
     "A",
     "Wygląda na to, że wszyscy się mylicie.",
     "It appears that you are all mistaken."
    ],
    [
     "B",
     "W skrócie, nie zgadzam się.",
     "In short, I disagree."
    ],
    [
     "A",
     "Zrobię to na pewno.",
     "I'll certainly do this."
    ]
   ],
   "qs": [
    {
     "q": "What does A urge B to do?",
     "a": [
      "Vote for her",
      "to vote for her"
     ]
    },
    {
     "q": "Which proverb does A quote?",
     "a": [
      "A living dog is better than a dead lion",
      "living dog, dead lion"
     ]
    }
   ]
  }
 }
]);
