import { advBlock } from './_adv.js';

// Luganda B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_LG = advBlock('lg', 24, [
 {
  "level": "A1",
  "title": "Olina obudde? Asking simple questions",
  "goal": "Ask simple yes/no questions and questions with where, how, what and how much in Luganda.",
  "can": [
   "I can ask a yes/no question such as Oli mwetegefu? or Osobola okunyamba?",
   "I can ask where, how and how much with Oli wa?, Owulira otya? and Saawa mmeka?"
  ],
  "words": [
   [
    "olina",
    "you have",
    "v"
   ],
   [
    "osobola",
    "you can",
    "v"
   ],
   [
    "okakasa",
    "you are sure",
    "v"
   ],
   [
    "mwetegefu",
    "ready",
    "adj"
   ],
   [
    "kituufu",
    "correct, right",
    "adj"
   ],
   [
    "kino",
    "this (thing)",
    "particle"
   ],
   [
    "saawa",
    "hour; clock; time of day",
    "n"
   ],
   [
    "emyaka",
    "years",
    "n"
   ],
   [
    "owulira",
    "you feel",
    "v"
   ],
   [
    "otya",
    "how",
    "adv"
   ],
   [
    "okunyamba",
    "to help me",
    "v"
   ],
   [
    "okufumba",
    "to cook",
    "v"
   ]
  ],
  "grammar": {
   "title": "Asking yes/no and question-word questions",
   "summary": "A yes/no question has the same words as a statement: Oli mwetegefu? means Are you ready?",
   "body": [
    "**Yes/no questions** use no special question word. Compare the statement **Olina mmotoka.** (You have a car.) with the question **Olina obudde?** (Are you free?): in writing, the only signal of the question is the question mark.",
    "The verb starts with **o-** when you speak to one person, as you already know from the present: **Osobola okunyamba?** (Can you help me?), **Osaba?** (Do you pray?). You may add the pronoun **gwe** (you) in front for emphasis: **Gwe okakasa?** (Are you sure?).",
    "**Question words come after the verb**, not at the start of the sentence (WALS lists Luganda as having no sentence-initial question phrase). Look at **Oli wa?** (Where are you?, literally you-are where), **Owulira otya?** (How do you feel?) and **Ekyo kiki?** (What is that?).",
    "To ask **how much** or **how many**, put the question word after the noun: **Saawa mmeka?** (What time is it?, literally hour how-many) and **Olina emyaka emeka?** (How old are you?, literally you-have years how-many). Notice the form **emeka** after **emyaka**; learn it with that noun as a set phrase.",
    "To check whether something is right, use **kituufu** (correct): **Kino kituufu?** (Is this correct?) and the answer **Ekyo kituufu.** (That's right.)"
   ],
   "ex": [
    [
     "Oli mwetegefu?",
     "Are you ready?"
    ],
    [
     "Osobola okunyamba?",
     "Can you help me?"
    ],
    [
     "Gwe okakasa?",
     "Are you sure?"
    ],
    [
     "Oli wa?",
     "Where are you?"
    ],
    [
     "Olina emyaka emeka?",
     "How old are you?"
    ],
    [
     "Kino kituufu?",
     "Is this correct?"
    ]
   ],
   "drills": [
    [
     "Ask in Luganda: Can you cook?",
     [
      "Osobola okufumba?"
     ]
    ],
    [
     "Ask a friend in Luganda: Are you free?",
     [
      "Olina obudde?"
     ]
    ],
    [
     "Ask in Luganda: What time is it?",
     [
      "Saawa mmeka?"
     ]
    ],
    [
     "Ask in Luganda: How do you feel?",
     [
      "Owulira otya?"
     ]
    ],
    [
     "Ask in Luganda: Where are you?",
     [
      "Oli wa?"
     ]
    ],
    [
     "Ask in Luganda: Is this correct?",
     [
      "Kino kituufu?"
     ]
    ]
   ],
   "mistake": [
    "Wa oli?",
    "Oli wa?",
    "The question word wa (where) comes after the verb oli, not at the start of the question."
   ]
  },
  "dialogue": {
   "title": "Can you help me?",
   "lines": [
    [
     "A",
     "Gyebale ko!",
     "Hello!"
    ],
    [
     "B",
     "Gyebale ko! Olina obudde?",
     "Hello! Are you free?"
    ],
    [
     "A",
     "Yee. Ki ekibaddewo?",
     "Yes. What happened?"
    ],
    [
     "B",
     "Osobola okunyamba? Njagala okufumba.",
     "Can you help me? I want to cook."
    ],
    [
     "A",
     "Saawa mmeka?",
     "What time is it?"
    ],
    [
     "B",
     "Kati. Oli mwetegefu?",
     "Now. Are you ready?"
    ],
    [
     "A",
     "Yee, tugende!",
     "Yes, let's go!"
    ]
   ],
   "qs": [
    {
     "q": "What does B want to do?",
     "a": [
      "cook",
      "to cook"
     ]
    },
    {
     "q": "When does B want help?",
     "a": [
      "now",
      "right now"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend in Luganda. Greet them and ask four or five simple questions: how they feel, where they are, whether they are free, whether they can help you and whether they are ready.",
   "sub": "A greeting, then yes/no questions with o- verbs (Olina…?, Osobola…?) and questions with the question word after the verb (Oli wa?, Owulira otya?).",
   "use": [
    "olina",
    "osobola",
    "owulira"
   ],
   "model": [
    "Gyebale ko! Owulira otya? Oli wa? Olina obudde? Osobola okunyamba? Oli mwetegefu? Tugende kati.",
    "The model mixes yes/no questions with questions whose question word follows the verb."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tom mugezi: describing people",
  "goal": "Describe people's character, jobs and appearance with short Luganda sentences.",
  "can": [
   "I can describe someone with a mu- word: Tom mugezi, Tom mukozi.",
   "I can describe a whole group with Bo bantu balungi and say what I am not with Siri musawo."
  ],
  "words": [
   [
    "mugezi",
    "smart, wise",
    "adj"
   ],
   [
    "munafu",
    "lazy",
    "adj"
   ],
   [
    "mukozi",
    "hard-working",
    "adj"
   ],
   [
    "mugabi",
    "generous",
    "adj"
   ],
   [
    "musonyiwavu",
    "shy",
    "adj"
   ],
   [
    "asanyusa",
    "he/she is funny",
    "v"
   ],
   [
    "aboowa",
    "he/she is boring",
    "v"
   ],
   [
    "mulimi",
    "a farmer",
    "n"
   ],
   [
    "mufumbi",
    "a cook",
    "n"
   ],
   [
    "muyizi",
    "a student",
    "n"
   ],
   [
    "mumpi",
    "short",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing people with mu- words",
   "summary": "Put the describing word straight after the name: Tom mugezi means Tom is smart.",
   "body": [
    "To describe a person, put the describing word directly after the name. There is no separate word for **is**: **Tom mugezi.** (Tom is smart.), **Tom munafu.** (Tom is lazy.), **Tom mukozi.** (Tom is hard-working.).",
    "The same pattern names a job or role: **Tom mulimi.** (Tom is a farmer.), **Tom muyizi.** (Tom is a student.). Compare **Omuyizi ayiga.** (The student is learning.): as the subject, the noun has the initial vowel **o-** (**omuyizi**), but after **Tom** in the describing pattern it appears as **muyizi**.",
    "When the person is a noun, the describing word still follows it: **Omukazi mumpi.** (The woman is short.). Luganda puts adjectives after the noun.",
    "Some qualities are expressed with a verb instead, using the **a-** (he/she) prefix you already know: **Tom asanyusa.** (Tom is funny.), **Tom aboowa.** (Tom is boring.).",
    "For several people, the plural uses **ba-**: **Bo bantu balungi.** (They are nice people.) and **Bo bantu babi.** (They are bad people.). To say what you are not, use **siri**: **Siri musawo.** (I'm not a doctor.)."
   ],
   "ex": [
    [
     "Tom mugezi.",
     "Tom is smart."
    ],
    [
     "Omukazi mumpi.",
     "The woman is short."
    ],
    [
     "Omuyizi ayiga.",
     "The student is learning."
    ],
    [
     "Tom asanyusa.",
     "Tom is funny."
    ],
    [
     "Bo bantu balungi.",
     "They are nice people."
    ],
    [
     "Siri musawo.",
     "I'm not a doctor."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Tom is generous.",
     [
      "Tom mugabi."
     ]
    ],
    [
     "Say in Luganda: Tom is lazy.",
     [
      "Tom munafu."
     ]
    ],
    [
     "Say in Luganda: Tom is shy.",
     [
      "Tom musonyiwavu."
     ]
    ],
    [
     "Say in Luganda (use a verb): Tom is boring.",
     [
      "Tom aboowa."
     ]
    ],
    [
     "Say in Luganda: They are nice people.",
     [
      "Bo bantu balungi."
     ]
    ],
    [
     "Say in Luganda: I'm not a singer.",
     [
      "Siri muyimbi."
     ]
    ]
   ],
   "mistake": [
    "Tom omugezi.",
    "Tom mugezi.",
    "To say that Tom is smart, the describing word follows the name directly, without the initial vowel o-."
   ]
  },
  "dialogue": {
   "title": "Your friend Tom",
   "lines": [
    [
     "A",
     "Mukwano gwo ali wano.",
     "Your friend is here."
    ],
    [
     "B",
     "Tom? Tom mukozi.",
     "Tom? Tom is hard-working."
    ],
    [
     "A",
     "Tom mulimi?",
     "Is Tom a farmer?"
    ],
    [
     "B",
     "Tom muyizi. Tom mugezi.",
     "Tom is a student. Tom is smart."
    ],
    [
     "A",
     "Tom asanyusa?",
     "Is Tom funny?"
    ],
    [
     "B",
     "Tom musonyiwavu, naye Tom mugabi.",
     "Tom is shy, but Tom is generous."
    ],
    [
     "A",
     "Bo bantu balungi.",
     "They are nice people."
    ]
   ],
   "qs": [
    {
     "q": "Is Tom a farmer or a student?",
     "a": [
      "a student",
      "student"
     ]
    },
    {
     "q": "What is Tom like besides shy?",
     "a": [
      "generous",
      "smart",
      "hard-working"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom ne Mary",
   "kind": "Story",
   "paras": [
    [
     "Tom mulimi. Tom mukozi nnyo. Tom alya ennyama era anywa amazzi.",
     "Tom is a farmer. Tom is very hard-working. Tom eats meat and drinks water."
    ],
    [
     "Mary mukazi. Mary mufumbi. Mary asanyusa nnyo.",
     "Mary is a woman. Mary is a cook. Mary is very funny."
    ],
    [
     "Bo bantu balungi. Tom mugabi, naye Tom musonyiwavu. Tom tayagala kuzina.",
     "They are nice people. Tom is generous, but Tom is shy. Tom doesn't like dancing."
    ]
   ],
   "qs": [
    {
     "q": "What is Tom's job?",
     "a": [
      "a farmer",
      "farmer"
     ]
    },
    {
     "q": "Who is a cook?",
     "a": [
      "Mary"
     ]
    },
    {
     "q": "What does Tom not like?",
     "a": [
      "dancing",
      "to dance"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description of a friend in Luganda. Say who the friend is, what they do and what they are like: two good qualities and one weakness.",
   "sub": "Name-plus-describing-word sentences (Tom muyizi, Tom mugezi), a contrast with naye, and a closing sentence about the group with Bo bantu balungi.",
   "use": [
    "muyizi",
    "mugezi",
    "mugabi"
   ],
   "model": [
    "Mukwano gwange ye Tom. Tom muyizi. Tom mugezi. Tom mukozi nnyo. Tom mugabi, naye Tom musonyiwavu. Bo bantu balungi.",
    "The model uses the describing pattern without a word for is and contrasts two qualities with naye."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Yagambye nti: reporting what people say and think",
  "goal": "Report your own opinions and what other people said with ndowooza nti and yagambye nti.",
  "can": [
   "I can give an opinion with Ndowooza nti … and reject one with Sirowooza nti ….",
   "I can report what someone said with yagambye nti … and what someone told me with yambuulidde."
  ],
  "words": [
   [
    "ndowooza",
    "I think",
    "v"
   ],
   [
    "nti",
    "that (introducing what is said or thought)",
    "conj"
   ],
   [
    "yagambye",
    "he/she said",
    "v"
   ],
   [
    "bagambye",
    "they said",
    "v"
   ],
   [
    "yambuulidde",
    "he/she told me",
    "v"
   ],
   [
    "sirowooza",
    "I don't think",
    "v"
   ],
   [
    "mukyamu",
    "wrong",
    "adj"
   ],
   [
    "kabanje",
    "accident (after ku)",
    "n"
   ],
   [
    "lwangu",
    "easy (of a language)",
    "adj"
   ],
   [
    "luzibu",
    "difficult (of a language)",
    "adj"
   ],
   [
    "omuvuzi",
    "driver",
    "n"
   ],
   [
    "okusinziira",
    "according (to)",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought with nti",
   "summary": "Ndowooza nti oli mukyamu means I think (that) you are wrong.",
   "body": [
    "To give an opinion, start with **ndowooza** (I think) and introduce the thought with **nti** (that): **Ndowooza nti oli mukyamu.** (I think you are wrong.), **Ndowooza nti Oluswayiri lwangu.** (I think that Swahili is easy.).",
    "**nti** can also be left out: **Ndowooza Oluganda lwe lulimi olusinga.** (I think that Luganda is the best language.). The negative form is **sirowooza**, with the negative **si-** you learned earlier: **Sirowooza nti kituufu.** (I don't think that this is correct.). On its own, **Sirowooza.** means I don't think so.",
    "To report what someone said, use **-gamba** (say) followed by **nti**. In news reports the recent past form **yagambye** (he/she said) is common: **Poliisi yagambye nti omufu yabadeewo okumala olunaku lulamba.** (Police said that the body appeared to have been there for about a day.). With a plural subject it is **bagambye** (they said): **Banasanyansi bagambye nti …** (Scientists say that …).",
    "To say who told you, the verb **-buulira** (tell) carries **-m-** for me: **Yambuulidde ku kabanje.** (He told me about the accident.). The topic is introduced with **ku** (about).",
    "To give a source, use **okusinziira ku** (according to): **Okusinziira ku alipoota, …** (According to reports, …)."
   ],
   "ex": [
    [
     "Ndowooza nti oli mukyamu.",
     "I think you are wrong."
    ],
    [
     "Ndowooza Oluganda lwe lulimi olusinga.",
     "I think that Luganda is the best language."
    ],
    [
     "Sirowooza nti kituufu.",
     "I don't think that this is correct."
    ],
    [
     "Poliisi yagambye nti omufu yabadeewo okumala olunaku lulamba.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Banasanyansi bagambye nti okubwatuka okwavude mukutomeregana kwabade kwamanyi nyoo.",
     "Scientists say the explosion caused by the collision was massive."
    ],
    [
     "Yambuulidde ku kabanje.",
     "He told me about the accident."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: I think that Swahili is easy.",
     [
      "Ndowooza nti Oluswayiri lwangu."
     ]
    ],
    [
     "Say in Luganda: I don't think so.",
     [
      "Sirowooza."
     ]
    ],
    [
     "Say in Luganda: I think you are wrong.",
     [
      "Ndowooza nti oli mukyamu."
     ]
    ],
    [
     "Say in Luganda: He told me about the accident.",
     [
      "Yambuulidde ku kabanje."
     ]
    ],
    [
     "Say in Luganda: I don't think that this is correct.",
     [
      "Sirowooza nti kituufu."
     ]
    ],
    [
     "Say in Luganda: I think that French is a really difficult language.",
     [
      "Ndowooza nti Olufaransa lulimi luzibu nnyo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Is French difficult?",
   "lines": [
    [
     "A",
     "Ndowooza nti Olufaransa lulimi luzibu nnyo.",
     "I think that French is a really difficult language."
    ],
    [
     "B",
     "Ndowooza nti oli mukyamu.",
     "I think you are wrong."
    ],
    [
     "A",
     "Lwaki?",
     "Why?"
    ],
    [
     "B",
     "Tom yagambye nti Olufaransa lwangu.",
     "Tom said that French is easy."
    ],
    [
     "A",
     "Tom mulimba nnyo.",
     "Tom lies a lot."
    ],
    [
     "B",
     "Ndowooza Oluganda lwe lulimi olusinga.",
     "I think that Luganda is the best language."
    ],
    [
     "A",
     "Nzikiriza.",
     "I agree."
    ]
   ],
   "qs": [
    {
     "q": "What does A think about French?",
     "a": [
      "it is difficult",
      "difficult",
      "it is very difficult"
     ]
    },
    {
     "q": "What did Tom say?",
     "a": [
      "that French is easy",
      "French is easy"
     ]
    }
   ]
  },
  "text": {
   "title": "Akabenje",
   "kind": "Story",
   "paras": [
    [
     "Tom yambuulidde ku kabanje. Yagambye nti omuvuzi teyalumizidwa.",
     "Tom told me about the accident. He said that the driver was not injured."
    ],
    [
     "Okusinziira ku poliisi, omuvuzi yali mu bwangu.",
     "According to the police, the driver was in a hurry."
    ],
    [
     "Ndowooza nti omuvuzi yali mukyamu. Naye Tom yagambye nti tewali buzibu.",
     "I think that the driver was wrong. But Tom said that there is no problem."
    ]
   ],
   "qs": [
    {
     "q": "Who told the writer about the accident?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "Was the driver injured?",
     "a": [
      "no",
      "he was not injured"
     ]
    },
    {
     "q": "According to the police, what was the driver?",
     "a": [
      "in a hurry"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nga amaze okunaaba: narrating events in sequence",
  "goal": "Tell what happened in order with nga -maze oku- (after), bwe- (when) and oluvannyuma (afterwards).",
  "can": [
   "I can say that one action followed another with nga amaze / nga tumaze.",
   "I can set the scene with bwe- (when) and close a story with oluvannyuma (afterwards)."
  ],
  "words": [
   [
    "amaze",
    "he/she having finished",
    "v"
   ],
   [
    "tumaze",
    "we having finished",
    "v"
   ],
   [
    "okunaaba",
    "to bathe",
    "v"
   ],
   [
    "ekyemisana",
    "lunch",
    "n"
   ],
   [
    "oluvannyuma",
    "afterwards, after",
    "adv"
   ],
   [
    "bweyatuuse",
    "when he/she arrived",
    "v"
   ],
   [
    "yalidde",
    "he/she ate",
    "v"
   ],
   [
    "yafunye",
    "he/she found, got",
    "v"
   ],
   [
    "tujja",
    "we will",
    "v"
   ],
   [
    "tezinnabaawo",
    "(they) did not yet exist",
    "v"
   ],
   [
    "kikeerezi",
    "late",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: after, when, before",
   "summary": "Yalidde emmere nga amaze okunaaba means He ate the food after taking a bath.",
   "body": [
    "To say that one thing happened **after** another, use **nga** + **-maze** (having finished) + an **oku-** verb or a noun. **-maze** takes the subject prefix of the person: **Yalidde emmere nga amaze okunaaba.** (He ate the food after taking a bath.) and **Tujja kugenda nga tumaze ekyemisana.** (We'll go after lunch.).",
    "To set the scene with **when**, attach **bwe-** to the verb: **Omukungu bweyatuuse obusenge nebubuubuuka.** (When the official arrived, the apartment exploded.). The **bwe-** clause comes first and the main event follows.",
    "**oluvannyuma** means afterwards. On its own it can close a sentence: **… naye yafudde akaseera katono oluvannyuma** (… but died shortly afterwards). Followed by **lw'** and a noun it means after something: **oluvanyuma lw’emisinde** (after the race).",
    "To say **before**, the corpus uses **nga** with a **not yet** verb: **Nga Simpsons tezinnabaawo, …** (Before The Simpsons existed, literally when The Simpsons did not yet exist, …).",
    "Simple past events in a narrative use the forms you know: **Yafunye omulimu.** (She found a job.), **Tom yajja kikeerezi.** (Tom came late.)."
   ],
   "ex": [
    [
     "Yalidde emmere nga amaze okunaaba.",
     "He ate the food after taking a bath."
    ],
    [
     "Tujja kugenda nga tumaze ekyemisana.",
     "We'll go after lunch."
    ],
    [
     "Omukungu bweyatuuse obusenge nebubuubuuka.",
     "When the official arrived, the apartment exploded."
    ],
    [
     "Ng’akabenje ka kagwawo, Gibson yatwaliddwa mu dwaliro naye yafudde akaseera katono oluvannyuma.",
     "After the accident occurred, Gibson was taken to a hospital but died shortly afterwards."
    ],
    [
     "Nga Simpsons tezinnabaawo, Simyooni yali akoze ku mizanyo mingi atte mu bifo ebyenjawulo.",
     "Before The Simpsons, Simon had worked on several shows in various positions."
    ],
    [
     "Piquet Jr yagobebwa oluvanyuma lw’emisinde ejja 2009 ejja Hungarian Grand Prix.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: We'll go after lunch.",
     [
      "Tujja kugenda nga tumaze ekyemisana."
     ]
    ],
    [
     "Say in Luganda: He ate the food after taking a bath.",
     [
      "Yalidde emmere nga amaze okunaaba."
     ]
    ],
    [
     "Say in Luganda: He ate the food.",
     [
      "Yalidde emmere."
     ]
    ],
    [
     "Say in Luganda: She found a job.",
     [
      "Yafunye omulimu."
     ]
    ],
    [
     "Say in Luganda: When the official arrived, the apartment exploded.",
     [
      "Omukungu bweyatuuse obusenge nebubuubuuka."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Why was Tom late?",
   "lines": [
    [
     "A",
     "Ki ekibaddewo?",
     "What happened?"
    ],
    [
     "B",
     "Tom yajja kikeerezi.",
     "Tom came late."
    ],
    [
     "A",
     "Lwaki?",
     "Why?"
    ],
    [
     "B",
     "Yalidde emmere nga amaze okunaaba.",
     "He ate the food after taking a bath."
    ],
    [
     "A",
     "Ate oluvannyuma?",
     "And afterwards?"
    ],
    [
     "B",
     "Tom bweyatuuse, yagambye nti, “Nkooye.”",
     "When Tom arrived, he said, “I am tired.”"
    ],
    [
     "A",
     "Tujja kugenda nga tumaze ekyemisana.",
     "We'll go after lunch."
    ],
    [
     "B",
     "Ekyo kituufu.",
     "That's right."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do before he came?",
     "a": [
      "he took a bath and ate",
      "he ate after taking a bath"
     ]
    },
    {
     "q": "When will they go?",
     "a": [
      "after lunch"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kubanga, kulwa, okusobola: reasons and purposes",
  "goal": "Give reasons with kubanga and kulwa, and purposes with an oku- verb or okusobola.",
  "can": [
   "I can give a reason with kubanga + clause or kulwa + noun.",
   "I can express a purpose with okusobola oku- (in order to) and ask Lwaki? (why?)."
  ],
  "words": [
   [
    "kubanga",
    "because",
    "conj"
   ],
   [
    "kulwa",
    "because of",
    "prep"
   ],
   [
    "olw'okuba nti",
    "because (of the fact that)",
    "conj"
   ],
   [
    "okusobola",
    "to be able; in order to",
    "v"
   ],
   [
    "okukakasa",
    "to make sure, to confirm",
    "v"
   ],
   [
    "okufuluma",
    "to get out",
    "v"
   ],
   [
    "lwaki",
    "why",
    "adv"
   ],
   [
    "musanyufu",
    "happy",
    "adj"
   ],
   [
    "nkooye",
    "I am tired",
    "v"
   ],
   [
    "okuwumuula",
    "to rest",
    "v"
   ],
   [
    "neetaga",
    "I need",
    "v"
   ]
  ],
  "grammar": {
   "title": "Giving reasons and purposes",
   "summary": "Neetaga okuwumuula kubanga nkooye: the reason follows kubanga (because).",
   "body": [
    "**kubanga** (because) introduces a full clause with its own verb: **Abantu abasing tebabirowozako nga bisolosolo kubanga birina ebyooya ate bisobola okubuuka.** (Many people don't think of them as dinosaurs because they have feathers and can fly.).",
    "**kulwa** (because of) is followed by a noun, not a clause: **Empiso eya ppuwa eseeyeeya ku mazzi kulwa surface tension.** (The steel needle floats on the water because of surface tension.).",
    "**olw'okuba nti** (because, owing to the fact that) also introduces a clause, often after a feeling: **Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira.** (I am happy that there are people willing to support me.).",
    "A purpose can be expressed by an **oku-** verb straight after the main verb: **Kino kikolebwa okukakasa nti ekifaananyi kibika olutimbe lyonna.** (This is done to ensure that the image covers the whole screen.). **okusobola** + **oku-** verb means in order to be able to: **… nga bagezaako okumenya amadirisa okusobola okufuluma** (… trying to break windows in order to get out).",
    "To ask for a reason, use **Lwaki?** (Why?). In the attested questions it can open the sentence: **Lwaki enkola z’ebyentambula zileeta okwemulugunya bwekutyo …?** (Why do transportation systems cause such complaints …?)."
   ],
   "ex": [
    [
     "Abantu abasing tebabirowozako nga bisolosolo kubanga birina ebyooya ate bisobola okubuuka.",
     "Many people don't think about them as dinosaurs because they have feathers and can fly."
    ],
    [
     "Empiso eya ppuwa eseeyeeya ku mazzi kulwa surface tension.",
     "The steel needle floats on top of the water because of surface tension."
    ],
    [
     "Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira.",
     "I am happy that there are people willing to support me."
    ],
    [
     "Kino kikolebwa okukakasa nti ekifaananyi kibika olutimbe lyonna. Ekyo kiyitibwa “overscan”.",
     "This is done to ensure that the image covers the whole screen. That is called overscan."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: The steel needle floats on the water because of surface tension.",
     [
      "Empiso eya ppuwa eseeyeeya ku mazzi kulwa surface tension."
     ]
    ],
    [
     "Say in Luganda: I am happy that there are people willing to support me.",
     [
      "Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira."
     ]
    ],
    [
     "Say in Luganda: I need to rest.",
     [
      "Neetaga okuwumuula."
     ]
    ],
    [
     "Say in Luganda: I am tired.",
     [
      "Nkooye."
     ]
    ],
    [
     "Say in Luganda: Let's go and eat. I'm starving.",
     [
      "Tugende tulye. Enjala ennuma nnyo."
     ]
    ]
   ],
   "mistake": [
    "Ndi musanyufu kulwa waliwo abantu.",
    "Ndi musanyufu olw'okuba nti waliwo abantu abeetegese okumpagira.",
    "kulwa is followed by a noun; to give a reason that is a whole clause, use olw'okuba nti or kubanga."
   ]
  },
  "dialogue": {
   "title": "I need to rest",
   "lines": [
    [
     "A",
     "Owulira otya?",
     "How do you feel?"
    ],
    [
     "B",
     "Nkooye. Neetaga okuwumuula.",
     "I am tired. I need to rest."
    ],
    [
     "A",
     "Lwaki?",
     "Why?"
    ],
    [
     "B",
     "Kubanga nkola nnyo buli lunaku.",
     "Because I work a lot every day."
    ],
    [
     "A",
     "Tugende tulye. Enjala ennuma nnyo.",
     "Let's go and eat. I'm starving."
    ],
    [
     "B",
     "Bambi, sirina obudde. Njagala okuwumuula okusobola okukola enkya.",
     "Sorry, I don't have time. I want to rest so that I can work tomorrow."
    ],
    [
     "A",
     "Tofaayo. Nja kujja ku balaza.",
     "Don't worry. I'll come on Monday."
    ]
   ],
   "qs": [
    {
     "q": "Why is B tired?",
     "a": [
      "because B works a lot every day",
      "B works a lot"
     ]
    },
    {
     "q": "Why does B want to rest?",
     "a": [
      "to be able to work tomorrow",
      "so B can work tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Buli lunaku, bulijjo: habits, frequency and change",
  "goal": "Describe habits with buli lunaku, bulijjo and -tera oku-, and changes with -kya- (still) and si-kya- (no longer).",
  "can": [
   "I can say how often something happens with buli lunaku, bulijjo and -tera oku-.",
   "I can say that something still happens or no longer happens with bakyetaga and Sikyali."
  ],
  "words": [
   [
    "buli lunaku",
    "every day",
    "phrase"
   ],
   [
    "bulijjo",
    "usually, always",
    "adv"
   ],
   [
    "bitera",
    "they (things) often",
    "v"
   ],
   [
    "nsenya",
    "I brush",
    "v"
   ],
   [
    "amannyo",
    "teeth",
    "n"
   ],
   [
    "osoma",
    "you read",
    "v"
   ],
   [
    "baibuli",
    "the Bible",
    "n"
   ],
   [
    "abeera",
    "he/she is (always)",
    "v"
   ],
   [
    "mwesigwa",
    "faithful, trustworthy",
    "adj"
   ],
   [
    "sikyali",
    "I am no longer",
    "v"
   ],
   [
    "bakyetaga",
    "they still need",
    "v"
   ],
   [
    "azannya",
    "he/she plays",
    "v"
   ]
  ],
  "grammar": {
   "title": "Habits, frequency and still / no longer",
   "summary": "Nsenya amannyo gange buli lunaku means I brush my teeth every day.",
   "body": [
    "The ordinary present already describes a habit. Add **buli lunaku** (every day) at the end to say how often: **Nsenya amannyo gange buli lunaku.** (I brush my teeth every day.), **Osoma baibuli buli lunaku?** (Do you read the Bible every day?).",
    "**bulijjo** (usually, always) can stand near the start of the sentence: **Omuziki bulijjo bagukwata bakozesa ebyuma bi kalimagezi …** (Music is often recorded using sophisticated computers …).",
    "**-tera** + **oku-** verb means to often do something. Its prefix agrees with the subject: **Ebyennyanja bitera okufa …** (Fish often die …) has **bi-** to match **ebyennyanja**.",
    "**-beera** describes a lasting state: **Katonda abeera mwesigwa.** (God is always faithful.).",
    "Change is expressed with **-kya-** (still). **Abantu abasoka … bakyetaga obuyambi bungi** (the original population still need a lot of help) has **ba-kya-etaga**. With the negative **si-** it means no longer: **Sikyali mulwadde.** (I'm not sick anymore.)."
   ],
   "ex": [
    [
     "Nsenya amannyo gange buli lunaku.",
     "I brush my teeth every day."
    ],
    [
     "Osoma baibuli buli lunaku?",
     "Do you read the Bible every day?"
    ],
    [
     "Ebyennyanja bitera okufa kulwa obutwa obungi obujjude mu maazi.",
     "Fish often die because of the high concentrations of the toxin in the waters."
    ],
    [
     "Katonda abeera mwesigwa.",
     "God is always faithful."
    ],
    [
     "Sikyali mulwadde.",
     "I'm not sick anymore."
    ],
    [
     "Tukyabanga ebintu byaffe bingi.",
     "We are still owed many of our things."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: I brush my teeth every day.",
     [
      "Nsenya amannyo gange buli lunaku."
     ]
    ],
    [
     "Ask in Luganda: Do you read the Bible every day?",
     [
      "Osoma baibuli buli lunaku?"
     ]
    ],
    [
     "Say in Luganda: God is always faithful.",
     [
      "Katonda abeera mwesigwa."
     ]
    ],
    [
     "Say in Luganda: I'm not sick anymore.",
     [
      "Sikyali mulwadde."
     ]
    ],
    [
     "Say in Luganda: We are still owed many of our things.",
     [
      "Tukyabanga ebintu byaffe bingi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Every day",
   "lines": [
    [
     "A",
     "Osoma baibuli buli lunaku?",
     "Do you read the Bible every day?"
    ],
    [
     "B",
     "Yee. Ate gwe?",
     "Yes. And you?"
    ],
    [
     "A",
     "Nsoma amawulire buli lunaku.",
     "I read newspapers every day."
    ],
    [
     "B",
     "Sikyali mulwadde. Njagala okuzannya omupiira buli lunaku.",
     "I'm not sick anymore. I want to play football every day."
    ],
    [
     "A",
     "Tom azannya omupiira buli lunaku.",
     "Tom plays football every day."
    ],
    [
     "B",
     "Tom mukozi. Ate nze ndi munafu!",
     "Tom is hard-working. And I am lazy!"
    ]
   ],
   "qs": [
    {
     "q": "What does A read every day?",
     "a": [
      "newspapers",
      "the newspaper"
     ]
    },
    {
     "q": "Why can B play football again?",
     "a": [
      "B is not sick anymore",
      "no longer sick"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write about your daily habits in Luganda. Say what you do every day, what you read, what you like to do and one thing that has changed recently. Write 80 to 100 words.",
   "sub": "Habit sentences with buli lunaku, one sentence with -kya- or si-kya- (still / no longer), and a lasting state with -beera.",
   "use": [
    "buli lunaku",
    "nsenya",
    "amannyo"
   ],
   "model": [
    "Buli lunaku nzuukuka ku makya ne nsaba. Nsenya amannyo gange, ne nnaaba, ne nnywa caayi. Nkolera mu ddwaliro, era njagala nnyo omulimu gwange. Ku ssaawa musanvu ndya ekyemisana ne mikwano gyange. Buli lunaku nsoma amawulire, naye ku Ssande nsoma ebitabo. Akawungeezi nfumba emmere ne ndya n'abaana bange. Njagala okuzannya omupiira n'okuwuliriza ennyimba. Omwezi oguwedde nnali mulwadde, nga sisobola kuzannya. Kati sikyali mulwadde, era mpulira bulungi. Nkyayiga Olungereza, era buli lunaku mpandiika ebigambo ebipya bitaano. Ekiro nneebaka ku ssaawa nnya. Bulijjo mbeera musanyufu, kubanga abaana bange bali bulungi.",
    "The model repeats the habit frame buli lunaku, marks a change with sikyali and something still going on with nkyayiga, and closes with a lasting state (mbeera musanyufu)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Ayinza, oba osanga: deduction and speculation",
  "goal": "Speculate about what may be true with -yinza oku- (may, might) and oba osanga (perhaps).",
  "can": [
   "I can say what someone may do with ayinza / bayinza / oyinza + oku-.",
   "I can hedge a judgement with oba osanga and describe appearances with balabika."
  ],
  "words": [
   [
    "ayinza",
    "he/she may, might",
    "v"
   ],
   [
    "bayinza",
    "they may, might",
    "v"
   ],
   [
    "oyinza",
    "you may, might",
    "v"
   ],
   [
    "kiyinza",
    "it may, might",
    "v"
   ],
   [
    "oba osanga",
    "perhaps",
    "phrase"
   ],
   [
    "balabika",
    "they seem",
    "v"
   ],
   [
    "abalwadde",
    "patients, sick people",
    "n"
   ],
   [
    "okusalawo",
    "to decide, choose",
    "v"
   ],
   [
    "ekyebbeyi",
    "expensive (thing)",
    "adj"
   ],
   [
    "okulowooza",
    "to think",
    "v"
   ],
   [
    "simanyi",
    "I don't know",
    "v"
   ]
  ],
  "grammar": {
   "title": "May, might and perhaps",
   "summary": "Ayinza okuba mulwadde means He may be sick.",
   "body": [
    "**-yinza** + an **oku-** verb expresses possibility (may, might). Like any verb it carries the subject prefix: **Ma ayinza okudduka** (Ma might flee) in **Hsieh yategeza mukulonda nti Ma ayinza okudduka mu ggwanga mu kaseera kakasambattuko.**, and **Abafumbo bano bayinza okusalawo …** (These couples may choose …).",
    "With **o-** it speaks to you about what could happen: **Oyinza okwesanga nga okozesebwa …** (You could find yourself being used …). With a thing as subject the prefix is **ki-**: **… ekyokusalawo kino kiyinza okuba ekyebbeyi …** (… this option might be more expensive …).",
    "**oba osanga** (perhaps) marks a whole statement as a guess. It can stand after the subject or open the sentence: **Safari oba osanga kye kyobulambuzi ekikyasinze mu Africa …** and **Oba osanga engeri eyokulambula ekyasinze okumanyika …**.",
    "**-labika** (seem) presents a deduction from appearances, with a personal prefix: **Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza …** (Some patients seem to have caught the bug in the hospital, as Dr Moll thinks …)."
   ],
   "ex": [
    [
     "Hsieh yategeza mukulonda nti Ma ayinza okudduka mu ggwanga mu kaseera kakasambattuko.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ],
    [
     "Abafumbo bano bayinza okusalawo okola pulani y’okutwalamu omwana ono.",
     "These couples may choose to make an adoption plan for their baby."
    ],
    [
     "Oyinza okwesanga nga okozesebwa nga omusituzi w'enjaga nga totegedde, ekiyinza okusula mu mitawaana egy'amaanyi.",
     "You could find yourself being used as a drug carrier without your knowledge, which will land you in a great deal of trouble."
    ],
    [
     "Waliwo omuwendo gwosasula olwokuba nabasabaze abasuka mu babiri, kati ekyokusalawo kino kiyinza okuba ekyebbeyi okusinga bwekyetagiisa.",
     "There is a surcharge for having more than 2 passengers, so this option might be more expensive than necessary."
    ],
    [
     "Safari oba osanga kye kyobulambuzi ekikyasinze mu Africa era kye kinyuvu eri abalambuzi abasinga.",
     "Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors."
    ],
    [
     "Abalwadde abamu balabika bafunye ekiwuka mu ddwaliro, omusawo Moll bwalowooza, ate nga ekitono babiri baali bakola mu ddwaliro.",
     "Some patients might have contracted the bug in the hospital, Dr. Moll thinks, and at least two were hospital health workers."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: These couples may choose to make an adoption plan for their baby.",
     [
      "Abafumbo bano bayinza okusalawo okola pulani y’okutwalamu omwana ono."
     ]
    ],
    [
     "Say in Luganda: Safaris are perhaps the greatest tourism draw in Africa and the highlight for many visitors.",
     [
      "Safari oba osanga kye kyobulambuzi ekikyasinze mu Africa era kye kinyuvu eri abalambuzi abasinga."
     ]
    ],
    [
     "Say in Luganda: Hsieh implied during the election that Ma might flee the country during a time of crisis.",
     [
      "Hsieh yategeza mukulonda nti Ma ayinza okudduka mu ggwanga mu kaseera kakasambattuko."
     ]
    ],
    [
     "Say in Luganda: You could find yourself being used as a drug carrier without your knowledge, which could land you in great trouble.",
     [
      "Oyinza okwesanga nga okozesebwa nga omusituzi w'enjaga nga totegedde, ekiyinza okusula mu mitawaana egy'amaanyi."
     ]
    ],
    [
     "Say in Luganda: Perhaps the most common type of tourism is what most people associate with travelling: recreation tourism.",
     [
      "Oba osanga engeri eyokulambula ekyasinze okumanyika yeyo abantu abasing gyebakwasaganya nokutambula: okulambula kwokutonda."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Where is Tom?",
   "lines": [
    [
     "A",
     "Tom ali wa?",
     "Where is Tom?"
    ],
    [
     "B",
     "Simanyi. Oba osanga ali mu kibuga.",
     "I don't know. Perhaps he is in town."
    ],
    [
     "A",
     "Tom ayinza okujja kikeerezi.",
     "Tom may come late."
    ],
    [
     "B",
     "Oba osanga mulwadde.",
     "Perhaps he is sick."
    ],
    [
     "A",
     "Ayinza okuba mulwadde.",
     "He may be sick."
    ],
    [
     "B",
     "Tofaayo. Tom ajja kujja.",
     "Don't worry. Tom will come."
    ]
   ],
   "qs": [
    {
     "q": "Where might Tom be?",
     "a": [
      "in town",
      "town"
     ]
    },
    {
     "q": "What do they think Tom may be?",
     "a": [
      "sick",
      "ill"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend has not arrived. Write a short paragraph in Luganda speculating about where they are and why, and end with what you think will happen. Write 100 to 130 words.",
   "sub": "A question, at least two guesses with oba osanga and -yinza oku-, a contrast with naye, and a closing opinion with ndowooza nti.",
   "use": [
    "ayinza",
    "oba osanga",
    "oyinza"
   ],
   "model": [
    "Tom ali wa? Twalagaanye okusisinkana ku ssaawa munaana, naye kati ssaawa kkumi era tannajja. Simanyi ki ekibaddewo. Mmukubidde essimu emirundi esatu, naye tagikutte. Oba osanga ali mu kibuga, era ku luguudo waliwo emmotoka nnyingi. Oba osanga essimu ye eweddeko omuliro. Ayinza okuba ku mulimu, kubanga leero balina emirimu mingi. Ayinza n'okuba omulwadde, kubanga jjo yagambye nti omutwe gumuluma. Oyinza okulowooza nti Tom munafu oba nti yeerabidde, naye ekyo sikikkiriza. Tom mukozi nnyo, era bulijjo ajja nga bukyali. Wabweru enkuba etonnya, era ayinza okuba mu bbaasi. Njagala okulinda ekitundu ky'essaawa, era oluvannyuma nja kugenda ku nnyumba ye. Ndowooza nti Tom ajja kujja, era ajja kutubuulira ekibaddewo.",
    "The model layers guesses of different strength (oba osanga, ayinza) before a final opinion."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Okulambula, obulamu: nouns from verbs and abstract nouns",
  "goal": "Use oku- verb-nouns and obu- abstract nouns as subjects, with the verb agreeing.",
  "can": [
   "I can use an oku- verb as a noun subject, as in Okunoonyereza kulaga nti ….",
   "I can recognise obu- abstract nouns such as obulamu, obusobozi and obulabe and their agreement."
  ],
  "words": [
   [
    "okunoonyereza",
    "research, investigation",
    "n"
   ],
   [
    "okulambula",
    "touring, exploring",
    "n"
   ],
   [
    "okwatula",
    "pronouncing, pronunciation",
    "n"
   ],
   [
    "okukasuka",
    "throwing",
    "n"
   ],
   [
    "obulamu",
    "life; health",
    "n"
   ],
   [
    "obusobozi",
    "ability",
    "n"
   ],
   [
    "obulabe",
    "danger",
    "n"
   ],
   [
    "empuku",
    "cave",
    "n"
   ],
   [
    "ebigambo",
    "words",
    "n"
   ],
   [
    "abalambuzi",
    "tourists",
    "n"
   ],
   [
    "kulaga",
    "it (an oku- noun) shows",
    "v"
   ],
   [
    "wegendereze",
    "be careful",
    "v"
   ],
   [
    "okuyiga",
    "learning; to learn",
    "n"
   ]
  ],
  "grammar": {
   "title": "Verb-nouns and abstract nouns",
   "summary": "Okunoonyereza kulaga nti … means Research shows that ….",
   "body": [
    "An **oku-** verb can act as a noun, like English -ing: **okunoonyereza** (researching, research). As a subject it makes the verb agree with **ku-**: **Okunoonyereza kulaga nti abakyala basinga abaami emirundi ebiri okufuna MS.** (Research has found that women are twice as likely as men to get MS.).",
    "Describing words agree in the same way: **Okwatula ebigambo kwangu nnyo mu luyitale …** (Pronouncing words is very easy in Italian …) has **kw-angu** to match **okwatula**.",
    "A verb-noun keeps its object: **Okulambula empuku** (exploring caves), **Okukasuka Bumelanga** (throwing a boomerang). Both work as subjects: **Okukasuka Bumelanga kakodyo akamanyikiddwa enyo …** (Boomerang throwing is a well-known skill …).",
    "Nouns with **obu-** name abstract ideas: **obulamu** (life, health), **obusobozi** (ability), **obulabe** (danger). Their possessives agree with **bw-**: **… n’ebateeka obulamu bwabwe mu katyabaga** (… and put their lives at risk). **kya bulabe** means dangerous, literally of danger."
   ],
   "ex": [
    [
     "Okunoonyereza kulaga nti abakyala basinga abaami emirundi ebiri okufuna MS.",
     "Research has found that females are two times more likely to have MS than males."
    ],
    [
     "Okwatula ebigambo kwangu nnyo mu luyitale okusinziira nti ebigambo ebisinga byogerwa nga bwe biwandiikibwa.",
     "Pronunciation is relatively easy in Italian since most words are pronounced exactly how they are written."
    ],
    [
     "Okulambula empuku kyitegeeza kuyingira mpuku nga erimu amazzi oba nga nkalu.",
     "Exploring caves means going into caves that contain water or are dry."
    ],
    [
     "Okukasuka Bumelanga kakodyo akamanyikiddwa enyo abalambuuzi abasinga kebagala okufuna.",
     "Boomerang throwing is a popular skill that many tourists want to acquire."
    ],
    [
     "Abantu bwe batakiraba nga kya bulabe, bayinza okukisemberera ennyo n’ebateeka obulamu bwabwe mu katyabaga.",
     "When people don't see moose as potentially dangerous, they may approach too closely and put themselves at risk."
    ]
   ],
   "drills": [
    [
     "Say in Luganda: Research has found that women are two times more likely than men to get MS.",
     [
      "Okunoonyereza kulaga nti abakyala basinga abaami emirundi ebiri okufuna MS."
     ]
    ],
    [
     "Say in Luganda: Pronunciation is relatively easy in Italian since most words are pronounced as they are written.",
     [
      "Okwatula ebigambo kwangu nnyo mu luyitale okusinziira nti ebigambo ebisinga byogerwa nga bwe biwandiikibwa."
     ]
    ],
    [
     "Say in Luganda: Exploring caves means going into caves that contain water or are dry.",
     [
      "Okulambula empuku kyitegeeza kuyingira mpuku nga erimu amazzi oba nga nkalu."
     ]
    ],
    [
     "Say in Luganda: Boomerang throwing is a popular skill that many tourists want to acquire.",
     [
      "Okukasuka Bumelanga kakodyo akamanyikiddwa enyo abalambuuzi abasinga kebagala okufuna."
     ]
    ],
    [
     "Say in Luganda: There are varying estimates of how many people speak Hindi. It is estimated to be between the second and fourth most spoken language in the world.",
     [
      "Waliwo ebiteberezebwa ebyawukana ku bantu bameka aboogera oluhindi. Luteberezebwa okuba wakati w’olwokubiri n'olwokuna okwogerwa mu nsi."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Exploring caves",
   "lines": [
    [
     "A",
     "Njagala okulambula empuku.",
     "I want to explore caves."
    ],
    [
     "B",
     "Okulambula empuku kyitegeeza kuyingira mpuku nga erimu amazzi oba nga nkalu.",
     "Exploring caves means going into caves that contain water or are dry."
    ],
    [
     "A",
     "Waliwo obulabe?",
     "Is there danger?"
    ],
    [
     "B",
     "Yee. Obulamu bwo bukulu nnyo. Wegendereze.",
     "Yes. Your life is very important. Be careful."
    ],
    [
     "A",
     "Tofaayo. Nnina obusobozi.",
     "Don't worry. I have the ability."
    ],
    [
     "B",
     "Sirowooza nti kituufu. Tugende wamu.",
     "I don't think that's right. Let's go together."
    ],
    [
     "A",
     "Yee, tugende!",
     "Yes, let's go!"
    ]
   ],
   "qs": [
    {
     "q": "What does A want to do?",
     "a": [
      "explore caves",
      "go into caves"
     ]
    },
    {
     "q": "What does B suggest at the end?",
     "a": [
      "going together",
      "to go together"
     ]
    }
   ]
  },
  "text": {
   "title": "Okuyiga ennimi",
   "kind": "Article",
   "paras": [
    [
     "Okuyiga olulimi kuzibu? Okwatula ebigambo kwangu nnyo mu luyitale okusinziira nti ebigambo ebisinga byogerwa nga bwe biwandiikibwa.",
     "Is learning a language difficult? Pronunciation is relatively easy in Italian since most words are pronounced exactly as they are written."
    ],
    [
     "Olusansikaati lwelulimi olwedda olugerageranyizibwa no’lu Latini olwogerwa ebulaaya. Ndowooza nti okuyiga Olusansikaati kuzibu nnyo.",
     "Sanskrit is an ancient language comparable to Latin, which was spoken in Europe. I think that learning Sanskrit is very difficult."
    ],
    [
     "Waliwo ebiteberezebwa ebyawukana ku bantu bameka aboogera oluhindi. Luteberezebwa okuba wakati w’olwokubiri n'olwokuna okwogerwa mu nsi.",
     "There are varying estimates of how many people speak Hindi. It is estimated to be between the second and fourth most spoken language in the world."
    ]
   ],
   "qs": [
    {
     "q": "Why is pronunciation easy in Italian?",
     "a": [
      "most words are pronounced as they are written",
      "words are said as they are written"
     ]
    },
    {
     "q": "Which language is Sanskrit compared to?",
     "a": [
      "Latin"
     ]
    },
    {
     "q": "Where does Hindi rank among the world's most spoken languages?",
     "a": [
      "between second and fourth",
      "second to fourth"
     ]
    }
   ]
  }
 }
]);
