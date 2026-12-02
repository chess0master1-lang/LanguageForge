import { advBlock } from './_adv.js';

// Sicilian B1–C2 depth block: 9 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_SCN = advBlock('scn', 18, [
 {
  "level": "A1",
  "title": "Cci su’ du’ …: counting things",
  "goal": "Count people and things from one to ten and use numbers with time words.",
  "can": [
   "Put a number before a plural noun: setti porti, dui famigghi",
   "Use du’ for dui and say cci su’ (there are)",
   "Use ogni and circa with numbers: ogni sei misi, circa ottu minuti"
  ],
  "words": [
   [
    "dui",
    "two",
    "adj"
   ],
   [
    "tri",
    "three",
    "adj"
   ],
   [
    "quattru",
    "four",
    "adj"
   ],
   [
    "cincu",
    "five",
    "adj"
   ],
   [
    "sei",
    "six",
    "adj"
   ],
   [
    "setti",
    "seven",
    "adj"
   ],
   [
    "ottu",
    "eight",
    "adj"
   ],
   [
    "deci",
    "ten",
    "adj"
   ],
   [
    "ogni",
    "every, each",
    "adj"
   ],
   [
    "circa",
    "about, approximately",
    "adv"
   ],
   [
    "simana",
    "week",
    "n"
   ],
   [
    "misi",
    "month; months",
    "n"
   ]
  ],
  "grammar": {
   "title": "Counting things: dui, tri, quattru",
   "summary": "A number goes before a plural noun: setti porti (seven doors).",
   "body": [
    "Numbers come **before** the noun, and the noun is plural: **setti porti** (seven doors) in *La longa facciata ca s’affaccia a ovest prisenta setti porti*, and **dui famigghi** (two families) in *Dintra a parintela hai dui famigghi*.",
    "**Dui** (two) is often shortened to **du’**: *Cci su’ du’ pruciduri* (there are two methods). Here **cci su’** means *there are*; the full form is **ci sunnu**, as in *Ci sunnu tanti manèri pi definiri lu cuncettu di speci*.",
    "**Unu** (one) also means *one of*: *Lu nord è unu dî quattru punta dâ bùssula* (north is one of the four points of the compass). **dî** means *of the* before a plural noun.",
    "Numbers combine with time words: **cincu simani doppu** (five weeks later) in *Tess of the Storm Country niscìu cincu simani doppu*, and **ogni sei misi** (every six months) in *Tutta la macchina statali passa di na città a n'àutra ogni sei misi*. **Circa** means *about*: *circa ottu minuti*."
   ],
   "ex": [
    [
     "Cci su’ du’ pruciduri.",
     "There are two methods of proceeding."
    ],
    [
     "Dintra a parintela hai dui famigghi.",
     "Within kinship you have two families."
    ],
    [
     "La longa facciata ca s’affaccia a ovest prisenta setti porti.",
     "The long façade that faces west has seven doors."
    ],
    [
     "Lu nord è unu dî quattru punta dâ bùssula o punta cardinali.",
     "North is one of the four points of the compass, or cardinal points."
    ],
    [
     "Tess of the Storm Country niscìu cincu simani doppu.",
     "Tess of the Storm Country came out five weeks later."
    ],
    [
     "Tutta la macchina statali passa di na città a n'àutra ogni sei misi.",
     "The whole state machinery moves from one city to another every six months."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: seven (as in seven doors)",
     [
      "setti"
     ]
    ],
    [
     "Say in Sicilian: four",
     [
      "quattru"
     ]
    ],
    [
     "Say in Sicilian: ten",
     [
      "deci"
     ]
    ],
    [
     "Say in Sicilian: every (as in every six months)",
     [
      "ogni"
     ]
    ],
    [
     "Say in Sicilian: about, approximately (as in about eight minutes)",
     [
      "circa"
     ]
    ],
    [
     "Say in Sicilian: there are two methods",
     [
      "Cci su’ du’ pruciduri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ô bar: tri arancini",
   "lines": [
    [
     "A",
     "Vulissi tri arancini, pi favuri.",
     "I’d like three arancini, please."
    ],
    [
     "B",
     "Tri arancini. Àutru?",
     "Three arancini. Anything else?"
    ],
    [
     "A",
     "Sì, dui cafè.",
     "Yes, two coffees."
    ],
    [
     "B",
     "Tri arancini e du’ cafè. Sunnu ottu.",
     "Three arancini and two coffees. That’s eight (euros)."
    ],
    [
     "A",
     "Ottu? Eccu deci.",
     "Eight? Here’s ten."
    ],
    [
     "B",
     "E eccu dui. Grazzi!",
     "And here’s two back. Thank you!"
    ],
    [
     "A",
     "Grazzi a vui. Arrivirìrici!",
     "Thank you. Goodbye!"
    ]
   ],
   "qs": [
    {
     "q": "How many arancini does A order?",
     "a": [
      "three",
      "3"
     ]
    },
    {
     "q": "How much does A pay in total?",
     "a": [
      "eight euros",
      "8 euros"
     ]
    },
    {
     "q": "How much change does A get?",
     "a": [
      "two euros",
      "2 euros"
     ]
    }
   ]
  }
 },
 {
  "level": "A1",
  "title": "Russu, virdi, jancu: describing things",
  "goal": "Describe things by colour, size, age and quality with adjectives that agree.",
  "can": [
   "Place an adjective after the noun: na finestra aperta",
   "Make adjectives agree: novu, nova, novi",
   "Name colours: russu, virdi, blu, nìuru, jancu"
  ],
  "words": [
   [
    "russu",
    "red",
    "adj"
   ],
   [
    "virdi",
    "green",
    "adj"
   ],
   [
    "blu",
    "blue",
    "adj"
   ],
   [
    "giallu",
    "yellow",
    "adj"
   ],
   [
    "nìuru",
    "black",
    "adj"
   ],
   [
    "jancu",
    "white",
    "adj"
   ],
   [
    "longu",
    "long",
    "adj"
   ],
   [
    "novu",
    "new",
    "adj"
   ],
   [
    "vecchiu",
    "old",
    "adj"
   ],
   [
    "caudu",
    "hot",
    "adj"
   ],
   [
    "finestra",
    "window",
    "n"
   ],
   [
    "porta",
    "door",
    "n"
   ]
  ],
  "grammar": {
   "title": "Adjectives: colours and qualities",
   "summary": "Adjectives usually follow the noun: na finestra aperta (an open window).",
   "body": [
    "Most adjectives come **after** the noun: **na finestra aperta** (an open window) in *Lu pirsunaggiu di Keaton ristàu interu grazzi a na finestra aperta*.",
    "Adjectives agree with the noun. Feminine singular ends in **-a**: **la nova muschèa** (the new mosque) and **vascia** (low) in *La nova muschèa era na custruzzioni granni e vascia*. Plural ends in **-i**: *Sti crobbi èranu enormi e assaì càri* (these globes were enormous and very expensive).",
    "Adjectives ending in **-i**, such as **granni** (big) and **virdi** (green), have one form for masculine and feminine: *na custruzzioni granni*.",
    "Colours: *pittati di russu, virdi, blu e viola* (painted red, green, blue and purple). With **lu** a colour becomes a noun: *Lu nìuru è associatu ô luttu …, ma nta àutri banni pò èssiri lu jancu* (black is linked to mourning, but elsewhere it can be white).",
    "A few common adjectives, such as **novu** (new), can also go **before** the noun, as in *la nova muschèa*."
   ],
   "ex": [
    [
     "Lu pirsunaggiu di Keaton ristàu interu grazzi a na finestra aperta.",
     "Keaton’s character came out unhurt thanks to an open window."
    ],
    [
     "La nova muschèa era na custruzzioni granni e vascia senza turri o dicurazzioni.",
     "The new mosque was a large, low building without towers or decorations."
    ],
    [
     "Sti crobbi èranu enormi e assaì càri.",
     "These globes were enormous and very expensive."
    ],
    [
     "Assài di chisti custruzzioni di petra eranu a principiu pittati di russu, virdi, blu e viola.",
     "Many of these stone buildings were originally painted red, green, blue and purple."
    ],
    [
     "Lu nìuru è associatu ô luttu nta l’uccidenti, ma nta àutri banni pò èssiri lu jancu.",
     "Black is associated with mourning in the West, but elsewhere it may be white."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: red",
     [
      "russu"
     ]
    ],
    [
     "Say in Sicilian: green",
     [
      "virdi"
     ]
    ],
    [
     "Say in Sicilian: white",
     [
      "jancu"
     ]
    ],
    [
     "Say in Sicilian: black",
     [
      "nìuru"
     ]
    ],
    [
     "Say in Sicilian: an open window",
     [
      "na finestra aperta"
     ]
    ],
    [
     "Say in Sicilian: old (masculine singular)",
     [
      "vecchiu"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "La casa nova",
   "lines": [
    [
     "A",
     "Comu è la casa nova?",
     "What is the new house like?"
    ],
    [
     "B",
     "È granni e bedda. La porta è russa.",
     "It’s big and beautiful. The door is red."
    ],
    [
     "A",
     "E la cucina?",
     "And the kitchen?"
    ],
    [
     "B",
     "La cucina è nica, ma è nova.",
     "The kitchen is small, but it’s new."
    ],
    [
     "A",
     "E lu jardinu?",
     "And the garden?"
    ],
    [
     "B",
     "Lu jardinu è longu e virdi.",
     "The garden is long and green."
    ],
    [
     "A",
     "E la màchina? È sempri chidda blu?",
     "And the car? Is it still the blue one?"
    ],
    [
     "B",
     "Sì, la màchina è vecchia, ma è bona.",
     "Yes, the car is old, but it’s good."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the door?",
     "a": [
      "red"
     ]
    },
    {
     "q": "What is the kitchen like?",
     "a": [
      "small but new",
      "small and new"
     ]
    },
    {
     "q": "What colour is the car?",
     "a": [
      "blue"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your home or a place you know well. Say what colour, size and age things are, using adjectives that agree with their nouns.",
   "sub": "A good answer names at least four things, gives each a colour or quality after the noun, and makes feminine and plural adjectives agree.",
   "use": [
    "virdi",
    "blu"
   ],
   "model": [
    "La me casa è nica ma bedda. La porta è russa e la cucina è nova. Lu jardinu è longu e virdi. Haju na màchina blu, ma è vecchia.",
    "Every adjective follows its noun and agrees: porta russa, cucina nova, màchina vecchia."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Ntô, ntâ, vicinu ô: where things are",
  "goal": "Say where people and things are in a house and in a town.",
  "can": [
   "Use a with towns and â / ô for at the",
   "Use ntô and ntâ (in the)",
   "Use vicinu ô, sutta and dintra"
  ],
  "words": [
   [
    "stanza",
    "room",
    "n"
   ],
   [
    "lettu",
    "bed",
    "n"
   ],
   [
    "cucina",
    "kitchen",
    "n"
   ],
   [
    "jardinu",
    "garden",
    "n"
   ],
   [
    "muru",
    "wall",
    "n"
   ],
   [
    "tettu",
    "roof",
    "n"
   ],
   [
    "chiavi",
    "key; keys",
    "n"
   ],
   [
    "seggia",
    "chair",
    "n"
   ],
   [
    "tàula",
    "table",
    "n"
   ],
   [
    "sutta",
    "under",
    "prep"
   ],
   [
    "vicinu",
    "near",
    "adv"
   ],
   [
    "dintra",
    "inside",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Where things are: ntô, ntâ, â, vicinu ô",
   "summary": "ntâ means in the: Nu vasu, ntâ nostra famigghia, era n'iventu (a kiss, in our family, was an event).",
   "body": [
    "With a town, use **a**: *Avìa puru na casa a Toronto* (she also had a house in Toronto).",
    "*In the* is one word that joins the preposition and the article: **ntô** before a masculine noun and **ntâ** before a feminine one. Compare *ntô tirrenu* (in the ground) and *ntâ nostra famigghia* (in our family). The form **nna** is also used: *Nun c’era nuḍḍu nna l’abbitazziòni* (there was no one in the flat).",
    "**â** means *at the / to the* before a feminine noun: *Pìgghiati un cafè â to casa la matina* (have a coffee at your home in the morning). You already know masculine **ô** from *ô dutturi*.",
    "Position words: **vicinu ô** (near the): *nu nicu campu di jocu vicinu ô muru*; **sutta** (under): *na scala sutta lu lato nord dâ piramidi*; **dintra** (inside): *Dintra a parintela hai dui famigghi*."
   ],
   "ex": [
    [
     "Avìa puru na casa a Toronto, Ontario, Canada.",
     "She also had a house in Toronto, Ontario, Canada."
    ],
    [
     "Nu vasu, ntâ nostra famigghia, era n'iventu.",
     "A kiss, in our family, was an event."
    ],
    [
     "Un piattu Hanghi è cucinatu ntâ un pirtusu caudu ntô tirrenu.",
     "A Hangi meal is cooked in a hot pit in the ground."
    ],
    [
     "Pìgghiati un cafè â to casa la matina e na camumilla rilassanti la sira.",
     "Have a coffee at home in the morning and a relaxing camomile tea in the evening."
    ],
    [
     "Nun c’era nuḍḍu nna l’abbitazziòni.",
     "No one was inside the flat."
    ],
    [
     "Dopu na para di falsi partenzi, attruvarunu na scala sutta lu lato nord dâ piramidi.",
     "After a couple of false starts, they found a staircase under the north side of the pyramid."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: kitchen",
     [
      "cucina"
     ]
    ],
    [
     "Say in Sicilian: bed",
     [
      "lettu"
     ]
    ],
    [
     "Say in Sicilian: under",
     [
      "sutta"
     ]
    ],
    [
     "Say in Sicilian: garden",
     [
      "jardinu"
     ]
    ],
    [
     "Say in Sicilian: roof",
     [
      "tettu"
     ]
    ],
    [
     "Say in Sicilian: There was no one in the flat.",
     [
      "Nun c’era nuḍḍu nna l’abbitazziòni."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Unni sunnu li chiavi?",
   "lines": [
    [
     "A",
     "Unni sunnu li chiavi dâ màchina?",
     "Where are the car keys?"
    ],
    [
     "B",
     "Nun sacciu. Sunnu ntâ cucina?",
     "I don’t know. Are they in the kitchen?"
    ],
    [
     "A",
     "No, ntâ cucina nun ci sunnu.",
     "No, they aren’t in the kitchen."
    ],
    [
     "B",
     "Allura sunnu supra lu lettu, ntâ stanza.",
     "Then they’re on the bed, in the bedroom."
    ],
    [
     "A",
     "No... Eccu! Sunnu sutta la seggia, vicinu â porta.",
     "No... Here they are! They’re under the chair, near the door."
    ],
    [
     "B",
     "Bonu! Ora putemu partiri.",
     "Good! Now we can leave."
    ]
   ],
   "qs": [
    {
     "q": "What is A looking for?",
     "a": [
      "the car keys",
      "the keys"
     ]
    },
    {
     "q": "Where are they in the end?",
     "a": [
      "under the chair",
      "under the chair near the door"
     ]
    }
   ]
  },
  "text": {
   "title": "La me casa",
   "kind": "Letter",
   "paras": [
    [
     "Mi chiamu Rosa e staju a Siracusa. La me casa è nica ma bedda. Havi tri stanzi e na cucina.",
     "My name is Rosa and I live in Syracuse. My house is small but beautiful. It has three rooms and a kitchen."
    ],
    [
     "Ntâ cucina c’è na tàula granni vicinu â finestra. La matina mi pigghiu un cafè ntâ cucina. La me stanza havi un lettu e na seggia.",
     "In the kitchen there is a big table near the window. In the morning I have a coffee in the kitchen. My room has a bed and a chair."
    ],
    [
     "Vicinu â casa c’è un jardinu nicu. La sira leggiu un libbru ntô jardinu. Quannu chiovi, staju dintra.",
     "Near the house there is a small garden. In the evening I read a book in the garden. When it rains, I stay inside."
    ]
   ],
   "qs": [
    {
     "q": "How many rooms does Rosa’s house have?",
     "a": [
      "three",
      "three rooms and a kitchen"
     ]
    },
    {
     "q": "Where is the big table?",
     "a": [
      "in the kitchen near the window",
      "near the window"
     ]
    },
    {
     "q": "What does Rosa do in the garden in the evening?",
     "a": [
      "she reads a book",
      "reads a book"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message to a friend describing your home: the rooms, where the main furniture is, and what you do in each place.",
   "sub": "A good answer uses ntô or ntâ, â, vicinu â and sutta or dintra, and links places to daily actions.",
   "use": [
    "tàula",
    "jardinu"
   ],
   "model": [
    "La me casa havi tri stanzi e na cucina. Ntâ cucina c’è na tàula granni vicinu â finestra. La matina mi pigghiu un cafè ntâ cucina. Vicinu â casa c’è un jardinu nicu, e la sira leggiu un libbru ntô jardinu.",
    "The model places each thing with ntâ, ntô and vicinu â and ties each room to an action."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Prima di, quannu, doppu: telling events in order",
  "goal": "Tell a story or a life in the right order with time clauses and sequence words.",
  "can": [
   "Use quannu with the simple past and the imperfect",
   "Use prima di + infinitive and doppu + noun",
   "Use appoi, nsinu ô and â fini to move a story on"
  ],
  "words": [
   [
    "prima di",
    "before",
    "prep"
   ],
   [
    "appoi",
    "then, afterwards",
    "adv"
   ],
   [
    "mentri",
    "while",
    "conj"
   ],
   [
    "â fini",
    "in the end, finally",
    "phrase"
   ],
   [
    "insèmmula",
    "together",
    "adv"
   ],
   [
    "diploma",
    "diploma",
    "n"
   ],
   [
    "murìu",
    "died",
    "v"
   ],
   [
    "partìu",
    "left, went away",
    "v"
   ],
   [
    "si maritaru",
    "they got married",
    "v"
   ],
   [
    "divurziaru",
    "they divorced",
    "v"
   ],
   [
    "tiatru",
    "theatre",
    "n"
   ],
   [
    "pillìculi",
    "films",
    "n"
   ]
  ],
  "grammar": {
   "title": "Narrating in sequence: prima di, quannu, doppu",
   "summary": "Prima di + infinitive: Prima di custruiri u crobbu, Behaim viaggiò assaì (before building the globe, Behaim travelled a lot).",
   "body": [
    "**quannu** (when) links two past events: *Quannu arruvaru li funziunari, l’appartamentu esplodìu* (when the officials arrived, the flat exploded). With the imperfect it gives the background: *Lu patri di Nielsen murìu quannu iḍḍa avìa quattòrdici anni*.",
    "**prima di** + infinitive means *before doing*: *Prima di custruiri u crobbu, Behaim viaggiò assaì*. It also measures time: *circa deci minuti prima di arruvàri* (about ten minutes before arriving).",
    "**doppu** + noun means *after*: *Piquet Jr. fu licinziatu doppu lu Grand Prix unghirisi dô 2009*. **appoi** or **poi** (then) moves the story on: *Nielsen e Gad si maritaru, appoi fìciru àutri quattru pillìculi insèmmula*.",
    "**nsinu ô** / **’nzinu** (until) closes a period: *S’unìu ntô 1945 e arristàu nsinu ô 1958*. **Â fini** (finally) introduces the last step: *Â fini, furu scuperti certi prutisti senza mitucondri*."
   ],
   "ex": [
    [
     "Quannu arruvaru li funziunari, l’appartamentu esplodìu.",
     "When the officials arrived, the flat exploded."
    ],
    [
     "Lu patri di Nielsen murìu quannu iḍḍa avìa quattòrdici anni.",
     "Nielsen’s father died when she was fourteen."
    ],
    [
     "Prima di custruiri u crobbu, Behaim viaggiò assaì.",
     "Before building the globe, Behaim travelled a great deal."
    ],
    [
     "Piquet Jr. fu licinziatu doppu lu Grand Prix unghirisi dô 2009.",
     "Piquet Jr. was sacked after the 2009 Hungarian Grand Prix."
    ],
    [
     "S’unìu ntô 1945 e arristàu nsinu ô 1958.",
     "He joined in 1945 and stayed until 1958."
    ],
    [
     "Circa deci minuti prima di arruvàri ccû secunnu tintativu, scumparìu.",
     "About ten minutes before it was due to arrive on its second attempt, it disappeared."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: before (followed by an infinitive)",
     [
      "prima di"
     ]
    ],
    [
     "Say in Sicilian: then, afterwards (the word that starts with a-)",
     [
      "appoi"
     ]
    ],
    [
     "Say in Sicilian: in the end, finally",
     [
      "â fini"
     ]
    ],
    [
     "Say in Sicilian: together",
     [
      "insèmmula"
     ]
    ],
    [
     "Say in Sicilian: He joined in 1945 and stayed until 1958.",
     [
      "S’unìu ntô 1945 e arristàu nsinu ô 1958."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chi facisti aieri?",
   "lines": [
    [
     "A",
     "Chi facisti aieri?",
     "What did you do yesterday?"
    ],
    [
     "B",
     "Prima di jiri a travagghiari, mi pigghiai un cafè.",
     "Before going to work, I had a coffee."
    ],
    [
     "A",
     "E doppu lu travagghiu?",
     "And after work?"
    ],
    [
     "B",
     "Appoi jivi ô cinema cu n’amicu.",
     "Then I went to the cinema with a friend."
    ],
    [
     "A",
     "E doppu lu cinema?",
     "And after the cinema?"
    ],
    [
     "B",
     "Doppu la pillìcula jivi a casa. Â fini mi curcai.",
     "After the film I went home. In the end I went to bed."
    ]
   ],
   "qs": [
    {
     "q": "What did B do before work?",
     "a": [
      "had a coffee",
      "drank a coffee"
     ]
    },
    {
     "q": "Where did B go after work?",
     "a": [
      "to the cinema",
      "the cinema"
     ]
    }
   ]
  },
  "text": {
   "title": "Asta Nielsen, na stidda dû cinema mutu",
   "kind": "Article",
   "paras": [
    [
     "La famìgghia di Nielsen si trasfirìu tanti voti ntâ sò carusanza mentri chi sò patri circava travàgghiu. Nielsen si pigghiàu lu diploma dâ scola di tiatru ntô 1902.",
     "Nielsen’s family moved many times during her childhood while her father looked for work. Nielsen got her diploma from the theatre school in 1902."
    ],
    [
     "Nielsen e Gad si maritaru, appoi fìciru àutri quattru pillìculi insèmmula. Divurziaru ntô 1919 quannu Nielsen si maritàu cû costrutturi navali svidisi Freddy Windgårdh.",
     "Nielsen and Gad got married, then made four more films together. They divorced in 1919, when Nielsen married the Swedish shipbuilder Freddy Windgårdh."
    ],
    [
     "Nielsen capìu lu significatu ammucciatu, quinni rifiutàu e partìu dâ Girmania ntô 1936. Poi Nielsen travagghiàu sulu ntô tiatru.",
     "Nielsen understood the hidden meaning, so she refused and left Germany in 1936. After that, Nielsen worked only in the theatre."
    ]
   ],
   "qs": [
    {
     "q": "Why did Nielsen’s family move so often?",
     "a": [
      "her father was looking for work",
      "because her father looked for work"
     ]
    },
    {
     "q": "When did Nielsen leave Germany?",
     "a": [
      "in 1936",
      "1936"
     ]
    },
    {
     "q": "Where did she work after that?",
     "a": [
      "only in the theatre",
      "in the theatre"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Dissi ca …: reporting what people said",
  "goal": "Report what someone said or thought, in the past and in the present.",
  "can": [
   "Report speech with dissi ca + clause",
   "Report thoughts with pinsàunu ca",
   "Use affirma ca and ci dissi a for statements to someone"
  ],
  "words": [
   [
    "dissi ca",
    "said that",
    "phrase"
   ],
   [
    "rissi",
    "said (variant spelling)",
    "v"
   ],
   [
    "pinsàunu",
    "they thought",
    "v"
   ],
   [
    "affirma",
    "states",
    "v"
   ],
   [
    "pulizzìa",
    "police",
    "n"
   ],
   [
    "jùdici",
    "judge",
    "n"
   ],
   [
    "erruri",
    "mistake",
    "n"
   ],
   [
    "minaccia",
    "threat",
    "n"
   ],
   [
    "amici",
    "friends",
    "n"
   ],
   [
    "sciuccati",
    "shocked",
    "adj"
   ],
   [
    "inevitabbilmenti",
    "inevitably",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Reporting speech and thought: dissi ca, pinsàunu ca",
   "summary": "Dissi ca + clause: Puru Russell dissi ca st'assioma nun era parti dâ loggica (even Russell said that this axiom was not part of logic).",
   "body": [
    "Report a statement with **dissi ca** (said that) + a full clause. The reported verb is often in the imperfect: *Puru Russell dissi ca st'assioma nun era parti dâ loggica*.",
    "The spelling **rissi** is also found for **dissi**: *La marina militàri dê Stati Unìti rissi ca stava indagànnu supra zoccu successi* (said that it was investigating what happened). **stava indagànnu** describes an action in progress.",
    "Report thoughts with **pinsàunu ca** / **ch’** (they thought that): *Li sò amici … pinsàunu ch'iḍḍa stava facennu n'erruri* (her friends thought she was making a mistake).",
    "With a direct quotation, **dissi** follows the quote: *“Erumu tutti sciuccati,” dissi la matri*. To say who was told, use **ci dissi a**: *Lu jùdici ci dissi a Blake ca …*. In the present, news reports use **affirma ca** (states that)."
   ],
   "ex": [
    [
     "Puru Russell dissi ca st'assioma nun era parti dâ loggica.",
     "Even Russell said that this axiom was not part of logic."
    ],
    [
     "La marina militàri dê Stati Unìti rissi ca stava indagànnu supra zoccu successi.",
     "The US Navy said that it was investigating what had happened."
    ],
    [
     "Li sò amici, chi non tutti l'amàunu, pinsàunu ch'iḍḍa stava facennu n'erruri.",
     "Her friends, not all of whom liked him, thought she was making a mistake."
    ],
    [
     "“Erumu tutti sciuccati,” dissi la matri.",
     "“We were all shocked,” the mother said."
    ],
    [
     "Lu jùdici ci dissi a Blake ca “quasi inevitabbilmenti” ieva a finiri n'galera.",
     "The judge told Blake that he was “almost inevitably” going to end up in prison."
    ],
    [
     "Lu Centru nazziunali pi l’uragani (NHC) affirma ca a chistu puntu Jerry nun è na minaccia pâ terra.",
     "The National Hurricane Center (NHC) states that at this point Jerry is not a threat to land."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: mistake",
     [
      "erruri"
     ]
    ],
    [
     "Say in Sicilian: police",
     [
      "pulizzìa"
     ]
    ],
    [
     "Say in Sicilian: judge",
     [
      "jùdici"
     ]
    ],
    [
     "Say in Sicilian: threat",
     [
      "minaccia"
     ]
    ],
    [
     "Say in Sicilian: they thought (as in her friends thought)",
     [
      "pinsàunu"
     ]
    ],
    [
     "Say in Sicilian: “We were all shocked,” the mother said.",
     [
      "“Erumu tutti sciuccati,” dissi la matri."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Chi dissi Turi?",
   "lines": [
    [
     "A",
     "Parrasti cu Turi? Chi dissi?",
     "Did you speak to Turi? What did he say?"
    ],
    [
     "B",
     "Dissi ca dumani nun pò vèniri, pirchì havi a travagghiari.",
     "He said he can’t come tomorrow, because he has to work."
    ],
    [
     "A",
     "Ma aieri dicìa ca era malatu!",
     "But yesterday he was saying he was ill!"
    ],
    [
     "B",
     "Sì, e so matri dissi ca era ô dutturi.",
     "Yes, and his mother said he was at the doctor’s."
    ],
    [
     "A",
     "Iu pensu ca nun voli vèniri.",
     "I think he doesn’t want to come."
    ],
    [
     "B",
     "Puru li sò amici pinsàunu accussì.",
     "His friends thought so too."
    ]
   ],
   "qs": [
    {
     "q": "Why does Turi say he can’t come?",
     "a": [
      "he has to work",
      "because he has to work"
     ]
    },
    {
     "q": "What did Turi’s mother say?",
     "a": [
      "that he was at the doctor’s",
      "he was at the doctor"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Siccomu, pirchì: giving reasons",
  "goal": "Give reasons before or after the main idea and say what something is thanks to.",
  "can": [
   "Put the reason first with siccomu",
   "Give the reason after with pirchì / picchì",
   "Use grazzi a and di tannu"
  ],
  "words": [
   [
    "siccomu",
    "since, as",
    "conj"
   ],
   [
    "pirchì",
    "because",
    "conj"
   ],
   [
    "picchì",
    "because; why",
    "conj"
   ],
   [
    "grazzi a",
    "thanks to",
    "prep"
   ],
   [
    "di tannu",
    "since then",
    "phrase"
   ],
   [
    "carusanza",
    "childhood",
    "n"
   ],
   [
    "nurmali",
    "normal",
    "adj"
   ],
   [
    "pulìtici",
    "politicians",
    "n"
   ],
   [
    "ricchìzza",
    "wealth",
    "n"
   ],
   [
    "furtunati",
    "lucky",
    "adj"
   ],
   [
    "scienziati",
    "scientists",
    "n"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: siccomu, pirchì, grazzi a",
   "summary": "Siccomu puts the reason first: Siccomu non appi na carusanza nurmali, ci piacìa fari sti pillìculi (since she didn’t have a normal childhood, she liked making these films).",
   "body": [
    "**siccomu** (since, as) puts the reason **first**: *Siccomu non appi na carusanza nurmali, ci piacìa fari sti pillìculi*; *Siccomu lu CO2 è nu gas serra impurtanti, li climi glubbali si rifriddaru*.",
    "**pirchì** (because) puts the reason **after** the main clause: *Li liggi sunu pulìtica, pirchì li pulìtici li fanu* (laws are politics, because politicians make them).",
    "The spelling **picchì** is also common. It can introduce an indirect *why*: *Chistu pò spiegari picchì li scienziati rìcunu accussì spissu ca foru furtunati* (this may explain why scientists so often say they were lucky).",
    "**grazzi a** + noun (thanks to) names the cause: *grazzi â sò maggiori ricchìzza* (thanks to their greater wealth). **Di tannu** (since then) marks the start of a change: *Di tannu, li diminsiùna econòmici dâ Cina criscèru 90 voti*."
   ],
   "ex": [
    [
     "Siccomu non appi na carusanza nurmali, ci piacìa fari sti pillìculi.",
     "Since she didn’t have a normal childhood, she liked making these films."
    ],
    [
     "Siccomu lu CO2 è nu gas serra impurtanti, li climi glubbali si rifriddaru.",
     "Since CO2 is an important greenhouse gas, global climates cooled."
    ],
    [
     "Li liggi sunu pulìtica, pirchì li pulìtici li fanu.",
     "Laws are politics, because politicians make them."
    ],
    [
     "Chistu pò spiegari picchì li scienziati rìcunu accussì spissu ca foru furtunati.",
     "This may explain why scientists so often say that they were lucky."
    ],
    [
     "Spissu sti famigghi ponnu ottèniri putiri grazzi â sò maggiori ricchìzza.",
     "These families often gain power thanks to their greater wealth."
    ],
    [
     "Di tannu, li diminsiùna econòmici dâ Cina criscèru 90 voti.",
     "Since then, the size of China’s economy has grown 90 times."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: since, as (the word that puts the reason first)",
     [
      "siccomu"
     ]
    ],
    [
     "Say in Sicilian: since then",
     [
      "di tannu"
     ]
    ],
    [
     "Say in Sicilian: wealth",
     [
      "ricchìzza"
     ]
    ],
    [
     "Say in Sicilian: lucky (plural)",
     [
      "furtunati"
     ]
    ],
    [
     "Say in Sicilian: childhood",
     [
      "carusanza"
     ]
    ],
    [
     "Say in Sicilian: Laws are politics, because politicians make them.",
     [
      "Li liggi sunu pulìtica, pirchì li pulìtici li fanu."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Pirchì nun vinisti?",
   "lines": [
    [
     "A",
     "Pirchì Turi nun vinni aieri?",
     "Why didn’t Turi come yesterday?"
    ],
    [
     "B",
     "Siccomu chiuvìa assai, ristàu a casa.",
     "Since it was raining a lot, he stayed at home."
    ],
    [
     "A",
     "E oggi? Veni ô cinema cu nui?",
     "And today? Is he coming to the cinema with us?"
    ],
    [
     "B",
     "Oggi nun pò, pirchì havi a travagghiari.",
     "Today he can’t, because he has to work."
    ],
    [
     "A",
     "E dumani?",
     "And tomorrow?"
    ],
    [
     "B",
     "Dumani sì, picchì dumani nun travagghia.",
     "Tomorrow yes, because tomorrow he isn’t working."
    ]
   ],
   "qs": [
    {
     "q": "Why did Turi stay at home yesterday?",
     "a": [
      "it was raining a lot",
      "because it was raining"
     ]
    },
    {
     "q": "Why can Turi come tomorrow?",
     "a": [
      "he is not working tomorrow",
      "because he doesn’t work tomorrow"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Spissu, certi voti, di sòlitu: habits and frequency",
  "goal": "Say how often things happen and describe habits and routines.",
  "can": [
   "Use spissu, sempri and raramenti",
   "Use certi voti / a li voti (sometimes)",
   "Use di sòlitu (usually) with positive and negative verbs"
  ],
  "words": [
   [
    "spissu",
    "often",
    "adv"
   ],
   [
    "certi voti",
    "sometimes",
    "phrase"
   ],
   [
    "a li voti",
    "sometimes",
    "phrase"
   ],
   [
    "di sòlitu",
    "usually",
    "phrase"
   ],
   [
    "sempri",
    "always",
    "adv"
   ],
   [
    "raramenti",
    "rarely",
    "adv"
   ],
   [
    "quasi sempri",
    "almost always",
    "phrase"
   ],
   [
    "matina",
    "morning",
    "n"
   ],
   [
    "sira",
    "evening",
    "n"
   ],
   [
    "jornu",
    "day",
    "n"
   ],
   [
    "notti",
    "night",
    "n"
   ]
  ],
  "grammar": {
   "title": "Habits and frequency: spissu, certi voti, di sòlitu",
   "summary": "Spissu means often: Pi fari chistu, li storici spissu si rifanu â geografia (to do this, historians often turn to geography).",
   "body": [
    "**spissu** (often) usually comes before the verb: *li storici spissu si rifanu â geografia*. It can also open the sentence: *Spissu sti famigghi ponnu ottèniri putiri*.",
    "**certi voti** and **a li voti** both mean *sometimes*: *Certi voti s’ùsanu triànguli sfèrici*; *L'iputèticu supercuntinenti a li voti è chiamatu Pannòtia*.",
    "**di sòlitu** (usually) goes before the verb, also before **nun**: *L'acitu di sòlitu àvi un pH di circa 3*; *Li tassì di sòlitu nun sunnu usati dî famigghi*.",
    "**sempri** (always) and **raramenti** (rarely) mark the two ends of the scale: *cci sunnu sempri assai mmàttiti, di jornu e di notti* (there is always a lot going on, day and night); *li classi ora raramenti sunnu discussi*."
   ],
   "ex": [
    [
     "Pi fari chistu, li storici spissu si rifanu â geografia.",
     "To do this, historians often turn to geography."
    ],
    [
     "Certi voti s’ùsanu triànguli sfèrici.",
     "Sometimes spherical triangles are used."
    ],
    [
     "L'acitu di sòlitu àvi un pH di circa 3.",
     "Vinegar usually has a pH of about 3."
    ],
    [
     "Li tassì di sòlitu nun sunnu usati dî famigghi, puru si ponnu èssiri ùtili in certi casi.",
     "Taxis are not usually used by families, even if they can be useful in some cases."
    ],
    [
     "Ntà butanica, li classi ora raramenti sunnu discussi.",
     "In botany, classes are now rarely discussed."
    ],
    [
     "Ora funziona comu chiazza centrali e cci sunnu sempri assai mmàttiti, di jornu e di notti.",
     "It now works as the central square, and there is always a lot going on, day and night."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: often",
     [
      "spissu"
     ]
    ],
    [
     "Say in Sicilian: usually",
     [
      "di sòlitu"
     ]
    ],
    [
     "Say in Sicilian: rarely",
     [
      "raramenti"
     ]
    ],
    [
     "Say in Sicilian: always",
     [
      "sempri"
     ]
    ],
    [
     "Say in Sicilian: sometimes",
     [
      "certi voti",
      "a li voti"
     ]
    ],
    [
     "Say in Sicilian: day and night",
     [
      "di jornu e di notti"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "La me jurnata",
   "lines": [
    [
     "A",
     "Chi fai di sòlitu la matina?",
     "What do you usually do in the morning?"
    ],
    [
     "B",
     "Di sòlitu mi pigghiu un cafè e poi vaju a travagghiari.",
     "Usually I have a coffee and then I go to work."
    ],
    [
     "A",
     "E la sira?",
     "And in the evening?"
    ],
    [
     "B",
     "Spissu leggiu un libbru. Certi voti vaju ô cinema.",
     "I often read a book. Sometimes I go to the cinema."
    ],
    [
     "A",
     "Vai spissu ô mari?",
     "Do you often go to the sea?"
    ],
    [
     "B",
     "No, raramenti. Quasi sempri staju a casa.",
     "No, rarely. I’m almost always at home."
    ]
   ],
   "qs": [
    {
     "q": "What does B usually do in the morning?",
     "a": [
      "has a coffee and goes to work",
      "has a coffee"
     ]
    },
    {
     "q": "How often does B go to the sea?",
     "a": [
      "rarely"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe your usual week: what you do every day, what you do often, sometimes and rarely, and what you never change.",
   "sub": "A good answer uses at least four frequency words (di sòlitu, spissu, certi voti, raramenti, sempri) and places them correctly before the verb.",
   "use": [
    "di sòlitu",
    "spissu",
    "raramenti"
   ],
   "model": [
    "Di sòlitu la matina mi pigghiu un cafè e poi vaju a travagghiari. La sira spissu leggiu un libbru. Certi voti vaju ô cinema cu n’amicu. Quasi sempri staju a casa e raramenti vaju fora.",
    "Each sentence uses a different frequency word placed before the verb."
   ]
  }
 },
 {
  "level": "B2",
  "title": "È prubbabbili ca …: deduction and probability",
  "goal": "Say how likely something is and draw conclusions from evidence.",
  "can": [
   "Use è pussìbbili ca and è prubbabbili ca + clause",
   "Use probabbilmenti, capaci ca and certamenti",
   "Use pò essiri and putìssiru for possibility"
  ],
  "words": [
   [
    "pussìbbili",
    "possible",
    "adj"
   ],
   [
    "prubbabbili",
    "likely, probable",
    "adj"
   ],
   [
    "probabbilmenti",
    "probably",
    "adv"
   ],
   [
    "certamenti",
    "certainly",
    "adv"
   ],
   [
    "capaci ca",
    "probably, it may well be that",
    "phrase"
   ],
   [
    "anticamenti",
    "in ancient times, formerly",
    "adv"
   ],
   [
    "suttaterra",
    "underground",
    "adv"
   ],
   [
    "prova",
    "proof, evidence",
    "n"
   ],
   [
    "salina",
    "salty",
    "adj"
   ],
   [
    "timpiraturi",
    "temperatures",
    "n"
   ],
   [
    "missiuna",
    "missions",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction and probability: è pussìbbili ca, probabbilmenti",
   "summary": "È pussìbbili ca + clause: È pussìbbili ca Taleti avìa urìggini finici (Thales may have been of Phoenician origin).",
   "body": [
    "**è pussìbbili ca** (it is possible that) + clause presents a cautious guess: *È pussìbbili ca Taleti avìa urìggini finici*. **è prubbabbili ca** (it is likely that) is stronger; you will meet it in the reading text.",
    "**probabbilmenti** (probably) qualifies a statement: *A Luna si furmàu probabbilmenti ‘nto stessu tiempu …*. **capaci ca** (it may well be that) is a typically Sicilian way to say *probably*: *la Girmania capaci ca avissi pututu cunquistari la Britagna*.",
    "Possibility with verbs: **pò essiri** (may be): *Iḍḍu po essiri u cchiù vecchiu crobbu …*; **putìssiru** (might, could): *Li riggiuni … dintra la Luna putìssiru aviri na pocu di acqua lìquita*.",
    "A firm conclusion uses **certamenti** (certainly): *Nun avìa sensu pi mia; certamenti nun era giustu*."
   ],
   "ex": [
    [
     "È pussìbbili ca Taleti avìa urìggini finici.",
     "Thales may have been of Phoenician origin."
    ],
    [
     "A Luna si furmàu probabbilmenti ‘nto stessu tiempu pi na cullisiuni di nu protopianita cca Tierra.",
     "The Moon probably formed at the same time through a protoplanet’s collision with the Earth."
    ],
    [
     "Si l’alliati avìssiru fallutu, la Girmania capaci ca avissi pututu cunquistari la Britagna comu fici cu lu restu d’Europa.",
     "Had the Allies failed, Germany probably could have conquered Britain as it had the rest of Europe."
    ],
    [
     "Iḍḍu po essiri u cchiù vecchiu crobbu chi rapprisinta u Novu Munnu.",
     "It may be the oldest globe to show the New World."
    ],
    [
     "Li riggiuni cchiù càvuri e pressurizzati dintra la Luna putìssiru aviri na pocu di acqua lìquita.",
     "Warmer, pressurised regions inside the Moon might have a little liquid water."
    ],
    [
     "Nun avìa sensu pi mia; certamenti nun era giustu.",
     "It made no sense to me; it certainly wasn’t fair."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: probably (the adverb ending in -menti)",
     [
      "probabbilmenti"
     ]
    ],
    [
     "Say in Sicilian: certainly",
     [
      "certamenti"
     ]
    ],
    [
     "Say in Sicilian: underground",
     [
      "suttaterra"
     ]
    ],
    [
     "Say in Sicilian: proof, evidence",
     [
      "prova"
     ]
    ],
    [
     "Say in Sicilian: Thales may have been of Phoenician origin.",
     [
      "È pussìbbili ca Taleti avìa urìggini finici."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Unni è Turi?",
   "lines": [
    [
     "A",
     "Unni è Turi? È tardu.",
     "Where is Turi? It’s late."
    ],
    [
     "B",
     "Nun sacciu. Capaci ca pirdìu lu trenu.",
     "I don’t know. He probably missed the train."
    ],
    [
     "A",
     "È pussìbbili. O è malatu.",
     "It’s possible. Or he’s ill."
    ],
    [
     "B",
     "Nun cridu. Aieri stava bonu.",
     "I don’t think so. Yesterday he was fine."
    ],
    [
     "A",
     "Allura probabbilmenti è ntô trafficu.",
     "Then he’s probably in the traffic."
    ],
    [
     "B",
     "Sì, certamenti è accussì. Ogni matina c’è trafficu.",
     "Yes, it’s certainly that. There’s traffic every morning."
    ]
   ],
   "qs": [
    {
     "q": "What is B’s first guess?",
     "a": [
      "Turi missed the train",
      "he missed the train"
     ]
    },
    {
     "q": "Why does B think Turi is not ill?",
     "a": [
      "he was fine yesterday",
      "because he was well yesterday"
     ]
    }
   ]
  },
  "text": {
   "title": "Ci fu vita supra a Marti?",
   "kind": "Article",
   "paras": [
    [
     "Si sapi ca Marti era anticamenti cchiù cavuru e ùmitu: ci sunu ciumi sicchi, calotti polari, vurcani e minirali ca affàccianu dunni c’è acqua. Ci sunu genti ca dìcinu ca chista è la prova ca anticamenti c’era vita micròbbica ncapu Marti.",
     "It is known that Mars was once warmer and wetter: there are dry rivers, polar ice caps, volcanoes and minerals that form where there is water. Some people say that this is the proof that there was once microbial life on Mars."
    ],
    [
     "Visti li timpiraturi e la prissioni vascia di Marti, è prubbabbili ca l'acqua lìquita sirà assai salina. Si la vita esisti supra a Marti, è assái prubabbili ca s’attrova suttaterra unni pò ancora esistere acqua liquida.",
     "Given Mars’s temperatures and low pressure, it is likely that liquid water will be very salty. If life exists on Mars, it is most likely to be found underground, where liquid water can still exist."
    ],
    [
     "Li missiuna pinzati apposta pi circari vita nne Marti foru lu prugramma Viking e li sunni Beagle 2. A nuvèmmiru 2011, la NASA abbiò la missiuni dû Mars Science Laboratory prisintannu lu rover Curiosity, ca attirrò nne Marti nnô crateri Gale a agustu 2012. Servi pi capiri l’abbitabbilitati di oggi e dû passatu ncapu Marti medianti na pocu di strumenti scientìfichi.",
     "The missions designed specifically to look for life on Mars were the Viking programme and the Beagle 2 probes. In November 2011 NASA launched the Mars Science Laboratory mission carrying the Curiosity rover, which landed on Mars in Gale Crater in August 2012. It is used to understand present and past habitability on Mars with a range of scientific instruments."
    ]
   ],
   "qs": [
    {
     "q": "What signs show that Mars was once wetter?",
     "a": [
      "dry rivers, polar ice caps, volcanoes and minerals",
      "dry riverbeds and minerals that form in water"
     ]
    },
    {
     "q": "Where is life on Mars most likely to be found?",
     "a": [
      "underground",
      "underground where there is liquid water"
     ]
    },
    {
     "q": "When did Curiosity land on Mars?",
     "a": [
      "in August 2012",
      "August 2012"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Adunca, quinni, comu risultatu: cause and effect",
  "goal": "Link causes and effects across sentences in explanations and arguments.",
  "can": [
   "State a cause with causa and a causa di",
   "Open an effect with comu risultatu, quinni or pi chissu",
   "Use adunca inside a sentence to draw a consequence"
  ],
  "words": [
   [
    "adunca",
    "so, therefore",
    "adv"
   ],
   [
    "quinni",
    "so, therefore",
    "adv"
   ],
   [
    "comu risultatu",
    "as a result",
    "phrase"
   ],
   [
    "pi chissu",
    "for that reason",
    "phrase"
   ],
   [
    "causa",
    "causes; cause",
    "v"
   ],
   [
    "a causa di",
    "because of",
    "prep"
   ],
   [
    "aumentu",
    "increase, rise",
    "n"
   ],
   [
    "livellu",
    "level",
    "n"
   ],
   [
    "criscita",
    "growth",
    "n"
   ],
   [
    "glubbalizzazzioni",
    "globalisation",
    "n"
   ],
   [
    "trafficu",
    "traffic",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect across sentences: adunca, quinni, comu risultatu",
   "summary": "Comu risultatu opens the effect: Comu risultatu, l'ambienti vagnati pirmettunu la criscita di na viggitazziuni ricca (as a result, wet environments allow rich vegetation to grow).",
   "body": [
    "**causa** (causes) states a cause and its effect in one clause: *Chistu causa l'aumentu dû livellu dû mari* (this causes the sea level to rise). **a causa di** + noun means *because of*: *a causa dâ glubbalizzazzioni*.",
    "**Comu risultatu** (as a result) opens a new sentence that gives the effect of what came before: *Comu risultatu, l'ambienti vagnati pirmettunu la criscita di na viggitazziuni ricca*.",
    "**Quinni** (so, therefore) also opens the effect: *Quinni, lu Suli addivintàu lu 30% cchiù luminusu …*. **adunca** does the same job inside a sentence: *Li du' lander eranu li stissi, adunca ficiru li stissi provi …* (the two landers were identical, so they carried out the same tests).",
    "**Pi chissu** (for that reason) points back to a reason already given: *Pi chissu iḍḍi studiaru matemàtica, fìsica, chìmica, bioluggia e meccànica*."
   ],
   "ex": [
    [
     "Chistu causa l'aumentu dû livellu dû mari.",
     "This causes a rise in the sea level."
    ],
    [
     "Comu risultatu, l'ambienti vagnati pirmettunu la criscita di na viggitazziuni ricca.",
     "As a result, wet environments allow rich vegetation to grow."
    ],
    [
     "Quinni, lu Suli addivintàu lu 30% cchiù luminusu nna l'urtimi 4,5 miliardi d'anni.",
     "So the Sun has become 30% brighter in the last 4.5 billion years."
    ],
    [
     "Li du' lander eranu li stissi, adunca ficiru li stissi provi nna du' banni nnâ supirfici di Marti; Viking 1 vicinu all'equaturi, Viking 2 versu nord.",
     "The two landers were identical, so they carried out the same tests at two places on the surface of Mars: Viking 1 near the equator, Viking 2 further north."
    ],
    [
     "Pi chissu iḍḍi studiaru matemàtica, fìsica, chìmica, bioluggia e meccànica.",
     "For that reason they studied mathematics, physics, chemistry, biology and mechanics."
    ],
    [
     "Fu criatu pî cunsirvari a ricca storia dû so’ paisi, chi stava affruntannu nu futuru buio a causa dâ glubbalizzazzioni.",
     "It was created to preserve the rich history of the country, which was facing a dark future because of globalisation."
    ]
   ],
   "drills": [
    [
     "Say in Sicilian: as a result",
     [
      "comu risultatu"
     ]
    ],
    [
     "Say in Sicilian: for that reason",
     [
      "pi chissu"
     ]
    ],
    [
     "Say in Sicilian: so, therefore (either word)",
     [
      "quinni",
      "adunca"
     ]
    ],
    [
     "Say in Sicilian: globalisation",
     [
      "glubbalizzazzioni"
     ]
    ],
    [
     "Say in Sicilian: This causes a rise in the sea level.",
     [
      "Chistu causa l'aumentu dû livellu dû mari."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Lu trafficu",
   "lines": [
    [
     "A",
     "Pirchì c’è tantu trafficu oggi?",
     "Why is there so much traffic today?"
    ],
    [
     "B",
     "Chiovi assai, e comu risultatu tutti pigghianu la màchina.",
     "It’s raining hard, and as a result everyone takes the car."
    ],
    [
     "A",
     "Quinni arrivamu tardu ô travagghiu.",
     "So we’ll get to work late."
    ],
    [
     "B",
     "Sì. Pi chissu iu pigghiu sempri lu trenu.",
     "Yes. That’s why I always take the train."
    ],
    [
     "A",
     "Ma lu trenu è caru.",
     "But the train is expensive."
    ],
    [
     "B",
     "È veru, ma è cchiù ràpidu. Adunca, pi mia vali la pena.",
     "True, but it’s faster. So for me it’s worth it."
    ]
   ],
   "qs": [
    {
     "q": "Why is there so much traffic?",
     "a": [
      "it is raining and everyone takes the car",
      "because of the rain"
     ]
    },
    {
     "q": "Why does B prefer the train?",
     "a": [
      "it is faster",
      "because it is faster"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain a problem in your town or in the world (for example traffic or the climate): what causes it, what its effects are, and what follows for the people who live with it.",
   "sub": "A good answer links at least three causes and effects across sentences with causa, a causa di, comu risultatu, quinni, adunca or pi chissu.",
   "use": [
    "comu risultatu",
    "quinni",
    "pi chissu"
   ],
   "model": [
    "Quannu chiovi, tutti pigghianu la màchina, e comu risultatu c’è tantu trafficu. Quinni arrivamu tardu ô travagghiu. Lu trenu è cchiù ràpidu; pi chissu iu pigghiu sempri lu trenu. Lu trenu è caru, ma vali la pena.",
    "Each sentence names an effect of the one before, with a different connector."
   ]
  }
 }
]);
