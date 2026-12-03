import { advBlock } from './_adv.js';

// Nigerian Pidgin B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_PCM_2 = advBlock('pcm', 33, [
 {
  "level": "A2",
  "title": "Polite and informal address: madam, oga, mah",
  "goal": "Tell polite address with madam from informal, direct talk with mah and make.",
  "can": [
   "Address a woman politely with madam, as in Naim I say toh madam",
   "Offer or ask to do something with mah and mey: Mah I tell you dat one",
   "Give informal commands with make and sit down"
  ],
  "words": [
   [
    "mah",
    "let me",
    "particle"
   ],
   [
    "mey",
    "let me, should I",
    "particle"
   ],
   [
    "meh",
    "let it be, may",
    "particle"
   ],
   [
    "ma",
    "tag at the end of a question, right",
    "particle"
   ],
   [
    "toh",
    "well (to start a reply)",
    "particle"
   ],
   [
    "no wahala",
    "no problem",
    "phrase"
   ],
   [
    "keep quiet",
    "be quiet",
    "phrase"
   ],
   [
    "sit down",
    "sit down",
    "phrase"
   ],
   [
    "calm down",
    "calm down",
    "phrase"
   ],
   [
    "bread",
    "bread",
    "n"
   ]
  ],
  "grammar": {
   "title": "Polite and informal address: madam, mah, make",
   "summary": "Use a title like madam to address someone politely, as in Naim I say toh madam (Then I said, well, ma'am), and mah to offer: Mah I tell you dat one (Let me tell you that).",
   "body": [
    "To address a woman respectfully, put **madam** after the opening word, as in **Naim I say toh madam, if na so, I no stay again o.** The speaker is polite but still firm. Compare **Say mama, dat no be mathematics!**, where **mama** is a warmer, more direct way to address a woman.",
    "To offer or to ask for permission to do something yourself, start with **mah** or **mey** plus I: **Mah I tell you dat one.** (Let me clarify that.) and **Or mey I carry di bread ma.** (Or should I take the bread, right.). The little word **ma** at the end of the second sentence makes the offer sound like a question.",
    "To tell other people what should happen, use **make**: **Make dem no come!** (Don't let them come!). To say the same thing in a casual, direct way, a bare command is enough: **Sit down, watch your ball.** is how friends talk, not how you address a stranger.",
    "Use **no wahala** to reassure someone, as in **So I tell am sey no wahala.** (So I told him, no problem.)."
   ],
   "ex": [
    [
     "Naim I say toh madam, if na so, I no stay again o.",
     "Then I said, \"well, ma'am, if that's so, I'm not staying anymore.\""
    ],
    [
     "Say mama, dat no be mathematics!",
     "The teacher said, \"lady, this isn't math.\""
    ],
    [
     "Mah I tell you dat one.",
     "Let me clarify that."
    ],
    [
     "Or mey I carry di bread ma.",
     "Or should I take the bread, right."
    ],
    [
     "Make dem no come!",
     "Don't let them come!"
    ],
    [
     "Sit down, watch your ball.",
     "\"Sit down and watch your game.\""
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Let me tell you that (let me clarify that).",
     [
      "Mah I tell you dat one."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Don't let them come!",
     [
      "Make dem no come!"
     ]
    ],
    [
     "Say in Nigerian Pidgin: Let him shout.",
     [
      "Meh e dey shout."
     ]
    ],
    [
     "Say in Nigerian Pidgin: So I told him, no problem.",
     [
      "So I tell am sey no wahala."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Sit down and watch your game.",
     [
      "Sit down, watch your ball."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Let me use it to make a call.",
     [
      "Mey I use am make call."
     ]
    ]
   ],
   "mistake": [
    "Mah dem no come!",
    "Make dem no come!",
    "In the examples mah is used with I to say let me (Mah I tell you dat one). To tell other people what should not happen, use make: Make dem no come!"
   ]
  },
  "dialogue": {
   "title": "Polite or direct?",
   "lines": [
    [
     "A",
     "Sit down, watch your ball.",
     "Sit down and watch your game."
    ],
    [
     "B",
     "Mama say come on, keep quiet!",
     "My mum said, \"come on, keep quiet!\""
    ],
    [
     "A",
     "So I tell am sey no wahala.",
     "So I told him, \"no problem.\""
    ],
    [
     "B",
     "Or mey I carry di bread ma.",
     "Or should I take the bread, right."
    ],
    [
     "A",
     "Naim I say toh madam, if na so, I no stay again o.",
     "Then I said, \"well, ma'am, if that's so, I'm not staying anymore.\""
    ],
    [
     "B",
     "Mah I tell you dat one.",
     "Let me clarify that."
    ]
   ],
   "qs": [
    {
     "q": "What does the first speaker tell the other to do?",
     "a": [
      "sit down and watch the game",
      "sit down"
     ]
    },
    {
     "q": "What does B offer to carry?",
     "a": [
      "the bread",
      "bread"
     ]
    },
    {
     "q": "Which polite title does A use when speaking to a woman?",
     "a": [
      "madam",
      "ma'am"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "A shopkeeper, a woman you do not know, says you cannot stay. Reply that if so you are leaving, respectfully but firmly.",
    "criteria": [
     "Addresses her with the respectful word for a woman",
     "States that you are not staying"
    ],
    "model": [
     "Naim I say toh madam, if na so, I no stay again o.",
     "Then I said, \"well, ma'am, if that's so, I'm not staying anymore.\""
    ],
    "evidence": [
     "Naim I say toh madam, if na so, I no stay again o.",
     "Then I said, \"well, ma'am, if that's so, I'm not staying anymore.\""
    ]
   },
   {
    "prompt": "You are helping carry things and want to offer to take the bread, put as a question to the other person.",
    "criteria": [
     "Starts with the word for offering to do something yourself",
     "Ends with the little word that makes it sound like a question"
    ],
    "model": [
     "Or mey I carry di bread ma.",
     "Or should I take the bread, right."
    ],
    "evidence": [
     "Or mey I carry di bread ma.",
     "Or should I take the bread, right."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal: una, radio talk and street talk",
  "goal": "Tell broadcast-style Pidgin addressed to a group from casual street talk.",
  "can": [
   "Address an audience with una, as in Make una still remember",
   "Open and close a broadcast with Allright ehm and dat na di informate we don bring for una",
   "Report news with dem talk sey in a formal tone and keep o and sef for informal talk"
  ],
  "words": [
   [
    "una",
    "you (plural, to a group)",
    "phrase"
   ],
   [
    "informate",
    "news, information",
    "n"
   ],
   [
    "tory",
    "story",
    "n"
   ],
   [
    "establishment",
    "establishment, organisation",
    "n"
   ],
   [
    "studio",
    "studio",
    "n"
   ],
   [
    "pharmacist",
    "pharmacist",
    "n"
   ],
   [
    "parliament",
    "parliament",
    "n"
   ],
   [
    "remember",
    "remember",
    "v"
   ],
   [
    "ehm",
    "um (hesitation)",
    "particle"
   ],
   [
    "alright",
    "alright (to open or move on)",
    "particle"
   ]
  ],
  "grammar": {
   "title": "Register: speaking to an audience and reporting news",
   "summary": "A broadcaster speaks to a group with una, as in Allright ehm and dat na di informate we don bring for una again today (Alright, and that's the news we brought your way again today).",
   "body": [
    "Radio and TV presenters in the examples address the listeners as a group with **una**: **Allright ehm and dat na di informate we don bring for una again today.** The same word appears in **Ehm I be wan give una tory on, on how our establishment kick start.** and in the reminder **By one p.m., make una still remember Isaac Onoja, pharmacist Isaac Onoja too go join us inside studio.**",
    "The same **make una** also gives a direct instruction to a group in everyday speech: **Make una see sey na me be dis.** (You should see that this is I, myself.). So una is the plural word whether the speaker is on air or not.",
    "News is reported at a distance with **dem talk sey**: **Di ISIS attack, dem talk sey na for inside parliament building o.** (The ISIS attack reportedly happened in the parliament building.). A presenter names people and places, opens with **Allright**, and uses **ehm** only briefly.",
    "Street talk is more personal and direct. In **You know sey we dey carry am raw, fresh as e comot for ground.** the speaker uses you and goes straight to the point, and a final **o** adds a friendly or emphatic tone, as in **Mah I tell you!**"
   ],
   "ex": [
    [
     "Allright ehm and dat na di informate we don bring for una again today.",
     "Alright, um... and that's the news we brought your way again today."
    ],
    [
     "Ehm I be wan give una tory on, on how our establishment kick start.",
     "Uh... I want to tell you a story on, on how our establishment was kick started."
    ],
    [
     "By one p.m., make una still remember Isaac Onoja, pharmacist Isaac Onoja too go join us inside studio.",
     "Also remember that at one pm, Isaac Onoja, a pharmacist, will also join us in the studio."
    ],
    [
     "Di ISIS attack, dem talk sey na for inside parliament building o.",
     "The ISIS attack reportedly happened in the parliament building."
    ],
    [
     "Make una see sey na me be dis.",
     "You should see that this is I, myself."
    ],
    [
     "You know sey we dey carry am raw, fresh as e comot for ground.",
     "You know that we take it raw... crude, just as it comes from the ground."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Alright, and that's the news we brought your way again today.",
     [
      "Allright ehm and dat na di informate we don bring for una again today."
     ]
    ],
    [
     "Say in Nigerian Pidgin: You should see that this is I, myself.",
     [
      "Make una see sey na me be dis."
     ]
    ],
    [
     "Say in Nigerian Pidgin: I want to tell you (all) a story on how our establishment was kick started.",
     [
      "Ehm I be wan give una tory on, on how our establishment kick start."
     ]
    ],
    [
     "Say in Nigerian Pidgin: The ISIS attack reportedly happened in the parliament building.",
     [
      "Di ISIS attack, dem talk sey na for inside parliament building o."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Let me tell you!",
     [
      "Mah I tell you!"
     ]
    ]
   ],
   "mistake": [
    "Allright ehm and dat na di informate we don bring for you again today.",
    "Allright ehm and dat na di informate we don bring for una again today.",
    "In the broadcast examples the presenter addresses the listeners as a group with una (bring for una, give una tory), so use una, not you."
   ]
  },
  "dialogue": {
   "title": "On air",
   "lines": [
    [
     "A",
     "Allright ehm and dat na di informate we don bring for una again today.",
     "Alright, um... and that's the news we brought your way again today."
    ],
    [
     "B",
     "Di ISIS attack, dem talk sey na for inside parliament building o.",
     "The ISIS attack reportedly happened in the parliament building."
    ],
    [
     "A",
     "Ehm I be wan give una tory on, on how our establishment kick start.",
     "Uh... I want to tell you a story on, on how our establishment was kick started."
    ],
    [
     "B",
     "De con still open Wazobia Mass TV, and na Pidgin station.",
     "They opened Wazobia Mass TV, and it's a Pidgin Station."
    ],
    [
     "A",
     "By one p.m., make una still remember Isaac Onoja, pharmacist Isaac Onoja too go join us inside studio.",
     "Also remember that at one pm, Isaac Onoja, a pharmacist, will also join us in the studio."
    ],
    [
     "B",
     "Make una see sey na me be dis.",
     "You should see that this is I, myself."
    ]
   ],
   "qs": [
    {
     "q": "Who does the presenter tell to remember Isaac Onoja?",
     "a": [
      "the listeners",
      "una, the listeners"
     ]
    },
    {
     "q": "What is Isaac Onoja's job?",
     "a": [
      "pharmacist"
     ]
    },
    {
     "q": "What kind of station is Wazobia Mass TV?",
     "a": [
      "a Pidgin station",
      "Pidgin"
     ]
    }
   ]
  },
  "text": {
   "title": "Morning programme",
   "kind": "Article",
   "paras": [
    [
     "Allright ehm and dat na di informate we don bring for una again today. De con still open Wazobia Mass TV, and na Pidgin station.",
     "Alright, um... and that's the news we brought your way again today. They opened Wazobia Mass TV, and it's a Pidgin Station."
    ],
    [
     "Di ISIS attack, dem talk sey na for inside parliament building o. Den di Oba of Benin go, go address di people dose wey go palace o.",
     "The ISIS attack reportedly happened in the parliament building. Then the Oba of Benin will, will address the people, those who went to the palace."
    ],
    [
     "By one p.m., make una still remember Isaac Onoja, pharmacist Isaac Onoja too go join us inside studio. Alright for inside entertainment gist, country star Senyatuwe, na im go play now live inside UK.",
     "Also remember that at one pm, Isaac Onoja, a pharmacist, will also join us in the studio. Alright, in entertainment news, country star, Senyatuwe, will play live in the UK."
    ]
   ],
   "qs": [
    {
     "q": "Where is the attack reported to have happened?",
     "a": [
      "in the parliament building",
      "parliament building"
     ]
    },
    {
     "q": "Who will play live in the UK?",
     "a": [
      "Senyatuwe",
      "country star Senyatuwe"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are a radio presenter closing the news bulletin and telling your listeners that this was the news brought to them today.",
    "criteria": [
     "Opens with the presenter's opening word",
     "Uses the group word for the listeners"
    ],
    "model": [
     "Allright ehm and dat na di informate we don bring for una again today.",
     "Alright, um... and that's the news we brought your way again today."
    ],
    "evidence": [
     "Allright ehm and dat na di informate we don bring for una again today.",
     "Alright, um... and that's the news we brought your way again today."
    ]
   },
   {
    "prompt": "You are reporting at a distance, as news, that an attack reportedly happened in the parliament building.",
    "criteria": [
     "Uses the phrase that marks news as reported",
     "Names the place of the attack"
    ],
    "model": [
     "Di ISIS attack, dem talk sey na for inside parliament building o.",
     "The ISIS attack reportedly happened in the parliament building."
    ],
    "evidence": [
     "Di ISIS attack, dem talk sey na for inside parliament building o.",
     "The ISIS attack reportedly happened in the parliament building."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Make una compare: persuading and urging",
  "goal": "Persuade an audience by urging with make we and make una, warning with if and giving reasons with because.",
  "can": [
   "Urge a group with make we and make una: Make we journey through dis season well",
   "Warn about consequences with if ... go: If na starch ... or make e no overtay because if e tay too much",
   "Close a case with because and a personal commitment such as And me I get dat mind say"
  ],
  "words": [
   [
    "compare",
    "compare",
    "v"
   ],
   [
    "journey",
    "travel, go through",
    "v"
   ],
   [
    "season",
    "season, period",
    "n"
   ],
   [
    "mercy",
    "mercy",
    "n"
   ],
   [
    "contribute",
    "contribute",
    "v"
   ],
   [
    "society",
    "society",
    "n"
   ],
   [
    "danger",
    "danger",
    "n"
   ],
   [
    "believe",
    "believe",
    "v"
   ],
   [
    "history",
    "history",
    "n"
   ],
   [
    "solution",
    "solution",
    "n"
   ],
   [
    "continue",
    "continue",
    "v"
   ]
  ],
  "grammar": {
   "title": "Persuasion and rhetorical structure",
   "summary": "Speakers urge their audience with make we or make una, as in Make we journey through dis season well, well (Let's journey through this season beautifully).",
   "body": [
    "To invite a group to act together, begin with **make we**: **Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us.** The urging is followed by a promise introduced with **we go see sey**.",
    "To press the audience to weigh something, repeat the verb and use **make una**: **So compare, make una compare di money wey you go pay with di danger wey go happen if dat house burn!** The **if** clause names the danger that gives the appeal its force.",
    "To commit yourself, use **make I** or **I get dat mind say**: **But make I just continue to do my own things di way wey I believe am, and God go really see me through.** and **And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better.**",
    "To build a case, give a reason with **because**. **We dey bow to people wey dey lie to us, we dey bow to traditionalists, we dey bow to different people, all, because we want money.** repeats the same clause for rhythm and ends on the reason. A warning can use because and if together: **Make e no overtay because if e tay too much, even di leaves, e go change colour ehen, and maybe di nutritional value go destroy.**"
   ],
   "ex": [
    [
     "Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us.",
     "Let's journey through this season beautifully and we will discover that the mercy of God will be upon us."
    ],
    [
     "So compare, make una compare di money wey you go pay with di danger wey go happen if dat house burn!",
     "So compare... you should compare the amount you will pay to the danger that will come up if that house gets burnt!"
    ],
    [
     "But make I just continue to do my own things di way wey I believe am, and God go really see me through.",
     "But I should just continue to do my things the way I believe it should be done, and God will really see me through."
    ],
    [
     "And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better.",
     "And myself, I know that I can also do my part to make society and our country a better place."
    ],
    [
     "We dey bow to people wey dey lie to us, we dey bow to traditionalists, we dey bow to different people, all, because we want money.",
     "We bow to people who lie to us, we bow to traditionalists, we bow to different people, all because we want money."
    ],
    [
     "Make e no overtay because if e tay too much, even di leaves, e go change colour ehen, and maybe di nutritional value go destroy.",
     "Don't keep it on the fire for too long because if it stays for too long, even the leaves, they will change color, uhuh... and maybe the nutritional value will get destroyed."
    ]
   ],
   "drills": [
    [
     "Say in Nigerian Pidgin: Let's journey through this season beautifully and we will discover that the mercy of God will be upon us.",
     [
      "Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us."
     ]
    ],
    [
     "Say in Nigerian Pidgin: So compare... you should compare the amount you will pay to the danger that will come up if that house gets burnt!",
     [
      "So compare, make una compare di money wey you go pay with di danger wey go happen if dat house burn!"
     ]
    ],
    [
     "Say in Nigerian Pidgin: But I should just continue to do my things the way I believe it should be done, and God will really see me through.",
     [
      "But make I just continue to do my own things di way wey I believe am, and God go really see me through."
     ]
    ],
    [
     "Say in Nigerian Pidgin: And myself, I know that I can also do my part to make society and our country a better place.",
     [
      "And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better."
     ]
    ],
    [
     "Say in Nigerian Pidgin: Even if you call for two million years, I will not answer your call because I said send a text message.",
     [
      "If you call for two million year sef, I no go pick your call because I say send text message."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Making the case",
   "lines": [
    [
     "A",
     "So compare, make una compare di money wey you go pay with di danger wey go happen if dat house burn!",
     "So compare... you should compare the amount you will pay to the danger that will come up if that house gets burnt!"
    ],
    [
     "B",
     "And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better.",
     "And myself, I know that I can also do my part to make society and our country a better place."
    ],
    [
     "A",
     "Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us.",
     "Let's journey through this season beautifully and we will discover that the mercy of God will be upon us."
    ],
    [
     "B",
     "But make I just continue to do my own things di way wey I believe am, and God go really see me through.",
     "But I should just continue to do my things the way I believe it should be done, and God will really see me through."
    ],
    [
     "A",
     "If you call for two million year sef, I no go pick your call because I say send text message.",
     "Even if you call for two million years, I will not answer your call because I said send a text message."
    ],
    [
     "B",
     "We dey bow to people wey dey lie to us, we dey bow to traditionalists, we dey bow to different people, all, because we want money.",
     "We bow to people who lie to us, we bow to traditionalists, we bow to different people, all because we want money."
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the others to compare?",
     "a": [
      "the money to pay with the danger of the house burning",
      "money and danger"
     ]
    },
    {
     "q": "Why do people bow to different people, according to B?",
     "a": [
      "because they want money",
      "money"
     ]
    }
   ]
  },
  "text": {
   "title": "A call to the country",
   "kind": "Opinion",
   "paras": [
    [
     "Now if we look very well, we no get any youth today wey dey comot say im wan con contest for anyting. So di ting be sey many of us, Nigerians don suffer to make dis country go where e go.",
     "Now, if we look at it very closely, we don't have any youths today who are coming out to say that they want to run for anything. So, the thing is, many of us Nigerians have suffered to bring this country to where it is."
    ],
    [
     "We dey bow to people wey dey lie to us, we dey bow to traditionalists, we dey bow to different people, all, because we want money. Den di ones wey enter, na money de take dey even corrupt di lecturers, dey sort everyting.",
     "We bow to people who lie to us, we bow to traditionalists, we bow to different people, all because we want money. Then the ones who get in corrupt the lecturers by giving them money; sorting everything out."
    ],
    [
     "And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better. Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us.",
     "And myself, I know that I can also do my part to make society and our country a better place. Let's journey through this season beautifully and we will discover that the mercy of God will be upon us."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer say about youths today?",
     "a": [
      "none is coming out to contest",
      "no youth wants to contest for anything"
     ]
    },
    {
     "q": "What does the writer want to contribute to?",
     "a": [
      "society and the country",
      "making society and the country better"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short speech of about 80 to 150 words in Nigerian Pidgin in which you try to persuade your neighbours to act together. State the problem, urge them with make we or make una, warn them of a danger with if, and say what you will do yourself. Use only forms you have met in this unit.",
   "sub": "A good answer names a problem, urges the group with make we or make una, gives a reason with because or an if warning, and ends with a personal commitment.",
   "use": [
    "compare",
    "journey",
    "contribute"
   ],
   "model": [
    "Now if we look very well, we no get any youth today wey dey comot say im wan con contest for anyting. So di ting be sey many of us, Nigerians don suffer to make dis country go where e go. So compare, make una compare di money wey you go pay with di danger wey go happen if dat house burn! And me I get dat mind say I fit also contribute my own to make di society, and our country make e for better. Make we journey through dis season well, well and we go see sey di mercy of God go dey upon us.",
    "The model states the problem, urges with make una, warns with if, commits with I get dat mind say and closes with make we."
   ]
  }
 }
]);
