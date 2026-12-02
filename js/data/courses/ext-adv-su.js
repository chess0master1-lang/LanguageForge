import { advBlock } from './_adv.js';

// Sundanese B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SU = advBlock('su', 25, [
 {
  "level": "A2",
  "title": "Bisa teu …? Asking and telling people to do things",
  "goal": "Give simple instructions to friends, soften them with punten, and ask for favours and permission.",
  "can": [
   "Give a command with the bare verb: Asup ka bangku tukang",
   "Ask for a favour with Bisa teu …? and for permission with Wenang teu …?",
   "Soften a request with punten and let someone do something with ingkeun"
  ],
  "words": [
   [
    "wenang",
    "allowed, may",
    "adj"
   ],
   [
    "nginjeum",
    "borrow",
    "v"
   ],
   [
    "péso",
    "knife",
    "n"
   ],
   [
    "motokeun",
    "take a picture of",
    "v"
   ],
   [
    "ingkeun",
    "let, allow",
    "v"
   ],
   [
    "mundur",
    "step back",
    "v"
   ],
   [
    "garis",
    "line",
    "n"
   ],
   [
    "béré",
    "give (command form)",
    "v"
   ],
   [
    "ala",
    "get, fetch",
    "v"
   ],
   [
    "barang-barang",
    "things, belongings",
    "n"
   ],
   [
    "deuleu",
    "look, watch",
    "v"
   ],
   [
    "geura",
    "go on, hurry and",
    "particle"
   ],
   [
    "gancang",
    "fast, quick",
    "adj"
   ],
   [
    "bangku",
    "seat, bench",
    "n"
   ]
  ],
  "grammar": {
   "title": "Commands, favours and permission",
   "summary": "A command is just the verb at the front of the sentence: Béré aing itu hiji (Give me that one).",
   "body": [
    "Sundanese verbs carry no person endings, so a command is simply the plain verb placed first: **Asup** ka bangku tukang (Get in the back seat), **Deuleu** aing ayeuna (Watch me now), **Ala** barang-barang manéh (Get your things). With **béré** (give) the person who receives comes straight after the verb: **Béré aing itu hiji** (Give me that one).",
    "To sound polite, put **punten** in front of the command: **Punten mundur** jeung tetep di tukangeun garis (Please step back and keep behind the line). **ingkeun** + person + verb means 'let someone do something': **Punten, ingkeun aing ngomong ka inya** (Please let me talk to him).",
    "To ask someone to do something for you, turn it into a yes/no question with **bisa teu** (can … or not?) followed by the verb: **Bisa teu motokeun aing?** (Can you take a picture of me?). The little word **teu** works as an 'or not?' tag and can also come at the end, as in **Wenang nanya teu?** (Can I ask you some questions?).",
    "To ask permission for yourself, use **wenang** (allowed): **Wenang teu aing nginjeum péso manéh?** (May I borrow your knife?). To hurry someone along, use **geura** before the adjective: **Geura leuwi gancang** (Speed up).",
    "All of these examples use loma forms such as **aing** (I) and **manéh** (you), which are for close friends and family; with elders and strangers keep to the lemes forms you learned at A1."
   ],
   "ex": [
    [
     "Asup ka bangku tukang",
     "Get in the back seat."
    ],
    [
     "Béré aing itu hiji.",
     "Give me that one."
    ],
    [
     "Punten mundur jeung tetep di tukangeun garis.",
     "Please step back and keep behind the line."
    ],
    [
     "Bisa teu motokeun aing?",
     "Can you take a picture of me?"
    ],
    [
     "Wenang teu aing nginjeum péso manéh?",
     "May I borrow your knife?"
    ],
    [
     "Punten, ingkeun aing ngomong ka inya.",
     "Please let me talk to him."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: Give me that one.",
     [
      "Béré aing itu hiji."
     ]
    ],
    [
     "Ask a friend in Sundanese: May I borrow your knife?",
     [
      "Wenang teu aing nginjeum péso manéh?"
     ]
    ],
    [
     "Ask a friend in Sundanese: Can you take a picture of me?",
     [
      "Bisa teu motokeun aing?"
     ]
    ],
    [
     "Tell a friend in Sundanese: Get in the back seat.",
     [
      "Asup ka bangku tukang"
     ]
    ],
    [
     "Say in Sundanese, politely: Please let me talk to him.",
     [
      "Punten, ingkeun aing ngomong ka inya."
     ]
    ],
    [
     "Tell a friend in Sundanese: Watch me now.",
     [
      "Deuleu aing ayeuna."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saméméh angkat",
   "lines": [
    [
     "A",
     "Ala barang-barang manéh. Asup ka bangku tukang.",
     "Get your things. Get in the back seat."
    ],
    [
     "B",
     "Wenang nanya teu?",
     "Can I ask you something?"
    ],
    [
     "A",
     "Naon?",
     "What?"
    ],
    [
     "B",
     "Bisa teu motokeun aing?",
     "Can you take a picture of me?"
    ],
    [
     "A",
     "Punten, geura leuwi gancang.",
     "Please, hurry up."
    ],
    [
     "B",
     "Béré aing waktu saeutik deui.",
     "Give me just a little more time."
    ],
    [
     "A",
     "Deuleu aing ayeuna.",
     "Look at me now."
    ],
    [
     "B",
     "Hatur nuhun!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Where does A tell B to sit?",
     "a": [
      "In the back seat",
      "The back seat"
     ]
    },
    {
     "q": "What favour does B ask for?",
     "a": [
      "A picture",
      "To take a picture of B"
     ]
    }
   ]
  },
  "text": {
   "title": "Tom keur mumuru",
   "kind": "Story",
   "paras": [
    [
     "Tom keur mumuru. Tom leumpang ka mobilna tuluy asup.",
     "Tom is in a great hurry. Tom walks over to his car and gets in."
    ],
    [
     "Tom ngomong ka Mary: \"Ala barang-barang manéh. Asup ka bangku tukang.\"",
     "Tom says to Mary: \"Get your things. Get in the back seat.\""
    ],
    [
     "Mary nanya: \"Bisa teu motokeun aing?\" Tom ngomong: \"Henteu. Geura leuwi gancang!\"",
     "Mary asks: \"Can you take a picture of me?\" Tom says: \"No. Hurry up!\""
    ]
   ],
   "qs": [
    {
     "q": "Why is Tom impatient?",
     "a": [
      "He is in a great hurry",
      "He is in a hurry"
     ]
    },
    {
     "q": "What does Tom answer when Mary asks for a picture?",
     "a": [
      "No",
      "He says no"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is coming with you on a day trip by car. Write a short message in loma Sundanese telling them what to bring and where to sit, asking permission to borrow something and asking them for one favour.",
   "sub": "Two or three bare-verb commands, one Wenang teu …? question, one Bisa teu …? question, and punten to soften at least one request.",
   "use": [
    "wenang",
    "nginjeum",
    "motokeun"
   ],
   "model": [
    "Ala barang-barang manéh. Asup ka bangku tukang. Wenang teu aing nginjeum péso manéh? Bisa teu motokeun aing? Punten, geura leuwi gancang.",
    "Mixes plain commands with polite permission and favour questions, and softens the last request with punten."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tuluy, sanggeus, nalika: telling a story in order",
  "goal": "Narrate a sequence of past events, linking them with tuluy, sanggeus, nalika and saméméh.",
  "can": [
   "Chain actions in order with tuluy: Tom leumpang ka mobilna tuluy asup",
   "Open a clause with sanggeus (after), nalika (when) or saméméh (before)"
  ],
  "words": [
   [
    "tuluy",
    "and then",
    "conj"
   ],
   [
    "sanggeus",
    "after",
    "conj"
   ],
   [
    "nalika",
    "when",
    "conj"
   ],
   [
    "saméméh",
    "before",
    "conj"
   ],
   [
    "lampah",
    "walk, journey",
    "n"
   ],
   [
    "nepi",
    "arrive, reach",
    "v"
   ],
   [
    "keset",
    "doormat",
    "n"
   ],
   [
    "kasesel",
    "trip over",
    "v"
   ],
   [
    "tikusruk",
    "fall flat",
    "v"
   ],
   [
    "leuweung",
    "forest",
    "n"
   ],
   [
    "supa",
    "mushroom",
    "n"
   ],
   [
    "kaluar",
    "go out",
    "v"
   ],
   [
    "mulin",
    "play",
    "v"
   ],
   [
    "nurub",
    "shut",
    "v"
   ]
  ],
  "grammar": {
   "title": "Narrating events in sequence",
   "summary": "tuluy links actions in the order they happened: Tom leumpang ka mobilna tuluy asup (Tom walked over to his car and got in).",
   "body": [
    "Sundanese has no past tense, so a story is told with plain verbs and the order of events does the work. The connector **tuluy** (and then) joins one action to the next: **Tom leumpang ka mobilna tuluy asup** (Tom walked over to his car and got in); **Aing buka panto mobil tuluy paut tom kaluar mobil** (I opened the car door and pulled Tom out of the car).",
    "**sanggeus** (after) opens a clause that sets up the next event: **Sanggeus sapuluh menit lampah, urang nepi ka musium** (After ten minutes' walk we came to the museum); **Sanggeus Felix nurub pantona, Sandra gancang ka stasiun** (After Felix shut the door, Sandra sped off towards the station).",
    "**nalika** (when) sets the scene, and the main event follows; it combines well with **tuluy**: **Nalika aing asup ka imah, aing kasesel ku keset tuluy tikusruk** (When I entered the house, I tripped on the doormat and fell over).",
    "**saméméh** (before) works the same way; the corpus also spells it **seméméh**: **Méri datang seméméh aing nangti sapuluh menit** (Mary came before I had waited ten minutes); **Hirup téh leumpang pondok saméméh saré nu salawasna** (Life is a short walk before eternal sleep)."
   ],
   "ex": [
    [
     "Tom leumpang ka mobilna tuluy asup.",
     "Tom walked over to his car and got in."
    ],
    [
     "Diego leumpang asup tuluy turub panto ditukangna.",
     "Diego walked inside and shut the door behind him."
    ],
    [
     "Sanggeus sapuluh menit lampah, urang nepi ka musium.",
     "After ten minutes' walk we came to the museum."
    ],
    [
     "Sanggeus Felix nurub pantona, Sandra gancang ka stasiun.",
     "After Felix shut the door, Sandra sped off towards the station."
    ],
    [
     "Nalika aing asup ka imah, aing kasesel ku keset tuluy tikusruk.",
     "When I entered the house, I tripped on the doormat and fell over."
    ],
    [
     "Méri datang seméméh aing nangti sapuluh menit.",
     "Mary came before I had waited ten minutes."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: Tom walked over to his car and got in.",
     [
      "Tom leumpang ka mobilna tuluy asup."
     ]
    ],
    [
     "Say in Sundanese: After ten minutes' walk we came to the museum.",
     [
      "Sanggeus sapuluh menit lampah, urang nepi ka musium."
     ]
    ],
    [
     "Say in Sundanese: When I entered the house, I tripped on the doormat and fell over.",
     [
      "Nalika aing asup ka imah, aing kasesel ku keset tuluy tikusruk."
     ]
    ],
    [
     "Say in Sundanese: Diego walked inside and shut the door behind him.",
     [
      "Diego leumpang asup tuluy turub panto ditukangna."
     ]
    ],
    [
     "Say in Sundanese: We went into the forest, and there were mushrooms, lots of them!",
     [
      "Urang angkat ka leuweung, tuluy aya supa, loba pisan!"
     ]
    ],
    [
     "Say in Sundanese: Mary came before I had waited ten minutes.",
     [
      "Méri datang seméméh aing nangti sapuluh menit."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Keur naon si Tom?",
   "lines": [
    [
     "A",
     "Keur naon si Tom?",
     "What has Tom been doing?"
    ],
    [
     "B",
     "Tom leumpang ka mobilna tuluy asup.",
     "Tom walked over to his car and got in."
    ],
    [
     "A",
     "Tuluy?",
     "And then?"
    ],
    [
     "B",
     "Aing buka panto mobil tuluy paut Tom kaluar mobil.",
     "I opened the car door and pulled Tom out of the car."
    ],
    [
     "A",
     "Naha?",
     "Why?"
    ],
    [
     "B",
     "Tom nginum loba pisan ieu peuting.",
     "Tom drank far too much last night."
    ]
   ],
   "qs": [
    {
     "q": "What did Tom do first?",
     "a": [
      "He walked to his car and got in",
      "Got into his car"
     ]
    },
    {
     "q": "Why did B pull Tom out of the car?",
     "a": [
      "Tom had drunk too much",
      "He drank too much"
     ]
    }
   ]
  },
  "text": {
   "title": "Poé di leuweung",
   "kind": "Story",
   "paras": [
    [
     "Aing hayang angkat kaluar tuluy mulin. Urang angkat ka leuweung, tuluy aya supa, loba pisan!",
     "I wanted to go outside and play. We went into the forest, and there were mushrooms, lots of them!"
    ],
    [
     "Sanggeus sapuluh menit lampah, urang nepi ka walungan. Tuluy urang balik ka imah.",
     "After ten minutes' walk we came to the river. Then we went back home."
    ],
    [
     "Nalika aing asup ka imah, aing kasesel ku keset tuluy tikusruk.",
     "When I entered the house, I tripped on the doormat and fell over."
    ]
   ],
   "qs": [
    {
     "q": "What did they find in the forest?",
     "a": [
      "Mushrooms",
      "Lots of mushrooms"
     ]
    },
    {
     "q": "What happened when the narrator entered the house?",
     "a": [
      "They tripped on the doormat and fell over",
      "Tripped and fell"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tom ngomong …: reporting what someone said",
  "goal": "Report what other people said, told you or asked, with ngomong, yén, nyaur and nanya.",
  "can": [
   "Report a statement with ngomong, with or without yén: Tom ngomong Mary keur di Boston",
   "Say who was told with ngomong ka …, nyaur ka … or béwarakeun",
   "Talk about questions with nanya"
  ],
  "words": [
   [
    "ngomong",
    "say, speak",
    "v"
   ],
   [
    "yén",
    "that (introducing a clause)",
    "conj"
   ],
   [
    "nyaur",
    "tell, say",
    "v"
   ],
   [
    "ngabejaan",
    "tell, report",
    "v"
   ],
   [
    "béwarakeun",
    "tell, inform",
    "v"
   ],
   [
    "nanya",
    "ask",
    "v"
   ],
   [
    "patatanyaan",
    "questions",
    "n"
   ],
   [
    "daék",
    "be willing, want",
    "v"
   ],
   [
    "séwa",
    "rent",
    "n"
   ],
   [
    "naékkeun",
    "raise",
    "v"
   ],
   [
    "harga",
    "price",
    "n"
   ],
   [
    "ngamaksud",
    "intend",
    "v"
   ],
   [
    "menang",
    "win",
    "v"
   ],
   [
    "nulungan",
    "help",
    "v"
   ]
  ],
  "grammar": {
   "title": "Reporting statements and questions",
   "summary": "Put the speech verb first and the words reported after it: Tom ngomong Mary keur di Boston (Tom said that Mary was in Boston).",
   "body": [
    "To report what someone said, give the speaker, the verb **ngomong** (say) and then the reported words as an ordinary sentence. Because Sundanese has no past tense, nothing in the reported part changes: **Tom ngomong Mary keur di Boston** (Tom said that Mary was in Boston) keeps the same **keur** the speaker used.",
    "The word **yén** (that) can introduce the reported part, as in **Meri ngomong yén inya hayang dikuburkeun didieu** (Mary says that she wants to be buried here), but it is often left out: **Inya ngomong inya daék datang ogé** (She says she wants to come, too).",
    "To say who was told, add **ka** + person after the verb: **Inya ngomong ka aing inya resep ngalakukeun éta** (He told me he likes to do that); **Inya nyaur ka aing inya kudu ngalakukeun eta** (He told me he had to do that). **béwarakeun** takes the listener directly: **Tom béwarakeun aing yén Inya kira Mary téh bared** (Tom told me that he thought that Mary had been hurt).",
    "As in English, the pronouns follow the reporter's point of view: the landlord's words 'I want to raise the rent' become **Nu boga taneuhna ngomong inya rék naékkeun harga séwa** (The landlord says he wants to raise the rent).",
    "For asking, use **nanya** (ask): **Kunaon manéh nanya patatanyaan ieu?** (Why are you asking all these questions?)."
   ],
   "ex": [
    [
     "Tom ngomong Mary keur di Boston.",
     "Tom said that Mary was in Boston."
    ],
    [
     "Inya ngomong inya daék datang ogé.",
     "She says she wants to come, too."
    ],
    [
     "Nu boga taneuhna ngomong inya rék naékkeun harga séwa.",
     "The landlord says he wants to raise the rent."
    ],
    [
     "Inya ngomong ka aing inya resep ngalakukeun éta.",
     "He told me he likes to do that."
    ],
    [
     "Tom ngomong inya ngamaksud pikeun menang.",
     "Tom said that he intended to win."
    ],
    [
     "Kunaon manéh nanya patatanyaan ieu?",
     "Why are you asking all these questions?"
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: Tom said that Mary was in Boston.",
     [
      "Tom ngomong Mary keur di Boston."
     ]
    ],
    [
     "Say in Sundanese: The landlord says he wants to raise the rent.",
     [
      "Nu boga taneuhna ngomong inya rék naékkeun harga séwa."
     ]
    ],
    [
     "Say in Sundanese: She says she wants to come, too.",
     [
      "Inya ngomong inya daék datang ogé."
     ]
    ],
    [
     "Say in Sundanese: Tom said that he intended to win.",
     [
      "Tom ngomong inya ngamaksud pikeun menang."
     ]
    ],
    [
     "Say in Sundanese, using ngomong ka: He told me he likes to do that.",
     [
      "Inya ngomong ka aing inya resep ngalakukeun éta."
     ]
    ],
    [
     "Ask a friend in Sundanese: Why are you asking all these questions?",
     [
      "Kunaon manéh nanya patatanyaan ieu?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Harga séwa",
   "lines": [
    [
     "A",
     "Aya naon?",
     "What happened?"
    ],
    [
     "B",
     "Nu boga taneuhna ngomong inya rék naékkeun harga séwa.",
     "The landlord says he wants to raise the rent."
    ],
    [
     "A",
     "Naha?",
     "Why?"
    ],
    [
     "B",
     "Aing teu nyaho. Inya teu ngomong nanaon deui.",
     "I don't know. He didn't say anything else."
    ],
    [
     "A",
     "Tom ngomong inya daék nulungan urang.",
     "Tom says he is willing to help us."
    ],
    [
     "B",
     "Tom ngomong ka aing inya teu resep ngalakukeun eta.",
     "Tom told me that he didn't like doing that."
    ],
    [
     "A",
     "Bejakeun teu ka inya?",
     "Should we tell him?"
    ]
   ],
   "qs": [
    {
     "q": "What does the landlord want to do?",
     "a": [
      "Raise the rent",
      "Put the rent up"
     ]
    },
    {
     "q": "What did Tom tell B?",
     "a": [
      "That he didn't like doing that",
      "He doesn't like doing that"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Kungsi: experiences and things never done",
  "goal": "Talk about experiences you have had or never had, how long ago something last happened, and what you should have done.",
  "can": [
   "Say you have done something with kungsi and never with teu kungsi",
   "Say how long it has been with ti … katukang and geus sataun",
   "Regret a missed event with kuduna"
  ],
  "words": [
   [
    "kungsi",
    "have ever, once (experience)",
    "adv"
   ],
   [
    "munggaran",
    "first time",
    "adj"
   ],
   [
    "kalepatan",
    "mistake",
    "n"
   ],
   [
    "sarua",
    "same",
    "adj"
   ],
   [
    "nilai",
    "mark, grade",
    "n"
   ],
   [
    "matematika",
    "mathematics",
    "n"
   ],
   [
    "ngadéngé",
    "hear",
    "v"
   ],
   [
    "katukang",
    "ago, past",
    "adv"
   ],
   [
    "saméméhna",
    "before, previously",
    "adv"
   ],
   [
    "sataun",
    "one year",
    "n"
   ],
   [
    "neuleu",
    "see",
    "v"
   ],
   [
    "kuduna",
    "should have",
    "v"
   ],
   [
    "auman",
    "meeting",
    "n"
   ]
  ],
  "grammar": {
   "title": "Experiences with kungsi",
   "summary": "kungsi marks something that has happened at least once: Aing kungsi neuleu inya didieu (I've seen her around).",
   "body": [
    "Sundanese verbs do not change for past or perfect, so experience is shown with the word **kungsi** before the verb: **Aing kungsi neuleu inya didieu** (I've seen her around).",
    "Put **teu** in front to say never: **Aing teu kungsi ningali ieu awewe saméméhna di hirup aing** (I've never seen this woman before in my life); **Aing teu kungsi meunang nilai alus di matematika** (I never got good marks in maths). With **deui** (again) it describes a habit: **Aing teu kungsi jieun kalepatan nu sarua deui** (I never make the same mistake twice).",
    "To say how long something has not happened, add **ti** + a time + **katukang**: **Aing teu kungsi ngadéngé ti inya ti lima taun katukang** (I haven't heard from her for five years). Another pattern uses **geus** and **ti**: **Ieu geus sataun leuwi ti aing ningali Tom** (It's been over a year since I've seen Tom).",
    "For a first experience, use **munggaran**: **Ieu munggaran aing nyusuan orok aing** (This is the first time I've ever breast-fed my baby). For something you missed, use **kuduna** (should have): **Aing kuduna datang ka auman kamari** (I should've been at yesterday's meeting)."
   ],
   "ex": [
    [
     "Aing kungsi neuleu inya didieu.",
     "I've seen her around."
    ],
    [
     "Aing teu kungsi ningali ieu awewe saméméhna di hirup aing",
     "I've never seen this woman before in my life."
    ],
    [
     "Aing teu kungsi meunang nilai alus di matematika",
     "I never got good marks in maths."
    ],
    [
     "Aing teu kungsi ngadéngé ti inya ti lima taun katukang.",
     "I haven't heard from her for five years."
    ],
    [
     "Ieu geus sataun leuwi ti aing ningali Tom.",
     "It's been over a year since I've seen Tom."
    ],
    [
     "Aing kuduna datang ka auman kamari.",
     "I should've been at yesterday's meeting."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: I've seen her around.",
     [
      "Aing kungsi neuleu inya didieu."
     ]
    ],
    [
     "Say in Sundanese: I never got good marks in maths.",
     [
      "Aing teu kungsi meunang nilai alus di matematika"
     ]
    ],
    [
     "Say in Sundanese: I never make the same mistake twice.",
     [
      "Aing teu kungsi jieun kalepatan nu sarua deui"
     ]
    ],
    [
     "Say in Sundanese: I haven't heard from her for five years.",
     [
      "Aing teu kungsi ngadéngé ti inya ti lima taun katukang."
     ]
    ],
    [
     "Say in Sundanese: It's been over a year since I've seen Tom.",
     [
      "Ieu geus sataun leuwi ti aing ningali Tom."
     ]
    ],
    [
     "Say in Sundanese: I should've been at yesterday's meeting.",
     [
      "Aing kuduna datang ka auman kamari."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Saha awewe ieu?",
   "lines": [
    [
     "A",
     "Manéh kungsi ningali awewe ieu?",
     "Have you ever seen this woman?"
    ],
    [
     "B",
     "Aing teu kungsi ningali ieu awewe saméméhna di hirup aing",
     "I've never seen this woman before in my life."
    ],
    [
     "A",
     "Manéh kungsi ngadéngé ti Tom?",
     "Have you heard from Tom?"
    ],
    [
     "B",
     "Ieu geus sataun leuwi ti aing ningali Tom.",
     "It's been over a year since I've seen Tom."
    ],
    [
     "A",
     "Aing kungsi neuleu inya didieu.",
     "I've seen him around."
    ],
    [
     "B",
     "Aing kuduna datang ka auman kamari.",
     "I should've been at yesterday's meeting."
    ]
   ],
   "qs": [
    {
     "q": "Has B ever seen the woman?",
     "a": [
      "No",
      "Never"
     ]
    },
    {
     "q": "How long is it since B saw Tom?",
     "a": [
      "Over a year",
      "More than a year"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short paragraph for a language-exchange partner about your experiences: something you have done, something you have never done, someone you have not seen for a long time, and one event you should have gone to.",
   "sub": "Uses kungsi and teu kungsi, a time span with ti … or geus sataun, and kuduna for a missed event.",
   "use": [
    "kungsi",
    "kalepatan",
    "kuduna"
   ],
   "model": [
    "Aing kungsi neuleu Tom didieu. Ieu geus sataun leuwi ti aing ningali Tom. Aing teu kungsi meunang nilai alus di matematika. Aing teu kungsi jieun kalepatan nu sarua deui. Aing kuduna datang ka auman kamari.",
    "Moves from a positive experience to never-done statements and ends with a regret, each with the right marker."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Aing rasa …: giving your opinion",
  "goal": "Give and ask for opinions with aing rasa, aing pikir, aing ngarasa and aing yakin, and add a result with jadi.",
  "can": [
   "Give an opinion with aing rasa or aing ngarasa, before or after the statement",
   "Show certainty with aing yakin and hope with aing harep",
   "Ask for an opinion with Siya pikir …?"
  ],
  "words": [
   [
    "rasa",
    "think, feel",
    "v"
   ],
   [
    "pikir",
    "think",
    "v"
   ],
   [
    "ngarasa",
    "feel, think",
    "v"
   ],
   [
    "yakin",
    "sure",
    "adj"
   ],
   [
    "harep",
    "hope",
    "v"
   ],
   [
    "bener",
    "right, true",
    "adj"
   ],
   [
    "gumbira",
    "happy",
    "adj"
   ],
   [
    "sarereya",
    "everybody",
    "pron"
   ],
   [
    "hiji hijina",
    "the only one",
    "phrase"
   ],
   [
    "dipiceun",
    "be thrown away",
    "v"
   ],
   [
    "bedang",
    "stubborn",
    "adj"
   ],
   [
    "paduli",
    "care",
    "v"
   ],
   [
    "jadi",
    "so",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Giving and asking for opinions",
   "summary": "Put aing rasa in front of a statement to give your view: Aing rasa kaos ieu bisa dipiceun we (I think that this shirt can be thrown away).",
   "body": [
    "The commonest way to say 'I think' is **aing rasa** followed by an ordinary sentence, with no word for 'that' needed: **Aing rasa kaos ieu bisa dipiceun we** (I think that this shirt can be thrown away); **Aing rasa aya hal nu teu bener** (I figured something was wrong). It can also come at the end as an afterthought: **Jalma ditu téh guru basa jepang, aing rasa** (That person over there is a Japanese teacher, I think).",
    "**aing ngarasa** works the same way: **Aing ngarasa Tom téh ngan hiji hijina urang kanada didieu** (I think that Tom is the only Canadian here). **aing pikir** often reports what you thought before: **Aing pikir aing ngalakukeun hal alus** (I thought I was being nice).",
    "For a stronger view use **aing yakin** (I'm sure): **Aing yakin Tom bakal bedang** (I'm sure Tom will be stubborn). For a wish about how things are, use **aing harep**: **Aing harep maranéh lapar** (I hope you guys are hungry).",
    "To ask someone's opinion, put **pikir** after the word for 'you': **Siya pikir kabéh bakal paduli lamun urang ngalakukeun itu?** (Do you think that anyone would care if we did that?). To give a reason and its result, **jadi** (so) links two clauses: **Hujan, jadi aing teu lakukeun** (It was raining, so I didn't do that)."
   ],
   "ex": [
    [
     "Aing rasa kaos ieu bisa dipiceun we.",
     "I think that this shirt can be thrown away."
    ],
    [
     "Jalma ditu téh guru basa jepang, aing rasa.",
     "That person over there is a Japanese teacher, I think."
    ],
    [
     "Aing ngarasa Tom téh ngan hiji hijina urang kanada didieu",
     "I think that Tom is the only Canadian here."
    ],
    [
     "Aing yakin Tom bakal bedang.",
     "I'm sure Tom will be stubborn."
    ],
    [
     "Siya pikir kabéh bakal paduli lamun urang ngalakukeun itu?",
     "Do you think that anyone would care if we did that?"
    ],
    [
     "Hujan, jadi aing teu lakukeun",
     "It was raining, so I didn't do that."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese, using aing rasa: I think that this shirt can be thrown away.",
     [
      "Aing rasa kaos ieu bisa dipiceun we."
     ]
    ],
    [
     "Say in Sundanese: I'm sure Tom will be stubborn.",
     [
      "Aing yakin Tom bakal bedang."
     ]
    ],
    [
     "Say in Sundanese, using aing rasa: I think Tom and Mary have left.",
     [
      "Aing rasa Tom jeung Mary geus angkat."
     ]
    ],
    [
     "Say in Sundanese, using aing rasa: I figured something was wrong.",
     [
      "Aing rasa aya hal nu teu bener."
     ]
    ],
    [
     "Ask in Sundanese, using siya pikir: Do you think that anyone would care if we did that?",
     [
      "Siya pikir kabéh bakal paduli lamun urang ngalakukeun itu?"
     ]
    ],
    [
     "Say in Sundanese, using jadi: It was raining, so I didn't do that.",
     [
      "Hujan, jadi aing teu lakukeun"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kaos heubeul",
   "lines": [
    [
     "A",
     "Kaos ieu kumaha?",
     "What about this shirt?"
    ],
    [
     "B",
     "Aing rasa kaos ieu bisa dipiceun we.",
     "I think that this shirt can be thrown away."
    ],
    [
     "A",
     "Siya pikir kabéh bakal paduli lamun urang ngalakukeun itu?",
     "Do you think that anyone would care if we did that?"
    ],
    [
     "B",
     "Henteu. Aing yakin Tom teu bakal paduli.",
     "No. I'm sure Tom won't care."
    ],
    [
     "A",
     "Tom? Aing rasa Tom jeung Mary geus angkat.",
     "Tom? I think Tom and Mary have left."
    ],
    [
     "B",
     "Aing rasa aya hal nu teu bener.",
     "I figured something was wrong."
    ]
   ],
   "qs": [
    {
     "q": "What does B think should happen to the shirt?",
     "a": [
      "It can be thrown away",
      "Throw it away"
     ]
    },
    {
     "q": "What does A think Tom and Mary have done?",
     "a": [
      "They have left",
      "Left"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kaayaan, kahirupan, pamilihan: abstract nouns",
  "goal": "Recognise and use abstract nouns built with ka-…-an and pa-…-an in formal Sundanese.",
  "can": [
   "Relate ka-…-an nouns to their base words: hirup and kahirupan, aman and kaamanan",
   "Relate pa-…-an nouns to verbs: milih and pamilihan, nalungtik and panalungtikan"
  ],
  "words": [
   [
    "kaayaan",
    "situation, condition",
    "n"
   ],
   [
    "kahirupan",
    "life",
    "n"
   ],
   [
    "kasieun",
    "fear",
    "n"
   ],
   [
    "kabutuhan",
    "need, requirement",
    "n"
   ],
   [
    "kaamanan",
    "safety, security",
    "n"
   ],
   [
    "kasalametan",
    "safety",
    "n"
   ],
   [
    "kacilakaan",
    "accident",
    "n"
   ],
   [
    "pamilihan",
    "election",
    "n"
   ],
   [
    "panalungtikan",
    "research, investigation",
    "n"
   ],
   [
    "pamariksaan",
    "inspection, check",
    "n"
   ],
   [
    "pangalaman",
    "experience",
    "n"
   ],
   [
    "paringatan",
    "warning",
    "n"
   ],
   [
    "aman",
    "safe",
    "adj"
   ],
   [
    "nalungtik",
    "investigate",
    "v"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns with ka-…-an and pa-…-an",
   "summary": "Wrapping ka-…-an round a word makes an abstract noun: hirup (alive) gives kahirupan (life), as in kahirupan ti kulawarga Ibrani (the life of the Hebrew family).",
   "body": [
    "Sundanese uses little affixation overall, but formal writing is full of nouns framed by **ka-** in front and **-an** at the end. Set them beside their base words: **hirup** (alive) in **Hirup téh leumpang pondok saméméh saré nu salawasna** gives **kahirupan** (life) in **Lolobana kahirupan ti kulawarga Ibrani kajadian dina rohangan terbuka**; **sieun** (afraid) gives **kasieun** (fear) in **Kasieun kana islam katanem jero dina média kulon**.",
    "The same frame round **aya** (there is) gives **kaayaan** (situation): **Dina sagala kaayaan, anjeun kedah mesen nganggo telepon langsung ka maskapaina** (In all cases, you must book by phone directly with the airline). **aman** (safe) in **zona aman** gives **kaamanan** (safety): **perhatikeun paringatan kaamanan** (pay close attention to safety warnings).",
    "A second frame, **pa-…-an**, names an activity or its result and sits beside a verb: **milih** (vote) in **Urang geus milih** goes with **pamilihan** (election) in **Hukum pamilihan umum Prancis sacara ketat ngatur prosésna**; **nalungtik** (investigate) in **Penyelidikan diayakeun pikeun nalungtik** goes with **panalungtikan** (research) in **ngabantos para élmuwan dina panalungtikanna**.",
    "These nouns behave like any other noun: they take **-na** (its, his) as in **panalungtikanna**, demonstratives after them as in **kacilakaan eta** (that accident), and adjectives after them. Learn them as words in their own right, together with the base word, rather than building new ones yourself."
   ],
   "ex": [
    [
     "Lolobana kahirupan ti kulawarga Ibrani kajadian dina rohangan terbuka.",
     "Most of the life of the Hebrew family happened in the open air."
    ],
    [
     "Dina sagala kaayaan, anjeun kedah mesen nganggo telepon langsung ka maskapaina.",
     "In all cases, you must book by phone directly with the airline."
    ],
    [
     "Angger wéh, nuturkeun nasihat ti aparat, nurut ka sagala tanda, sareng perhatikeun paringatan kaamanan.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "Hukum pamilihan umum Prancis sacara ketat ngatur prosésna.",
     "French electoral law rather strictly codifies the proceedings."
    ],
    [
     "Zayat heunteu raheut dina kacilakaan eta.",
     "Zayat was unhurt in the accident."
    ],
    [
     "Aya rupi-rupi bentuk soca, kompléksna dumasar kana kabutuhan makhlukna.",
     "There are many different constructions of eyes, ranging in complexity depending on the requirements of the organism."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: Zayat was unhurt in the accident.",
     [
      "Zayat heunteu raheut dina kacilakaan eta."
     ]
    ],
    [
     "Say in Sundanese: French electoral law rather strictly codifies the proceedings.",
     [
      "Hukum pamilihan umum Prancis sacara ketat ngatur prosésna."
     ]
    ],
    [
     "Say in Sundanese: In all cases, you must book by phone directly with the airline.",
     [
      "Dina sagala kaayaan, anjeun kedah mesen nganggo telepon langsung ka maskapaina."
     ]
    ],
    [
     "Give the ka-…-an noun meaning 'life' that goes with hirup.",
     [
      "kahirupan"
     ]
    ],
    [
     "Give the ka-…-an noun meaning 'safety' in: anjeun mimiti kedah naliti tempatna pikeun mastikeun ___ anjeun.",
     [
      "kasalametan"
     ]
    ],
    [
     "Say in Sundanese: An inquiry was established to investigate.",
     [
      "Penyelidikan diayakeun pikeun nalungtik."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Kacilakaan di jalan",
   "lines": [
    [
     "A",
     "Aya naon?",
     "What happened?"
    ],
    [
     "B",
     "Aya kacilakaan di jalan.",
     "There was an accident on the road."
    ],
    [
     "A",
     "Kumaha kaayaanna?",
     "What is the situation?"
    ],
    [
     "B",
     "Supir truk eta, anu umurna 64 taun, heunteu ngalaman raheut tina kacilakaan eta.",
     "The truck driver, who is aged 64, was not injured in the crash."
    ],
    [
     "A",
     "Panalungtikan tos dimimitian?",
     "Has the investigation started?"
    ],
    [
     "B",
     "Pulisi nuju mariksaan kajadian eta.",
     "The police are investigating the incident."
    ],
    [
     "A",
     "Kaamanan jalan téh penting pisan.",
     "Road safety is very important."
    ]
   ],
   "qs": [
    {
     "q": "Was the truck driver hurt?",
     "a": [
      "No",
      "He was not injured"
     ]
    },
    {
     "q": "Who is looking into the incident?",
     "a": [
      "The police",
      "Police"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Kahiji, teras: describing a procedure",
  "goal": "Describe a procedure step by step with kahiji, teras and saatos, using kudu / kedah with the di- passive.",
  "can": [
   "Order steps with kahiji, teras, saatos and mimiti",
   "Describe what must be done to an object: sakelar lampu kudu dipaehan",
   "Give the purpose of a step with pikeun and a warning with penting kedah ati-ati"
  ],
  "words": [
   [
    "teras",
    "then",
    "adv"
   ],
   [
    "saatos",
    "after",
    "conj"
   ],
   [
    "bohlam",
    "light bulb",
    "n"
   ],
   [
    "kaduruk",
    "burn out",
    "v"
   ],
   [
    "diganti",
    "be replaced",
    "v"
   ],
   [
    "ngaganti",
    "replace",
    "v"
   ],
   [
    "ati-ati",
    "careful",
    "adj"
   ],
   [
    "sakelar",
    "switch",
    "n"
   ],
   [
    "dipaehan",
    "be turned off",
    "v"
   ],
   [
    "kabel",
    "cable",
    "n"
   ],
   [
    "dilepas",
    "be disconnected",
    "v"
   ],
   [
    "nyabak",
    "touch",
    "v"
   ],
   [
    "hurung",
    "lit, on",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Describing processes and procedures",
   "summary": "kahiji introduces the first step and teras the next: Kahiji, sakelar lampu kudu dipaehan (First, the switch needs to be turned off).",
   "body": [
    "Mark the order of steps with **kahiji** (first), **teras** (then) and **saatos** (after): **Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas** (First, the switch for the light fixture needs to be turned off or the cable disconnected); **Lampuna teras kedah diganti** (The light bulb then needs replacing); **Saatos ratusan jam hurung, éta filamén dina bohlam tungtungna kaduruk** (After hundreds of hours of operation the filament in the bulb eventually burns out). **mimiti** can also mean 'first': **anjeun mimiti kedah naliti tempatna** (you must first survey the scene).",
    "Instructions usually focus on the object, so they combine **kudu** or **kedah** (must) with the **di-** passive you met at B1: **kudu dipaehan** (must be turned off), **kudu dilepas** (must be disconnected), **kedah diganti** (needs replacing). A chain of events can use **teras** between two passives: **Panyakit ieu téh di bawa ku bagong, teras ditularkeun ka manusa liwat reungit** (The disease is carried by pigs, which then migrates to humans through mosquitos).",
    "When you address the reader, use **anjeun kedah** + verb, and give the purpose of the step with **pikeun** + verb: **Pikeun mariksa korban, anjeun mimiti kedah naliti tempatna pikeun mastikeun kasalametan anjeun** (To check the victim, you must first survey the scene to ensure your safety).",
    "Warnings use **penting kedah** (it is necessary to) or a condition with **upami**: **Penting kedah ati-ati lamun ngaganti lampu** (It is necessary to be careful in replacing the light bulb); **Upami anjeun nyeuri kusabab ngabantosan, anjeun ngan saukur ngajantenkeun masalah langkung parah** (If you get hurt trying to help, you may only serve to make matters worse)."
   ],
   "ex": [
    [
     "Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Lampuna teras kedah diganti. Penting kedah ati-ati lamun ngaganti lampu.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Pikeun mariksa korban, anjeun mimiti kedah naliti tempatna pikeun mastikeun kasalametan anjeun.",
     "To check the victim, you must first survey the scene to ensure your safety."
    ],
    [
     "Upami anjeun nyeuri kusabab ngabantosan, anjeun ngan saukur ngajantenkeun masalah langkung parah.",
     "If you get hurt trying to help, you may only serve to make matters worse."
    ],
    [
     "Panyakit ieu téh di bawa ku bagong, teras ditularkeun ka manusa liwat reungit.",
     "The disease is carried by pigs, which then migrates to humans through mosquitos."
    ]
   ],
   "drills": [
    [
     "Say in Sundanese: First, the switch for the light fixture needs to be turned off or the cable disconnected.",
     [
      "Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas."
     ]
    ],
    [
     "Say in Sundanese: The light bulb then needs replacing.",
     [
      "Lampuna teras kedah diganti."
     ]
    ],
    [
     "Say in Sundanese: It is necessary to be careful in replacing the light bulb.",
     [
      "Penting kedah ati-ati lamun ngaganti lampu."
     ]
    ],
    [
     "Say in Sundanese: To check the victim, you must first survey the scene to ensure your safety.",
     [
      "Pikeun mariksa korban, anjeun mimiti kedah naliti tempatna pikeun mastikeun kasalametan anjeun."
     ]
    ],
    [
     "Say in Sundanese: The disease is carried by pigs, which then migrates to humans through mosquitos.",
     [
      "Panyakit ieu téh di bawa ku bagong, teras ditularkeun ka manusa liwat reungit."
     ]
    ],
    [
     "Say in Sundanese: If you get hurt trying to help, you may only serve to make matters worse.",
     [
      "Upami anjeun nyeuri kusabab ngabantosan, anjeun ngan saukur ngajantenkeun masalah langkung parah."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ngaganti lampu",
   "lines": [
    [
     "A",
     "Lampuna teu hurung.",
     "The light isn't on."
    ],
    [
     "B",
     "Bohlam henteu deui berfungsi. Lampuna kedah diganti.",
     "The bulb no longer works. The light bulb needs replacing."
    ],
    [
     "A",
     "Kumaha ngaganti lampu?",
     "How do you replace the bulb?"
    ],
    [
     "B",
     "Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "A",
     "Teras?",
     "Then?"
    ],
    [
     "B",
     "Penting kedah ati-ati lamun ngaganti lampu. Ulah nyabak jero soket.",
     "It is necessary to be careful in replacing the light bulb. Don't touch the inside of the socket."
    ],
    [
     "A",
     "Hatur nuhun.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What must be done first?",
     "a": [
      "Turn off the switch or disconnect the cable",
      "Turn off the switch"
     ]
    },
    {
     "q": "What should A not touch?",
     "a": [
      "The inside of the socket",
      "The socket"
     ]
    }
   ]
  },
  "text": {
   "title": "Ngaganti bohlam",
   "kind": "Article",
   "paras": [
    [
     "Saatos ratusan jam hurung, éta filamén dina bohlam tungtungna kaduruk sareng bohlam henteu deui berfungsi.",
     "After hundreds of hours of operation the filament in the bulb eventually burns out and the light bulb no longer works."
    ],
    [
     "Lampuna teras kedah diganti. Penting kedah ati-ati lamun ngaganti lampu.",
     "The light bulb then needs replacing. It is necessary to be careful in replacing the light bulb."
    ],
    [
     "Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas. ieu teh kusabab listrik na ngalir kana soket anu dina eta soket teh aya bahan metal nu aya dina lampu bohlam nu matak bisa nyetrum anjeun lamun nyabak eta jero soket atawa dasar bohlam nalika dijero soket keneh.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected. This is because electricity flowing into the socket where the metallic part of the bulb sits can give you a severe electric shock if you touch the inside of the socket or the metal base of the bulb while it is still partly in the socket."
    ]
   ],
   "qs": [
    {
     "q": "Why does a light bulb stop working?",
     "a": [
      "The filament burns out",
      "Its filament burns out"
     ]
    },
    {
     "q": "What can happen if you touch the inside of the socket?",
     "a": [
      "You can get an electric shock",
      "An electric shock"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write instructions for a neighbour on how to replace a light bulb safely: say why the bulb needs replacing, give the steps in order and add a safety warning.",
   "sub": "Orders the steps with kahiji and teras, uses kudu / kedah with di- passives, and includes a warning with penting kedah ati-ati.",
   "use": [
    "sakelar",
    "ngaganti",
    "nyabak"
   ],
   "model": [
    "Bohlam henteu deui berfungsi. Lampuna teras kedah diganti. Kahiji, sakelar lampu kudu dipaehan atawa kabel kudu dilepas. Penting kedah ati-ati lamun ngaganti lampu. Ulah nyabak jero soket.",
    "Gives a reason, then ordered steps with passives, and ends with clear warnings."
   ]
  }
 }
]);
