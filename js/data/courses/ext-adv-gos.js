import { advBlock } from './_adv.js';

// Gronings B1–C2 depth block: 16 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_GOS = advBlock('gos', 13, [
 {
  "level": "A1",
  "title": "Weather outside",
  "goal": "Describe rain, snow and seasonal conditions in a short weather reading.",
  "can": [
   "Recognise weather statements with regent and snijen.",
   "Distinguish veul, sunt guster and veurjoar in weather observations."
  ],
  "words": [
   [
    "snijen",
    "snow",
    "v"
   ],
   [
    "kold",
    "cold",
    "adj"
   ],
   [
    "luchten",
    "skies",
    "n"
   ],
   [
    "zun",
    "sunshine",
    "n"
   ],
   [
    "snijklokjes",
    "snowdrops",
    "n"
   ],
   [
    "veurjoar",
    "spring",
    "n"
   ],
   [
    "begunt",
    "begins",
    "v"
   ],
   [
    "sunt guster",
    "since yesterday",
    "phrase"
   ],
   [
    "hier veul",
    "a lot here",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reading weather expressions",
   "summary": "Vandoag regent t. means “Today it is raining.”",
   "body": [
    "Use a complete weather expression as a chunk: **Vandoag regent t.** reports rain today. In this sentence, **t** is part of the weather expression; do not read it as the name of a thing.",
    "Compare the observations **t Regent hier veul.** and **t Regent sunt guster.**. **hier veul** tells you that there is a lot of rain here; **sunt guster** gives the starting point, yesterday.",
    "A weather change appears in **t Begunt te snijen.**. Learn **begunt te snijen** as “begins to snow”. For a seasonal observation, **Snijklokjes heuren bie t veurjoar.** associates snowdrops with spring."
   ],
   "ex": [
    [
     "Vandoag regent t.",
     "Today it's raining."
    ],
    [
     "t Regent hier veul.",
     "It rains a lot here."
    ],
    [
     "t Regent sunt guster.",
     "It's been raining since yesterday."
    ],
    [
     "t Begunt te snijen.",
     "It begins to snow."
    ],
    [
     "Snijklokjes heuren bie t veurjoar.",
     "Snowdrops are part of spring."
    ],
    [
     "k Hol van blaauwe luchten en veul zun.",
     "I like blue skies and lots of sun."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Today it's raining.",
     [
      "Vandoag regent t."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It rains a lot here.",
     [
      "t Regent hier veul."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It's been raining since yesterday.",
     [
      "t Regent sunt guster."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It begins to snow.",
     [
      "t Begunt te snijen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Snowdrops are part of spring.",
     [
      "Snijklokjes heuren bie t veurjoar."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking out of the window",
   "lines": [
    [
     "A",
     "Was t guster kold?",
     "Was it cold yesterday?"
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ],
    [
     "A",
     "t Regent sunt guster.",
     "It's been raining since yesterday."
    ],
    [
     "B",
     "t Regent hier veul.",
     "It rains a lot here."
    ],
    [
     "A",
     "k Hol van blaauwe luchten en veul zun.",
     "I like blue skies and lots of sun."
    ],
    [
     "B",
     "t Begunt te snijen.",
     "It begins to snow."
    ]
   ],
   "qs": [
    {
     "q": "What change does the last speaker notice?",
     "a": [
      "It is beginning to snow."
     ]
    }
   ]
  },
  "text": {
   "title": "Weather notebook",
   "kind": "Article",
   "paras": [
    [
     "Vandoag regent t. t Regent sunt guster.",
     "Today it's raining. It's been raining since yesterday."
    ],
    [
     "t Regent hier veul. k Hol van blaauwe luchten en veul zun.",
     "It rains a lot here. I like blue skies and lots of sun."
    ],
    [
     "t Begunt te snijen. Snijklokjes heuren bie t veurjoar.",
     "It begins to snow. Snowdrops are part of spring."
    ]
   ],
   "qs": [
    {
     "q": "When did the rain begin?",
     "a": [
      "Yesterday."
     ]
    },
    {
     "q": "What is associated with spring?",
     "a": [
      "Snowdrops."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word weather notebook in Gronings. Use several short entries for different days or seasons, repeating the taught observations where appropriate. The compact model shows the sentence patterns; expand it into your own entries.",
   "sub": "Include rain, its duration, a change to snow and a seasonal observation. Keep each observation within the attested wording.",
   "use": [
    "snijen",
    "veurjoar"
   ],
   "model": [
    "Vandoag regent t. t Regent sunt guster. t Regent hier veul. k Hol van blaauwe luchten en veul zun. t Begunt te snijen. Snijklokjes heuren bie t veurjoar.",
    "The compact model separates rainfall, duration, personal preference and a seasonal observation."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Polite requests and direct instructions",
  "goal": "Choose between an unsoftened instruction and a request containing an explicit please.",
  "can": [
   "Use asjeblieft in an attested request.",
   "Contrast Beantwoord mien vroagen. with the polite wording Schrief asjeblieft mit n pen."
  ],
  "words": [
   [
    "asjeblieft",
    "please",
    "particle"
   ],
   [
    "schrief",
    "write",
    "v"
   ],
   [
    "pen",
    "pen",
    "n"
   ],
   [
    "lain",
    "lend",
    "v"
   ],
   [
    "mes",
    "knife",
    "n"
   ],
   [
    "beantwoord",
    "answer",
    "v"
   ],
   [
    "vroagen",
    "questions",
    "n"
   ],
   [
    "schraaien",
    "cry",
    "v"
   ],
   [
    "proat",
    "talk",
    "v"
   ],
   [
    "niks zeggen",
    "say nothing",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register through explicit request wording",
   "summary": "Schrief asjeblieft mit n pen. means “Please write with a pen.”",
   "body": [
    "The explicit politeness word is **asjeblieft** in **Schrief asjeblieft mit n pen.**. Compare **Beantwoord mien vroagen.**: this is a direct instruction without an explicit “please”. The examples demonstrate wording, not a universal rule about how every instruction will sound.",
    "The request **Lain mie asjeblieft dien mes.** combines an action, its recipient and the object requested. Learn the attested order **Lain mie asjeblieft** together; the polite marker does not remove the instruction.",
    "For a negative request, compare **Nait schraaien asjeblieft.** with **Niks zeggen!**. The first explicitly says “please”; the second is a bare prohibition. This contrast supports choosing more considerate wording, but does not establish a formal pronoun system."
   ],
   "ex": [
    [
     "Schrief asjeblieft mit n pen.",
     "Please write with a pen."
    ],
    [
     "Beantwoord mien vroagen.",
     "Answer my questions."
    ],
    [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ],
    [
     "Nait schraaien asjeblieft.",
     "Please don't cry."
    ],
    [
     "Niks zeggen!",
     "Don't say anything!"
    ],
    [
     "Proat mit mie!",
     "Talk to me!"
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Please write with a pen.",
     [
      "Schrief asjeblieft mit n pen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Answer my questions.",
     [
      "Beantwoord mien vroagen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Please lend me your knife.",
     [
      "Lain mie asjeblieft dien mes."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Please don't cry.",
     [
      "Nait schraaien asjeblieft."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Don't say anything!",
     [
      "Niks zeggen!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Helping with a written exercise",
   "lines": [
    [
     "A",
     "Proat mit mie!",
     "Talk to me!"
    ],
    [
     "B",
     "Wat kin k doun?",
     "What can I do?"
    ],
    [
     "A",
     "Schrief asjeblieft mit n pen.",
     "Please write with a pen."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ],
    [
     "A",
     "Beantwoord mien vroagen.",
     "Answer my questions."
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ]
   ],
   "qs": [
    {
     "q": "Which instruction explicitly includes please?",
     "a": [
      "The request to write with a pen."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word set of Gronings request cards for a practical workshop. Label separate situations through layout and reuse the attested requests. Include both direct instructions and requests with please. Expand the compact model with repeated cards for different stages.",
   "sub": "Make the explicit politeness marker visible and keep the request wording attested; do not invent a formal address paradigm.",
   "use": [
    "asjeblieft",
    "schrief",
    "beantwoord"
   ],
   "model": [
    "Schrief asjeblieft mit n pen. Beantwoord mien vroagen. Proat mit mie! Lain mie asjeblieft dien mes. Nait schraaien asjeblieft.",
    "The compact model contrasts requests with an explicit please and direct instructions."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a neighbour's house and want to borrow their knife. Ask in a considerate way.",
    "criteria": [
     "Includes the explicit politeness word asjeblieft",
     "Names the action, recipient and object (lend me your knife)"
    ],
    "model": [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ],
    "evidence": [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ]
   },
   {
    "prompt": "A child next to you is upset and about to burst into tears. Ask them, in considerate wording, not to cry.",
    "criteria": [
     "Includes asjeblieft",
     "Expresses a negative request not to cry"
    ],
    "model": [
     "Nait schraaien asjeblieft.",
     "Please don't cry."
    ],
    "evidence": [
     "Nait schraaien asjeblieft.",
     "Please don't cry."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Conditions and their consequences",
  "goal": "Separate a condition from its consequence and recognise conditional permission.",
  "can": [
   "Identify as and din in a real condition.",
   "Interpret astoe wilst as the condition attached to permission."
  ],
  "words": [
   [
    "as t mörgen regent",
    "if it rains tomorrow",
    "phrase"
   ],
   [
    "din",
    "then",
    "adv"
   ],
   [
    "astoe wilst",
    "if you want",
    "phrase"
   ],
   [
    "rieden",
    "drive",
    "v"
   ],
   [
    "magst",
    "may",
    "v"
   ],
   [
    "smook",
    "smoke",
    "v"
   ],
   [
    "vienden",
    "find or consider",
    "v"
   ],
   [
    "vrust",
    "freezes",
    "v"
   ],
   [
    "best doun",
    "do our best",
    "phrase"
   ],
   [
    "goie kaant",
    "right direction",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Condition first, outcome second",
   "summary": "As t mörgen regent, din goa k nait. means “If it rains tomorrow, I will not go.”",
   "body": [
    "In **As t mörgen regent, din goa k nait.**, **as** introduces the possible weather and **din** introduces the resulting decision. Read the two clauses as a dependency; the sentence does not assert that rain is certain.",
    "A condition can follow its outcome: **Doe magst rieden astoe wilst.** makes permission depend on wanting to drive. The attested chunk **astoe wilst** means “if you want”; do not infer an entire conjugation from this one form.",
    "Compare a situational condition in **As wie ons best doun, din kin t weer de goie kaant op goan.** with the repeated cold-weather behaviour in **Mien kat blift binnen as t vrust.**. **as** can be read as “if” or “when” according to these meanings; **din** is present in the first example but absent from the second."
   ],
   "ex": [
    [
     "As t mörgen regent, din goa k nait.",
     "If it rains tomorrow, I won't go."
    ],
    [
     "Doe magst rieden astoe wilst.",
     "You may drive if you want."
    ],
    [
     "Vienden joe t aarg as k smook?",
     "Do you mind if I smoke?"
    ],
    [
     "Mien kat blift binnen as t vrust.",
     "My cat stays inside when it's freezing."
    ],
    [
     "As wie ons best doun, din kin t weer de goie kaant op goan.",
     "If we do our best, things can go in the right direction again."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: If it rains tomorrow, I won't go.",
     [
      "As t mörgen regent, din goa k nait."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: You may drive if you want.",
     [
      "Doe magst rieden astoe wilst."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Do you mind if I smoke?",
     [
      "Vienden joe t aarg as k smook?"
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: My cat stays inside when it's freezing.",
     [
      "Mien kat blift binnen as t vrust."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: If we do our best, things can go in the right direction again.",
     [
      "As wie ons best doun, din kin t weer de goie kaant op goan."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Deciding whether to go",
   "lines": [
    [
     "A",
     "Kinnen wie goan?",
     "Can we go?"
    ],
    [
     "B",
     "As t mörgen regent, din goa k nait.",
     "If it rains tomorrow, I won't go."
    ],
    [
     "A",
     "Doe magst rieden astoe wilst.",
     "You may drive if you want."
    ],
    [
     "B",
     "Vandoag regent t.",
     "Today it's raining."
    ],
    [
     "A",
     "Mien kat blift binnen as t vrust.",
     "My cat stays inside when it's freezing."
    ],
    [
     "B",
     "k Hol van blaauwe luchten en veul zun.",
     "I like blue skies and lots of sun."
    ]
   ],
   "qs": [
    {
     "q": "What would stop the second speaker from going tomorrow?",
     "a": [
      "Rain tomorrow."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Reports and the speaker’s judgement",
  "goal": "Distinguish a reported claim from the narrator’s assessment of it.",
  "can": [
   "Find the reported content after zee dat and ontkenden dat.",
   "Distinguish a report from the judgement n leugen."
  ],
  "words": [
   [
    "zee dat",
    "said that",
    "phrase"
   ],
   [
    "ontkenden",
    "denied",
    "v"
   ],
   [
    "eerder",
    "early or earlier",
    "adv"
   ],
   [
    "votgoan",
    "left",
    "v"
   ],
   [
    "leugen",
    "lie",
    "n"
   ],
   [
    "dòcht",
    "thought",
    "v"
   ],
   [
    "zaik worden",
    "become ill",
    "phrase"
   ],
   [
    "dochter",
    "daughter",
    "n"
   ],
   [
    "heur dat zegd",
    "told her that",
    "phrase"
   ],
   [
    "dat ik t was",
    "that it was me",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reporting content with dat",
   "summary": "Ze ontkenden dat ze eerder votgoan wazzen. means “They denied that they left early.”",
   "body": [
    "In **Hai zee dat e zaik worden was, en dat was n leugen.**, **zee dat** opens the report. The final **dat was n leugen** is the narrator’s judgement, not part of what the man claimed. Keep these two voices separate when reading.",
    "The verb **ontkenden** changes the status of the following proposition in **Ze ontkenden dat ze eerder votgoan wazzen.**. The sentence reports a denial; it does not itself confirm an early departure. Compare the initial belief in **Eerst dòcht k dat zie zaik was.**.",
    "A chain of telling appears in **Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol.**. Track the first narrator, the woman and her daughter separately. **ook zeggen wol** expresses what the woman wanted to pass on, rather than confirming that she did so."
   ],
   "ex": [
    [
     "Hai zee dat e zaik worden was, en dat was n leugen.",
     "He said he got sick, and that was a lie."
    ],
    [
     "Ze ontkenden dat ze eerder votgoan wazzen.",
     "They denied that they left early."
    ],
    [
     "Eerst dòcht k dat zie zaik was.",
     "At first, I thought she was sick."
    ],
    [
     "Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol.",
     "I went to the woman myself and told her about it, and she said that she also wanted to tell her daughter."
    ],
    [
     "Hou wist doe dat ik t was?",
     "How did you know it was me?"
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: He said he got sick, and that was a lie.",
     [
      "Hai zee dat e zaik worden was, en dat was n leugen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: They denied that they left early.",
     [
      "Ze ontkenden dat ze eerder votgoan wazzen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: At first, I thought she was sick.",
     [
      "Eerst dòcht k dat zie zaik was."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I went to the woman myself and told her about it, and she said that she also wanted to tell her daughter.",
     [
      "Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: How did you know it was me?",
     [
      "Hou wist doe dat ik t was?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking a story",
   "lines": [
    [
     "A",
     "Wat zee e?",
     "What did he say?"
    ],
    [
     "B",
     "Hai zee dat e zaik worden was, en dat was n leugen.",
     "He said he got sick, and that was a lie."
    ],
    [
     "A",
     "Kinst t leuven?",
     "Can you believe it?"
    ],
    [
     "B",
     "t Is onwoarschienelk.",
     "It's unlikely."
    ],
    [
     "A",
     "Tom zel derover noadenken.",
     "Tom will consider it."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "Does the narrator accept the reported illness as true?",
     "a": [
      "No. The narrator calls it a lie."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Identifying people and things precisely",
  "goal": "Use attested relative clauses to identify a person, place or object.",
  "can": [
   "Locate the description introduced by dij after bruier or jong.",
   "Interpret dat k huren kin as a restriction on hoes."
  ],
  "words": [
   [
    "op zuik noar",
    "looking for",
    "phrase"
   ],
   [
    "huren",
    "rent",
    "v"
   ],
   [
    "dij ien Boston woont",
    "who lives in Boston",
    "phrase"
   ],
   [
    "woarenhoes",
    "department store",
    "n"
   ],
   [
    "verdwoald",
    "lost",
    "adj"
   ],
   [
    "baargen",
    "mountains",
    "n"
   ],
   [
    "bedekt",
    "covered",
    "adj"
   ],
   [
    "zegend",
    "blessed",
    "adj"
   ],
   [
    "dijent",
    "the one",
    "phrase"
   ],
   [
    "goud over noadenkt",
    "thinks carefully about it",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reading the noun together with its relative clause",
   "summary": "Ik bin op zuik noar n hoes dat k huren kin. means “I am looking for a house that I can rent.”",
   "body": [
    "In **k Heb n bruier dij ien Boston woont.**, the clause beginning **dij** identifies the brother through his residence. The same written form occurs in **Kiek ais noar dij baargen dij mit snij bedekt binnen.**: the first **dij** points to the mountains, while the second begins their description.",
    "Read **n hoes dat k huren kin** as one noun-plus-description unit in **Ik bin op zuik noar n hoes dat k huren kin.**. It specifies a house available for the speaker to rent. These examples show **dij** and **dat**, but do not provide enough evidence for a complete rule governing their distribution.",
    "A relative clause can carry background to a past action: **k Heb de jong holpen, dij in t woarenhoes verdwoald was.**. The helping is the main assertion; being lost explains which boy is meant. In **Zegend is dijent dij doar goud over noadenkt.**, the clause identifies “the one” through careful reflection."
   ],
   "ex": [
    [
     "k Heb n bruier dij ien Boston woont.",
     "I have a brother who lives in Boston."
    ],
    [
     "Ik bin op zuik noar n hoes dat k huren kin.",
     "I am looking for a house that I can rent."
    ],
    [
     "k Heb de jong holpen, dij in t woarenhoes verdwoald was.",
     "I helped the boy who got lost in the department store."
    ],
    [
     "Kiek ais noar dij baargen dij mit snij bedekt binnen.",
     "Take a look at the mountains that are covered with snow."
    ],
    [
     "Zegend is dijent dij doar goud over noadenkt.",
     "Blessed is the one who thinks carefully about that."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: I have a brother who lives in Boston.",
     [
      "k Heb n bruier dij ien Boston woont."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I am looking for a house that I can rent.",
     [
      "Ik bin op zuik noar n hoes dat k huren kin."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I helped the boy who got lost in the department store.",
     [
      "k Heb de jong holpen, dij in t woarenhoes verdwoald was."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Take a look at the mountains that are covered with snow.",
     [
      "Kiek ais noar dij baargen dij mit snij bedekt binnen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Blessed is the one who thinks carefully about that.",
     [
      "Zegend is dijent dij doar goud over noadenkt."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Explaining a housing search",
   "lines": [
    [
     "A",
     "Wat kin k doun?",
     "What can I do?"
    ],
    [
     "B",
     "Ik bin op zuik noar n hoes dat k huren kin.",
     "I am looking for a house that I can rent."
    ],
    [
     "A",
     "k Heb n bruier dij ien Boston woont.",
     "I have a brother who lives in Boston."
    ],
    [
     "B",
     "Wanneer kin k die bezuiken?",
     "When can I visit you?"
    ],
    [
     "A",
     "k Kin mörgen kommen.",
     "I can come tomorrow."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ]
   ],
   "qs": [
    {
     "q": "What restriction does the house description express?",
     "a": [
      "The speaker wants a house they can rent."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Polite register in advice and arrangements",
  "goal": "Recognise the difference between direct advice, necessity and a service-related request.",
  "can": [
   "Interpret Most t perbaaiern. as advice and Wie mouten hom helpen. as obligation.",
   "Contrast the direct advice with Kinst doe n aander doatum veurstellen? in an arrangement."
  ],
  "words": [
   [
    "most",
    "should",
    "v"
   ],
   [
    "perbaaiern",
    "try",
    "v"
   ],
   [
    "mouten",
    "must",
    "v"
   ],
   [
    "òfwachten",
    "wait it out",
    "v"
   ],
   [
    "motten",
    "have to",
    "v"
   ],
   [
    "òfsproak",
    "appointment",
    "n"
   ],
   [
    "òfzeggen",
    "cancel",
    "v"
   ],
   [
    "aander doatum",
    "another date",
    "phrase"
   ],
   [
    "veurstellen",
    "suggest",
    "v"
   ],
   [
    "gedailtelk verantwoordelk",
    "partially responsible",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Advice, necessity and an indirect request",
   "summary": "Kinst doe n aander doatum veurstellen? means “Could you suggest another date?”",
   "body": [
    "Direct advice appears in **Most t perbaaiern.**. Compare the shared obligation in **Wie mouten hom helpen.**: “should try” recommends an action, while “must help” presents it as necessary. Learn these particular modal expressions without treating them as interchangeable.",
    "For an arrangement, **Kinst doe n aander doatum veurstellen?** requests a suggestion through a question. Contrast its request format with the direct **Most t perbaaiern.** This is a useful register choice when negotiating with someone; the evidence does not show that **doe** itself is a formal address form.",
    "The service-related statement **Ik wol joen òfsproak vandoag òfzeggen.** announces an intended cancellation, whereas **Zelst òfwachten motten.** presents waiting as unavoidable. Neither contains an explicit “please”. Context and wording both matter: **joen òfsproak** is attested professional subject matter, not proof of a universal pronoun hierarchy."
   ],
   "ex": [
    [
     "Most t perbaaiern.",
     "You should try it."
    ],
    [
     "Wie mouten hom helpen.",
     "We must help him."
    ],
    [
     "Kinst doe n aander doatum veurstellen?",
     "Could you suggest another date?"
    ],
    [
     "Ik wol joen òfsproak vandoag òfzeggen.",
     "I meant to cancel your appointment today."
    ],
    [
     "Zelst òfwachten motten.",
     "You'll have to wait it out."
    ],
    [
     "Ie binnen gedailtelk verantwoordelk.",
     "You are partially responsible."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: You should try it.",
     [
      "Most t perbaaiern."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: We must help him.",
     [
      "Wie mouten hom helpen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Could you suggest another date?",
     [
      "Kinst doe n aander doatum veurstellen?"
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I meant to cancel your appointment today.",
     [
      "Ik wol joen òfsproak vandoag òfzeggen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: You'll have to wait it out.",
     [
      "Zelst òfwachten motten."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Renegotiating an appointment",
   "lines": [
    [
     "A",
     "Ik wol joen òfsproak vandoag òfzeggen.",
     "I meant to cancel your appointment today."
    ],
    [
     "B",
     "Kinst doe n aander doatum veurstellen?",
     "Could you suggest another date?"
    ],
    [
     "A",
     "k Kin mörgen kommen.",
     "I can come tomorrow."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ],
    [
     "A",
     "Wat kin k doun?",
     "What can I do?"
    ],
    [
     "B",
     "Zelst òfwachten motten.",
     "You'll have to wait it out."
    ]
   ],
   "qs": [
    {
     "q": "What alternative time is offered?",
     "a": [
      "Tomorrow."
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are arranging an appointment with a service provider whose proposed date does not suit you. Ask them to propose another date.",
    "criteria": [
     "Phrased as a question requesting a suggestion",
     "Asks for another date"
    ],
    "model": [
     "Kinst doe n aander doatum veurstellen?",
     "Could you suggest another date?"
    ],
    "evidence": [
     "Kinst doe n aander doatum veurstellen?",
     "Could you suggest another date?"
    ]
   },
   {
    "prompt": "A friend is hesitating about a dish they have not tasted. Give them direct, plain advice to try it.",
    "criteria": [
     "A direct statement of advice, not a question",
     "Uses most (should) with the verb to try"
    ],
    "model": [
     "Most t perbaaiern.",
     "You should try it."
    ],
    "evidence": [
     "Most t perbaaiern.",
     "You should try it."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Reasons and intended outcomes",
  "goal": "Distinguish a stated cause from a purpose in attested explanations.",
  "can": [
   "Recognise want as introducing the reason a tree grows well.",
   "Distinguish omreden t verkeer from om te zörgen veur n blievende vree."
  ],
  "words": [
   [
    "omreden t verkeer",
    "because of traffic",
    "phrase"
   ],
   [
    "want",
    "because",
    "conj"
   ],
   [
    "rieke grond",
    "fertile soil",
    "phrase"
   ],
   [
    "gruit",
    "grows",
    "v"
   ],
   [
    "blievende vree",
    "lasting peace",
    "phrase"
   ],
   [
    "om te zörgen veur",
    "in order to secure",
    "phrase"
   ],
   [
    "omreden dat",
    "because",
    "conj"
   ],
   [
    "intelligent levent",
    "intelligent life",
    "phrase"
   ],
   [
    "universum",
    "universe",
    "n"
   ],
   [
    "eerde",
    "Earth",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reason versus purpose",
   "summary": "Dij boom gruit goud, want e staait in rieke grond. means “The tree grows well because it stands in fertile soil.”",
   "body": [
    "In **Dij boom gruit goud, want e staait in rieke grond.**, **want** introduces a full explanatory clause. The growth is the observation; fertile ground is the reason. In **k Was te loat omreden t verkeer.**, **omreden t verkeer** gives a reason through a noun phrase instead.",
    "A longer reason follows **omreden dat** in **De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!**. Identify the search first, then its stated cause. The joke depends on the claim about Earth; identifying a grammatical reason does not mean endorsing that claim.",
    "Purpose names a desired outcome in **Sunt 1950 verainen Uropese landen heur ekonomisch en poletiek ien Uropese Gemainschop veur Kolen en Stoal om te zörgen veur n blievende vree.**. **om te zörgen veur n blievende vree** states what the unification aimed to secure. Compare the intended project outcome after **om** in **t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen.**."
   ],
   "ex": [
    [
     "Dij boom gruit goud, want e staait in rieke grond.",
     "The tree grows well because it stands in fertile soil."
    ],
    [
     "k Was te loat omreden t verkeer.",
     "I was late because of traffic."
    ],
    [
     "De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!",
     "The people at SETI are looking for intelligent life in the universe because they haven't found it here on Earth!"
    ],
    [
     "Sunt 1950 verainen Uropese landen heur ekonomisch en poletiek ien Uropese Gemainschop veur Kolen en Stoal om te zörgen veur n blievende vree.",
     "As of 1950, the European Coal and Steel Community began to unite European countries economically and politically in order to secure lasting peace."
    ],
    [
     "t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen.",
     "It has become evident that this is very favorable for our project, which aims precisely at creating jointly a network of translations in as many languages as possible."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: The tree grows well because it stands in fertile soil.",
     [
      "Dij boom gruit goud, want e staait in rieke grond."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I was late because of traffic.",
     [
      "k Was te loat omreden t verkeer."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: The people at SETI are looking for intelligent life in the universe because they haven't found it here on Earth!",
     [
      "De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!"
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: As of 1950, the European Coal and Steel Community began to unite European countries economically and politically in order to secure lasting peace.",
     [
      "Sunt 1950 verainen Uropese landen heur ekonomisch en poletiek ien Uropese Gemainschop veur Kolen en Stoal om te zörgen veur n blievende vree."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It has become evident that this is very favorable for our project, which aims precisely at creating jointly a network of translations in as many languages as possible.",
     [
      "t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Explaining a late arrival and returning to the garden",
   "lines": [
    [
     "A",
     "k Was te loat omreden t verkeer.",
     "I was late because of traffic."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ],
    [
     "A",
     "Dij boom gruit goud, want e staait in rieke grond.",
     "The tree grows well because it stands in fertile soil."
    ],
    [
     "B",
     "Dit verschiensel is slim makkelk te verkloaren.",
     "This phenomenon is very easy to explain."
    ],
    [
     "A",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ],
    [
     "B",
     "t Regent hier veul.",
     "It rains a lot here."
    ]
   ],
   "qs": [
    {
     "q": "What caused the late arrival?",
     "a": [
      "Traffic."
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Experiences, completion and results",
  "goal": "Distinguish an experience question, a completed action and a resulting state.",
  "can": [
   "Ask about experience with Hest doe wel ais n buvvel zain?",
   "Read uutlezen, overzet and opdreugd as different kinds of result."
  ],
  "words": [
   [
    "wel ais",
    "ever",
    "adv"
   ],
   [
    "buvvel",
    "buffalo",
    "n"
   ],
   [
    "uutlezen",
    "finished reading",
    "v"
   ],
   [
    "overzet",
    "transferred",
    "v"
   ],
   [
    "mobieltje",
    "mobile phone",
    "n"
   ],
   [
    "computer",
    "computer",
    "n"
   ],
   [
    "foto's",
    "photos",
    "n"
   ],
   [
    "opdreugd",
    "dried up",
    "v"
   ],
   [
    "viever",
    "pond",
    "n"
   ],
   [
    "al eten",
    "already eaten",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "What has happened and what is now complete",
   "summary": "k Heb dit bouk in ain dag uutlezen. means “I finished reading this book in one day.”",
   "body": [
    "The question **Hest doe wel ais n buvvel zain?** asks about experience at any time, with **wel ais** corresponding to “ever”. It does not ask for a date. By contrast, **al** in **Doe hest al eten.** presents eating as already accomplished.",
    "Completion and its time span are explicit in **k Heb dit bouk in ain dag uutlezen.**. Learn **uutlezen** with its supplied meaning, “finished reading”, rather than reducing it to an ongoing activity. **in ain dag** states how long completion took.",
    "Compare the completed transfer in **Ik heb de foto's van mien mobieltje noar de computer overzet.** with the resulting condition in **Viever is opdreugd.**. One names an agent and a transfer; the other foregrounds the pond’s changed state. These are attested readings, not a general rule for choosing auxiliaries."
   ],
   "ex": [
    [
     "Hest doe wel ais n buvvel zain?",
     "Have you ever seen a buffalo?"
    ],
    [
     "Doe hest al eten.",
     "You have already eaten."
    ],
    [
     "k Heb dit bouk in ain dag uutlezen.",
     "I finished reading this book in one day."
    ],
    [
     "Ik heb de foto's van mien mobieltje noar de computer overzet.",
     "I've transferred the photos from my mobile to the computer."
    ],
    [
     "Viever is opdreugd.",
     "The pond has dried up."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Have you ever seen a buffalo?",
     [
      "Hest doe wel ais n buvvel zain?"
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: You have already eaten.",
     [
      "Doe hest al eten."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I finished reading this book in one day.",
     [
      "k Heb dit bouk in ain dag uutlezen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I've transferred the photos from my mobile to the computer.",
     [
      "Ik heb de foto's van mien mobieltje noar de computer overzet."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: The pond has dried up.",
     [
      "Viever is opdreugd."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Comparing things already done",
   "lines": [
    [
     "A",
     "Hest doe wel ais n buvvel zain?",
     "Have you ever seen a buffalo?"
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ],
    [
     "A",
     "Ik heb de foto's van mien mobieltje noar de computer overzet.",
     "I've transferred the photos from my mobile to the computer."
    ],
    [
     "B",
     "k Heb dit bouk in ain dag uutlezen.",
     "I finished reading this book in one day."
    ],
    [
     "A",
     "Kinst t leuven?",
     "Can you believe it?"
    ],
    [
     "B",
     "Ja!",
     "Yes!"
    ]
   ],
   "qs": [
    {
     "q": "How long did finishing the book take?",
     "a": [
      "One day."
     ]
    }
   ]
  },
  "text": {
   "title": "A notebook of completed things",
   "kind": "Article",
   "paras": [
    [
     "Hest doe wel ais n buvvel zain? Ja!",
     "Have you ever seen a buffalo? Yes!"
    ],
    [
     "Ik heb de foto's van mien mobieltje noar de computer overzet. k Heb dit bouk in ain dag uutlezen.",
     "I've transferred the photos from my mobile to the computer. I finished reading this book in one day."
    ],
    [
     "Viever is opdreugd. Elke dag is n nij oaventuur.",
     "The pond has dried up. Every day is a new adventure."
    ]
   ],
   "qs": [
    {
     "q": "Where were the photos transferred?",
     "a": [
      "To the computer."
     ]
    },
    {
     "q": "What has happened to the pond?",
     "a": [
      "It has dried up."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word Gronings progress notebook using the attested experience and completion sentences. Organise it into short entries and include an experience question, completed activities and an observed result. Expand the compact model through separate entries rather than inventing unattested forms.",
   "sub": "Distinguish an experience question from a completed activity; keep the one-day time span attached to finishing the book.",
   "use": [
    "wel ais",
    "uutlezen",
    "overzet"
   ],
   "model": [
    "Hest doe wel ais n buvvel zain? Ja! Ik heb de foto's van mien mobieltje noar de computer overzet. k Heb dit bouk in ain dag uutlezen. Viever is opdreugd.",
    "The compact model distinguishes experience, completed actions and a resulting state."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Events without an agent in the foreground",
  "goal": "Read passive reports and distinguish an expressed agent from an omitted one.",
  "can": [
   "Recognise wordt belemmerd and wuir taikend in event reports.",
   "Find the agent introduced by deur in Wie werden aanvallen deur piroaten!"
  ],
  "words": [
   [
    "belemmerd",
    "obstructed",
    "v"
   ],
   [
    "vredesverdrag",
    "peace treaty",
    "n"
   ],
   [
    "taikend",
    "signed",
    "v"
   ],
   [
    "aanvallen",
    "attacked",
    "v"
   ],
   [
    "piroaten",
    "pirates",
    "n"
   ],
   [
    "deur piroaten",
    "by pirates",
    "phrase"
   ],
   [
    "CT-scan",
    "CT scan",
    "n"
   ],
   [
    "daarms",
    "intestines",
    "n"
   ],
   [
    "rogge",
    "rye",
    "n"
   ],
   [
    "gewas",
    "crop",
    "n"
   ],
   [
    "nuimd",
    "called",
    "v"
   ],
   [
    "enorm",
    "severely",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Patient, event and optional agent",
   "summary": "t Vredesverdrag wuir hier taikend. means “The peace treaty was signed here.”",
   "body": [
    "The affected thing comes first in **t Verkeer wordt enorm belemmerd.**. The sentence tells us what happens to traffic without naming who causes it. Compare **t Vredesverdrag wuir hier taikend.**, which foregrounds the treaty and gives the signing location.",
    "An agent is supplied in **Wie werden aanvallen deur piroaten!**. **deur piroaten** identifies the attackers, while **Wie** identifies those attacked. Do not mistake the initial group for the people carrying out the attack.",
    "A scheduled event is reported in **Mörgen wordt der n CT-scan van mien daarms moakt.**. **Mörgen** supplies the future time; this example does not require the future marker taught earlier. In **Rogge wuir t gewas van de aarmen nuimd.**, the passive reports a name applied to rye rather than a physical action."
   ],
   "ex": [
    [
     "t Verkeer wordt enorm belemmerd.",
     "Traffic is severely obstructed."
    ],
    [
     "t Vredesverdrag wuir hier taikend.",
     "The peace treaty was signed here."
    ],
    [
     "Wie werden aanvallen deur piroaten!",
     "We were attacked by pirates!"
    ],
    [
     "Mörgen wordt der n CT-scan van mien daarms moakt.",
     "Tomorrow, a CT-scan of my intestines will be made."
    ],
    [
     "Rogge wuir t gewas van de aarmen nuimd.",
     "Rye was called the poor man's crop."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Traffic is severely obstructed.",
     [
      "t Verkeer wordt enorm belemmerd."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: The peace treaty was signed here.",
     [
      "t Vredesverdrag wuir hier taikend."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: We were attacked by pirates!",
     [
      "Wie werden aanvallen deur piroaten!"
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Tomorrow, a CT-scan of my intestines will be made.",
     [
      "Mörgen wordt der n CT-scan van mien daarms moakt."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Rye was called the poor man's crop.",
     [
      "Rogge wuir t gewas van de aarmen nuimd."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Arranging help before a scan",
   "lines": [
    [
     "A",
     "Mörgen wordt der n CT-scan van mien daarms moakt.",
     "Tomorrow, a CT-scan of my intestines will be made."
    ],
    [
     "B",
     "Wat kin k doun?",
     "What can I do?"
    ],
    [
     "A",
     "Ik zel dien hulp neudeg hebben.",
     "I will need your help."
    ],
    [
     "B",
     "k Kin mörgen kommen.",
     "I can come tomorrow."
    ],
    [
     "A",
     "t Verkeer wordt enorm belemmerd.",
     "Traffic is severely obstructed."
    ],
    [
     "B",
     "Zelst òfwachten motten.",
     "You'll have to wait it out."
    ]
   ],
   "qs": [
    {
     "q": "What obstacle may affect the visit?",
     "a": [
      "Severely obstructed traffic."
     ]
    }
   ]
  },
  "text": {
   "title": "Reports from a disrupted day",
   "kind": "Article",
   "paras": [
    [
     "t Verkeer wordt enorm belemmerd. k Was te loat omreden t verkeer.",
     "Traffic is severely obstructed. I was late because of traffic."
    ],
    [
     "Mörgen wordt der n CT-scan van mien daarms moakt. Ik zel dien hulp neudeg hebben.",
     "Tomorrow, a CT-scan of my intestines will be made. I will need your help."
    ],
    [
     "k Wor holpen. Ik bin dankboar dat ter vekaanzies binnen.",
     "I'm being helped. I am grateful that there are vacations."
    ]
   ],
   "qs": [
    {
     "q": "Which sentence reports help without naming the helper?",
     "a": [
      "The statement that the narrator is being helped."
     ]
    },
    {
     "q": "When is the scan scheduled?",
     "a": [
      "Tomorrow."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word Gronings bulletin about disruption and support. Use the attested sentences to report obstructed traffic, a delayed arrival and a planned scan. Include a passive that leaves the helper unnamed. The compact model gives a sequence to expand with relevant attested context.",
   "sub": "Foreground affected people or events, preserve time references and avoid adding an agent when the source does not name one.",
   "use": [
    "belemmerd",
    "CT-scan",
    "daarms"
   ],
   "model": [
    "t Verkeer wordt enorm belemmerd. k Was te loat omreden t verkeer. Mörgen wordt der n CT-scan van mien daarms moakt. Ik zel dien hulp neudeg hebben. k Wor holpen.",
    "The compact model connects an impersonal disruption report with a personal need for support."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Unreal options and unrealised preferences",
  "goal": "Interpret conditional ability and past possibilities without treating them as completed events.",
  "can": [
   "Explain the condition in As k geld haar, zol k t kopen kinnen.",
   "Distinguish haar nee zeggen kind from haren t laiver zulf doan."
  ],
  "words": [
   [
    "geld haar",
    "had money",
    "phrase"
   ],
   [
    "zol",
    "would",
    "v"
   ],
   [
    "kopen kinnen",
    "could buy",
    "phrase"
   ],
   [
    "nee zeggen kind",
    "could have said no",
    "phrase"
   ],
   [
    "optreden",
    "performance",
    "n"
   ],
   [
    "geern zain wild",
    "would have loved to see",
    "phrase"
   ],
   [
    "laiver zulf doan",
    "preferred to do it ourselves",
    "phrase"
   ],
   [
    "zingen loaten hebben",
    "have let sing",
    "phrase"
   ],
   [
    "bedrag",
    "amount",
    "n"
   ],
   [
    "schonken",
    "donated",
    "v"
   ]
  ],
  "grammar": {
   "title": "Conditional ability and unfulfilled alternatives",
   "summary": "As k geld haar, zol k t kopen kinnen. means “If I had money, I could buy it.”",
   "body": [
    "In **As k geld haar, zol k t kopen kinnen.**, the condition concerns having money and the consequence concerns being able to buy. **haar** and **zol** belong to this attested hypothetical pattern. Unlike the real rain condition, this presents an imagined enabling circumstance.",
    "The alternative in **Ik haar nee zeggen kind.** is a possibility of having refused; it is not an assertion that a refusal occurred. Similarly, **Tom zol mie zingen loaten hebben.** reports what Tom would have allowed, not an actual performance. Preserve that distance from fact in your translation.",
    "Preference and desire colour the alternatives in **Wie haren t laiver zulf doan.** and **k Haar heur optreden geern zain wild.**. The donation example **In stee van mekoar dit joar kerstkedoos te geven, hebben wie t bedrag dat wie aan kedoos besteed hebben zollen aan n goud doul schonken.** contrasts money actually donated with the amount that would have been spent on presents."
   ],
   "ex": [
    [
     "As k geld haar, zol k t kopen kinnen.",
     "If I had money, I could buy it."
    ],
    [
     "Ik haar nee zeggen kind.",
     "I could have said no."
    ],
    [
     "Tom zol mie zingen loaten hebben.",
     "Tom would have let me sing."
    ],
    [
     "Wie haren t laiver zulf doan.",
     "We would have preferred to do it ourselves."
    ],
    [
     "k Haar heur optreden geern zain wild.",
     "I would have loved to see her performance."
    ],
    [
     "In stee van mekoar dit joar kerstkedoos te geven, hebben wie t bedrag dat wie aan kedoos besteed hebben zollen aan n goud doul schonken.",
     "Instead of giving each other Christmas presents this year, we donated the amount we would have spent on presents to a charity."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: If I had money, I could buy it.",
     [
      "As k geld haar, zol k t kopen kinnen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I could have said no.",
     [
      "Ik haar nee zeggen kind."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Tom would have let me sing.",
     [
      "Tom zol mie zingen loaten hebben."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: We would have preferred to do it ourselves.",
     [
      "Wie haren t laiver zulf doan."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I would have loved to see her performance.",
     [
      "k Haar heur optreden geern zain wild."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking back at an unwanted arrangement",
   "lines": [
    [
     "A",
     "Wie haren t laiver zulf doan.",
     "We would have preferred to do it ourselves."
    ],
    [
     "B",
     "Ik haar nee zeggen kind.",
     "I could have said no."
    ],
    [
     "A",
     "Dat was t juuste ding om te doun.",
     "That was the right thing to do."
    ],
    [
     "B",
     "Ik kin mie dat nait veurstellen.",
     "I can't imagine that."
    ],
    [
     "A",
     "Tom zel derover noadenken.",
     "Tom will consider it."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "Does the refusal sentence confirm that the speaker actually refused?",
     "a": [
      "No. It describes an available past possibility."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Speculation and strength of belief",
  "goal": "Distinguish probable, possible and emphatically rejected interpretations.",
  "can": [
   "Recognise vermoudelk, woarschienlek and meschain as qualifications.",
   "Distinguish a probability judgement from Dat kin toch nait."
  ],
  "words": [
   [
    "vermoudelk",
    "probably",
    "adv"
   ],
   [
    "woarschienlek",
    "probably",
    "adv"
   ],
   [
    "meschain",
    "perhaps",
    "adv"
   ],
   [
    "woonderij",
    "home",
    "n"
   ],
   [
    "tandenbozzel",
    "toothbrush",
    "n"
   ],
   [
    "duvel",
    "devil",
    "n"
   ],
   [
    "aan t woord",
    "speaking",
    "phrase"
   ],
   [
    "te veul zörgen",
    "too much worry",
    "phrase"
   ],
   [
    "schoamt ze zuch",
    "she is ashamed",
    "phrase"
   ],
   [
    "toch",
    "surely in this expression",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Modal adverbs and an emphatic challenge",
   "summary": "Vermoudelk moak ik mie te veul zörgen. means “I probably worry too much.”",
   "body": [
    "The assessment is qualified by **Vermoudelk** in **Vermoudelk moak ik mie te veul zörgen.**. Compare **woarschienlek** in **Dat is woarschienlek dien tandenbozzel.**: neither utterance presents its content as certain. The examples do not establish numerical confidence levels for these words.",
    "In **Woarschienlek schoamt ze zuch veur heur woonderij.**, the uncertainty applies to an interpretation of someone’s feelings. In **Meschain is hier ja duvel aan t woord.**, **Meschain** marks an interpretation as possible. Do not translate either interpretation as a confirmed observation.",
    "The fixed challenge **Dat kin toch nait.** is glossed “Surely that is not possible.” It pushes back strongly, unlike the open possibility introduced by **Meschain**. Its force is shown by this complete expression; the evidence does not justify giving **toch** the same English translation everywhere."
   ],
   "ex": [
    [
     "Vermoudelk moak ik mie te veul zörgen.",
     "I probably worry too much."
    ],
    [
     "Dat is woarschienlek dien tandenbozzel.",
     "That's probably your toothbrush."
    ],
    [
     "Woarschienlek schoamt ze zuch veur heur woonderij.",
     "She is probably ashamed of her home."
    ],
    [
     "Meschain is hier ja duvel aan t woord.",
     "Perhaps the devil is speaking here."
    ],
    [
     "Dat kin toch nait.",
     "Surely that's not possible."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: I probably worry too much.",
     [
      "Vermoudelk moak ik mie te veul zörgen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: That's probably your toothbrush.",
     [
      "Dat is woarschienlek dien tandenbozzel."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: She is probably ashamed of her home.",
     [
      "Woarschienlek schoamt ze zuch veur heur woonderij."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Perhaps the devil is speaking here.",
     [
      "Meschain is hier ja duvel aan t woord."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Surely that's not possible.",
     [
      "Dat kin toch nait."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Reconsidering an anxious interpretation",
   "lines": [
    [
     "A",
     "Woarschienlek schoamt ze zuch veur heur woonderij.",
     "She is probably ashamed of her home."
    ],
    [
     "B",
     "Kinst t leuven?",
     "Can you believe it?"
    ],
    [
     "A",
     "Vermoudelk moak ik mie te veul zörgen.",
     "I probably worry too much."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ],
    [
     "A",
     "Tom zel derover noadenken.",
     "Tom will consider it."
    ],
    [
     "B",
     "Wellicht is Tom doartou beraaid.",
     "Perhaps Tom is willing to do so."
    ]
   ],
   "qs": [
    {
     "q": "Which speaker explicitly acknowledges probably worrying too much?",
     "a": [
      "Speaker A."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Polite register in agreement and objection",
  "goal": "Choose a measured agreement, a cautious reservation or a direct rejection when evaluating a proposal.",
  "can": [
   "Contrast k Wait nait zeker of dat apmoal woar is. with Mor dat is ja absörd.",
   "Read a positive assessment followed by mor as a limited endorsement."
  ],
  "words": [
   [
    "dat denk ik ook",
    "I think so too",
    "phrase"
   ],
   [
    "absörd",
    "absurd",
    "adj"
   ],
   [
    "mor",
    "but",
    "conj"
   ],
   [
    "eerlek",
    "honest",
    "adj"
   ],
   [
    "vlieteg",
    "hard-working",
    "adj"
   ],
   [
    "tegendail",
    "opposite",
    "n"
   ],
   [
    "kroug",
    "pub",
    "n"
   ],
   [
    "meziek",
    "music",
    "n"
   ],
   [
    "woorden",
    "words",
    "n"
   ],
   [
    "doaden",
    "actions",
    "n"
   ],
   [
    "overain",
    "in agreement",
    "adv"
   ],
   [
    "perfekt",
    "perfect",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Agreeing, rejecting and limiting an assessment",
   "summary": "Joa, dat denk ik ook. means “Yes, I think so too.”",
   "body": [
    "The expression **Joa, dat denk ik ook.** aligns the speaker with another view. Compare **Mor dat is ja absörd.**: calling an idea absurd is an explicit, strong rejection. A more measured reservation is **k Wait nait zeker of dat apmoal woar is.**. It locates doubt in the speaker’s certainty instead of declaring the idea absurd. That difference gives you a usable choice between cautious professional discussion and blunt objection in an informal exchange.",
    "A limited positive judgement appears in **De meziek in dizze kroug is perfekt, mor de lu nait.**. **mor** introduces what the praise excludes. The second clause leaves part of the assessment understood from the first, so a reader must recover “are not perfect”.",
    "Contrast can be specific rather than a blanket rejection: **Hai is eerlek en vlieteg, mor zien bruier is haildaal t tegendail.** compares the two brothers. In **Zien woorden kommen nait overain mit zien doaden.**, the criticism identifies a mismatch between words and actions. These examples support evaluating the scope and directness of criticism, not a claim that one pronoun automatically makes it polite."
   ],
   "ex": [
    [
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ],
    [
     "Mor dat is ja absörd.",
     "But that's absurd though."
    ],
    [
     "k Wait nait zeker of dat apmoal woar is.",
     "I'm not sure if all of that is true."
    ],
    [
     "De meziek in dizze kroug is perfekt, mor de lu nait.",
     "The music in this pub is perfect, but the people aren't."
    ],
    [
     "Hai is eerlek en vlieteg, mor zien bruier is haildaal t tegendail.",
     "He is honest and hard-working, but his brother is the exact opposite."
    ],
    [
     "Zien woorden kommen nait overain mit zien doaden.",
     "His words don't line up with his actions."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Yes, I think so, too.",
     [
      "Joa, dat denk ik ook."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: But that's absurd though.",
     [
      "Mor dat is ja absörd."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I'm not sure if all of that is true.",
     [
      "k Wait nait zeker of dat apmoal woar is."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: The music in this pub is perfect, but the people aren't.",
     [
      "De meziek in dizze kroug is perfekt, mor de lu nait."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: He is honest and hard-working, but his brother is the exact opposite.",
     [
      "Hai is eerlek en vlieteg, mor zien bruier is haildaal t tegendail."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Evaluating someone’s conduct",
   "lines": [
    [
     "A",
     "Hai is eerlek en vlieteg, mor zien bruier is haildaal t tegendail.",
     "He is honest and hard-working, but his brother is the exact opposite."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ],
    [
     "A",
     "Zien woorden kommen nait overain mit zien doaden.",
     "His words don't line up with his actions."
    ],
    [
     "B",
     "Mor dat is ja absörd.",
     "But that's absurd though."
    ],
    [
     "A",
     "Tom zel derover noadenken.",
     "Tom will consider it."
    ],
    [
     "B",
     "Wellicht is Tom doartou beraaid.",
     "Perhaps Tom is willing to do so."
    ]
   ],
   "qs": [
    {
     "q": "Which utterance explicitly gives agreement?",
     "a": [
      "Yes, I think so too."
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "In a careful professional discussion someone makes a claim you doubt. State a measured reservation about your own certainty rather than dismissing the idea.",
    "criteria": [
     "Locates the doubt in the speaker's certainty (not sure)",
     "Does not call the idea absurd"
    ],
    "model": [
     "k Wait nait zeker of dat apmoal woar is.",
     "I'm not sure if all of that is true."
    ],
    "evidence": [
     "k Wait nait zeker of dat apmoal woar is.",
     "I'm not sure if all of that is true."
    ]
   },
   {
    "prompt": "In a casual chat with a friend they suggest something you find ridiculous. Reject it bluntly.",
    "criteria": [
     "Uses the explicit, strong rejection calling it absurd",
     "Informal and direct, no hedging"
    ],
    "model": [
     "Mor dat is ja absörd.",
     "But that's absurd though."
    ],
    "evidence": [
     "Mor dat is ja absörd.",
     "But that's absurd though."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Attribution and warranted certainty",
  "goal": "Separate hearsay, reported reading, personal uncertainty and an evidence-based conclusion.",
  "can": [
   "Read zollen der 53 kerken wezen mouten as an attributed claim.",
   "Distinguish k Heb lest lezen dat from t Bliekt dat in their presentation of evidence."
  ],
  "words": [
   [
    "lest lezen",
    "recently read",
    "phrase"
   ],
   [
    "overbliefsel",
    "remnant",
    "n"
   ],
   [
    "oapachteger",
    "more ape-like",
    "adj"
   ],
   [
    "grotere monden",
    "larger mouths",
    "phrase"
   ],
   [
    "zollen der",
    "there are said to",
    "phrase"
   ],
   [
    "kerken",
    "churches",
    "n"
   ],
   [
    "ondertied",
    "by now or since then",
    "adv"
   ],
   [
    "bruukt",
    "used",
    "v"
   ],
   [
    "gunstege faktor",
    "favourable factor",
    "phrase"
   ],
   [
    "netwaark",
    "network",
    "n"
   ],
   [
    "vertoalens",
    "translations",
    "n"
   ],
   [
    "zeker",
    "sure",
    "adj"
   ]
  ],
  "grammar": {
   "title": "The source and status of a claim",
   "summary": "k Wait nait zeker of dat apmoal woar is. means “I am not sure if all of that is true.”",
   "body": [
    "In **k Heb lest lezen dat verstandskoezen n overbliefsel wezen zollen uut de tied dat minsen nog oapachteger wazzen en grotere monden haren.**, **k Heb lest lezen dat** identifies reading as the source. The embedded account should be attributed to that reading; do not silently turn it into the speaker’s independently verified finding.",
    "The supplied translation of **In de Nederlaandse stad Maastricht zollen der 53 kerken wezen mouten; gounent doarvan worden ondertied as winkel, café of museum bruukt.** presents the church count as “there are said to be”. This is an attested reportive use of **zollen ... wezen mouten**, not a numerical probability scale or a general rule for every use of these verbs.",
    "Compare the explicit uncertainty in **k Wait nait zeker of dat apmoal woar is.** with the evidential conclusion introduced by **t Bliekt dat** in **t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen.**. The latter presents something as having become evident. Neither expression licenses a reader to add evidence absent from the sentence."
   ],
   "ex": [
    [
     "k Heb lest lezen dat verstandskoezen n overbliefsel wezen zollen uut de tied dat minsen nog oapachteger wazzen en grotere monden haren.",
     "I recently read that wisdom teeth are a remnant from the time when humans were more ape-like and had larger mouths."
    ],
    [
     "In de Nederlaandse stad Maastricht zollen der 53 kerken wezen mouten; gounent doarvan worden ondertied as winkel, café of museum bruukt.",
     "In the Dutch city of Maastricht, there are said to be 53 churches; some of them are now used as shops, cafés or museums."
    ],
    [
     "k Wait nait zeker of dat apmoal woar is.",
     "I'm not sure if all of that is true."
    ],
    [
     "t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen.",
     "It has become evident that this is very favorable for our project, which aims precisely at creating jointly a network of translations in as many languages as possible."
    ],
    [
     "t Is onwoarschienelk.",
     "It's unlikely."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: I recently read that wisdom teeth are a remnant from the time when humans were more ape-like and had larger mouths.",
     [
      "k Heb lest lezen dat verstandskoezen n overbliefsel wezen zollen uut de tied dat minsen nog oapachteger wazzen en grotere monden haren."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: In the Dutch city of Maastricht, there are said to be 53 churches; some of them are now used as shops, cafés or museums.",
     [
      "In de Nederlaandse stad Maastricht zollen der 53 kerken wezen mouten; gounent doarvan worden ondertied as winkel, café of museum bruukt."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I'm not sure if all of that is true.",
     [
      "k Wait nait zeker of dat apmoal woar is."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It has become evident that this is very favorable for our project, which aims precisely at creating jointly a network of translations in as many languages as possible.",
     [
      "t Bliekt dat dit n hail gunstege faktor is veur ons projekt, dat juust as doul het om ien soamenwaarken n netwaark te scheppen van vertoalens ien zoveul meugelk toalen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It's unlikely.",
     [
      "t Is onwoarschienelk."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking the status of a city fact",
   "lines": [
    [
     "A",
     "In de Nederlaandse stad Maastricht zollen der 53 kerken wezen mouten; gounent doarvan worden ondertied as winkel, café of museum bruukt.",
     "In the Dutch city of Maastricht, there are said to be 53 churches; some of them are now used as shops, cafés or museums."
    ],
    [
     "B",
     "k Wait nait zeker of dat apmoal woar is.",
     "I'm not sure if all of that is true."
    ],
    [
     "A",
     "Kinst t leuven?",
     "Can you believe it?"
    ],
    [
     "B",
     "t Is onwoarschienelk.",
     "It's unlikely."
    ],
    [
     "A",
     "Tom zel derover noadenken.",
     "Tom will consider it."
    ],
    [
     "B",
     "Wellicht is Tom doartou beraaid.",
     "Perhaps Tom is willing to do so."
    ]
   ],
   "qs": [
    {
     "q": "Is the church count presented as an independently verified count?",
     "a": [
      "No. It is presented as something said to be the case."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Cohesion and shifts of perspective",
  "goal": "Track reference and shifts in evaluation through a dense reflective narrative.",
  "can": [
   "Track dat, t and ze through a chain of reporting.",
   "Use In eerste instantie, loater and want to interpret a changed judgement.",
   "Recognise sunt dij tied as a bridge from an event to its aftermath."
  ],
  "words": [
   [
    "in eerste instantie",
    "at first",
    "phrase"
   ],
   [
    "loater",
    "later",
    "adv"
   ],
   [
    "antwoord",
    "answer",
    "n"
   ],
   [
    "gevuil",
    "feeling",
    "n"
   ],
   [
    "wiezer",
    "wiser",
    "adj"
   ],
   [
    "sunt dij tied",
    "since that time",
    "phrase"
   ],
   [
    "beste vrund",
    "best friend",
    "phrase"
   ],
   [
    "doarnoast",
    "in addition",
    "adv"
   ],
   [
    "overleden",
    "died",
    "v"
   ],
   [
    "gezin",
    "family household",
    "n"
   ],
   [
    "op t leste",
    "in the end",
    "phrase"
   ],
   [
    "verloor",
    "lost",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reference, temporal anchors and changing evaluation",
   "summary": "In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was. describes embarrassment changing into gladness through an answer.",
   "body": [
    "In **In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was.**, **In eerste instantie** and **loater** organise two evaluations of the same question. **want** explains the later gladness, while the final **dat** introduces the content of the resulting feeling.",
    "Reference links the actions in **Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol.**. The woman referred to by **heur** becomes the subject **zai** and then **ze**. The content referred to by **dat** and **t** is carried forward without being repeated in full; it is not specified in this isolated excerpt.",
    "In **Hai naaide der mit vraauw van zien beste vrund uut en sunt dij tied het men niks meer van hom heurd.**, **sunt dij tied** uses the departure as the starting point for the silence that follows. Compare **Doarnoast** in **Hai is de oldste van t gezin. Hai het vaaier zusters en ain bruier. Doarnoast haar e nog vief bruiers dij ondertied overleden binnen.**: it adds family information, while **ondertied overleden** distinguishes deceased brothers from the preceding family description."
   ],
   "ex": [
    [
     "In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was.",
     "At first, I was embarrassed that I had asked such a question, but later I was glad, because the answer made me feel that I had become wiser."
    ],
    [
     "Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol.",
     "I went to the woman myself and told her about it, and she said that she also wanted to tell her daughter."
    ],
    [
     "Hai naaide der mit vraauw van zien beste vrund uut en sunt dij tied het men niks meer van hom heurd.",
     "He ran off with his best friend's wife and hasn't been heard from since."
    ],
    [
     "Hai is de oldste van t gezin. Hai het vaaier zusters en ain bruier. Doarnoast haar e nog vief bruiers dij ondertied overleden binnen.",
     "He is the eldest of the family. He has four sisters and one brother. He also had five brothers who have since passed away."
    ],
    [
     "k Gaf nait op en vocht deur tot t ende, mor op t leste was t nait genog en verloor ik.",
     "I didn’t give up and kept fighting until the end, but in the end it wasn’t enough and I lost."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: At first, I was embarrassed that I had asked such a question, but later I was glad, because the answer made me feel that I had become wiser.",
     [
      "In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I went to the woman myself and told her about it, and she said that she also wanted to tell her daughter.",
     [
      "Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: He ran off with his best friend's wife and hasn't been heard from since.",
     [
      "Hai naaide der mit vraauw van zien beste vrund uut en sunt dij tied het men niks meer van hom heurd."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: He is the eldest of the family. He has four sisters and one brother. He also had five brothers who have since passed away.",
     [
      "Hai is de oldste van t gezin. Hai het vaaier zusters en ain bruier. Doarnoast haar e nog vief bruiers dij ondertied overleden binnen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: I didn’t give up and kept fighting until the end, but in the end it wasn’t enough and I lost.",
     [
      "k Gaf nait op en vocht deur tot t ende, mor op t leste was t nait genog en verloor ik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A listener follows a difficult recollection",
   "lines": [
    [
     "A",
     "Goa wieder mit dien verhoal.",
     "Go ahead with your story."
    ],
    [
     "B",
     "k Gaf nait op en vocht deur tot t ende, mor op t leste was t nait genog en verloor ik.",
     "I didn’t give up and kept fighting until the end, but in the end it wasn’t enough and I lost."
    ],
    [
     "A",
     "Hou vuilt t om alles te verlaizen?",
     "How does it feel to lose everything?"
    ],
    [
     "B",
     "In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was.",
     "At first, I was embarrassed that I had asked such a question, but later I was glad, because the answer made me feel that I had become wiser."
    ],
    [
     "A",
     "Dat was t juuste ding om te doun.",
     "That was the right thing to do."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ]
   ],
   "qs": [
    {
     "q": "What changed the narrator’s response to having asked a question?",
     "a": [
      "The answer made the narrator feel wiser."
     ]
    }
   ]
  },
  "text": {
   "title": "A recollection and a changed judgement",
   "kind": "Story",
   "paras": [
    [
     "k Gaf nait op en vocht deur tot t ende, mor op t leste was t nait genog en verloor ik. t Was aarg muilek.",
     "I didn’t give up and kept fighting until the end, but in the end it wasn’t enough and I lost. It was very difficult."
    ],
    [
     "Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol. In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was.",
     "I went to the woman myself and told her about it, and she said that she also wanted to tell her daughter. At first, I was embarrassed that I had asked such a question, but later I was glad, because the answer made me feel that I had become wiser."
    ],
    [
     "Dat was t juuste ding om te doun. k Hoop dat dit nije joar mie elke dag beter in stoat stelt om piene te verdroagen, en mien mitmìnsk te begriepen en te vergeven.",
     "That was the right thing to do. I hope this new year makes me more capable every day of enduring pain, and understanding and forgiving my fellow man."
    ]
   ],
   "qs": [
    {
     "q": "What does the story leave unspecified about the conversation with the woman?",
     "a": [
      "The exact content passed on to her."
     ]
    },
    {
     "q": "How does the final paragraph move beyond the past events?",
     "a": [
      "It gives an evaluation and a hope for greater understanding and forgiveness."
     ]
    },
    {
     "q": "Does the narrator’s persistence guarantee success?",
     "a": [
      "No. The narrator says they lost."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word reflective Gronings account using the attested narrative material. Move from an unsuccessful effort to a conversation, then to a changed judgement. Maintain the reference chain and close with a reflective evaluation. Use the model as a source-grounded structure, not as evidence of an event in your own life.",
   "sub": "Link the initial and later reactions, distinguish the woman from her daughter, and preserve what the source leaves unspecified.",
   "use": [
    "in eerste instantie",
    "loater",
    "antwoord"
   ],
   "model": [
    "k Gaf nait op en vocht deur tot t ende, mor op t leste was t nait genog en verloor ik. Ik bin zulf bie dij vraauw west en heb heur dat zegd, en zai zee dat ze t heur dochter ook zeggen wol. In eerste instantie schoamde ik mie dat k zo n vroag steld haar, mor loater was k bliede, want deur t antwoord kreeg k t gevuil dat k wiezer worden was. Dat was t juuste ding om te doun.",
    "The model links a setback, a reporting chain and a changed evaluation without inventing the reported content."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Understatement, idiom and ironic expectations",
  "goal": "Interpret a fixed expression or ironic turn without translating only its surface words.",
  "can": [
   "Interpret Dizze pizza kon minder. using its attested positive meaning.",
   "Explain the figurative reading of stekt heur kop in t zaand.",
   "Locate the reversal of expectation in the time-travel and SETI passages."
  ],
  "words": [
   [
    "kon minder",
    "is delicious in this expression",
    "phrase"
   ],
   [
    "stekt heur kop in t zaand",
    "is burying her head in the sand",
    "phrase"
   ],
   [
    "lust",
    "feast or delight",
    "n"
   ],
   [
    "hoast",
    "almost",
    "adv"
   ],
   [
    "tempo",
    "rate",
    "n"
   ],
   [
    "sekonde per sekonde",
    "second per second",
    "phrase"
   ],
   [
    "groaden",
    "degrees",
    "n"
   ],
   [
    "t-shirt",
    "T-shirt",
    "n"
   ],
   [
    "boeten",
    "outside",
    "adv"
   ],
   [
    "grappen",
    "jokes",
    "n"
   ]
  ],
  "grammar": {
   "title": "Meaning beyond literal word matching",
   "summary": "Dizze pizza kon minder. is attested with the meaning “This pizza is delicious.”",
   "body": [
    "The supplied meaning of **Dizze pizza kon minder.** is positive praise. Treat **kon minder** as part of this attested understated assessment; a word-for-word reading that turns it into a complaint would miss the intended meaning. This single example does not establish that every phrase containing **minder** is praise.",
    "The image in **Ze stekt heur kop in t zaand.** corresponds to “burying her head in the sand”. Learn **stekt heur kop in t zaand** as a fixed figurative expression for avoidance in an appropriate context. Likewise, **t Is n lust veur de ogen.** praises visual appeal through the image of a feast for the eyes.",
    "The apparent marvel in **Wie kinnen deur tied raaizen. En wie dudden dat mit n hoast nait te gleuven tempo van ain sekonde per sekonde.** becomes ordinary when the rate is revealed. In **De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!**, the reason clause supplies the provocative joke. Identify the expectation and its reversal rather than treating either passage as a straightforward scientific report."
   ],
   "ex": [
    [
     "Dizze pizza kon minder.",
     "This pizza is delicious."
    ],
    [
     "Ze stekt heur kop in t zaand.",
     "She is burying her head in the sand."
    ],
    [
     "t Is n lust veur de ogen.",
     "It is a feast for the eyes."
    ],
    [
     "Wie kinnen deur tied raaizen. En wie dudden dat mit n hoast nait te gleuven tempo van ain sekonde per sekonde.",
     "We can travel through time. And we do it with an incredible rate of one second per second."
    ],
    [
     "De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!",
     "The people at SETI are looking for intelligent life in the universe because they haven't found it here on Earth!"
    ],
    [
     "t Is mor tien groaden, en hai lopt in n t-shirt boeten. k Krieg t al kold as k noar hom kiek.",
     "It's just ten degrees, and he is walking around outside in a T-shirt. I get cold from just looking at him."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: This pizza is delicious.",
     [
      "Dizze pizza kon minder."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: She is burying her head in the sand.",
     [
      "Ze stekt heur kop in t zaand."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: It is a feast for the eyes.",
     [
      "t Is n lust veur de ogen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: We can travel through time. And we do it with an incredible rate of one second per second.",
     [
      "Wie kinnen deur tied raaizen. En wie dudden dat mit n hoast nait te gleuven tempo van ain sekonde per sekonde."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: The people at SETI are looking for intelligent life in the universe because they haven't found it here on Earth!",
     [
      "De luu bie SETI zuiken noar intelligent levent in t universum omreden dat ze dat hier op de eerde nait vonden hebben!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A joke about an extraordinary ability",
   "lines": [
    [
     "A",
     "Wie kinnen deur tied raaizen. En wie dudden dat mit n hoast nait te gleuven tempo van ain sekonde per sekonde.",
     "We can travel through time. And we do it with an incredible rate of one second per second."
    ],
    [
     "B",
     "Mor dat is ja absörd.",
     "But that's absurd though."
    ],
    [
     "A",
     "Kinst t leuven?",
     "Can you believe it?"
    ],
    [
     "B",
     "Dat kin toch nait.",
     "Surely that's not possible."
    ],
    [
     "A",
     "Doe begripst mien grappen nooit.",
     "You never get my jokes."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ]
   ],
   "qs": [
    {
     "q": "Why is the supposedly incredible travel rate unremarkable?",
     "a": [
      "It is only one second per second, the ordinary passage of time."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Professional register and precise scope",
  "goal": "Interpret formal restrictions and professional definitions while contrasting conversational requests.",
  "can": [
   "Identify the scope of Der mag niks ... zunder schriftelke toustemmen.",
   "Contrast the formal restriction with Lain mie asjeblieft dien mes.",
   "Parse a professional definition using wèl zien vak t is."
  ],
  "words": [
   [
    "schriftelke toustemmen",
    "written permission",
    "phrase"
   ],
   [
    "overnomen worden",
    "be reproduced",
    "phrase"
   ],
   [
    "schriefster",
    "female author",
    "n"
   ],
   [
    "schriever",
    "male author",
    "n"
   ],
   [
    "zunder",
    "without",
    "prep"
   ],
   [
    "liefwacht",
    "bodyguard",
    "n"
   ],
   [
    "vak",
    "profession",
    "n"
   ],
   [
    "beschaarmen",
    "protect",
    "v"
   ],
   [
    "onovergankelke",
    "intransitive",
    "adj"
   ],
   [
    "overgankelke",
    "transitive",
    "adj"
   ],
   [
    "liedend veurwaarp",
    "object in grammar",
    "phrase"
   ],
   [
    "kondietsie",
    "requirement",
    "n"
   ]
  ],
  "grammar": {
   "title": "Formal precision: scope, conditions and definitions",
   "summary": "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever. prohibits reproduction without written permission.",
   "body": [
    "The restriction in **Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever.** covers material from the booklet, any manner of reproduction, and the absence of written permission. **zunder schriftelke toustemmen** is essential to its scope: omitting it would change the restriction. The text names both **schriefster** and **schriever**.",
    "Compare that impersonal, precisely delimited notice with the everyday request **Lain mie asjeblieft dien mes.**. The request names a recipient and an object and includes an explicit please; the notice formulates a general restriction. This is an attested contrast between professional written register and conversational request wording, not evidence that polite speech must use the longer construction.",
    "The definition **n Liefwacht is n mìnsk wèl zien vak t is, t lief, en dus t levent van n aander mìnsk te beschaarmen.** defines a person through professional responsibility. **en dus** makes the relation between protecting the body and protecting life explicit. In **Bie waarkwoorden binnen der onovergankelke waarkwoorden dij gain liedend veurwaarp hebben kinnen, en overgankelke waarkwoorden dij wel n liedend veurwaarp hebben kinnen.**, parallel clauses contrast two technical categories through **gain** and **wel**."
   ],
   "ex": [
    [
     "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever.",
     "Nothing from this booklet may be reproduced in any form without written permission from the author."
    ],
    [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ],
    [
     "n Liefwacht is n mìnsk wèl zien vak t is, t lief, en dus t levent van n aander mìnsk te beschaarmen.",
     "A bodyguard is a person whose job it is to guard the body, and therefore the life, of another person."
    ],
    [
     "Bie waarkwoorden binnen der onovergankelke waarkwoorden dij gain liedend veurwaarp hebben kinnen, en overgankelke waarkwoorden dij wel n liedend veurwaarp hebben kinnen.",
     "With verbs there are intransitive verbs that don't take an object, and transitive verbs that do take an object."
    ],
    [
     "Je mouten nait vergeten dat, om wat van ain cultuur over te droagen noar n aander, de eerste kondietsie is woorden te bruken dij begrepen worden zellen.",
     "One must not forget that in order to convey something from one culture to another, the first requirement is using words that will be understood."
    ]
   ],
   "drills": [
    [
     "Translate into Gronings, using the wording taught here: Nothing from this booklet may be reproduced in any form without written permission from the author.",
     [
      "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: Please lend me your knife.",
     [
      "Lain mie asjeblieft dien mes."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: A bodyguard is a person whose job it is to guard the body, and therefore the life, of another person.",
     [
      "n Liefwacht is n mìnsk wèl zien vak t is, t lief, en dus t levent van n aander mìnsk te beschaarmen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: With verbs there are intransitive verbs that don't take an object, and transitive verbs that do take an object.",
     [
      "Bie waarkwoorden binnen der onovergankelke waarkwoorden dij gain liedend veurwaarp hebben kinnen, en overgankelke waarkwoorden dij wel n liedend veurwaarp hebben kinnen."
     ]
    ],
    [
     "Translate into Gronings, using the wording taught here: One must not forget that in order to convey something from one culture to another, the first requirement is using words that will be understood.",
     [
      "Je mouten nait vergeten dat, om wat van ain cultuur over te droagen noar n aander, de eerste kondietsie is woorden te bruken dij begrepen worden zellen."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Checking permission before adapting a booklet",
   "lines": [
    [
     "A",
     "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever.",
     "Nothing from this booklet may be reproduced in any form without written permission from the author."
    ],
    [
     "B",
     "Wat kin k doun?",
     "What can I do?"
    ],
    [
     "A",
     "Je mouten nait vergeten dat, om wat van ain cultuur over te droagen noar n aander, de eerste kondietsie is woorden te bruken dij begrepen worden zellen.",
     "One must not forget that in order to convey something from one culture to another, the first requirement is using words that will be understood."
    ],
    [
     "B",
     "Joa, dat denk ik ook.",
     "Yes, I think so, too."
    ],
    [
     "A",
     "Ie binnen gedailtelk verantwoordelk.",
     "You are partially responsible."
    ],
    [
     "B",
     "Gain probleem.",
     "No problem."
    ]
   ],
   "qs": [
    {
     "q": "What permission does the notice require for reproduction?",
     "a": [
      "Written permission from the author."
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "In an everyday conversation you need to borrow something small from an acquaintance. Make the conversational request, naming the object and the person.",
    "criteria": [
     "Explicit politeness word asjeblieft",
     "Names recipient (me) and object"
    ],
    "model": [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ],
    "evidence": [
     "Lain mie asjeblieft dien mes.",
     "Please lend me your knife."
    ]
   },
   {
    "prompt": "You are writing the copyright notice for a booklet. State a precisely delimited restriction on reproducing its contents.",
    "criteria": [
     "Impersonal wording covering any manner of reproduction",
     "Includes the condition of absent written permission (zunder schriftelke toustemmen)"
    ],
    "model": [
     "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever.",
     "Nothing from this booklet may be reproduced in any form without written permission from the author."
    ],
    "evidence": [
     "Der mag niks oet dit boukje overnomen worden, op wat veur menaaier din ook, zunder schriftelke toustemmen van de schriefster of schriever.",
     "Nothing from this booklet may be reproduced in any form without written permission from the author."
    ]
   }
  ]
 }
]);
