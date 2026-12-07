import { advBlock } from './_adv.js';

// Tagalog B1–C2 depth block: 8 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TL = advBlock('tl', 27, [
 {
  "level": "A1",
  "title": "Pula at puti: describing things",
  "goal": "Describe the colour, size and quality of things and people with simple adjective sentences.",
  "can": [
   "Say what something is like with adjective first: Malaki ang isdang ito.",
   "Put a colour before a noun with -ng: pulang sasakyan",
   "Say too much with masyado: Masyadong malaki ang silid na iyon."
  ],
  "words": [
   [
    "kulay",
    "colour",
    "n"
   ],
   [
    "pula",
    "red",
    "adj"
   ],
   [
    "puti",
    "white",
    "adj"
   ],
   [
    "dilaw",
    "yellow",
    "adj"
   ],
   [
    "maliit",
    "small",
    "adj"
   ],
   [
    "malaki",
    "big",
    "adj"
   ],
   [
    "maganda",
    "beautiful, pretty",
    "adj"
   ],
   [
    "masyado",
    "too, overly",
    "adv"
   ],
   [
    "dilim",
    "darkness",
    "n"
   ],
   [
    "kumot",
    "blanket",
    "n"
   ],
   [
    "silid",
    "room",
    "n"
   ],
   [
    "isda",
    "fish",
    "n"
   ],
   [
    "lampara",
    "lamp",
    "n"
   ],
   [
    "pareho",
    "both, the same",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing things: colour, size and quality",
   "summary": "The describing word usually comes first and the thing described follows with ang: Malaki ang isdang ito (This fish is big).",
   "body": [
    "In a Tagalog describing sentence the adjective normally comes **first**, and the thing you describe follows, marked by **ang**: **Malaki ang isdang ito** (This fish is big). There is no word for \"is\"; the adjective itself is the predicate.",
    "Two adjectives can be joined with **at** (and): **Pula at puti ang kumot** (The blanket is red and white). A pronoun can also be the thing described: **Sila ay dilaw** (They are yellow) shows the other order, with **ay** between the topic and the description.",
    "When the adjective sits right next to a noun, a linker joins them. After a vowel it is **-ng**: **pula** becomes **pulang** in **Gusto ko ng pulang sasakyan** (I want a red car). After a consonant it is **na**: **maliit na problema** in **Hindi iyan maliit na problema** (That's no small problem).",
    "**Masyado** means \"too\" and also takes the linker: **Masyadong malaki ang silid na iyon** (That room is too big). **Pareho** means \"both\" or \"the same\": **Pareho kayong maganda** (You're both pretty).",
    "**Ang** plus a bare root makes an exclamation of degree: **Ang dilim masyado** (It's too dark), **Ang sakit po ng ulo ko** (My head aches so much)."
   ],
   "ex": [
    [
     "Malaki ang isdang ito.",
     "This fish is big."
    ],
    [
     "Pula at puti ang kumot.",
     "The blanket is red and white."
    ],
    [
     "Gusto ko ng pulang sasakyan.",
     "I want a red car."
    ],
    [
     "Masyadong malaki ang silid na iyon.",
     "That room is too big."
    ],
    [
     "Pareho kayong maganda.",
     "You're both pretty."
    ],
    [
     "Sila ay dilaw.",
     "They are yellow."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: This fish is big.",
     [
      "Malaki ang isdang ito."
     ]
    ],
    [
     "Say in Tagalog: The blanket is red and white.",
     [
      "Pula at puti ang kumot."
     ]
    ],
    [
     "Say in Tagalog: I want a red car.",
     [
      "Gusto ko ng pulang sasakyan."
     ]
    ],
    [
     "Say in Tagalog: That room is too big.",
     [
      "Masyadong malaki ang silid na iyon."
     ]
    ],
    [
     "Say in Tagalog: The pan is too hot.",
     [
      "Masyadong mainit ang kawali.",
      "Masyado pong mainit ang kawali."
     ]
    ],
    [
     "Ask a friend in Tagalog: Do you like this color?",
     [
      "Gusto mo nitong kulay?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looking at a room",
   "lines": [
    [
     "A",
     "Masyadong malaki ang silid na iyon.",
     "That room is too big."
    ],
    [
     "B",
     "Pero maganda ito.",
     "But it is beautiful."
    ],
    [
     "A",
     "Ang dilim masyado.",
     "It's too dark."
    ],
    [
     "B",
     "Buksan ninyo ang lampara.",
     "Turn on the lamp."
    ],
    [
     "A",
     "Pula at puti ang kumot.",
     "The blanket is red and white."
    ],
    [
     "B",
     "Gusto mo nitong kulay?",
     "Do you like this color?"
    ],
    [
     "A",
     "Gusto ko.",
     "I like it."
    ]
   ],
   "qs": [
    {
     "q": "What does A first say about the room?",
     "a": [
      "It is too big",
      "too big"
     ]
    },
    {
     "q": "What colours is the blanket?",
     "a": [
      "Red and white",
      "red and white"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your room or a thing you own: its size, its colours and whether you like it.",
   "sub": "A good answer uses adjective-first sentences, one colour with -ng before a noun, and masyado once.",
   "use": [
    "pula",
    "maliit"
   ],
   "model": [
    "Maliit ang bahay ko. Pula at puti ang kumot. Masyadong malaki ang silid na iyon. Gusto ko ng pulang sasakyan. Maganda ang aso ko.",
    "The model puts the adjective first, links pula to a noun and uses masyado."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Mas mabuti: comparing and choosing",
  "goal": "Compare two things and say which you prefer, using mas and kaysa.",
  "can": [
   "Compare with mas: Mas mabuti ito.",
   "Name the thing compared with kaysa sa",
   "Ask which is better: Aling plano sa tingin mo ang mas maayos?"
  ],
  "words": [
   [
    "mas",
    "more",
    "particle"
   ],
   [
    "kaysa",
    "than",
    "conj"
   ],
   [
    "maayos",
    "fine, orderly",
    "adj"
   ],
   [
    "aling",
    "which",
    "phrase"
   ],
   [
    "plano",
    "plan",
    "n"
   ],
   [
    "sa tingin ko",
    "in my view",
    "phrase"
   ],
   [
    "tahimik",
    "quiet",
    "adj"
   ],
   [
    "ilog",
    "river",
    "n"
   ],
   [
    "bilisan",
    "to hurry up",
    "v"
   ]
  ],
  "grammar": {
   "title": "Comparing with mas and kaysa",
   "summary": "Put mas before an adjective to say more: Mas mabuti ito (This is better).",
   "body": [
    "To compare, put **mas** (more) in front of the adjective: **Mas mabuti ito** (This is better). The word order stays adjective first, topic after, just as in simple describing sentences.",
    "To name what the thing is compared with, use **kaysa sa**: **Sinasabing ang panulat ay mas makapangyarihan kaysa sa espada** (It is said that the pen is mightier than the sword).",
    "To ask about a comparison, add **ba**: **Mas mabuti ba iyon?** (Is that better?). To offer two choices, use **o** (or): **Mas maganda bang gawin iyan ngayon o bukas?** (Would it be better to do that today or tomorrow?).",
    "To ask which one, use **aling**: **Aling plano sa tingin mo ang mas maayos?** (Which plan do you believe is better?). **Pa** adds \"even\": **Magiging mas mainit pa po bukas** (It'll be even hotter tomorrow)."
   ],
   "ex": [
    [
     "Mas mabuti ito.",
     "This is better."
    ],
    [
     "Mas mabuti ba iyon?",
     "Is that better?"
    ],
    [
     "Aling plano sa tingin mo ang mas maayos?",
     "Which plan do you believe is better?"
    ],
    [
     "Mas maganda bang gawin iyan ngayon o bukas?",
     "Would it be better to do that today or tomorrow?"
    ],
    [
     "Magiging mas mainit pa po bukas.",
     "It'll be even hotter tomorrow."
    ],
    [
     "Sinasabing ang panulat ay mas makapangyarihan kaysa sa espada.",
     "It is said that the pen is mightier than the sword."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: This is better.",
     [
      "Mas mabuti ito."
     ]
    ],
    [
     "Ask in Tagalog, about something far from you both: Is that better? (use mabuti)",
     [
      "Mas mabuti ba iyon?",
      "Mas mabuti po ba iyon?"
     ]
    ],
    [
     "Ask in Tagalog: Which plan do you believe is better?",
     [
      "Aling plano sa tingin mo ang mas maayos?"
     ]
    ],
    [
     "Ask in Tagalog: Would it be better to do that today or tomorrow?",
     [
      "Mas maganda bang gawin iyan ngayon o bukas?"
     ]
    ],
    [
     "Say politely in Tagalog: It'll be even hotter tomorrow.",
     [
      "Magiging mas mainit pa po bukas."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Two houses",
   "lines": [
    [
     "A",
     "Ano ang pinaplano mo?",
     "What are you planning?"
    ],
    [
     "B",
     "Naghahanap ako ng bahay.",
     "I am looking for a house."
    ],
    [
     "A",
     "Aling bahay sa tingin mo ang mas maganda?",
     "Which house do you think is nicer?"
    ],
    [
     "B",
     "Sa kabila ng ilog ang bahay na iyon.",
     "That house is across the river."
    ],
    [
     "A",
     "Mas mabuti ba iyon?",
     "Is that better?"
    ],
    [
     "B",
     "Mas maliit, pero mas tahimik.",
     "Smaller, but quieter."
    ],
    [
     "A",
     "Mas maganda bang gawin iyan ngayon o bukas?",
     "Would it be better to do that today or tomorrow?"
    ],
    [
     "B",
     "Bilisan natin.",
     "Let's pick up the pace."
    ]
   ],
   "qs": [
    {
     "q": "What is B looking for?",
     "a": [
      "A house",
      "a house"
     ]
    },
    {
     "q": "What is good about the house across the river?",
     "a": [
      "It is quieter",
      "quieter"
     ]
    }
   ]
  },
  "text": {
   "title": "Aling bahay?",
   "kind": "Story",
   "paras": [
    [
     "Naghahanap ako ng bahay. May bahay malapit sa parke. Mas malaki ito, pero mas maliit ang hardin.",
     "I am looking for a house. There is a house near the park. It is bigger, but the garden is smaller."
    ],
    [
     "Sa kabila ng ilog ang isa pang bahay. Mas maliit ito, pero mas maganda at mas tahimik.",
     "The other house is across the river. It is smaller, but nicer and quieter."
    ],
    [
     "Sa tingin ko, mas mabuti ang bahay sa kabila ng ilog. Mas mahal ito kaysa sa bahay malapit sa parke, pero gusto ko ito.",
     "In my view, the house across the river is better. It is more expensive than the house near the park, but I like it."
    ]
   ],
   "qs": [
    {
     "q": "Which house is bigger?",
     "a": [
      "The house near the park",
      "the one near the park"
     ]
    },
    {
     "q": "Which house does the writer prefer?",
     "a": [
      "The house across the river",
      "the one across the river"
     ]
    },
    {
     "q": "Which house is more expensive?",
     "a": [
      "The house across the river",
      "the one across the river"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Compare two places you know, such as two houses, two parks or two cafes, and say which one you prefer and why.",
   "sub": "A good answer uses mas at least three times, kaysa sa once, and a sentence with sa tingin ko.",
   "use": [
    "kaysa",
    "tahimik"
   ],
   "model": [
    "Mas maganda ang bahay sa kabila ng ilog. Mas maliit ito, pero mas tahimik. Sa tingin ko, mas mabuti ito kaysa sa bahay malapit sa parke. Gusto ko ito.",
    "The model compares with mas and kaysa sa and gives a view with sa tingin ko."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nakita ko na: already, still and just",
  "goal": "Say what has already happened, what has not happened yet and what has just happened.",
  "can": [
   "Say already with na: Nakita ko na.",
   "Say not yet with hindi pa: Hindi pa ako kumakain.",
   "Say just did with ka- forms and lang: Kakagawa ko lang niyon."
  ],
  "words": [
   [
    "nakita ko na",
    "I've seen it",
    "phrase"
   ],
   [
    "hindi pa",
    "not yet",
    "phrase"
   ],
   [
    "kakagawa",
    "just done",
    "v"
   ],
   [
    "kakasabi",
    "just said",
    "v"
   ],
   [
    "nawala",
    "went away, disappeared",
    "v"
   ],
   [
    "pananakit",
    "pain, aching",
    "n"
   ],
   [
    "matagal",
    "long (time)",
    "adj"
   ],
   [
    "nakatira",
    "living, residing",
    "v"
   ],
   [
    "parke",
    "park",
    "n"
   ],
   [
    "mananghalian",
    "to have lunch",
    "v"
   ],
   [
    "sige",
    "go ahead, OK",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Already, not yet and just: na, pa and ka- forms",
   "summary": "Na after the verb phrase means already: Nakita ko na (I've seen it).",
   "body": [
    "The small word **na** marks a change that has already happened: **Nakita ko na** (I've seen it), **Nawala na ang pananakit** (The pain has gone). It comes right after the verb and its pronoun.",
    "**Na** works with non-verbs too: **Alam ko na ang pangalan niya** (I already know her name). In a question, **na** shows how long something has been true: **Matagal ka na bang nakatira rito?** (Have you been living here long?).",
    "The opposite is **pa**, still or yet. With **hindi** it means not yet: **Hindi pa ako kumakain** (I haven't eaten yet). With **wala** it means none yet: **Wala pa akong pangalan** (I have no name yet).",
    "To say something has just happened, Tagalog repeats the first syllable of the root after **ka-** and usually adds **lang**: **Kakagawa ko lang niyon** (I've just done that) and **Kakasabi lang niya sa akin** (She just told me)."
   ],
   "ex": [
    [
     "Nakita ko na.",
     "I've seen it."
    ],
    [
     "Nawala na ang pananakit.",
     "The pain has gone."
    ],
    [
     "Alam ko na ang pangalan niya.",
     "I already know her name."
    ],
    [
     "Hindi pa ako kumakain.",
     "I haven't eaten yet."
    ],
    [
     "Kakagawa ko lang niyon.",
     "I've just done that."
    ],
    [
     "Kakasabi lang niya sa akin.",
     "She just told me."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: I've seen it.",
     [
      "Nakita ko na."
     ]
    ],
    [
     "Say in Tagalog: I haven't eaten yet.",
     [
      "Hindi pa ako kumakain."
     ]
    ],
    [
     "Say in Tagalog: I've just done that.",
     [
      "Kakagawa ko lang niyon."
     ]
    ],
    [
     "Say in Tagalog: She just told me.",
     [
      "Kakasabi lang niya sa akin."
     ]
    ],
    [
     "Ask a friend in Tagalog: Have you been living here long?",
     [
      "Matagal ka na bang nakatira rito?"
     ]
    ],
    [
     "Say in Tagalog: The pain has gone.",
     [
      "Nawala na ang pananakit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A new neighbour",
   "lines": [
    [
     "A",
     "Matagal ka na bang nakatira rito?",
     "Have you been living here long?"
    ],
    [
     "B",
     "Oo, matagal na.",
     "Yes, for a long time."
    ],
    [
     "A",
     "Nakita mo na ba ang parke?",
     "Have you seen the park yet?"
    ],
    [
     "B",
     "Nakita ko na.",
     "I've seen it."
    ],
    [
     "A",
     "Kumain ka na ba?",
     "Have you eaten yet?"
    ],
    [
     "B",
     "Hindi pa ako kumakain.",
     "I haven't eaten yet."
    ],
    [
     "A",
     "Mananghalian tayo!",
     "Let's have lunch!"
    ],
    [
     "B",
     "Sige!",
     "Go ahead!"
    ]
   ],
   "qs": [
    {
     "q": "Has B seen the park?",
     "a": [
      "Yes",
      "yes, already"
     ]
    },
    {
     "q": "Has B eaten?",
     "a": [
      "No, not yet",
      "not yet"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dapat: should and must",
  "goal": "Give advice and talk about obligation, including what someone should have done.",
  "can": [
   "Say should with dapat and a linker: Dapat po tayong magdiwang.",
   "Say should have with dapat and a completed verb: Dapat naghintay tayo.",
   "Say should not with hindi … dapat"
  ],
  "words": [
   [
    "dapat",
    "should, must",
    "v"
   ],
   [
    "magdiwang",
    "to celebrate",
    "v"
   ],
   [
    "naghintay",
    "waited",
    "v"
   ],
   [
    "tanungin",
    "to ask (someone)",
    "v"
   ],
   [
    "magtanong",
    "to ask",
    "v"
   ],
   [
    "magtago",
    "to hide",
    "v"
   ],
   [
    "imbestigasyon",
    "investigation",
    "n"
   ],
   [
    "mapagkakatiwalaan",
    "trustworthy",
    "adj"
   ],
   [
    "tatawagan",
    "will call",
    "v"
   ],
   [
    "kasintahan",
    "boyfriend, girlfriend",
    "n"
   ],
   [
    "kinalaman",
    "connection, relation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Advice and obligation with dapat",
   "summary": "Dapat comes first and the pronoun follows with a linker: Dapat po tayong magdiwang (We must celebrate).",
   "body": [
    "**Dapat** (should, must) usually comes first. A short pronoun moves up after it and takes the linker, and the verb follows in its basic form: **Dapat po tayong magdiwang** (We must celebrate).",
    "**Dapat** can also follow the verb: **Magtago dapat siya** (He must hide). In a question it follows the question word: **Sinong dapat kong tanungin?** (Who should I ask?).",
    "With a completed verb, **dapat** means should have, a regret about the past: **Dapat naghintay tayo** (We should've waited). With a non-verb it is a mild reproach: **Dapat alam mo na iyan ngayon** (You should know that by now!).",
    "For should not, put **hindi** first and **dapat** after the pronoun: **Hindi mo dapat sabihin sa kanya kahit anong may kinalaman sa iyong kasintahan** (You shouldn't tell him anything about your girlfriend)."
   ],
   "ex": [
    [
     "Dapat po tayong magdiwang.",
     "We must celebrate."
    ],
    [
     "Magtago dapat siya.",
     "He must hide."
    ],
    [
     "Sinong dapat kong tanungin?",
     "Who should I ask?"
    ],
    [
     "Dapat naghintay tayo.",
     "We should've waited."
    ],
    [
     "Dapat alam mo na iyan ngayon.",
     "You should know that by now!"
    ],
    [
     "Hindi mo dapat sabihin sa kanya kahit anong may kinalaman sa iyong kasintahan.",
     "You shouldn't tell him anything about your girlfriend."
    ]
   ],
   "drills": [
    [
     "Say politely in Tagalog: We must celebrate.",
     [
      "Dapat po tayong magdiwang."
     ]
    ],
    [
     "Say in Tagalog: We should've waited.",
     [
      "Dapat naghintay tayo."
     ]
    ],
    [
     "Ask in Tagalog: Who should I ask?",
     [
      "Sinong dapat kong tanungin?"
     ]
    ],
    [
     "Say in Tagalog: You should know that by now!",
     [
      "Dapat alam mo na iyan ngayon."
     ]
    ],
    [
     "Say in Tagalog: He must hide.",
     [
      "Magtago dapat siya."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Who should I ask?",
   "lines": [
    [
     "A",
     "May imbestigasyon akong kailangang gawin.",
     "I have an investigation to conduct."
    ],
    [
     "B",
     "Magtanong ka.",
     "Ask."
    ],
    [
     "A",
     "Sinong dapat kong tanungin?",
     "Who should I ask?"
    ],
    [
     "B",
     "Hindi si Tom. Hindi mapagkakatiwalaan ang taong iyan.",
     "Not Tom. That person is not trustworthy."
    ],
    [
     "A",
     "Si Mary ba?",
     "Mary?"
    ],
    [
     "B",
     "Oo. Dapat kang magtanong kay Mary.",
     "Yes. You should ask Mary."
    ],
    [
     "A",
     "Tatawagan ko siya ngayon.",
     "I will call her now."
    ]
   ],
   "qs": [
    {
     "q": "Why should A not ask Tom?",
     "a": [
      "He is not trustworthy",
      "Tom is not trustworthy"
     ]
    },
    {
     "q": "Who does B advise A to ask?",
     "a": [
      "Mary"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Bago, habang, noong: telling events in order",
  "goal": "Narrate past events in sequence with time words for before, while, when and finally.",
  "can": [
   "Join events with bago, habang and noong",
   "Frame a story with sa umpisa and sa wakas",
   "Read a short story told in sequence"
  ],
  "words": [
   [
    "bago",
    "before",
    "conj"
   ],
   [
    "noong",
    "when (past), at the time",
    "conj"
   ],
   [
    "habang",
    "while",
    "conj"
   ],
   [
    "matapos",
    "after",
    "conj"
   ],
   [
    "sa umpisa",
    "at first, first of all",
    "phrase"
   ],
   [
    "sa wakas",
    "finally",
    "phrase"
   ],
   [
    "pagkatapos",
    "afterwards",
    "adv"
   ],
   [
    "lindol",
    "earthquake",
    "n"
   ],
   [
    "naramdaman",
    "felt",
    "v"
   ],
   [
    "natutulog",
    "sleeping",
    "v"
   ],
   [
    "nahiwa",
    "got cut",
    "v"
   ],
   [
    "kaninang umaga",
    "this morning",
    "phrase"
   ],
   [
    "magdilim",
    "to get dark",
    "v"
   ],
   [
    "nahuli",
    "was caught",
    "v"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: bago, habang, noong, sa wakas",
   "summary": "Bago plus a basic verb form means before: Umuwi po kayo bago magdilim (Come home before dark).",
   "body": [
    "**Bago** (before) is followed by the basic, unmarked verb form: **Umuwi po kayo bago magdilim** (Come home before dark). **Matapos** (after) works the same way: in a corpus news sentence Schumacher retired **matapos manalo** (after winning) seven times.",
    "**Habang** (while) introduces an action in progress, so its verb is in the ongoing aspect: **Nahiwa po ni Tom ang sarili niya habang naghihiwa ng asanorya** (Tom cut himself chopping the carrots).",
    "**Noong** places an event in the past: **Hindi nila naramdaman ang lindol, kasi natutulog sila noong nangyari ito** (They did not feel the earthquake, because they were asleep when it happened).",
    "To frame a story, open with **sa umpisa** (first of all) and close with **sa wakas** (finally): **Sa umpisa, babasahin ko ito** (First of all, I will read this); **Sa wakas, pumili siya ng ibang kuting** (Finally, she chose another kitten). **Na rin sa wakas** stresses that something long awaited happened: **Nahuli na rin sa wakas si Tom** (Tom was finally captured)."
   ],
   "ex": [
    [
     "Umuwi po kayo bago magdilim.",
     "Come home before dark."
    ],
    [
     "Nahiwa po ni Tom ang sarili niya habang naghihiwa ng asanorya.",
     "Tom cut himself chopping the carrots."
    ],
    [
     "Hindi nila naramdaman ang lindol, kasi natutulog sila noong nangyari ito.",
     "They did not feel the earthquake, because they were asleep when it happened."
    ],
    [
     "Sa umpisa, babasahin ko ito.",
     "First of all, I will read this."
    ],
    [
     "Sa wakas, pumili siya ng ibang kuting.",
     "Finally, she chose another kitten."
    ],
    [
     "Nahuli na rin sa wakas si Tom.",
     "Tom was finally captured."
    ]
   ],
   "drills": [
    [
     "Say politely in Tagalog: Come home before dark.",
     [
      "Umuwi po kayo bago magdilim."
     ]
    ],
    [
     "Say in Tagalog: Finally, she chose another kitten.",
     [
      "Sa wakas, pumili siya ng ibang kuting."
     ]
    ],
    [
     "Say in Tagalog: First of all, I will read this.",
     [
      "Sa umpisa, babasahin ko ito."
     ]
    ],
    [
     "Say politely in Tagalog: Tom cut himself chopping the carrots.",
     [
      "Nahiwa po ni Tom ang sarili niya habang naghihiwa ng asanorya."
     ]
    ],
    [
     "Say in Tagalog: Tom was finally captured.",
     [
      "Nahuli na rin sa wakas si Tom.",
      "Nahuli na rin po sa wakas si Tom."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "What happened to Tom?",
   "lines": [
    [
     "A",
     "Anong nangyari?",
     "What happened?"
    ],
    [
     "B",
     "Nahiwa po ni Tom ang sarili niya habang naghihiwa ng asanorya.",
     "Tom cut himself chopping the carrots."
    ],
    [
     "A",
     "Kailan?",
     "When?"
    ],
    [
     "B",
     "Kaninang umaga, bago kumain.",
     "This morning, before eating."
    ],
    [
     "A",
     "Nasaan siya ngayon?",
     "Where is he now?"
    ],
    [
     "B",
     "Pumunta siya sa botika, pagkatapos umuwi siya.",
     "He went to the pharmacy, then he went home."
    ],
    [
     "A",
     "Tatawagan ko siya.",
     "I will call him."
    ]
   ],
   "qs": [
    {
     "q": "How did Tom get hurt?",
     "a": [
      "He cut himself chopping carrots",
      "chopping carrots"
     ]
    },
    {
     "q": "Where did Tom go first?",
     "a": [
      "To the pharmacy",
      "the pharmacy"
     ]
    }
   ]
  },
  "text": {
   "title": "Ang lindol",
   "kind": "Story",
   "paras": [
    [
     "Noong Lunes, may lindol sa lugar namin. Hindi namin ito naramdaman, kasi natutulog kami noong nangyari ito.",
     "On Monday there was an earthquake where we live. We did not feel it, because we were asleep when it happened."
    ],
    [
     "Sa umpisa, hindi namin alam ang nangyari. Pagkatapos, tinawagan ako ni Tom. Sinabi niya na takot na takot ang mga bata.",
     "At first we did not know what had happened. Afterwards Tom called me. He said that the children were scared stiff."
    ],
    [
     "Pumunta kami sa bahay niya at umuwi kami bago magdilim. Sa wakas, natulog kaming lahat.",
     "We went to his house and we came home before dark. Finally, we all slept."
    ]
   ],
   "qs": [
    {
     "q": "Why did the family not feel the earthquake?",
     "a": [
      "They were asleep",
      "because they were sleeping"
     ]
    },
    {
     "q": "Who called the writer?",
     "a": [
      "Tom"
     ]
    },
    {
     "q": "When did they come home?",
     "a": [
      "Before dark",
      "before it got dark"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dahil sa init: giving reasons",
  "goal": "Explain why something happened with dahil, dahil sa, kasi and ang dahilan kung bakit.",
  "can": [
   "Give a cause with dahil sa and a noun: dahil sa init",
   "Give a reason clause with dahil or kasi",
   "Name the reason with ang dahilan kung bakit"
  ],
  "words": [
   [
    "dahil sa",
    "because of",
    "prep"
   ],
   [
    "dahil",
    "because",
    "conj"
   ],
   [
    "kasi",
    "because (everyday speech)",
    "conj"
   ],
   [
    "dahilan",
    "reason",
    "n"
   ],
   [
    "rason",
    "reason",
    "n"
   ],
   [
    "kung bakit",
    "why (inside a sentence)",
    "phrase"
   ],
   [
    "nabulok",
    "spoiled, rotted",
    "v"
   ],
   [
    "init",
    "heat",
    "n"
   ],
   [
    "naaresto",
    "was arrested",
    "v"
   ],
   [
    "pagharurot",
    "speeding",
    "n"
   ],
   [
    "nagtataka",
    "wondering",
    "v"
   ],
   [
    "laman",
    "contents",
    "n"
   ],
   [
    "ref",
    "fridge",
    "n"
   ],
   [
    "ipaayos",
    "to have (something) fixed",
    "v"
   ]
  ],
  "grammar": {
   "title": "Giving reasons with dahil, kasi and kung bakit",
   "summary": "Dahil sa plus a noun gives the cause: Nabulok ang pagkain dahil sa init (The food has spoiled because of the heat).",
   "body": [
    "**Dahil sa** is followed by a noun or a noun made from a verb: **Nabulok ang pagkain dahil sa init** (The food has spoiled because of the heat); **Naaresto ang kaibigan ko dahil sa pagharurot** (My friend was arrested for speeding).",
    "**Dahil** without **sa** is followed by a full clause: **Ang rason kung bakit ganito si Mary ay dahil naiinggit siya sa tagumpay mo** (The reason why Mary behaves like this is she's jealous of your success). **Kasi** does the same job in everyday speech: **…kasi natutulog sila noong nangyari ito** (because they were asleep when it happened).",
    "**Kung bakit** turns why into part of a longer sentence: **Nagtataka po ako kung bakit umalis si Tom** (I wonder why Tom left). With **dahilan** or **rason** it names the reason: **Iyon ang dahilan kung bakit kailangan naming lumaban** (That's the reason we have to fight).",
    "A direct question still starts with **bakit**: **Bakit sila galit?** (Why are they mad?)."
   ],
   "ex": [
    [
     "Nabulok ang pagkain dahil sa init.",
     "The food has spoiled because of the heat."
    ],
    [
     "Naaresto ang kaibigan ko dahil sa pagharurot.",
     "My friend was arrested for speeding."
    ],
    [
     "Ang rason kung bakit ganito si Mary ay dahil naiinggit siya sa tagumpay mo.",
     "The reason why Mary behaves like this is she's jealous of your success."
    ],
    [
     "Nagtataka po ako kung bakit umalis si Tom.",
     "I wonder why Tom left."
    ],
    [
     "Iyon ang dahilan kung bakit kailangan naming lumaban.",
     "That's the reason we have to fight."
    ],
    [
     "Bakit sila galit?",
     "Why are they mad?"
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: The food has spoiled because of the heat.",
     [
      "Nabulok ang pagkain dahil sa init."
     ]
    ],
    [
     "Say in Tagalog: My friend was arrested for speeding.",
     [
      "Naaresto ang kaibigan ko dahil sa pagharurot."
     ]
    ],
    [
     "Say in Tagalog: That's the reason we have to fight.",
     [
      "Iyon ang dahilan kung bakit kailangan naming lumaban."
     ]
    ],
    [
     "Say politely in Tagalog: I wonder why Tom left.",
     [
      "Nagtataka po ako kung bakit umalis si Tom."
     ]
    ],
    [
     "Ask in Tagalog: Why are they mad?",
     [
      "Bakit sila galit?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "An empty fridge",
   "lines": [
    [
     "A",
     "Wala nang laman ang ref.",
     "There's nothing left in the fridge."
    ],
    [
     "B",
     "Bakit? Marami tayong binili noong Lunes.",
     "Why? We bought a lot on Monday."
    ],
    [
     "A",
     "Nabulok ang pagkain dahil sa init.",
     "The food has spoiled because of the heat."
    ],
    [
     "B",
     "Kailangan nating ipaayos ang ref.",
     "We need to get the fridge fixed."
    ],
    [
     "A",
     "Oo. Tatawag ako ngayon.",
     "Yes. I will call now."
    ],
    [
     "B",
     "Sige!",
     "Go ahead!"
    ]
   ],
   "qs": [
    {
     "q": "Why did the food spoil?",
     "a": [
      "Because of the heat",
      "the heat"
     ]
    },
    {
     "q": "What do they need to do?",
     "a": [
      "Get the fridge fixed",
      "fix the fridge"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short note to a housemate explaining why something went wrong at home and what you will do about it.",
   "sub": "A good answer gives one cause with dahil sa, names the reason with dahilan kung bakit and ends with a plan.",
   "use": [
    "dahil sa",
    "dahilan"
   ],
   "model": [
    "Ana, pasensiya na, wala nang laman ang ref. Pag-uwi ko kanina, napansin kong hindi na ito malamig. Nabulok ang karne at ang gulay dahil sa init. Itinapon ko na ang lahat at nilinis ko na ang kusina. Iyon ang dahilan kung bakit kailangan nating ipaayos ang ref. Tatawag ako ngayon sa magkukumpuni. Bibili rin ako ng hapunan natin mamaya.",
    "The model gives a cause with dahil sa, names the reason with dahilan kung bakit and closes with what the writer will do."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Sana: wishes and unreal situations",
  "goal": "Express wishes, regrets and unreal situations with sana and kung … lang sana.",
  "can": [
   "Wish with sana: Sana nasa Paris ako.",
   "Regret the past with sana and a completed verb",
   "Say if only with kung … lang sana"
  ],
  "words": [
   [
    "sana",
    "I wish, hopefully",
    "particle"
   ],
   [
    "nais",
    "wish, desire",
    "n"
   ],
   [
    "makapunta",
    "to be able to go",
    "v"
   ],
   [
    "pakpak",
    "wing",
    "n"
   ],
   [
    "katapusan",
    "end",
    "n"
   ],
   [
    "makapaglaan",
    "to be able to set aside",
    "v"
   ],
   [
    "sapat",
    "enough",
    "adj"
   ],
   [
    "namimiss",
    "missing (someone)",
    "v"
   ],
   [
    "lamang",
    "only",
    "adv"
   ],
   [
    "pupunta",
    "will go",
    "v"
   ],
   [
    "buong araw",
    "all day",
    "phrase"
   ],
   [
    "hardin",
    "garden",
    "n"
   ]
  ],
  "grammar": {
   "title": "Wishes and unreal situations with sana",
   "summary": "Sana before a clause turns it into a wish: Sana nasa Paris ako (I wish I were in Paris).",
   "body": [
    "**Sana** placed before a clause makes it a wish about something that is not true now: **Sana nasa Paris ako** (I wish I were in Paris). With an abilitative verb it wishes for a possibility: **Sana makapunta ako ng Japan** (I wish I could go to Japan).",
    "**Sana** can take the short form **sana'y** before a clause: **Sana'y walang katapusan ang tag-init!** (I wish summer would never end!).",
    "With a completed verb, **sana** expresses regret about the past: **Sana hindi na lang ninyo sinabi sa akin iyan** (I wish that you hadn't told me that). **Na lang** adds \"just, instead\".",
    "**Kung … lang sana** (or **kung … lamang**) means if only: **Kung may pakpak lang sana ako!** (If only I had wings!) and **Kung may hardin lamang tayo!** (If only we had a garden!)."
   ],
   "ex": [
    [
     "Sana nasa Paris ako.",
     "I wish I were in Paris."
    ],
    [
     "Sana makapunta ako ng Japan.",
     "I wish I could go to Japan."
    ],
    [
     "Sana'y walang katapusan ang tag-init!",
     "I wish summer would never end!"
    ],
    [
     "Sana hindi na lang ninyo sinabi sa akin iyan.",
     "I wish that you hadn't told me that."
    ],
    [
     "Kung may pakpak lang sana ako!",
     "If only I had wings!"
    ],
    [
     "Kung may hardin lamang tayo!",
     "If only we had a garden!"
    ]
   ],
   "drills": [
    [
     "Say in Tagalog: I wish I were in Paris.",
     [
      "Sana nasa Paris ako."
     ]
    ],
    [
     "Say in Tagalog: I wish I could go to Japan.",
     [
      "Sana makapunta ako ng Japan."
     ]
    ],
    [
     "Say in Tagalog: If only I had wings!",
     [
      "Kung may pakpak lang sana ako!",
      "Kung may mga pakpak lang sana ako!"
     ]
    ],
    [
     "Say in Tagalog: If only we had a garden!",
     [
      "Kung may hardin lamang tayo!"
     ]
    ],
    [
     "Say to several people in Tagalog: I wish that you hadn't told me that.",
     [
      "Sana hindi na lang ninyo sinabi sa akin iyan."
     ]
    ],
    [
     "Say in Tagalog: I wish summer would never end!",
     [
      "Sana'y walang katapusan ang tag-init!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A wish",
   "lines": [
    [
     "A",
     "Anong nais mo?",
     "What's your wish?"
    ],
    [
     "B",
     "Sana makapunta ako ng Japan.",
     "I wish I could go to Japan."
    ],
    [
     "A",
     "Bakit hindi ka pumunta noong tag-init?",
     "Why didn't you go in the summer?"
    ],
    [
     "B",
     "Wala akong sapat na pera. Kung may pera lang sana ako!",
     "I don't have enough money. If only I had money!"
    ],
    [
     "A",
     "Sana makapaglaan ka ng oras para gawin iyan.",
     "I hope you can set aside time to do that."
    ],
    [
     "B",
     "Sana nga.",
     "I hope so."
    ]
   ],
   "qs": [
    {
     "q": "Where does B wish to go?",
     "a": [
      "To Japan",
      "Japan"
     ]
    },
    {
     "q": "Why has B not gone?",
     "a": [
      "Not enough money",
      "B does not have enough money"
     ]
    }
   ]
  },
  "text": {
   "title": "Liham mula sa trabaho",
   "kind": "Letter",
   "paras": [
    [
     "Nasa trabaho pa ako, at umuulan buong araw. Sana nasa Paris ako. Sana'y walang katapusan ang tag-init!",
     "I am still at work, and it has been raining all day. I wish I were in Paris. I wish summer would never end!"
    ],
    [
     "Kung may pera lang sana ako, pupunta ako sa Japan kasama ang pamilya ko. Pero wala akong sapat na pera.",
     "If only I had money, I would go to Japan with my family. But I don't have enough money."
    ],
    [
     "Sana hindi na lang ninyo sinabi sa akin na umalis si Tom. Namimiss ko na siya. Sana makapaglaan kayo ng oras para pumunta rito.",
     "I wish you hadn't told me that Tom left. I miss him so much. I hope you can set aside time to come here."
    ]
   ],
   "qs": [
    {
     "q": "Where is the writer now?",
     "a": [
      "At work",
      "still at work"
     ]
    },
    {
     "q": "Who would the writer take to Japan?",
     "a": [
      "The family",
      "their family"
     ]
    },
    {
     "q": "What news does the writer wish they had not heard?",
     "a": [
      "That Tom left",
      "Tom left"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short letter to a friend about things you wish were different now and one thing you regret.",
   "sub": "A good answer uses sana for a present wish, kung … lang sana once and sana with a completed verb for a regret.",
   "use": [
    "sana",
    "katapusan"
   ],
   "model": [
    "Mahal kong Liza, kumusta ka na sa Japan? Tapos na ang bakasyon, at araw-araw na ang ulan dito. Sana'y walang katapusan ang tag-init! Sana nasa Japan din ako ngayon. Kung may pera lang sana ako, pupunta agad ako riyan. May isang bagay din akong pinagsisisihan. Noong umalis ka, nagalit ako at hindi ako pumunta sa airport. Sana nagpaalam ako sa iyo nang maayos. Sana sinabi ko rin na masaya ako para sa iyo. Sumulat ka naman kapag may oras ka. Ang kaibigan mo, Rosa",
    "The model mixes present wishes, an if-only clause and a regret about the past (sana with the completed verbs nagpaalam and sinabi)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Niloko si Tom: saying what happened to someone",
  "goal": "Say what was done to someone without naming the doer, and report what is said in general.",
  "can": [
   "Leave out the doer with an object-focus verb: Niloko si Tom.",
   "Use na- for things that happen to you: Naloko kami.",
   "Say it is said that with sinasabi na"
  ],
  "words": [
   [
    "niloko",
    "tricked (someone)",
    "v"
   ],
   [
    "naloko",
    "got tricked",
    "v"
   ],
   [
    "na-promote",
    "got promoted",
    "v"
   ],
   [
    "pinagbintangan",
    "was framed, was blamed",
    "v"
   ],
   [
    "nanakaw",
    "was stolen",
    "v"
   ],
   [
    "nagnakaw",
    "stole",
    "v"
   ],
   [
    "sisisihin",
    "will blame",
    "v"
   ],
   [
    "kamera",
    "camera",
    "n"
   ],
   [
    "sinasabi",
    "is said, is saying",
    "v"
   ],
   [
    "artista",
    "actress, actor",
    "n"
   ],
   [
    "rinig",
    "heard, audible",
    "adj"
   ],
   [
    "pagsabog",
    "explosion",
    "n"
   ],
   [
    "siyudad",
    "city",
    "n"
   ],
   [
    "pulis",
    "police",
    "n"
   ]
  ],
  "grammar": {
   "title": "Undergoer focus and impersonal statements",
   "summary": "With an object-focus verb you can drop the doer: Niloko si Tom (Tom was tricked).",
   "body": [
    "Tagalog has no separate passive voice (WALS: passive absent). Where English says \"was tricked\", Tagalog uses an object-focus verb with the person affected as the **ang** or **si** topic and simply leaves the doer out: **Niloko si Tom** (Tom was tricked), compared with **Niloko ni Mary si Tom** (Mary tricked Tom).",
    "Verbs with **na-** describe something that happened to someone: **Naloko kami** (We were tricked), **Naadik po si Tom** (Tom got hooked). English loanwords take it with a hyphen: **Na-promote po ako** (I got promoted).",
    "Other focus forms work the same way: **Pinagbintangan kami** (We were framed), and the question **Anong nanakaw?** (What was stolen?) asks only about the thing affected.",
    "For general claims with no clear speaker, use **sinasabi na**: **Sinasabi na artista ang babaeng iyon** (It was said that that lady was an actress). A plain adjective can also leave the doer out: **Rinig ang pagsabog sa buong siyudad** (The explosion was heard all over the city)."
   ],
   "ex": [
    [
     "Niloko si Tom.",
     "Tom was tricked."
    ],
    [
     "Naloko kami.",
     "We were tricked."
    ],
    [
     "Na-promote po ako.",
     "I got promoted."
    ],
    [
     "Pinagbintangan kami.",
     "We were framed."
    ],
    [
     "Sinasabi na artista ang babaeng iyon.",
     "It was said that that lady was an actress."
    ],
    [
     "Rinig ang pagsabog sa buong siyudad.",
     "The explosion was heard all over the city."
    ]
   ],
   "drills": [
    [
     "Say in Tagalog, without naming who did it: Tom was tricked.",
     [
      "Niloko si Tom."
     ]
    ],
    [
     "Say in Tagalog with a na- verb: We were tricked.",
     [
      "Naloko kami."
     ]
    ],
    [
     "Say politely in Tagalog with na-: I got promoted.",
     [
      "Na-promote po ako."
     ]
    ],
    [
     "Say in Tagalog: We were framed.",
     [
      "Pinagbintangan kami."
     ]
    ],
    [
     "Ask in Tagalog: What was stolen?",
     [
      "Anong nanakaw?"
     ]
    ],
    [
     "Say in Tagalog: It was said that that lady was an actress.",
     [
      "Sinasabi na artista ang babaeng iyon."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "A theft",
   "lines": [
    [
     "A",
     "Anong nanakaw?",
     "What was stolen?"
    ],
    [
     "B",
     "Nanakaw ang kamera ni Mary.",
     "Mary's camera was stolen."
    ],
    [
     "A",
     "Sino ang sisisihin natin?",
     "Who do we blame?"
    ],
    [
     "B",
     "Baka si Tom ang nagnakaw ng kamera ni Mary.",
     "Tom might have stolen Mary's camera."
    ],
    [
     "A",
     "Totoo iyan. Hindi mapagkakatiwalaan ang taong iyan.",
     "That's true. That person is not trustworthy."
    ],
    [
     "B",
     "Tinawagan ko na ang pulis.",
     "I have already called the police."
    ]
   ],
   "qs": [
    {
     "q": "What was stolen?",
     "a": [
      "Mary's camera",
      "a camera"
     ]
    },
    {
     "q": "Whom has B already called?",
     "a": [
      "The police",
      "police"
     ]
    }
   ]
  }
 }
]);
