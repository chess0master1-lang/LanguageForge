import { advBlock } from './_adv.js';

// Setswana B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_TN_2 = advBlock('tn', 37, [
 {
  "level": "A1",
  "title": "Jaaka: saying 'like' and 'as'",
  "goal": "Say what something looks like or is used as, using jaaka and tshwana le.",
  "can": [
   "Say that something looks like something else with bonala jaaka",
   "Say what something is used as with jaaka",
   "Say resemblance with tshwana le"
  ],
  "words": [
   [
    "setlhaketlhake",
    "island",
    "n"
   ],
   [
    "naledi",
    "star",
    "n"
   ],
   [
    "diphaposi",
    "rooms",
    "n"
   ],
   [
    "bonala",
    "to look, to seem",
    "v"
   ],
   [
    "bagolo",
    "adults",
    "n"
   ],
   [
    "dinala",
    "claws",
    "n"
   ],
   [
    "mae",
    "eggs",
    "n"
   ],
   [
    "kurwana",
    "capsule",
    "n"
   ],
   [
    "tshwana",
    "to be alike",
    "v"
   ],
   [
    "jaaka",
    "like, as",
    "prep"
   ]
  ],
  "grammar": {
   "title": "Jaaka and tshwana le: like and as",
   "summary": "Use jaaka for 'like' or 'as': Di ne di bonala jaaka diphaposi means They looked like rooms.",
   "body": [
    "The word **jaaka** means 'like' or 'as'. In **Lefatshe la Japane e ne e le setlhaketlhake fela jaaka Borithane** (Japan was an island country, just like Britain), it compares one country with another. After **bonala** 'to look, to seem' it says what something resembles: **Di ne di bonala jaaka diphaposi** (They looked like rooms).",
    "**Jaaka** also names a role or use. In **e dirisiwa jaaka marekelo a konokono** (it now functions as the central plaza) it follows a verb and says what something is used as. It can also introduce a whole comparison: **Bana ga ba lebege ba utlwa seramê jaaka bagolo ba se utlwa** (Children don't seem to feel the cold as much as adults do).",
    "A second way to say 'be like' is **tshwana le**, as in **Kurwana, e tla tshwana le naledi e e mogatlana e ralela loapi** (The capsule will look much like a shooting star going across the sky). Another example with jaaka is **di tsamaya ka maoto a mabedi a ko morago jaaka T-Rex** (they walk on their two back legs like a T-Rex)."
   ],
   "ex": [
    [
     "Jaanong re bua ka lefatshe la Japane. Lefatshe la Japane e ne e le setlhaketlhake fela jaaka Borithane.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "Kurwana, e tla tshwana le naledi e e mogatlana e ralela loapi.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "Di ne di bonala jaaka diphaposi. E ne e le motho wa ntlha go lekola disele tse di suleng.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "Ga jaana e dirisiwa jaaka marekelo a konokono, mme e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "Bana ga ba lebege ba utlwa seramê jaaka bagolo ba se utlwa.",
     "Children don’t seem to feel the cold as much as adults do."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Now for Japan. Japan was an island country, just like Britain.",
     [
      "Jaanong re bua ka lefatshe la Japane. Lefatshe la Japane e ne e le setlhaketlhake fela jaaka Borithane."
     ]
    ],
    [
     "Say in Setswana: The capsule will look much like a shooting star going across the sky.",
     [
      "Kurwana, e tla tshwana le naledi e e mogatlana e ralela loapi."
     ]
    ],
    [
     "Say in Setswana: They looked like rooms. He was the first person to observe dead cells.",
     [
      "Di ne di bonala jaaka diphaposi. E ne e le motho wa ntlha go lekola disele tse di suleng."
     ]
    ],
    [
     "Say in Setswana: It now functions as the central plaza, and always has a lot of things going on, day and night.",
     [
      "Ga jaana e dirisiwa jaaka marekelo a konokono, mme e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo."
     ]
    ],
    [
     "Say in Setswana: Children don't seem to feel the cold as much as adults do.",
     [
      "Bana ga ba lebege ba utlwa seramê jaaka bagolo ba se utlwa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Looks like",
   "lines": [
    [
     "A",
     "Kurwana, e tla tshwana le naledi e e mogatlana e ralela loapi.",
     "The capsule will look much like a shooting star going across the sky."
    ],
    [
     "B",
     "Di ne di bonala jaaka diphaposi. E ne e le motho wa ntlha go lekola disele tse di suleng.",
     "They looked like rooms. He was the first person to observe dead cells"
    ],
    [
     "A",
     "Bana ga ba lebege ba utlwa seramê jaaka bagolo ba se utlwa.",
     "Children don’t seem to feel the cold as much as adults do."
    ],
    [
     "B",
     "Jaanong re bua ka lefatshe la Japane. Lefatshe la Japane e ne e le setlhaketlhake fela jaaka Borithane.",
     "Now for Japan. Japan was an island country, just like Britain."
    ],
    [
     "A",
     "Ga jaana e dirisiwa jaaka marekelo a konokono, mme e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo.",
     "It now functions as the central plaza, and always has a lot of things going on, day and night."
    ],
    [
     "B",
     "Ke a leboga!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What will the capsule look like?",
     "a": [
      "a shooting star"
     ]
    },
    {
     "q": "What was Japan like, according to the dialogue?",
     "a": [
      "an island country, like Britain",
      "an island country"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe two or three things using jaaka: what something looks like, and what a place or thing is used as. Write a few sentences in Setswana, about 80 to 150 words if you can, reusing the patterns from this unit.",
   "sub": "A good answer uses bonala jaaka for appearance and jaaka after a verb such as dirisiwa for use, and keeps each sentence short and clear.",
   "use": [
    "bonala",
    "jaaka"
   ],
   "model": [
    "Kurwana, e tla tshwana le naledi e e mogatlana e ralela loapi. Di ne di bonala jaaka diphaposi. E ne e le motho wa ntlha go lekola disele tse di suleng. Ga jaana e dirisiwa jaaka marekelo a konokono, mme e nna e na le dilo di le dintsi tse di diragalang mo go yone, motshegare le bosigo. Bana ga ba lebege ba utlwa seramê jaaka bagolo ba se utlwa.",
    "The model quotes attested sentences: one with tshwana le, two with bonala jaaka or jaaka for appearance and use, and one comparison with a clause."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Formal register: Rre and titles",
  "goal": "Recognise how a person is introduced with a title in formal news Setswana and contrast it with a bare surname.",
  "can": [
   "Introduce a person with Rre before a name",
   "Name an office with wa, as in mokgweetsi wa sefofane",
   "Contrast a title plus name with a bare surname in reported speech"
  ],
  "words": [
   [
    "mokgweetsi",
    "driver, pilot",
    "n"
   ],
   [
    "tonakgolo",
    "prime minister, premier",
    "n"
   ],
   [
    "motshwaramatlotlo",
    "treasurer",
    "n"
   ],
   [
    "moitse",
    "expert",
    "n"
   ],
   [
    "motshameki",
    "player",
    "n"
   ],
   [
    "mofenyi",
    "winner",
    "n"
   ],
   [
    "moeteledipele",
    "leader",
    "n"
   ],
   [
    "mmatlisise",
    "researcher",
    "n"
   ],
   [
    "bamolao",
    "authorities",
    "n"
   ]
  ],
  "grammar": {
   "title": "Titles and formal address in news register",
   "summary": "A formal sentence names the person with a title: Rre Costello a re means Mr Costello said.",
   "body": [
    "In news Setswana a speaker is often introduced with a title before the name, as in **Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one** (Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use). The reporting verb **a re** is the one you already know from reported speech. Note that these examples come from news writing, not everyday speech.",
    "An office or role can be joined to a name with **wa**: **Mokgweetsi wa sefofane se, go senotswe go re ke Squadron Leader Dilokrit Pattavee** (The pilot was identified as Squadron Leader Dilokrit Pattavee). Groups can also report: **Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe** (Police said that the body appeared to have been there for about a day).",
    "Compare the bare surname in **Go ya ka Pittman, maemo ga a na go tokafala ...** (Pittman suggested that conditions wouldn't improve ...) and **Hsieh o ne a supa go re Ma o ka nna a sia a tswa mo lefatsheng ...** (Hsieh implied that Ma might flee the country ...). Here no title is added. The sources do not say which style is more polite, so treat the title as the formal choice only in this news register."
   ],
   "ex": [
    [
     "Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "Mokgweetsi wa sefofane se, go senotswe go re ke Squadron Leader Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Go ya ka Pittman, maemo ga a na go tokafala fitlhela nako nngwe mo bekeng e e latelang.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Hsieh o ne a supa go re Ma o ka nna a sia a tswa mo lefatsheng le o ka nako ya dikgoberego.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use.",
     [
      "Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one."
     ]
    ],
    [
     "Say in Setswana: The pilot was identified as Squadron Leader Dilokrit Pattavee.",
     [
      "Mokgweetsi wa sefofane se, go senotswe go re ke Squadron Leader Dilokrit Pattavee."
     ]
    ],
    [
     "Say in Setswana: Police said that the body appeared to have been there for about a day.",
     [
      "Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe."
     ]
    ],
    [
     "Say in Setswana, with no title, only the surname: Pittman suggested that conditions wouldn't improve until sometime next week.",
     [
      "Go ya ka Pittman, maemo ga a na go tokafala fitlhela nako nngwe mo bekeng e e latelang."
     ]
    ],
    [
     "Say in Setswana, with no title, only the surname: Hsieh implied during the election that Ma might flee the country during a time of crisis.",
     [
      "Hsieh o ne a supa go re Ma o ka nna a sia a tswa mo lefatsheng le o ka nako ya dikgoberego."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "In the news",
   "lines": [
    [
     "A",
     "Mapodise a re go lebega mmele o ne o sale o nna foo letsatsi lotlhe.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "B",
     "Mokgweetsi wa sefofane se, go senotswe go re ke Squadron Leader Dilokrit Pattavee.",
     "The pilot was identified as Squadron Leader Dilokrit Pattavee."
    ],
    [
     "A",
     "Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    [
     "B",
     "Go ya ka Pittman, maemo ga a na go tokafala fitlhela nako nngwe mo bekeng e e latelang.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "A",
     "Hsieh o ne a supa go re Ma o ka nna a sia a tswa mo lefatsheng le o ka nako ya dikgoberego.",
     "Hsieh implied during the election that Ma might flee the country during a time of crisis."
    ],
    [
     "B",
     "Ke a leboga!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "Who said Australia should pursue nuclear power use when it becomes viable?",
     "a": [
      "Mr Costello",
      "Costello"
     ]
    },
    {
     "q": "Which person in the dialogue is introduced with the title Rre?",
     "a": [
      "Costello",
      "Mr Costello"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a news report quoting a man called Costello, introducing him with a title, about nuclear power becoming viable.",
    "criteria": [
     "Puts the title before the name",
     "Uses the reporting verb a re"
    ],
    "model": [
     "Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ],
    "evidence": [
     "Rre Costello a re fa go dirwa ga maatla a nuklea go siamela itsholelo, Australia e tshwanetse go latelela tiriso ya one.",
     "Mr Costello said that when nuclear power generation becomes economically viable, Australia should pursue its use."
    ]
   },
   {
    "prompt": "You are reporting that Pittman suggested conditions would not improve until next week, naming him by surname alone.",
    "criteria": [
     "Uses the bare surname with no title",
     "Reports the forecast about conditions"
    ],
    "model": [
     "Go ya ka Pittman, maemo ga a na go tokafala fitlhela nako nngwe mo bekeng e e latelang.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    "evidence": [
     "Go ya ka Pittman, maemo ga a na go tokafala fitlhela nako nngwe mo bekeng e e latelang.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Formal and informal register: o ka and motho a ka",
  "goal": "Contrast addressing the reader as o with the impersonal motho in guide and reference writing.",
  "can": [
   "Address the reader with o ka (you can)",
   "Speak impersonally with motho a reke and motho o tshwanetse",
   "Choose between the two in a short text"
  ],
  "words": [
   [
    "melelwane",
    "borders",
    "n"
   ],
   [
    "dipaseporoto",
    "passports",
    "n"
   ],
   [
    "mosola",
    "benefit, use",
    "n"
   ],
   [
    "reka",
    "to buy",
    "v"
   ],
   [
    "kampa",
    "to camp",
    "v"
   ],
   [
    "ditilo",
    "seats",
    "n"
   ],
   [
    "kofi",
    "coffee",
    "n"
   ],
   [
    "mosepele",
    "journey, travel",
    "n"
   ],
   [
    "tlhaloganya",
    "to understand",
    "v"
   ],
   [
    "lobaka",
    "period",
    "n"
   ],
   [
    "dikgwebo",
    "businesses",
    "n"
   ]
  ],
  "grammar": {
   "title": "Impersonal and direct address: motho and o",
   "summary": "Guide texts say o ka for 'you can' and motho for 'one': motho a reke Wild Card means one buys a Wild Card.",
   "body": [
    "Guide and reference writing can speak straight to the reader or stay impersonal. The direct form uses **o** 'you', as in **O ka kampa mo koloing fa o na le bene e tona ...** (Car camping is possible if you have a large minivan ...) and **Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane ...** (As long as you stay in this zone, you can generally cross borders ...). The coffee example says **mme oka bona mefuta e e farologaneng ya kofi** (and you can probably find many types of coffee).",
    "The impersonal form puts **motho** 'person, one' in the subject: **Gape go ka nna mosola go re motho a reke Wild Card** (It may also be beneficial for one to buy a Wild Card) and **motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng ...** (one must understand the context that prompted ...). Here motho takes **a** in a subordinate clause and **o** before tshwanetse.",
    "In these attested texts the direct o appears in practical tips for travellers, while motho appears in explanations and general statements. Treat that as a pattern in these guide and reference sources only. The two can share one text, so a learner should switch between them on purpose."
   ],
   "ex": [
    [
     "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ],
    [
     "Kofi ke nngwe ya dikuno tse di rekisiwang thata mo lefatsheng, mme oka bona mefuta e e farologaneng ya kofi mo lefelong le o dulang mo go lona.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Gape go ka nna mosola go re motho a reke Wild Card, e e kgontshang motho go tsena mo diphakeng tse di kgethegileng mo Afrika Borwa, kgotsa tsotlhe.",
     "It may also be beneficial for one to buy a Wild Card, which provides entry to either selections of parks in South Africa or all of the South African National Parks."
    ],
    [
     "Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    [
     "O ka kampa mo koloing fa o na le bene e tona, koloi ya modiro wa SUV, sedan kgotsa Station Wagon e e nang le ditilo tse o kgonang go di robatsa.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ]
   ],
   "drills": [
    [
     "Say in Setswana (addressing 'you'): As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again.",
     [
      "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape."
     ]
    ],
    [
     "Say in Setswana (addressing 'you'): Coffee is one of the world's most traded commodities, and you can probably find many types in your home region.",
     [
      "Kofi ke nngwe ya dikuno tse di rekisiwang thata mo lefatsheng, mme oka bona mefuta e e farologaneng ya kofi mo lefelong le o dulang mo go lona."
     ]
    ],
    [
     "Say in Setswana (impersonal, 'one'): It may also be beneficial for one to buy a Wild Card, which provides entry to either selections of parks in South Africa or all of the South African National Parks.",
     [
      "Gape go ka nna mosola go re motho a reke Wild Card, e e kgontshang motho go tsena mo diphakeng tse di kgethegileng mo Afrika Borwa, kgotsa tsotlhe."
     ]
    ],
    [
     "Say in Setswana (impersonal, 'one must'): To understand the Templars one must understand the context that prompted the creation of the order.",
     [
      "Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng."
     ]
    ],
    [
     "Say in Setswana (addressing 'you'): Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down.",
     [
      "O ka kampa mo koloing fa o na le bene e tona, koloi ya modiro wa SUV, sedan kgotsa Station Wagon e e nang le ditilo tse o kgonang go di robatsa."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Tips and general statements",
   "lines": [
    [
     "A",
     "O ka kampa mo koloing fa o na le bene e tona, koloi ya modiro wa SUV, sedan kgotsa Station Wagon e e nang le ditilo tse o kgonang go di robatsa.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ],
    [
     "B",
     "Kofi ke nngwe ya dikuno tse di rekisiwang thata mo lefatsheng, mme oka bona mefuta e e farologaneng ya kofi mo lefelong le o dulang mo go lona.",
     "Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "A",
     "Gape go ka nna mosola go re motho a reke Wild Card, e e kgontshang motho go tsena mo diphakeng tse di kgethegileng mo Afrika Borwa, kgotsa tsotlhe.",
     "It may also be beneficial for one to buy a Wild Card, which provides entry to either selections of parks in South Africa or all of the South African National Parks."
    ],
    [
     "B",
     "Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    [
     "A",
     "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ],
    [
     "B",
     "Ke a leboga!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "What kind of car does the first speaker say you can camp in?",
     "a": [
      "a large minivan, SUV, Sedan or Station Wagon"
     ]
    },
    {
     "q": "What can you find in your home region, according to speaker B?",
     "a": [
      "many types of coffee",
      "many types"
     ]
    }
   ]
  },
  "text": {
   "title": "Tips and general statements",
   "kind": "Article",
   "paras": [
    [
     "O ka kampa mo koloing fa o na le bene e tona, koloi ya modiro wa SUV, sedan kgotsa Station Wagon e e nang le ditilo tse o kgonang go di robatsa. Kofi ke nngwe ya dikuno tse di rekisiwang thata mo lefatsheng, mme oka bona mefuta e e farologaneng ya kofi mo lefelong le o dulang mo go lona.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down. Coffee is one of the world's most traded commodities, and you can probably find many types in your home region."
    ],
    [
     "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ],
    [
     "Gape go ka nna mosola go re motho a reke Wild Card, e e kgontshang motho go tsena mo diphakeng tse di kgethegileng mo Afrika Borwa, kgotsa tsotlhe. Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng.",
     "It may also be beneficial for one to buy a Wild Card, which provides entry to either selections of parks in South Africa or all of the South African National Parks. To understand the Templars one must understand the context that prompted the creation of the order."
    ]
   ],
   "qs": [
    {
     "q": "What is said about borders in the second paragraph?",
     "a": [
      "you can generally cross borders without passport control again",
      "you can cross borders in this zone"
     ]
    },
    {
     "q": "What does a Wild Card provide?",
     "a": [
      "entry to parks in South Africa",
      "entry to selected parks or all of the South African National Parks"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are writing a practical tip speaking straight to the traveller, that in this zone they can cross borders without passport control again.",
    "criteria": [
     "Addresses the reader directly with the word for you",
     "Says borders can be crossed without checkpoints"
    ],
    "model": [
     "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ],
    "evidence": [
     "Fa fela o nna mo lefelong leno, o ka kgona go tshela melelwane kwa ntle ga go feta mo mafelong a tshireletso a go tlhola dipaseporoto gape.",
     "As long as you stay in this zone, you can generally cross borders without going through passport control checkpoints again."
    ]
   },
   {
    "prompt": "You are writing a general statement, impersonally and not to the reader, that to understand the Templars one must understand the context.",
    "criteria": [
     "Uses the impersonal word for a person as the subject",
     "Does not address the reader as you"
    ],
    "model": [
     "Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ],
    "evidence": [
     "Go tlhaloganya kgolagano ya baruti ba pele ba ba neng ba itsewe jaaka Templars, motho o tshwanetse go tlhaloganya diemo tse di gwetlhileng go re go tlhamiwe kgolagano ya teng.",
     "To understand the Templars one must understand the context that prompted the creation of the order."
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Describing figures: le plus number, seelo and percent",
  "goal": "Report numbers, growth and percentages precisely, and write a short digest of figures from attested patterns.",
  "can": [
   "Attach a number to a noun with le: di le 28, a le 49",
   "Express growth with ka seelo sa ga 90 and percentages with diperesente",
   "Say 'over' with ka feta and give a minimum with kgotsa go feta"
  ],
  "words": [
   [
    "seelo",
    "factor (as in 'by 90 times')",
    "n"
   ],
   [
    "itsholelo",
    "economy",
    "n"
   ],
   [
    "godile",
    "has grown",
    "v"
   ],
   [
    "baswi",
    "the dead",
    "n"
   ],
   [
    "oketsega",
    "to increase",
    "v"
   ],
   [
    "makgetho",
    "games",
    "n"
   ],
   [
    "ditempe",
    "stamps",
    "n"
   ],
   [
    "diperesente",
    "percent",
    "n"
   ],
   [
    "dinokeng",
    "in rivers",
    "n"
   ],
   [
    "mawatleng",
    "in the oceans",
    "n"
   ],
   [
    "solofetsweng",
    "expected",
    "v"
   ],
   [
    "tletseng",
    "full",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Precise figures: di le, ka feta and percent",
   "summary": "A number follows the noun with le: dinaga tse dingwe di le 28 means 28 other countries.",
   "body": [
    "A number comes after its noun and is linked with **le** and the noun's concord. The attested examples show **ditempe di ka feta 1,000** (over 1,000 stamps), **dinaga tse dingwe di le 28** (28 other countries) and **setlhopha se makgetho a le 49** (the club for 49 games). The pattern is noun, concord, **le**, number, and it also holds for **diperesente tse tletseng di le 20** (a full 20 percent).",
    "Growth, size and share use fixed frames. **itsholelo ya lefatshe la China e godile ka seelo sa ga 90** (China's economic size has grown by 90 times) gives a factor with **ka seelo sa ga**. Turkey's share is given with **e akaretsa 3% ya naga** (includes 3% of the country). More than a number is expressed with **ka feta**, as in **ditempe di ka feta 1,000**.",
    "A minimum or a trend follows the number: **Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega** (The death toll is at least 15, a figure expected to rise). Here **kgotsa go feta** gives 'or more' and the clause after the comma comments on the figure."
   ],
   "ex": [
    [
     "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "O diretse lefatshe la Sweden ditempe di ka feta 1,000 le dinaga tse dingwe di le 28.",
     "He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "Diperesente tse tletseng di le 20 tsa metsi a a tswang mo dinokeng tsa polanete a tlhelegela mo mawatleng a tswa kwa Amazon.",
     "A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ]
   ],
   "drills": [
    [
     "Say in Setswana: Since then, China's economic size has grown by 90 times.",
     [
      "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90."
     ]
    ],
    [
     "Say in Setswana: The death toll is at least 15, a figure which is expected to rise.",
     [
      "Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega."
     ]
    ],
    [
     "Say in Setswana: Since moving to the Catalan-capital, Vidal had played 49 games for the club.",
     [
      "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49."
     ]
    ],
    [
     "Say in Setswana: He produced over 1,000 stamps for Sweden and 28 other countries.",
     [
      "O diretse lefatshe la Sweden ditempe di ka feta 1,000 le dinaga tse dingwe di le 28."
     ]
    ],
    [
     "Say in Setswana: A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon.",
     [
      "Diperesente tse tletseng di le 20 tsa metsi a a tswang mo dinokeng tsa polanete a tlhelegela mo mawatleng a tswa kwa Amazon."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Figures",
   "lines": [
    [
     "A",
     "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "B",
     "Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "A",
     "O diretse lefatshe la Sweden ditempe di ka feta 1,000 le dinaga tse dingwe di le 28.",
     "He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "B",
     "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club."
    ],
    [
     "A",
     "Diperesente tse tletseng di le 20 tsa metsi a a tswang mo dinokeng tsa polanete a tlhelegela mo mawatleng a tswa kwa Amazon.",
     "A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ],
    [
     "B",
     "Ke a leboga!",
     "Thank you!"
    ]
   ],
   "qs": [
    {
     "q": "By how much has China's economic size grown?",
     "a": [
      "90 times"
     ]
    },
    {
     "q": "How many games has Vidal played for the club?",
     "a": [
      "49"
     ]
    }
   ]
  },
  "text": {
   "title": "Figures in the news",
   "kind": "Article",
   "paras": [
    [
     "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90. Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega.",
     "Since then, China's economic size has grown by 90 times. The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "O diretse lefatshe la Sweden ditempe di ka feta 1,000 le dinaga tse dingwe di le 28.",
     "He produced over 1,000 stamps for Sweden and 28 other countries."
    ],
    [
     "Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49. Diperesente tse tletseng di le 20 tsa metsi a a tswang mo dinokeng tsa polanete a tlhelegela mo mawatleng a tswa kwa Amazon.",
     "Since moving to the Catalan-capital, Vidal had played 49 games for the club. A full 20 percent of the water that pours out of the planet's rivers into the oceans comes from the Amazon."
    ]
   ],
   "qs": [
    {
     "q": "What is expected to happen to the death toll?",
     "a": [
      "it is expected to rise"
     ]
    },
    {
     "q": "How much of the water pouring out of the planet's rivers comes from the Amazon?",
     "a": [
      "a full 20 percent",
      "20 percent"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short digest of figures: a growth figure, a minimum, a count with le and a percentage. Use the patterns from this unit and keep each sentence to one figure. Aim for about 80 to 150 words if you can.",
   "sub": "A good digest uses le before each number, ka seelo sa ga for a growth factor, ka feta for 'over' and diperesente for a percentage.",
   "use": [
    "itsholelo",
    "makgetho"
   ],
   "model": [
    "Fa e sa le nako eo, itsholelo ya lefatshe la China e godile ka seelo sa ga 90. Palo ya baswi e ka tshwara 15 kgotsa go feta, e leng palo e go solofetsweng go re e tla oketsega. Fa a sale a fudugela kwa moshateng wa ma-Catalan, Vidal o tshameketse setlhopha se makgetho a le 49. O diretse lefatshe la Sweden ditempe di ka feta 1,000 le dinaga tse dingwe di le 28. Diperesente tse tletseng di le 20 tsa metsi a a tswang mo dinokeng tsa polanete a tlhelegela mo mawatleng a tswa kwa Amazon.",
    "The model quotes five attested sentences, one for each pattern: a growth factor, a minimum, a count with le, over with ka feta, and a percentage."
   ]
  }
 }
]);
