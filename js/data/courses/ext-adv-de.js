import { advBlock } from './_adv.js';

// German B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DE = advBlock('de', 30, [
 {
  "level": "B2",
  "title": "Zwar …, aber: concession and contrast",
  "goal": "You can concede a point and then set something against it, using obwohl, trotzdem, zwar … aber, jedoch and allerdings with the right word order.",
  "can": [
   "Concede with obwohl and send the verb to the end of its clause",
   "Contrast with trotzdem, jedoch and allerdings in the main clause",
   "Pair zwar with aber or doch to admit one thing and assert another"
  ],
  "words": [
   [
    "trotzdem",
    "nevertheless, anyway",
    "adv"
   ],
   [
    "zwar",
    "admittedly, it is true that (paired with aber or doch)",
    "particle"
   ],
   [
    "jedoch",
    "however, but",
    "conj"
   ],
   [
    "allerdings",
    "however, though; admittedly",
    "adv"
   ],
   [
    "selbst wenn",
    "even if",
    "phrase"
   ],
   [
    "vergebens",
    "in vain",
    "adv"
   ],
   [
    "sich gewöhnen an",
    "to get used to",
    "v"
   ],
   [
    "die Übersetzung",
    "translation",
    "n"
   ],
   [
    "sich die Mühe machen",
    "to take the trouble, to bother",
    "phrase"
   ],
   [
    "übereinstimmen",
    "to agree, to be in agreement",
    "v"
   ],
   [
    "ablehnen",
    "to refuse, to decline",
    "v"
   ],
   [
    "reichen",
    "to be enough, to suffice",
    "v"
   ],
   [
    "aufwachsen",
    "to grow up",
    "v"
   ],
   [
    "die Kleinstadt",
    "small town",
    "n"
   ]
  ],
  "grammar": {
   "title": "Concession and contrast: obwohl, trotzdem, zwar … aber",
   "summary": "Obwohl er krank war, ging er zur Schule — Even though he was sick, he went to school.",
   "body": [
    "To admit a fact and then say that something unexpected followed anyway, German opens with **obwohl** (although, even though). Like weil and dass, obwohl is a subordinating conjunction, so the verb of its clause goes to the end: **Obwohl er krank war, ging er zur Schule.** When the obwohl-clause comes first, the main clause begins immediately with its verb (ging), because the whole concession counts as the first element of the sentence. Compare **Obwohl sie in der Nähe wohnt, sehe ich sie selten** (Although she lives nearby, I rarely see her).",
    "The obwohl-clause can also follow the main clause with no change of meaning: **Tom hat sich an das Leben in Boston gewöhnt, obwohl er in einer Kleinstadt aufgewachsen ist** (Tom got used to living in Boston even though he grew up in a small town). Notice that the Perfekt auxiliary ist stands last in the obwohl-clause, after the participle.",
    "**Trotzdem** (nevertheless, anyway) does the same job inside a main clause, so the verb stays in second position. It often sits right after aber: **Es war schon spät, aber ich habe ihn trotzdem angerufen** (It was late, but I called him anyway). Put at the front of a sentence it takes the first slot and the verb follows at once: **Trotzdem will ich sie sehen** (Nevertheless, I want to see her).",
    "**Zwar** signals in advance that a concession is coming and that a contrast will follow with **aber** or **doch**: **Es ist zwar ein Problem, aber kein ernstes** (It is a problem, but not a serious one); **Ich kann Estnisch zwar verstehen, aber ich kann es nicht sprechen**. Zwar is a particle, not a conjunction, so it never changes word order; it usually stands after the verb or after a pronoun object.",
    "In writing and formal speech **jedoch** and **allerdings** mark the contrast. Jedoch can follow the verb inside its clause, as in **Sie suchte ihre Kinder, konnte sie jedoch nirgends finden** (She looked for her children but could not find them anywhere), and allerdings behaves the same way: **Die Arbeit ist allerdings beendet** (However, the work is finished). German has no single dominant word order, which is why these connectors move so freely while the finite verb keeps its second position in the main clause."
   ],
   "ex": [
    [
     "Obwohl er krank war, ging er zur Schule.",
     "Even though he was sick, he went to school."
    ],
    [
     "Obwohl sie in der Nähe wohnt, sehe ich sie selten.",
     "Although she lives in the area, I rarely see her."
    ],
    [
     "Es war schon spät, aber ich habe ihn trotzdem angerufen.",
     "It was late, but I called him anyway."
    ],
    [
     "Es ist zwar ein Problem, aber kein ernstes.",
     "It is a problem, but not a serious one."
    ],
    [
     "Sie suchte ihre Kinder, konnte sie jedoch nirgends finden.",
     "She looked for her children but could not find them anywhere."
    ],
    [
     "Obwohl Anna Vollzeit arbeitet, reicht das Geld oft nicht.",
     "Although Anna works full-time, the money often does not go far enough."
    ]
   ],
   "drills": [
    [
     "Say in German: Even though he was sick, he went to school.",
     [
      "Obwohl er krank war, ging er zur Schule."
     ]
    ],
    [
     "Say in German: It was already late, but I called him anyway. (use trotzdem)",
     [
      "Es war schon spät, aber ich habe ihn trotzdem angerufen."
     ]
    ],
    [
     "Say in German: It is a problem, but not a serious one. (use zwar … aber)",
     [
      "Es ist zwar ein Problem, aber kein ernstes."
     ]
    ],
    [
     "Say in German: Although she lives nearby, I rarely see her.",
     [
      "Obwohl sie in der Nähe wohnt, sehe ich sie selten."
     ]
    ],
    [
     "Say in German: Although Anna works full-time, the money often is not enough.",
     [
      "Obwohl Anna Vollzeit arbeitet, reicht das Geld oft nicht."
     ]
    ],
    [
     "Say in German: I can understand Estonian, but I cannot speak it. (use zwar … aber)",
     [
      "Ich kann Estnisch zwar verstehen, aber ich kann es nicht sprechen."
     ]
    ]
   ],
   "mistake": [
    "Obwohl er war krank, ging er zur Schule.",
    "Obwohl er krank war, ging er zur Schule.",
    "obwohl is a subordinating conjunction, so the verb of its clause goes to the end (krank war); the main clause that follows then starts with its own verb (ging)."
   ]
  },
  "dialogue": {
   "title": "Kommst du mit ins Kino?",
   "lines": [
    [
     "A",
     "Kommst du heute Abend mit ins Kino?",
     "Are you coming to the cinema tonight?"
    ],
    [
     "B",
     "Ich habe zwar Zeit, aber kein Geld.",
     "I do have time, but no money."
    ],
    [
     "A",
     "Ich lade dich ein, obwohl du mir noch zehn Euro schuldest.",
     "I will treat you, even though you still owe me ten euros."
    ],
    [
     "B",
     "Das stimmt. Trotzdem danke!",
     "That is true. Thanks all the same!"
    ],
    [
     "A",
     "Der Film soll gut sein, allerdings ist er sehr lang.",
     "The film is supposed to be good; however, it is very long."
    ],
    [
     "B",
     "Es ist schon spät, aber ich komme trotzdem mit.",
     "It is already late, but I will come along anyway."
    ],
    [
     "A",
     "Obwohl du morgen früh arbeiten musst?",
     "Even though you have to work early tomorrow?"
    ],
    [
     "B",
     "Ja. Ich bin zwar müde, aber der Film ist mir wichtiger.",
     "Yes. I am tired, admittedly, but the film matters more to me."
    ]
   ],
   "qs": [
    {
     "q": "Why does B hesitate at first?",
     "a": [
      "B has no money",
      "no money"
     ]
    },
    {
     "q": "What does A say about the film?",
     "a": [
      "It is supposed to be good but very long",
      "good but long"
     ]
    },
    {
     "q": "Why might B not want to stay out late?",
     "a": [
      "B has to work early tomorrow",
      "work early tomorrow"
     ]
    }
   ]
  },
  "text": {
   "title": "Zeit für eine Veränderung",
   "kind": "Opinion",
   "paras": [
    [
     "Obwohl Anna Vollzeit arbeitet, reicht das Geld oft nicht. Die Mieten sind in den letzten Jahren stark gestiegen. Ihr Einkommen ist jedoch nicht gestiegen.",
     "Although Anna works full-time, the money often does not go far enough. Rents have risen sharply in recent years. Her income, however, has not risen."
    ],
    [
     "Sie hat sich an das Leben in der Stadt gewöhnt, obwohl sie in einer Kleinstadt aufgewachsen ist. Die Stadt ist zwar teuer, aber sie möchte trotzdem bleiben.",
     "She has got used to life in the city, even though she grew up in a small town. The city is expensive, admittedly, but she still wants to stay."
    ],
    [
     "Viele Leute beschweren sich über die Preise, tun jedoch nichts dagegen. Anna ist anderer Meinung: Es ist Zeit für eine Veränderung!",
     "Many people complain about the prices but do nothing about it. Anna disagrees: it is time for a change!"
    ]
   ],
   "qs": [
    {
     "q": "Why does Anna's money often not go far enough?",
     "a": [
      "Rents have risen sharply but her income has not",
      "rents rose"
     ]
    },
    {
     "q": "Where did Anna grow up?",
     "a": [
      "in a small town",
      "small town"
     ]
    },
    {
     "q": "What do many people do about the prices, according to the text?",
     "a": [
      "They complain but do nothing",
      "nothing"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Das muss Tom sein: deduction and speculation",
  "goal": "You can draw conclusions and speculate about the present and the past with muss, kann nicht, wohl, vermutlich and vielleicht, and grade how sure you are.",
  "can": [
   "Deduce with muss + infinitive and rule out with kann nicht",
   "Speculate about the past with muss … gewesen sein / gegangen sein",
   "Grade certainty with bestimmt, vermutlich, wohl, vielleicht and eventuell"
  ],
  "words": [
   [
    "vermutlich",
    "probably, presumably",
    "adv"
   ],
   [
    "wohl",
    "probably, I suppose (speaker's assumption)",
    "particle"
   ],
   [
    "bestimmt",
    "surely, certainly",
    "adv"
   ],
   [
    "eventuell",
    "possibly, perhaps",
    "adv"
   ],
   [
    "offenbar",
    "obviously, evidently",
    "adv"
   ],
   [
    "anscheinend",
    "apparently, seemingly",
    "adv"
   ],
   [
    "unvermeidlich",
    "unavoidable",
    "adj"
   ],
   [
    "der Scheck",
    "cheque, check",
    "n"
   ],
   [
    "verloren gehen",
    "to get lost",
    "phrase"
   ],
   [
    "der Ärmel",
    "sleeve",
    "n"
   ],
   [
    "die Kreide",
    "chalk",
    "n"
   ],
   [
    "sich etwas einbilden",
    "to imagine something (that is not real)",
    "v"
   ],
   [
    "übertreiben",
    "to exaggerate, to overdo",
    "v"
   ],
   [
    "verpassen",
    "to miss (a bus, a deadline)",
    "v"
   ]
  ],
  "grammar": {
   "title": "Deduction and speculation: muss sein, kann nicht sein, wohl",
   "summary": "Es muss Tom sein — It must be Tom.",
   "body": [
    "When the evidence leaves only one conclusion, German uses **muss** with an infinitive, exactly like English must: **Es muss Tom sein** (It must be Tom), **Ihr müsst müde sein** (You must be tired), **Es muss hier sein** (It must be here). The modal verb takes second position and the infinitive goes to the end.",
    "To rule something out, use **kann nicht**: **Das kann nicht Tom sein** (It can't be Tom), **Er kann nicht krank sein** (He can't be ill). The pair muss / kann nicht covers the two ends of the scale; both are deductions, not statements about duty or ability.",
    "For a deduction about the past, keep the modal in the present and put the event into a perfect infinitive: participle + **sein** or **haben**. **Deine Mutter muss schön gewesen sein, als sie jung war** (Your mother must have been beautiful when she was young); **Der Scheck muss bei der Post verloren gegangen sein** (The cheque must have got lost in the post). The auxiliary follows the usual rule: gewesen and gegangen take sein, while gegessen takes haben, as in **dann wird deine Schwester ihn wohl gegessen haben** (then your sister must have eaten it).",
    "Weaker guesses use adverbs rather than modals. **Vielleicht** and **eventuell** mean maybe; **vermutlich** and wahrscheinlich mean probably; **bestimmt** means surely. They sit after the verb or at the front, where the verb follows at once: **Tom ist vermutlich ok**, **Vielleicht war Laura krank** (Laura may have been sick), **Eventuell wird es heute Abend regnen** (It may rain tonight), **Er war bestimmt nur müde** (I'm sure he was just tired).",
    "The particle **wohl** adds the speaker's own assumption and often combines with werden, since German has no inflectional future and uses werden as an auxiliary: **Das war wohl unvermeidlich** (I assume it was unavoidable); **dann wird deine Schwester ihn wohl gegessen haben**. Short clues followed by a guess are typical: **Tom hat Kreide am Ärmel. Vielleicht ist er Lehrer** (Tom has chalk on his sleeve. Maybe he's a teacher)."
   ],
   "ex": [
    [
     "Es muss Tom sein.",
     "It must be Tom."
    ],
    [
     "Das kann nicht Tom sein.",
     "It can't be Tom."
    ],
    [
     "Deine Mutter muss schön gewesen sein, als sie jung war.",
     "Your mother must have been beautiful when she was young."
    ],
    [
     "Der Scheck muss bei der Post verloren gegangen sein.",
     "The cheque must have got lost in the post."
    ],
    [
     "Tom hat Kreide am Ärmel. Vielleicht ist er Lehrer.",
     "Tom has chalk on his sleeve. Maybe he's a teacher."
    ],
    [
     "Das war wohl unvermeidlich.",
     "I assume it was unavoidable."
    ]
   ],
   "drills": [
    [
     "Say in German: It must be Tom.",
     [
      "Es muss Tom sein."
     ]
    ],
    [
     "Say in German: It can't be Tom. (start with Das)",
     [
      "Das kann nicht Tom sein."
     ]
    ],
    [
     "Say in German: The cheque must have got lost in the post.",
     [
      "Der Scheck muss bei der Post verloren gegangen sein."
     ]
    ],
    [
     "Say in German: Laura may have been sick. (start with Vielleicht)",
     [
      "Vielleicht war Laura krank."
     ]
    ],
    [
     "Say in German: Tom is probably OK. (use vermutlich)",
     [
      "Tom ist vermutlich ok."
     ]
    ],
    [
     "Say in German: You (plural, informal) must be tired.",
     [
      "Ihr müsst müde sein."
     ]
    ]
   ],
   "mistake": [
    "Tom muss krank gewesen haben.",
    "Tom muss krank gewesen sein.",
    "gewesen is the participle of sein, which builds its perfect with sein, so a past deduction about a state is muss … gewesen sein; haben belongs to verbs like essen: wird ihn wohl gegessen haben."
   ]
  },
  "dialogue": {
   "title": "Wo ist Tom?",
   "lines": [
    [
     "A",
     "Tom ist nicht da. Wo kann er sein?",
     "Tom isn't here. Where can he be?"
    ],
    [
     "B",
     "Er muss noch im Büro sein. Sein Auto steht vor der Tür.",
     "He must still be at the office. His car is outside the door."
    ],
    [
     "A",
     "Nein, das kann nicht sein. Er ist um fünf gegangen.",
     "No, that can't be. He left at five."
    ],
    [
     "B",
     "Dann ist er vermutlich auf dem Weg nach Hause.",
     "Then he is probably on his way home."
    ],
    [
     "A",
     "Vielleicht hat er den Bus verpasst.",
     "Maybe he missed the bus."
    ],
    [
     "B",
     "Das war wohl unvermeidlich. Der Bus kommt nie pünktlich.",
     "That was probably unavoidable. The bus is never on time."
    ],
    [
     "A",
     "Er wird wohl zu Fuß gegangen sein.",
     "He will have walked, I suppose."
    ],
    [
     "B",
     "Bestimmt. Er kommt gleich.",
     "Surely. He will be here any minute."
    ]
   ],
   "qs": [
    {
     "q": "Why does B first think Tom is still at the office?",
     "a": [
      "His car is outside the door",
      "his car is there"
     ]
    },
    {
     "q": "Why does A rule that out?",
     "a": [
      "Tom left at five",
      "he left at five"
     ]
    },
    {
     "q": "How does A think Tom is getting home in the end?",
     "a": [
      "on foot",
      "he walked"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague has not come to a meeting and is not answering the phone. Write 80–150 words speculating about what has happened, using at least three different degrees of certainty (must, probably, maybe) and one deduction about the past.",
   "sub": "A good answer states one firm deduction with muss … sein or muss … gewesen sein, one probable explanation with vermutlich or wohl, and one mere possibility with vielleicht, and gives a reason for each guess.",
   "use": [
    "vermutlich",
    "bestimmt",
    "wohl"
   ],
   "model": [
    "Tom ist heute nicht zur Besprechung gekommen, und er geht auch nicht ans Telefon. Er muss den Termin vergessen haben, denn sonst ist er immer pünktlich. Im Büro kann er nicht sein, weil sein Mantel nicht da ist. Vermutlich ist er noch zu Hause und schläft, denn er hat gestern bis spät in die Nacht gearbeitet. Sein Telefon ist bestimmt aus. Vielleicht ist er aber auch krank, denn er sah gestern schon müde aus. Die letzte Woche war wohl einfach zu viel für ihn. Ich rufe ihn später noch einmal an.",
    "The model moves from a firm deduction (muss … vergessen haben) through probable explanations (vermutlich, bestimmt, wohl) to a mere possibility (vielleicht), and backs each guess with a reason."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Es scheint, als ob: hedging and stance",
  "goal": "You can soften claims, mark where your information comes from and state how far you commit to it, with scheinen, als ob, angeblich, soweit ich weiß and meiner Meinung nach.",
  "can": [
   "Hedge with scheinen + zu and with es sieht so aus, als ob",
   "Use als + Konjunktiv II (als hätte, als wäre) with the verb straight after als",
   "Mark sources and stance with angeblich, soweit ich weiß, meiner Meinung nach and in gewisser Weise"
  ],
  "words": [
   [
    "scheinen",
    "to seem, to appear",
    "v"
   ],
   [
    "angeblich",
    "allegedly, supposedly",
    "adv"
   ],
   [
    "soweit",
    "as far as",
    "conj"
   ],
   [
    "in gewisser Weise",
    "in a sense, in a way",
    "phrase"
   ],
   [
    "meiner Meinung nach",
    "in my opinion",
    "phrase"
   ],
   [
    "der Anschein",
    "appearance, impression",
    "n"
   ],
   [
    "so tun, als ob",
    "to pretend",
    "phrase"
   ],
   [
    "hundertprozentig",
    "one hundred percent, completely",
    "adj"
   ],
   [
    "überzeugt",
    "convinced",
    "adj"
   ],
   [
    "der Vorfall",
    "incident",
    "n"
   ],
   [
    "die Ansicht",
    "view, opinion",
    "n"
   ],
   [
    "bezweifeln",
    "to doubt",
    "v"
   ],
   [
    "im Unrecht sein",
    "to be wrong, to be in the wrong",
    "phrase"
   ],
   [
    "sonderlich",
    "particularly (in negative contexts)",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Hedging and stance: scheinen, als ob, angeblich",
   "summary": "Er scheint ehrlich zu sein — It appears that he is honest.",
   "body": [
    "The most common hedge is **scheinen** with a zu-infinitive: **Er scheint ehrlich zu sein** (It appears that he is honest). The subject stays the same, and scheinen simply lowers your commitment. With an impersonal es, a clause follows: **Es scheint, dass ihr recht habt** (It looks as if you're right).",
    "To say that something looks a certain way, German uses **Es sieht so aus, als ob …** or **Es scheint so, als …**. After **als ob** the verb goes to the end: **Es sieht so aus, als ob ich im Unrecht war** (It appears I was wrong). When ob is dropped, the verb moves to directly after als and normally takes Konjunktiv II: **Es scheint so, als hätte ich geschlafen** (It seems I was sleeping); **Es scheint so, als hätten wir beide versagt** (It seems as though we've both failed).",
    "The same pattern describes appearances and pretence: **Tom sah aus, als hätte er ein Gespenst gesehen** (Tom looked as if he'd seen a ghost); **Es machte den Anschein, als wäre Tom tot** (It looked like Tom was dead); **Sie tut so, als wäre sie einverstanden, macht dann aber doch, was sie will** (She pretends to agree, but then does what she wants). Konjunktiv II signals that the comparison is not claimed as fact.",
    "To attribute a claim to someone else, use **angeblich** (allegedly) or a source phrase: **Er ist angeblich sehr reich** (I hear that he's very rich); **Der Zeitung zufolge soll es morgen schneien** (According to the paper, it will snow tomorrow); **Laut einer Untersuchung leiden weltweit eine Milliarde Menschen unter Armut**. Note that zufolge follows its noun in the dative, while laut goes before it.",
    "Finally, stance phrases say how much of the claim you own. **Soweit ich weiß, kann man hier parken** (You can park here as far as I know) limits the claim to your knowledge; **Meiner Meinung nach ist das ganz normal** marks it as opinion; **In gewisser Weise hast du recht** concedes only partly; and **Ich bin nicht hundertprozentig davon überzeugt, dass das wahr ist** withholds full agreement. Each of these phrases takes the first position, so the verb follows immediately."
   ],
   "ex": [
    [
     "Er scheint ehrlich zu sein.",
     "It appears that he is honest."
    ],
    [
     "Es sieht so aus, als ob ich im Unrecht war.",
     "It appears I was wrong."
    ],
    [
     "Es scheint so, als hätte ich geschlafen.",
     "It seems I was sleeping."
    ],
    [
     "Er ist angeblich sehr reich.",
     "I hear that he's very rich."
    ],
    [
     "Soweit ich weiß, kann man hier parken.",
     "You can park here as far as I know."
    ],
    [
     "In gewisser Weise hast du recht.",
     "You're right in a sense."
    ]
   ],
   "drills": [
    [
     "Say in German: He appears to be honest. (use scheinen)",
     [
      "Er scheint ehrlich zu sein."
     ]
    ],
    [
     "Say in German: It looks as if I was wrong. (use als ob)",
     [
      "Es sieht so aus, als ob ich im Unrecht war."
     ]
    ],
    [
     "Say in German: As far as I know, you can park here.",
     [
      "Soweit ich weiß, kann man hier parken."
     ]
    ],
    [
     "Say in German: In a sense you are right.",
     [
      "In gewisser Weise hast du recht."
     ]
    ],
    [
     "Say in German: He is supposedly very rich. (use angeblich)",
     [
      "Er ist angeblich sehr reich."
     ]
    ],
    [
     "Say in German: I am not one hundred percent convinced that that is true.",
     [
      "Ich bin nicht hundertprozentig davon überzeugt, dass das wahr ist."
     ]
    ]
   ],
   "mistake": [
    "Es scheint so, als ich hätte geschlafen.",
    "Es scheint so, als hätte ich geschlafen.",
    "Without ob, the Konjunktiv verb comes immediately after als; only als ob sends it to the end: als ob ich geschlafen hätte."
   ]
  },
  "dialogue": {
   "title": "Ist Tom wirklich reich?",
   "lines": [
    [
     "A",
     "Tom ist angeblich sehr reich.",
     "Tom is supposedly very rich."
    ],
    [
     "B",
     "Soweit ich weiß, wohnt er in einer kleinen Wohnung.",
     "As far as I know, he lives in a small flat."
    ],
    [
     "A",
     "Er tut nur so, als wäre er arm.",
     "He only pretends to be poor."
    ],
    [
     "B",
     "Das kommt mir nicht sonderlich logisch vor.",
     "That doesn't seem particularly logical to me."
    ],
    [
     "A",
     "Meiner Meinung nach will er einfach keine Fragen beantworten.",
     "In my opinion he simply doesn't want to answer questions."
    ],
    [
     "B",
     "In gewisser Weise hast du recht. Aber ich bin nicht hundertprozentig davon überzeugt.",
     "In a sense you're right. But I'm not one hundred percent convinced."
    ],
    [
     "A",
     "Es scheint so, als hätten wir beide versagt.",
     "It seems as though we've both failed."
    ],
    [
     "B",
     "Lass uns ihn einfach fragen.",
     "Let's just ask him."
    ]
   ],
   "qs": [
    {
     "q": "What does B know about where Tom lives?",
     "a": [
      "He lives in a small flat",
      "a small flat"
     ]
    },
    {
     "q": "How does A explain the small flat?",
     "a": [
      "Tom is only pretending to be poor",
      "he pretends to be poor"
     ]
    },
    {
     "q": "How does B finally suggest settling the question?",
     "a": [
      "by simply asking Tom",
      "ask him"
     ]
    }
   ]
  },
  "text": {
   "title": "Die heißen Quellen",
   "kind": "Article",
   "paras": [
    [
     "Die heißen Quellen in der Stadt sind sehr bekannt. Angeblich kommen jedes Jahr mehr Besucher. Soweit ich weiß, nimmt die Zahl der Menschen, die diese Stadt besichtigen, jedes Jahr zu.",
     "The city's hot springs are very well known. Allegedly, more visitors come every year. As far as I know, the number of people visiting this city increases every year."
    ],
    [
     "Die Stadt scheint davon zu profitieren. Es sieht so aus, als ob die Hotels immer voll sind. Laut einer Untersuchung ist das jedoch nicht hundertprozentig sicher.",
     "The city seems to profit from this. It looks as if the hotels are always full. According to a survey, however, that is not one hundred percent certain."
    ],
    [
     "Meiner Meinung nach ist das ganz normal. In gewisser Weise haben beide Seiten recht: Die Stadt wird reicher, aber die Mieten sind in den letzten Jahren stark gestiegen.",
     "In my opinion that is perfectly normal. In a sense both sides are right: the city is getting richer, but rents have risen sharply in recent years."
    ]
   ],
   "qs": [
    {
     "q": "What is the city known for?",
     "a": [
      "its hot springs",
      "hot springs"
     ]
    },
    {
     "q": "Which word shows the writer is only passing on what others say about visitor numbers?",
     "a": [
      "angeblich",
      "allegedly"
     ]
    },
    {
     "q": "What downside of the city's success does the writer mention?",
     "a": [
      "Rents have risen sharply",
      "rents rose"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Um zehn Prozent gesunken: describing data and trends",
  "goal": "You can describe figures and their movement precisely, saying what rose or fell, by how much, over what period and compared with what.",
  "can": [
   "Report movement with steigen, sinken, zunehmen, zurückgehen and hat sich verdoppelt",
   "Quantify a change with um zehn Prozent, um die Hälfte and in den letzten Jahren",
   "Frame figures with rund, laut einer Untersuchung, im Vergleich zu and langfristig"
  ],
  "words": [
   [
    "steigen",
    "to rise, to go up",
    "v"
   ],
   [
    "sinken",
    "to fall, to decrease",
    "v"
   ],
   [
    "zunehmen",
    "to increase, to grow in number",
    "v"
   ],
   [
    "zurückgehen",
    "to decline, to go down",
    "v"
   ],
   [
    "die Miete",
    "rent",
    "n"
   ],
   [
    "das Prozent",
    "percent",
    "n"
   ],
   [
    "die Zahl",
    "number, figure",
    "n"
   ],
   [
    "die Hälfte",
    "half",
    "n"
   ],
   [
    "rund",
    "roughly, about",
    "adv"
   ],
   [
    "langfristig",
    "in the long run, long-term",
    "adj"
   ],
   [
    "stabil",
    "stable",
    "adj"
   ],
   [
    "im Vergleich zu",
    "compared with",
    "phrase"
   ],
   [
    "die Lebenshaltungskosten",
    "cost of living",
    "n"
   ],
   [
    "das Einkommen",
    "income",
    "n"
   ],
   [
    "durchschnittlich",
    "average, on average",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: steigen, sinken, um … Prozent",
   "summary": "Mein Einkommen ist um zehn Prozent gesunken — My income has decreased by ten percent.",
   "body": [
    "Movement up or down is expressed with **steigen** (to rise) and **sinken** (to fall). Both describe a change of state and build their Perfekt with **sein**: **Die Preise sind gestiegen** (Prices went up), **Mein Einkommen ist um zehn Prozent gesunken** (My income has decreased by ten percent). In the present tense they are plain: **Die Lebenshaltungskosten steigen** (Living costs are getting higher).",
    "For numbers of people or things, German prefers the separable verbs **zunehmen** and **zurückgehen**, whose prefixes go to the end of the clause: **Die Zahl der Menschen, die diese Stadt besichtigen, nimmt jedes Jahr zu** (The number of visitors to that town increases every year); **Seltsamerweise geht die Zahl der Studenten jedes Jahr zurück** (Strangely, the number of students is decreasing each year). Note the genitive **die Zahl der Menschen**, **die Zahl der Studenten**: German places the possessor after the noun.",
    "The size of a change is introduced by **um**: **um zehn Prozent**, **um die Hälfte**, **um das Dreifache**. **Der Preis dieses Buches wurde um die Hälfte reduziert** (The price of this book has been reduced by half); **Sein Preis ist um das Dreifache gestiegen** (Its price has trebled). Doubling is expressed with a reflexive perfect: **Sein Gewicht hat sich in den letzten 10 Jahren verdoppelt** (His weight has doubled over the last ten years).",
    "Periods and intensity are added with adverbials: **in den letzten Jahren** (in recent years), **jedes Jahr**, **stark** (sharply) and **langfristig** (in the long run): **Die Mieten sind in den letzten Jahren stark gestiegen**; **Langfristig werden die Preise steigen** (In the long run, prices will rise), with werden as the future auxiliary.",
    "Finally, frame the figures. Approximation uses **rund**: **Rund die Hälfte des amerikanischen Obstes und Gemüses kommt aus Kalifornien**. Sources are given with **laut** or **Experten sagen, dass …**: **Experten sagen, dass nur rund 15 Prozent des Glücks auf Einkommen, Vermögen und anderen finanziellen Faktoren beruht**. Comparison takes **im Vergleich zu**: **Im Vergleich zur Sonne ist die Erde klein**. A figure that does not move is **stabil**."
   ],
   "ex": [
    [
     "Die Preise sind gestiegen.",
     "Prices went up."
    ],
    [
     "Mein Einkommen ist um zehn Prozent gesunken.",
     "My income has decreased by ten percent."
    ],
    [
     "Die Mieten sind in den letzten Jahren stark gestiegen.",
     "Rents have risen sharply in recent years."
    ],
    [
     "Sein Gewicht hat sich in den letzten 10 Jahren verdoppelt.",
     "His weight has doubled over the last ten years."
    ],
    [
     "Die Zahl der Menschen, die diese Stadt besichtigen, nimmt jedes Jahr zu.",
     "The number of people visiting that town increases every year."
    ],
    [
     "Langfristig werden die Preise steigen.",
     "In the long run, prices will rise."
    ]
   ],
   "drills": [
    [
     "Say in German: Prices went up. (Perfekt)",
     [
      "Die Preise sind gestiegen."
     ]
    ],
    [
     "Say in German: My income has decreased by ten percent.",
     [
      "Mein Einkommen ist um zehn Prozent gesunken."
     ]
    ],
    [
     "Say in German: His weight has doubled over the last ten years.",
     [
      "Sein Gewicht hat sich in den letzten 10 Jahren verdoppelt.",
      "Sein Gewicht hat sich in den letzten zehn Jahren verdoppelt."
     ]
    ],
    [
     "Say in German: In the long run, prices will rise. (start with Langfristig)",
     [
      "Langfristig werden die Preise steigen."
     ]
    ],
    [
     "Say in German: Living costs are getting higher.",
     [
      "Die Lebenshaltungskosten steigen."
     ]
    ],
    [
     "Say in German: Strangely, the number of students is decreasing each year. (use zurückgehen)",
     [
      "Seltsamerweise geht die Zahl der Studenten jedes Jahr zurück."
     ]
    ]
   ],
   "mistake": [
    "Die Preise haben gestiegen.",
    "Die Preise sind gestiegen.",
    "steigen and sinken describe a change of state and form the Perfekt with sein, like gehen and kommen: ist gestiegen, ist um zehn Prozent gesunken."
   ]
  },
  "dialogue": {
   "title": "Die Zahlen",
   "lines": [
    [
     "A",
     "Hast du die Zahlen gesehen? Die Mieten sind in den letzten Jahren stark gestiegen.",
     "Have you seen the figures? Rents have risen sharply in recent years."
    ],
    [
     "B",
     "Ja, und mein Einkommen ist um zehn Prozent gesunken.",
     "Yes, and my income has fallen by ten percent."
    ],
    [
     "A",
     "Laut einer Untersuchung geben viele Leute rund die Hälfte ihres Geldes für die Miete aus.",
     "According to a survey, many people spend roughly half their money on rent."
    ],
    [
     "B",
     "Im Vergleich zu anderen Städten ist das sehr viel.",
     "Compared with other cities, that is a lot."
    ],
    [
     "A",
     "Die Zahl der Menschen, die hier wohnen wollen, nimmt jedes Jahr zu.",
     "The number of people who want to live here increases every year."
    ],
    [
     "B",
     "Langfristig werden die Preise weiter steigen.",
     "In the long run, prices will keep rising."
    ],
    [
     "A",
     "Experten sagen, dass die Lage stabil bleibt.",
     "Experts say the situation will stay stable."
    ],
    [
     "B",
     "Das kommt mir nicht sonderlich logisch vor.",
     "That doesn't seem particularly logical to me."
    ]
   ],
   "qs": [
    {
     "q": "By how much has B's income fallen?",
     "a": [
      "by ten percent",
      "ten percent"
     ]
    },
    {
     "q": "What share of their money do many people spend on rent, according to the survey?",
     "a": [
      "roughly half",
      "about half"
     ]
    },
    {
     "q": "What do the experts claim, and does B believe them?",
     "a": [
      "that the situation stays stable; B finds that illogical",
      "stable; no"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe in 100–130 words how rents, prices and incomes in your town have changed over the last ten years. Give at least three figures or proportions, say over what period each change happened, and end with a prediction.",
   "sub": "A good answer uses steigen / sinken in the Perfekt with sein, quantifies with um … Prozent or die Hälfte, places changes in time with in den letzten Jahren, compares with im Vergleich zu and closes with langfristig + werden.",
   "use": [
    "rund",
    "langfristig",
    "steigen"
   ],
   "model": [
    "In meiner Stadt sind die Mieten in den letzten zehn Jahren um rund vierzig Prozent gestiegen. Auch Lebensmittel sind teurer geworden, vor allem in den letzten drei Jahren: Für denselben Einkauf zahlt man heute etwa ein Viertel mehr. Die Einkommen sind seit 2016 dagegen nur um fünfzehn Prozent gestiegen. Viele Familien geben deshalb inzwischen die Hälfte ihres Geldes für die Wohnung aus, während es vor zehn Jahren noch ein Drittel war. Im Vergleich zu anderen Städten in der Region ist das Leben hier teuer. Gesunken ist nur die Zahl der freien Wohnungen, denn jedes Jahr kommen mehr Studenten in die Stadt, und es wird kaum gebaut. Langfristig werden die Mieten daher weiter steigen, wenn auch vermutlich etwas langsamer als bisher.",
    "The model quantifies each change (um rund vierzig Prozent, ein Viertel mehr, die Hälfte), dates it (in den letzten zehn Jahren, seit 2016), compares (im Vergleich zu) and ends with a long-term prediction using werden. The figures are invented for the exercise."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Vor Gericht, im Labor, auf dem Amt: specialist registers",
  "goal": "You can recognise and reproduce the fixed phrasing of legal, scientific and administrative German, and switch between it and everyday language.",
  "can": [
   "Use legal collocations: zu Protokoll geben, das Gesetz einhalten, den Vertrag unterzeichnen",
   "Write generic scientific statements without articles and with compound nouns",
   "Handle administrative formulas: einen Antrag ausfüllen, die Zustimmung einholen, eine Frist versäumen"
  ],
  "words": [
   [
    "der Angeklagte",
    "the accused, the defendant",
    "n"
   ],
   [
    "der Zeuge",
    "witness",
    "n"
   ],
   [
    "das Urteil",
    "judgement, verdict",
    "n"
   ],
   [
    "der Vertrag",
    "contract",
    "n"
   ],
   [
    "gegen ein Gesetz verstoßen",
    "to violate a law",
    "phrase"
   ],
   [
    "unterzeichnen",
    "to sign (formal)",
    "v"
   ],
   [
    "zu Protokoll geben",
    "to state for the record",
    "phrase"
   ],
   [
    "die Verbrennung",
    "combustion",
    "n"
   ],
   [
    "das Molekül",
    "molecule",
    "n"
   ],
   [
    "die Zustimmung",
    "approval, consent",
    "n"
   ],
   [
    "einholen",
    "to obtain (approval, advice)",
    "v"
   ],
   [
    "die Frist",
    "deadline",
    "n"
   ],
   [
    "der Antrag",
    "application, motion",
    "n"
   ],
   [
    "zuständig",
    "responsible, in charge",
    "adj"
   ],
   [
    "die Unterlagen",
    "documents, papers",
    "n"
   ]
  ],
  "grammar": {
   "title": "Legal, scientific and administrative register",
   "summary": "Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben — Our records show that you have not paid yet.",
   "body": [
    "Legal German builds its vocabulary from participles turned into nouns and from fixed verb–noun pairs. **Der Angeklagte** (the accused) is a participle with an adjective ending, like **der Vorsitzende Richter** (the presiding judge): **Der Vorsitzende Richter wurde von Mitleid ergriffen angesichts des Angeklagten**. The collocations are fixed: **Der Zeuge gab seinen Namen zu Protokoll** (The witness stated his name), **Sie müssen das Gesetz einhalten** (You must observe the law), **Tom war nicht der Ansicht, gegen irgendwelche Gesetze zu verstoßen**. Everyday German says unterschreiben; the contract register says **unterzeichnen**: **Haben Sie den Vertrag schon unterzeichnet?**",
    "Scientific German states general truths in the present tense, drops the article before substances and stacks nouns into compounds. **Sauerstoff ist notwendig für die Verbrennung** (Oxygen is needed for combustion); **Zellen bilden Gewebe** (Cells make up tissues); **Die DNS ist das Molekül der Vererbung** (DNA is the molecule of heredity). Longer statements chain compounds and a passive: **Die dichte Atmosphäre der Venus besteht aus Kohlendioxid und Schwefelsäure, wodurch die Hitze wie in einem Treibhaus festgehalten wird**. The possessor follows its noun in the genitive (das Molekül der Vererbung, die Atmosphäre der Venus).",
    "Administrative German lives on nouns plus a small set of verbs: **Füllen Sie den Antrag aus!** (Fill out the application), **Sie hat die Frist verpasst** (She missed the deadline), **die Zustimmung ihrer Vorgesetzten einholen** (obtain their superiors' approval). Offices speak in the third person about their own records: **Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben** (Our records show that you haven't paid yet). Responsibility is asked for with **zuständig**: **Hast du herausgefunden, wer hier zuständig ist?**",
    "Formal prose also prefers certain prepositions. **Laut** stands before a dative noun and **zufolge** after it: **Laut einer Untersuchung leiden weltweit eine Milliarde Menschen unter Armut**; **Der Weltgesundheitsorganisation zufolge sterben jährlich etwa 1,25 Millionen Menschen durch Straßenverkehrsunfälle**. **Bezüglich** and **aufgrund** take the genitive: **Dies ist die zweite Mail, die wir Ihnen bezüglich der noch nicht ausgeglichenen Rechnung Nr. 1111 schicken**; **Ich habe mich aufgrund eines Verkehrsstaus verspätet**.",
    "The same content shifts register with the words chosen. An office writes **Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben**; a colleague says **Wenn einer von euch je wieder eine Frist versäumt, dann rollen Köpfe!** A judge is **der Vorsitzende Richter**; the law of the land is simply **Das ist das Gesetz**. Recognising which words belong to which room is the skill this unit trains."
   ],
   "ex": [
    [
     "Der Zeuge gab seinen Namen zu Protokoll.",
     "The witness stated his name for the record."
    ],
    [
     "Sie müssen das Gesetz einhalten.",
     "You must observe the law."
    ],
    [
     "Haben Sie den Vertrag schon unterzeichnet?",
     "Have you already signed the contract?"
    ],
    [
     "Sauerstoff ist notwendig für die Verbrennung.",
     "Oxygen is needed for combustion."
    ],
    [
     "Füllen Sie den Antrag aus!",
     "Fill out the application."
    ],
    [
     "Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben.",
     "Our records show that you haven't paid yet."
    ]
   ],
   "drills": [
    [
     "Say in German: The witness stated his name for the record.",
     [
      "Der Zeuge gab seinen Namen zu Protokoll."
     ]
    ],
    [
     "Say in German (formal you): You must observe the law. (use einhalten)",
     [
      "Sie müssen das Gesetz einhalten."
     ]
    ],
    [
     "Say in German: Oxygen is needed for combustion.",
     [
      "Sauerstoff ist notwendig für die Verbrennung."
     ]
    ],
    [
     "Say in German (formal you): Fill out the application!",
     [
      "Füllen Sie den Antrag aus!"
     ]
    ],
    [
     "Say in German: Our records show that you (formal) have not paid yet.",
     [
      "Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben."
     ]
    ],
    [
     "Say in German: She missed the deadline.",
     [
      "Sie hat die Frist verpasst.",
      "Sie hat die Frist versäumt."
     ]
    ]
   ],
   "mistake": [
    "Laut der Zeitung zufolge soll es morgen schneien.",
    "Der Zeitung zufolge soll es morgen schneien.",
    "laut and zufolge both mean according to, so use only one: zufolge follows its noun in the dative, laut precedes it (laut einer Untersuchung)."
   ]
  },
  "dialogue": {
   "title": "Auf dem Amt",
   "lines": [
    [
     "A",
     "Guten Tag. Ich möchte einen Antrag stellen. Wer ist hier zuständig?",
     "Good afternoon. I would like to submit an application. Who is in charge here?"
    ],
    [
     "B",
     "Das bin ich. Haben Sie Ihre Unterlagen und Ihren Ausweis dabei?",
     "That is me. Do you have your documents and your ID with you?"
    ],
    [
     "A",
     "Hier sind meine Unterlagen. Muss ich den Antrag noch ausfüllen?",
     "Here are my papers. Do I still have to fill out the application?"
    ],
    [
     "B",
     "Aus unseren Unterlagen geht hervor, dass Sie noch nicht gezahlt haben.",
     "Our records show that you have not paid yet."
    ],
    [
     "A",
     "Das kann nicht sein. Ich habe die Rechnung letzte Woche bezahlt.",
     "That cannot be. I paid the bill last week."
    ],
    [
     "B",
     "Dann brauche ich noch die Zustimmung meines Vorgesetzten.",
     "Then I still need my superior's approval."
    ],
    [
     "A",
     "Wann bekomme ich Bescheid?",
     "When will I hear from you?"
    ],
    [
     "B",
     "Wir sagen Ihnen umgehend Bescheid. Die Frist läuft am ersten Januar ab.",
     "We will let you know immediately. The deadline runs out on the first of January."
    ]
   ],
   "qs": [
    {
     "q": "What does the official ask the applicant to show?",
     "a": [
      "documents and ID",
      "papers and ID"
     ]
    },
    {
     "q": "What do the office's records claim, and how does A react?",
     "a": [
      "that A has not paid; A says the bill was paid last week",
      "not paid; A disagrees"
     ]
    },
    {
     "q": "What does the official need before deciding?",
     "a": [
      "the approval of a superior",
      "superior's approval"
     ]
    }
   ]
  },
  "text": {
   "title": "Drei Register",
   "kind": "Article",
   "paras": [
    [
     "Der Zeuge schien nicht nervös zu sein, als er vor Gericht eine Aussage machte. Der Vorsitzende Richter wurde von Mitleid ergriffen angesichts des Angeklagten. Trotzdem bleibt Tom in Haft.",
     "The witness did not seem nervous when he gave evidence in court. The presiding judge was moved by pity at the sight of the accused. Nevertheless, Tom remains in custody."
    ],
    [
     "Auf der Erde entsteht durch die pflanzliche Photosynthese neuer Sauerstoff. Sauerstoff ist notwendig für die Verbrennung. Zellen bilden Gewebe.",
     "On Earth, new oxygen is produced through plant photosynthesis. Oxygen is needed for combustion. Cells make up tissues."
    ],
    [
     "Oftmals müssen Arbeitnehmer für alle Entscheidungen, die sie treffen, die Zustimmung ihrer Vorgesetzten einholen. Mit der Nutzung des Netzwerks erklären Sie sich mit den WLAN-Bedingungen einverstanden. Wenn einer von euch je wieder eine Frist versäumt, dann rollen Köpfe!",
     "Workers must often obtain their superiors' approval for any decisions they make. By using this network, you agree to the WiFi terms and conditions. If any of you ever miss a deadline again, heads will roll!"
    ]
   ],
   "qs": [
    {
     "q": "Which register does the first paragraph belong to?",
     "a": [
      "legal (a court report)",
      "legal"
     ]
    },
    {
     "q": "What is oxygen needed for, according to the second paragraph?",
     "a": [
      "combustion",
      "burning"
     ]
    },
    {
     "q": "Which sentence in the third paragraph is informal rather than administrative?",
     "a": [
      "the one about heads rolling if someone misses a deadline",
      "dann rollen Köpfe"
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Meine Damen und Herren: rhetoric and public speaking",
  "goal": "You can open, structure and close a short speech in German, addressing the audience, asking rhetorical questions, pairing ideas with nicht nur … sondern auch and ending with a commitment.",
  "can": [
   "Address and include an audience with Meine Damen und Herren, wir alle and Lassen Sie uns",
   "Build tension with rhetorical questions and parallel pairs such as nicht nur … sondern auch",
   "Close with imperatives and promises: Brich niemals ein Versprechen, Ich verspreche, dass …"
  ],
  "words": [
   [
    "eine Rede halten",
    "to give a speech",
    "phrase"
   ],
   [
    "der Redner",
    "speaker",
    "n"
   ],
   [
    "das Publikum",
    "audience",
    "n"
   ],
   [
    "die Zuhörer",
    "listeners, the audience",
    "n"
   ],
   [
    "begrüßen",
    "to welcome, to greet",
    "v"
   ],
   [
    "die Verantwortung übernehmen",
    "to take responsibility",
    "phrase"
   ],
   [
    "die Freiheit",
    "freedom",
    "n"
   ],
   [
    "die Generation",
    "generation",
    "n"
   ],
   [
    "überzeugen",
    "to convince",
    "v"
   ],
   [
    "versprechen",
    "to promise",
    "v"
   ],
   [
    "gemeinsam",
    "together, jointly",
    "adv"
   ],
   [
    "die Veränderung",
    "change",
    "n"
   ],
   [
    "zusammenhalten",
    "to stick together",
    "v"
   ],
   [
    "auswendig",
    "by heart",
    "adv"
   ],
   [
    "unterbrechen",
    "to interrupt",
    "v"
   ]
  ],
  "grammar": {
   "title": "Rhetoric: addressing, pairing, asking and promising",
   "summary": "Wenn nicht jetzt, wann? — If not now, then when?",
   "body": [
    "A speech begins by naming its audience and pulling it in. The formal address is **Meine Damen und Herren**, often followed by a polite imperative with Sie: **Meine Damen und Herren, begrüßen Sie bitte Tom und Maria!** (Ladies and gentlemen, please welcome Tom and Mary!). Inclusion comes from **wir alle** and from the hortative **Lassen Sie uns** (formal) or **Lasst uns** (informal): **Lassen Sie uns hier zusammenarbeiten** (Let's work together here); **Lasst uns weitermachen** (Let's continue); **Wir sollten alle zusammenhalten** (We should all stick together).",
    "Rhetorical questions carry the argument forward. German puts the question word first, and a speech can cut a question down to its bare bones: **Wenn nicht jetzt, wann?** (If not now, then when?); **Und wenn du dich täuschst?** (What if you're wrong?); **Weshalb sollte ich lügen?** (Why should I lie?). A yes/no question simply fronts the verb: **Interessiert's mich?** (Ask me if I care).",
    "Pairing and parallel structure make a point memorable. **Nicht nur … sondern auch** joins two matched items: **Sie spricht nicht nur Englisch, sondern auch Deutsch**; **Das Wetter war nicht nur kalt, sondern auch feucht**. Two infinitive clauses can mirror each other: **Die Freiheit zu lieben, bedeutet die anderen zu lieben; die Macht lieben, ist sich selbst lieben**. A proverb does it in four words: **Erst wägen, dann wagen** (Look before you leap).",
    "The climax usually turns to the future and to responsibility. Werden supplies the future: **China ist ein Land der Zukunft und wird es immer sein**; **Es ist Zeit für eine Veränderung!** (It's time for a change). Commitment is spoken in the first person: **Ich übernehme die volle Verantwortung** (I take full responsibility); **Ich verspreche, dass ich mich um dich kümmern werde** (I promise I'll look after you). An imperative can close: **Brich niemals ein Versprechen!** (Never break a promise).",
    "Delivery matters as much as wording. **Sprechen Sie langsam und deutlich** (Speak slowly and clearly); **Der Präsident muss die Rede auswendig lernen** (The president has to learn the speech by heart). And a warning from the attested corpus: **Wenn Sie über die Köpfe der Zuhörer hinweg reden, werden diese einschlafen** (If you talk over the heads of the listeners, they'll nod off). When it works, **die Rede beeindruckte die Zuhörer tief** (the speech deeply affected the audience)."
   ],
   "ex": [
    [
     "Meine Damen und Herren, begrüßen Sie bitte Tom und Maria!",
     "Ladies and gentlemen, please welcome Tom and Mary!"
    ],
    [
     "Wenn nicht jetzt, wann?",
     "If not now, then when?"
    ],
    [
     "Das Wetter war nicht nur kalt, sondern auch feucht.",
     "The weather was not only cold, it was also damp."
    ],
    [
     "Lassen Sie uns hier zusammenarbeiten.",
     "Let's work together here."
    ],
    [
     "Ich übernehme die volle Verantwortung.",
     "I take full responsibility."
    ],
    [
     "Wenn Sie über die Köpfe der Zuhörer hinweg reden, werden diese einschlafen.",
     "If you talk over the heads of the listeners, they'll nod off."
    ]
   ],
   "drills": [
    [
     "Say in German: Ladies and gentlemen, please welcome Tom and Maria!",
     [
      "Meine Damen und Herren, begrüßen Sie bitte Tom und Maria!"
     ]
    ],
    [
     "Say in German: If not now, then when?",
     [
      "Wenn nicht jetzt, wann?"
     ]
    ],
    [
     "Say in German: It's time for a change!",
     [
      "Es ist Zeit für eine Veränderung!"
     ]
    ],
    [
     "Say in German (formal you): Let's work together here.",
     [
      "Lassen Sie uns hier zusammenarbeiten."
     ]
    ],
    [
     "Say in German: I take full responsibility.",
     [
      "Ich übernehme die volle Verantwortung."
     ]
    ],
    [
     "Say in German: The weather was not only cold but also damp.",
     [
      "Das Wetter war nicht nur kalt, sondern auch feucht."
     ]
    ]
   ],
   "mistake": [
    "Lassen uns zusammenarbeiten.",
    "Lassen Sie uns zusammenarbeiten.",
    "The formal hortative keeps the pronoun Sie after lassen; only the informal plural drops it: Lasst uns weitermachen."
   ]
  },
  "dialogue": {
   "title": "Muss ich eine Rede halten?",
   "lines": [
    [
     "A",
     "Muss ich wirklich eine Rede halten?",
     "Do I really have to make a speech?"
    ],
    [
     "B",
     "Ja. Fang mit „Meine Damen und Herren“ an und sprich langsam und deutlich.",
     "Yes. Start with 'Ladies and gentlemen' and speak slowly and clearly."
    ],
    [
     "A",
     "Und dann? Ich rede ständig zu viel.",
     "And then? I always talk too much."
    ],
    [
     "B",
     "Stell eine Frage: „Wenn nicht jetzt, wann?“ Dann hört das Publikum zu.",
     "Ask a question: 'If not now, then when?' Then the audience listens."
    ],
    [
     "A",
     "Soll ich die Rede auswendig lernen?",
     "Should I learn the speech by heart?"
    ],
    [
     "B",
     "Ja, sonst redest du über die Köpfe der Zuhörer hinweg, und sie schlafen ein.",
     "Yes, otherwise you talk over the listeners' heads and they fall asleep."
    ],
    [
     "A",
     "Ich verspreche dir, dass ich mich ändern werde.",
     "I promise you I will change."
    ],
    [
     "B",
     "Gut. Wir alle werden dich unterstützen.",
     "Good. We will all support you."
    ]
   ],
   "qs": [
    {
     "q": "How does B tell A to begin the speech?",
     "a": [
      "with 'Meine Damen und Herren', speaking slowly and clearly",
      "Meine Damen und Herren"
     ]
    },
    {
     "q": "What happens if A talks over the listeners' heads?",
     "a": [
      "they fall asleep",
      "the audience falls asleep"
     ]
    },
    {
     "q": "What does A promise at the end?",
     "a": [
      "to change",
      "that he will change"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech (80–150 words) to open a neighbourhood meeting about rising rents. Address the audience, include one rhetorical question, one nicht nur … sondern auch pairing, a call to act together and a closing promise.",
   "sub": "A good answer opens with Meine Damen und Herren, uses Lassen Sie uns or wir alle to include the listeners, places one rhetorical question, pairs two ideas with nicht nur … sondern auch and ends with Ich verspreche, dass … or Ich übernehme die Verantwortung.",
   "use": [
    "gemeinsam",
    "versprechen",
    "begrüßen"
   ],
   "model": [
    "Meine Damen und Herren, liebe Nachbarinnen und Nachbarn, ich freue mich, Sie heute Abend hier begrüßen zu dürfen. Wir alle kennen den Grund für dieses Treffen: Die Mieten sind in den letzten Jahren stark gestiegen, und bei vielen von uns reicht das Geld am Ende des Monats nicht mehr. Wollen wir wirklich warten, bis die Letzten von uns ausziehen müssen? Wir brauchen nicht nur neue Wohnungen, sondern auch bessere Gesetze. Allein wird keiner von uns gehört, gemeinsam aber sind wir nicht zu überhören. Lassen Sie uns deshalb noch heute einen Brief an die Stadt schreiben, den wir alle unterschreiben. Ich verspreche Ihnen, dass ich ihn persönlich übergeben und nicht ohne eine Antwort zurückkommen werde.",
    "The model addresses and welcomes the audience, states the problem, asks a rhetorical question, pairs two demands with nicht nur … sondern auch, calls for joint action and closes with a first-person promise."
   ]
  }
 }
]);
