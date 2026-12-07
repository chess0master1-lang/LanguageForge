import { advBlock } from './_adv.js';

// Czech B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CS_5 = advBlock('cs', 48, [
 {
  "level": "A2",
  "title": "V hotelu: a room, the floor, a problem",
  "goal": "Take a hotel room, find the right floor and report a simple problem.",
  "can": [
   "I can ask for a room and about breakfast: Chtěl bych jednolůžkový pokoj. Kdy podáváte snídani?",
   "I can tell on a floor from to a floor: ve čtvrtém patře, do třetího patra.",
   "I can report a problem: Výtah je mimo provoz. Nemohu najít mé zavazadlo."
  ],
  "words": [
   [
    "hotel",
    "hotel",
    "n"
   ],
   [
    "jednolůžkový",
    "single (room), with one bed",
    "adj"
   ],
   [
    "snídaně",
    "breakfast",
    "n"
   ],
   [
    "podávat",
    "to serve (food)",
    "v"
   ],
   [
    "výtah",
    "lift, elevator",
    "n"
   ],
   [
    "patře",
    "floor, storey (patro, the form after v or ve)",
    "n"
   ],
   [
    "kufr",
    "suitcase",
    "n"
   ],
   [
    "zavazadlo",
    "piece of luggage",
    "n"
   ],
   [
    "ručník",
    "towel",
    "n"
   ],
   [
    "čistý",
    "clean",
    "adj"
   ],
   [
    "pohodlný",
    "comfortable",
    "adj"
   ],
   [
    "mimo provoz",
    "out of order",
    "phrase"
   ],
   [
    "ubytovat se",
    "to check in, to take a room",
    "v"
   ],
   [
    "doporučit",
    "to recommend",
    "v"
   ]
  ],
  "grammar": {
   "title": "At a hotel: asking, floors and problems",
   "summary": "Say what you would like with chtěl bych: Chtěl bych jednolůžkový pokoj means “I’d like a single room.”",
   "body": [
    "Ask for a room with **chtěl bych** and the thing you want: **Chtěl bych jednolůžkový pokoj.** A woman says **chtěla bych**. When you have taken the room, you can say **Ubytoval jsem se v hotelu.** (I checked in to the hotel.)",
    "The staff are strangers, so ask with the **-te** form: **Kdy podáváte snídani?** (When do you serve breakfast?), **Můžete doporučit jiný hotel?** (Can you recommend another hotel?). To a friend the second question is **Můžeš doporučit další hotel?**",
    "The word **patro** changes with the meaning. Where something is: **v / ve … patře**, as in **Moje kancelář je v jiném patře.** Where you are going: **do … patra**, as in **Jel jsem výtahem do třetího patra.** The word **výtahem** means “by lift”.",
    "Three sentences cover common problems. Something does not work: **Výtah je mimo provoz.** or, about the past, **Výtah nefungoval.** Something is missing: **Nemohu najít mé zavazadlo.**"
   ],
   "ex": [
    [
     "Chtěl bych jednolůžkový pokoj.",
     "I’d like a single room."
    ],
    [
     "Kdy podáváte snídani?",
     "When do you serve breakfast?"
    ],
    [
     "Moje kancelář je v jiném patře.",
     "My office is on another floor."
    ],
    [
     "Jel jsem výtahem do třetího patra.",
     "I took the elevator to the third floor."
    ],
    [
     "Výtah je mimo provoz.",
     "The elevator is out of order."
    ],
    [
     "Nemohu najít mé zavazadlo.",
     "I can’t find my luggage."
    ]
   ],
   "drills": [
    [
     "Say in Czech: I’d like a single room.",
     [
      "Chtěl bych jednolůžkový pokoj.",
      "Chtěla bych jednolůžkový pokoj."
     ]
    ],
    [
     "Ask at the hotel desk: When do you serve breakfast?",
     [
      "Kdy podáváte snídani?"
     ]
    ],
    [
     "Say in Czech: The elevator is out of order.",
     [
      "Výtah je mimo provoz."
     ]
    ],
    [
     "Complete with the right form of patro: Jel jsem výtahem do třetího ___.",
     [
      "patra"
     ]
    ],
    [
     "Complete with the right form of patro: Moje kancelář je v jiném ___.",
     [
      "patře"
     ]
    ],
    [
     "Ask a hotel clerk: Can you recommend another hotel?",
     [
      "Můžete doporučit jiný hotel?",
      "Můžete doporučit další hotel?"
     ]
    ]
   ],
   "mistake": [
    "Moje kancelář je v jiném patra.",
    "Moje kancelář je v jiném patře.",
    "Where something is takes v … patře; patra follows do, when you are going there."
   ]
  },
  "dialogue": {
   "title": "Na dvě noci",
   "lines": [
    [
     "A",
     "Dobrý den. Chtěl bych jednolůžkový pokoj.",
     "Hello. I’d like a single room."
    ],
    [
     "B",
     "Dobrý den. Na kolik nocí?",
     "Hello. For how many nights?"
    ],
    [
     "A",
     "Na dvě noci. Kdy podáváte snídani?",
     "For two nights. When do you serve breakfast?"
    ],
    [
     "B",
     "Od sedmi do deseti. Váš pokoj je ve čtvrtém patře.",
     "From seven to ten. Your room is on the fourth floor."
    ],
    [
     "A",
     "Kde je výtah?",
     "Where is the lift?"
    ],
    [
     "B",
     "Výtah je bohužel mimo provoz.",
     "Unfortunately, the lift is out of order."
    ],
    [
     "A",
     "To je špatná zpráva. Můj kufr je těžký.",
     "That is bad news. My suitcase is heavy."
    ],
    [
     "B",
     "Dovolte, abych vám vzal ten kufr.",
     "Let me carry your suitcase for you."
    ]
   ],
   "qs": [
    {
     "q": "How many nights will the guest stay?",
     "a": [
      "two",
      "two nights",
      "2"
     ]
    },
    {
     "q": "Why can’t the guest take the lift?",
     "a": [
      "it is out of order",
      "out of order",
      "it does not work"
     ]
    },
    {
     "q": "What does the clerk offer to do?",
     "a": [
      "carry the suitcase",
      "carry his suitcase",
      "take the suitcase"
     ]
    }
   ]
  },
  "text": {
   "title": "Kde je můj kufr?",
   "kind": "Story",
   "paras": [
    [
     "Včera večer jsem přijel do Prahy. Vlak měl zpoždění a venku silně pršelo. Šel jsem pěšky a byl jsem promočený až na kůži.",
     "Yesterday evening I arrived in Prague. The train was late and it was raining hard outside. I went on foot and got soaked to the skin."
    ],
    [
     "Ubytoval jsem se v hotelu blízko nádraží. Můj pokoj byl ve čtvrtém patře, ale výtah nefungoval. Pokoj byl malý, ale v koupelně byly čisté ručníky.",
     "I checked in to a hotel near the station. My room was on the fourth floor, but the lift was not working. The room was small, but there were clean towels in the bathroom."
    ],
    [
     "Ráno jsem nemohl najít svůj kufr. Hledal jsem ho všude. Nakonec jsem ho našel pod postelí.",
     "In the morning I couldn’t find my suitcase. I looked for it everywhere. In the end I found it under the bed."
    ]
   ],
   "qs": [
    {
     "q": "What was the weather like when he arrived?",
     "a": [
      "it was raining hard",
      "raining",
      "rainy",
      "rain"
     ]
    },
    {
     "q": "What was not working at the hotel?",
     "a": [
      "the lift",
      "the elevator",
      "lift",
      "elevator"
     ]
    },
    {
     "q": "Where did he find his suitcase?",
     "a": [
      "under the bed",
      "under his bed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You have arrived at a hotel. Write a message to a friend: where the hotel is, what your room is like, which floor it is on, and one thing that does not work.",
   "sub": "Says where the hotel is, describes the room with two details, uses v/ve … patře and names one problem.",
   "use": [
    "výtah",
    "mimo provoz",
    "pohodlný"
   ],
   "model": [
    "Ahoj! Ubytoval jsem se v hotelu blízko nádraží. Můj pokoj je ve třetím patře a je velmi pohodlný. V koupelně jsou čisté ručníky. Výtah je bohužel mimo provoz. Před hotelem je jedna banka. Zavolám ti zítra večer.",
    "Gives place, floor, two good points and one problem in short, clear sentences."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Což, čímž, tento proces: holding a text together",
  "goal": "Link sentences and paragraphs by referring back to whole ideas instead of repeating them.",
  "can": [
   "I can comment on a whole statement with což and name its effect with čímž.",
   "I can sum up what came before with tento / tato + noun: tento proces, tato teorie.",
   "I can avoid repetition with totéž, tentýž and jeden … druhý, and limit a conclusion with To však neznamená, že."
  ],
  "words": [
   [
    "což",
    "which (referring to a whole statement)",
    "conj"
   ],
   [
    "čímž",
    "by which, thereby",
    "conj"
   ],
   [
    "totéž",
    "the same thing",
    "pron"
   ],
   [
    "tentýž",
    "the same (masculine)",
    "pron"
   ],
   [
    "dopad",
    "impact, effect",
    "n"
   ],
   [
    "podmínka",
    "condition",
    "n"
   ],
   [
    "tvrzení",
    "claim, assertion",
    "n"
   ],
   [
    "v rozporu s",
    "in contradiction with",
    "phrase"
   ],
   [
    "prostředí",
    "environment",
    "n"
   ],
   [
    "vlastnost",
    "feature, property",
    "n"
   ],
   [
    "odlišný",
    "different, distinct",
    "adj"
   ],
   [
    "postupem času",
    "over time",
    "phrase"
   ],
   [
    "považovat za",
    "to consider (to be)",
    "v"
   ],
   [
    "nevyhnutelný",
    "unavoidable, inevitable",
    "adj"
   ],
   [
    "následek",
    "consequence",
    "n"
   ],
   [
    "vznik",
    "formation, origin",
    "n"
   ]
  ],
  "grammar": {
   "title": "Referring back: což, čímž, tento + noun, totéž",
   "summary": "Což picks up a whole statement: Mary nevěřila, že je Tom nebezpečný, což ji stálo život means “Mary didn’t believe that Tom was dangerous, which cost her her life.”",
   "body": [
    "**Což** can refer to everything just said, not only to one noun. In **Tom pracuje dlouhé hodiny, což má negativní dopad na jeho rodinný život**, what harms his family life is the fact that he works so long. The writer adds an evaluation without starting a new sentence. In the past, the verb that goes with **což** here is neuter: **což ji stálo život**.",
    "**Čímž** presents the next event as brought about by the first: **… spojováním (neboli fúzí) atomů vodíku, čímž vznikají těžší prvky**. Merging the atoms is the means; the heavier elements are the result.",
    "Between sentences, **tento / tato** plus a general noun packs the earlier text into a label. **Tato teorie je v rozporu s tvrzením, že …** calls one idea a **teorie** and the opposing one a **tvrzení**, and the label shows how the writer sees each idea. In the reading text, five sentences of description become two words: **Tento proces nazýváme speciace**.",
    "**To však neznamená, že …** refers back in order to block a conclusion the reader may be drawing: **Nejsem zaujatý proti žádnému náboženství. To však neznamená, že je podporuji.** The little word **je** here means “them” and stands for religions.",
    "Substitutes keep a comparison short. **Jeden umí létat a druhý ne** needs neither the birds’ names nor a second verb. **Totéž** stands alone (**Chtěl bych si objednat totéž**), while **tentýž** stands before a noun: **Míval jsem tentýž problém.**"
   ],
   "ex": [
    [
     "Tom pracuje dlouhé hodiny, což má negativní dopad na jeho rodinný život.",
     "Tom works long hours to the detriment of his family life."
    ],
    [
     "Mary nevěřila, že je Tom nebezpečný, což ji stálo život.",
     "Mary didn’t believe that Tom was dangerous, which cost her her life."
    ],
    [
     "Hvězdy vydávají světlo a teplo následkem energie, která vzniká spojováním (neboli fúzí) atomů vodíku, čímž vznikají těžší prvky.",
     "Stars give off light and heat because of the energy made when hydrogen atoms are merged (or fused) together to form heavier elements."
    ],
    [
     "Tato teorie je v rozporu s tvrzením, že na Měsíci není žádná geologická aktivita.",
     "This theory contradicts the claim that the moon is completely devoid of geologic activity."
    ],
    [
     "Nejsem zaujatý proti žádnému náboženství. To však neznamená, že je podporuji.",
     "I am not biased against any religion. That does not mean that I support them, though."
    ],
    [
     "Holub i pštros jsou oba ptáci; jeden umí létat a druhý ne.",
     "The pigeon and the ostrich are both birds; one can fly and the other cannot."
    ]
   ],
   "drills": [
    [
     "Say in Czech: Mary didn’t believe that Tom was dangerous, which cost her her life.",
     [
      "Mary nevěřila, že je Tom nebezpečný, což ji stálo život.",
      "Mary nevěřila, že Tom je nebezpečný, což ji stálo život."
     ]
    ],
    [
     "Complete with one word that refers to the whole first statement: Tom pracuje dlouhé hodiny, ___ má negativní dopad na jeho rodinný život.",
     [
      "což"
     ]
    ],
    [
     "Complete with one word meaning “by which”: Energie vzniká spojováním atomů vodíku, ___ vznikají těžší prvky.",
     [
      "čímž"
     ]
    ],
    [
     "You have said you are not biased against any religion (náboženství). Block the wrong conclusion: That does not mean that I support them, though.",
     [
      "To však neznamená, že je podporuji."
     ]
    ],
    [
     "Say in Czech, with one word for “the same”: I’d like to order the same.",
     [
      "Chtěl bych si objednat totéž.",
      "Chtěla bych si objednat totéž."
     ]
    ],
    [
     "You are comparing two birds, holub and pštros. Say without repeating the verb: One can fly and the other cannot.",
     [
      "Jeden umí létat a druhý ne."
     ]
    ]
   ],
   "mistake": [
    "Mary nevěřila, že je Tom nebezpečný, který ji stálo život.",
    "Mary nevěřila, že je Tom nebezpečný, což ji stálo život.",
    "Který would point back to a noun such as Tom; what cost Mary her life was the whole situation, so use což."
   ]
  },
  "dialogue": {
   "title": "Tentýž problém",
   "lines": [
    [
     "A",
     "Tom pracuje dlouhé hodiny, což má negativní dopad na jeho rodinný život.",
     "Tom works long hours to the detriment of his family life."
    ],
    [
     "B",
     "Míval jsem tentýž problém.",
     "I used to have the same problem."
    ],
    [
     "A",
     "A jak jsi ho vyřešil?",
     "And how did you solve it?"
    ],
    [
     "B",
     "Přestal jsem pracovat večer, čímž jsem získal čas pro rodinu.",
     "I stopped working in the evening, and so gained time for my family."
    ],
    [
     "A",
     "Takže by měl Tom udělat totéž?",
     "So Tom should do the same?"
    ],
    [
     "B",
     "Ano. To však neznamená, že je to snadné.",
     "Yes. That does not mean it is easy, though."
    ],
    [
     "A",
     "Za takových podmínek ale nemůže pracovat dlouho.",
     "But he can’t work under such conditions for long."
    ],
    [
     "B",
     "To mu řekni ty. Ode mě to už slyšel.",
     "You tell him that. He has already heard it from me."
    ]
   ],
   "qs": [
    {
     "q": "How did B gain time for his family?",
     "a": [
      "he stopped working in the evening",
      "by not working in the evening",
      "stopped working evenings"
     ]
    },
    {
     "q": "Which conclusion does B block after saying yes?",
     "a": [
      "that it is easy",
      "that doing the same is easy",
      "that it would be easy"
     ]
    },
    {
     "q": "What does B’s last line imply about his own advice to Tom?",
     "a": [
      "it did not work",
      "Tom did not follow it",
      "he already tried without success",
      "it had no effect"
     ]
    }
   ]
  },
  "text": {
   "title": "Jak vznikají nové druhy",
   "kind": "Article",
   "paras": [
    [
     "Když se malá skupina živočichů (malá populace) oddělí od hlavní populace, ze které pochází (například když přejdou horský hřeben či řeku nebo se přesunou na nový ostrov, ze kterého není snadné dostat se zpět), často se ocitnou v odlišném prostředí, než v jakém byli předtím. Toto nové prostředí má různé zdroje a různé konkurenty, takže nová populace bude potřebovat jiné vlastnosti nebo způsoby adaptace, aby se stala silnějším konkurentem než v minulosti.",
     "When a small group of living things (a small population) gets separated from the main population that they came from (like if they move over a mountain range or a river, or if they move to a new island so that they can't easily move back) they will often find themselves in a different environment than they were in before. This new environment has different resources and different competitors, so the new population will need different features or adaptations to be a strong competitor than what they had needed before."
    ],
    [
     "Původní populace se vůbec nezměnila, stále potřebují stejné adaptace jako předtím. Postupem času, jak se nová populace přizpůsobuje svému novému prostředí, začínají vypadat méně a méně jako ostatní populace.",
     "The original population hasn't changed at all, they still need the same adaptations as before. Over time, as the new population begins to adapt to their new environment, they start to look less and less like the other population."
    ],
    [
     "Nakonec, za několik tisíc nebo dokonce milionů let, budou tyto dvě populace natolik odlišné, že je již nebude možné považovat za stejný druh. Tento proces nazýváme speciace, což znamená vznik nových druhů. Speciace je nevyhnutelným následkem a velmi důležitou součástí evoluce.",
     "Eventually, after thousands or even millions of years, the two populations will look so different that they can't be called the same species. We call this process speciation, which just means the formation of new species. Speciation is an unavoidable consequence and a very important part of evolution."
    ]
   ],
   "qs": [
    {
     "q": "Which of the two populations stays the same?",
     "a": [
      "the original one",
      "the original population",
      "original"
     ]
    },
    {
     "q": "What does “toto nové prostředí” refer back to?",
     "a": [
      "the different environment the small group finds itself in",
      "the place where the separated group ends up",
      "the different environment",
      "odlišné prostředí"
     ]
    },
    {
     "q": "What does “tento proces” sum up?",
     "a": [
      "a separated population becoming a different species",
      "the formation of new species",
      "two populations growing apart until they are different species",
      "speciation"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Údajně, zřejmě, popřel, že by…: whose claim is it?",
  "goal": "Report claims precisely, showing whether you vouch for them, infer them or keep your distance.",
  "can": [
   "I can attribute a claim without endorsing it with údajně and tvrdí, že.",
   "I can grade my own inference with zřejmě, patrně, očividně and nepochybně.",
   "I can deny a claim or the evidence for it with že by + past form: Tom popřel, že by byl zadlužený."
  ],
  "words": [
   [
    "údajně",
    "allegedly, reportedly",
    "adv"
   ],
   [
    "zřejmě",
    "apparently",
    "adv"
   ],
   [
    "patrně",
    "most likely",
    "adv"
   ],
   [
    "očividně",
    "obviously, evidently",
    "adv"
   ],
   [
    "nepochybně",
    "undoubtedly",
    "adv"
   ],
   [
    "tvrdit",
    "to claim, to assert",
    "v"
   ],
   [
    "popřít",
    "to deny (perfective)",
    "v"
   ],
   [
    "popírat",
    "to deny (imperfective)",
    "v"
   ],
   [
    "důkaz",
    "proof, piece of evidence",
    "n"
   ],
   [
    "fáma",
    "rumour",
    "n"
   ],
   [
    "obvinění",
    "accusation, allegation",
    "n"
   ],
   [
    "podvod",
    "fraud",
    "n"
   ],
   [
    "přesvědčivé",
    "convincing (neuter form)",
    "adj"
   ],
   [
    "vymyslet si",
    "to make up, to invent",
    "v"
   ],
   [
    "nepravděpodobné",
    "unlikely (neuter form)",
    "adj"
   ],
   [
    "jedovatý",
    "poisonous",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Distance and commitment: údajně, zřejmě, že by",
   "summary": "A denied claim can take že by: Tom popřel, že by byl zadlužený means “Tom denied being in debt.”",
   "body": [
    "**Údajně** marks a statement as somebody else’s. Compare the two halves of **Ve svých poznámkách používal slova, která někteří rodiče považovali za obhroublá, a ve třídě údajně používal vulgární výrazy.** The writer states the words in the notes as fact, but only passes on what is said about the classroom. One adverb moves the responsibility.",
    "**Tvrdí, že …** also leaves the claim with the speaker. In **Tom za to nechce převzít žádnou odpovědnost a tvrdí, že to není jeho vina**, the first half makes the reader doubt the second. It is not always hostile: in the reading text **jiní vědci tvrdí** simply introduces the other side of a scientific debate.",
    "Other adverbs give the writer’s own judgement. **Zřejmě** (apparently) and **patrně** (most likely) mark an inference: **Zřejmě to nebude tak těžké**; **Hazardní hráčství v kasinu bude mít patrně za následek ztrátu peněz.** With **očividně** the writer treats the matter as plain to see: **Tom se očividně necítí moc dobře.** **Nepochybně** leaves no room for doubt: **Nepochybně si to vymyslel.**",
    "After a denial, **že by** + past form presents the content as a mere idea that is being rejected: **Tom popřel, že by byl zadlužený**; **Není žádný důkaz toho, že by se to vůbec stalo.** A plain **že** is also found after **popřel**: **Popřel, že to řekl.**",
    "A double negative can commit you to very little. **Netvrdím, že je to nemožné** (I’m not saying that it’s not possible) does not say that the thing is likely; it only refuses to rule it out."
   ],
   "ex": [
    [
     "Ve svých poznámkách používal slova, která někteří rodiče považovali za obhroublá, a ve třídě údajně používal vulgární výrazy.",
     "In his notes he used words which some parents considered coarse, and he reportedly used profanity in class."
    ],
    [
     "Tom za to nechce převzít žádnou odpovědnost a tvrdí, že to není jeho vina.",
     "Tom doesn’t want to take any responsibility for it, claiming that it’s not his fault."
    ],
    [
     "Zřejmě to nebude tak těžké.",
     "That won’t be too hard to do, apparently."
    ],
    [
     "Nepochybně si to vymyslel.",
     "Undoubtedly, he made it up."
    ],
    [
     "Tom popřel, že by byl zadlužený.",
     "Tom denied being in debt."
    ],
    [
     "Není žádný důkaz toho, že by se to vůbec stalo.",
     "There isn’t any evidence that that ever happened."
    ]
   ],
   "drills": [
    [
     "Say in Czech, with že by: Tom denied being in debt.",
     [
      "Tom popřel, že by byl zadlužený."
     ]
    ],
    [
     "Complete with the adverb that leaves the claim to others (“reportedly”): Ve třídě ___ používal vulgární výrazy.",
     [
      "údajně"
     ]
    ],
    [
     "Say in Czech, with no doubt at all: Undoubtedly, he made it up.",
     [
      "Nepochybně si to vymyslel."
     ]
    ],
    [
     "Refuse to rule something out, with nemožné: I’m not saying that it’s not possible.",
     [
      "Netvrdím, že je to nemožné.",
      "Netvrdím, že to je nemožné."
     ]
    ],
    [
     "Say in Czech: His explanation was not convincing.",
     [
      "Jeho vysvětlení nebylo přesvědčivé."
     ]
    ],
    [
     "Complete with two words that present the event as unproven: Není žádný důkaz toho, ___ se to vůbec stalo.",
     [
      "že by"
     ]
    ]
   ],
   "mistake": [
    "Není žádný důkaz toho, že by se to vůbec stane.",
    "Není žádný důkaz toho, že by se to vůbec stalo.",
    "By goes with the past form (stalo), not with stane."
   ]
  },
  "dialogue": {
   "title": "Co můžeme napsat?",
   "lines": [
    [
     "A",
     "Tom byl obviněn z podvodu.",
     "Tom was charged with fraud."
    ],
    [
     "B",
     "Je to absurdní obvinění.",
     "It’s an absurd allegation."
    ],
    [
     "A",
     "Možná. Jeho šéf ale tvrdí, že má důkazy.",
     "Maybe. But his boss claims to have evidence."
    ],
    [
     "B",
     "Viděl je někdo? Podle mě není žádný důkaz toho, že by se to vůbec stalo.",
     "Has anyone seen it? In my view there isn’t any evidence that it ever happened."
    ],
    [
     "A",
     "Netvrdím, že je to pravda. Tomovo vysvětlení ale nebylo přesvědčivé.",
     "I’m not saying that it’s true. But Tom’s explanation was not convincing."
    ],
    [
     "B",
     "Zřejmě měl strach.",
     "Apparently he was afraid."
    ],
    [
     "A",
     "Dobře. Napíšu, že Tom údajně ukradl peníze.",
     "All right. I’ll write that Tom allegedly stole money."
    ],
    [
     "B",
     "A napiš také, že všechno popírá.",
     "And write as well that he denies everything."
    ]
   ],
   "qs": [
    {
     "q": "Does A say that the accusation is true?",
     "a": [
      "no",
      "no, A does not claim that",
      "no, A keeps a distance"
     ]
    },
    {
     "q": "Which Czech word keeps A’s article from stating the theft as fact?",
     "a": [
      "údajně",
      "udajne"
     ]
    },
    {
     "q": "What does B want added to the article?",
     "a": [
      "that Tom denies everything",
      "Tom’s denial",
      "that he denies everything"
     ]
    }
   ]
  },
  "text": {
   "title": "Co jedl triceratops?",
   "kind": "Article",
   "paras": [
    [
     "Zuby triceratopse byly schopny rozkousat nejen listy, ale také například tvrdé větve a kořeny. Někteří vědci si myslí, že Triceratopsové jedli cykasy, což je druh rostliny běžný pro období Křídy.",
     "A triceratops' teeth would have been able to crush not only leaves but even very tough branches and roots. Some scientists think Triceratops ate cycads, which are a type of plant that was common in the Cretaceous."
    ],
    [
     "Tyto rostliny vypadají jako malá palma s korunou ostrých a špičatých listů. Triceratops zřejmě používal silný zobák k tomu, aby z větví, jimiž se živil, nejprve stáhl listy.",
     "These plants look like a small palm tree with a crown of sharp, spiky leaves. A Triceratops could have used its strong beak to strip off the leaves before eating the trunk."
    ],
    [
     "Jiní vědci tvrdí, že tyto rostliny jsou velmi jedovaté a tudíž je nepravděpodobné, že je dinosauři jedli, ačkoliv i v dnešní době může lenochod a další zvířata jako například papoušek (potomek dinosaurů) jíst jedovaté listy či ovoce.",
     "Other scientists argue that these plants are very poisonous so it is unlikely that any dinosaur ate them, even though today the sloth and other animals like the parrot (a descendant of the dinosaurs) can eat poisonous leaves or fruit."
    ]
   ],
   "qs": [
    {
     "q": "Which word shows that the use of the beak is an inference, not an observation?",
     "a": [
      "zřejmě",
      "zrejme"
     ]
    },
    {
     "q": "Why do other scientists think it unlikely that dinosaurs ate cycads?",
     "a": [
      "the plants are very poisonous",
      "they are poisonous",
      "cycads are poisonous",
      "poisonous"
     ]
    },
    {
     "q": "Which fact about animals today weakens that objection?",
     "a": [
      "sloths and parrots can eat poisonous leaves or fruit",
      "some animals can eat poisonous plants",
      "the sloth and the parrot can eat poisonous leaves"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A rumour is going round your workplace that the company will dismiss many people. Write a careful note to a colleague (100–130 words): what is being said, who denies it, what evidence there is, and how likely you think it is.",
   "sub": "Keeps other people’s claims apart from your own inference (údajně, tvrdí, zřejmě), uses že by after a missing proof, and ends with a graded judgement.",
   "use": [
    "údajně",
    "fáma",
    "zřejmě"
   ],
   "model": [
    "Milá Jano, ptala ses, co si myslím o té zprávě. Říká se, že firma na podzim propustí polovinu lidí. Šéf to popírá a tvrdí, že je všechno v pořádku. Včera navíc řekl, že firma hledá dva nové lidi. Jeden kolega údajně viděl nějaký dopis, ale nikomu ho neukázal a jeho vysvětlení nebylo přesvědčivé. Zatím není žádný důkaz toho, že by to byla pravda. Na druhé straně máme letos méně práce než loni, a proto netvrdím, že je to nemožné. Jedno nebo dvě místa firma možná opravdu zruší. Že by ale propustila polovinu lidí, to je velmi nepravděpodobné. Podle mě je to zřejmě jen fáma. Počkej, prosím, na pondělní schůzi a zatím to nikomu neříkej. Petr",
    "Each claim has an owner, and the writer’s own view comes last and is graded, not absolute."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Není kouře bez ohně: idioms and what they imply",
  "goal": "Use common fixed expressions for annoyance, openness and truth, and read what a proverb leaves unsaid.",
  "can": [
   "I can express annoyance with leze mi na nervy, leze mi krkem and mít po krk.",
   "I can tell vyjít najevo (come to light) from dát najevo (make clear).",
   "I can use a proverb such as Není kouře bez ohně to suggest a point without stating it."
  ],
  "words": [
   [
    "lézt na nervy",
    "to get on someone’s nerves",
    "phrase"
   ],
   [
    "lézt krkem",
    "to be what someone is fed up with",
    "phrase"
   ],
   [
    "mít po krk",
    "to be fed up with",
    "phrase"
   ],
   [
    "trpělivost",
    "patience",
    "n"
   ],
   [
    "čím dál tím víc",
    "more and more",
    "phrase"
   ],
   [
    "vyjít najevo",
    "to come to light, to turn out",
    "phrase"
   ],
   [
    "dát najevo",
    "to make clear, to show",
    "phrase"
   ],
   [
    "mít na mysli",
    "to mean, to have in mind",
    "phrase"
   ],
   [
    "mluvit na rovinu",
    "to talk frankly",
    "phrase"
   ],
   [
    "zabít dvě mouchy jednou ranou",
    "to kill two birds with one stone",
    "phrase"
   ],
   [
    "není kouře bez ohně",
    "there’s no smoke without fire",
    "phrase"
   ],
   [
    "kdo dřív přijde, ten dřív mele",
    "first come, first served",
    "phrase"
   ],
   [
    "kdo si počká, ten se dočká",
    "all things come to those who wait",
    "phrase"
   ],
   [
    "vrána k vráně sedá",
    "birds of a feather flock together",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Idiom frames and implied meaning",
   "summary": "In an idiom the frame is fixed: Tom mi leze na nervy means “Tom is getting on my nerves”, with the annoying person as subject.",
   "body": [
    "With **lézt na nervy** and **lézt krkem**, the nuisance is the subject and the sufferer is in the dative: **Tom mi leze na nervy čím dál tím víc**; **Toto mokré počasí mi už leze krkem**; **Už nám to všem leze krkem.** The same dative appears in **Už mi s tebou dochází trpělivost** (I’m losing my patience with you), where the subject is the patience that is running out.",
    "**Mít po krk** turns this round. Now the sufferer is the subject: **Vím, že už máte Toma až po krk.** Choose the frame by whom you want to talk about, the person who annoys or the person who has had enough.",
    "Two expressions share **najevo**. With **vyjít / vycházet najevo** the truth comes out and nobody is named as revealing it: **Pravda pomalu vychází najevo**; **Vyšlo najevo, že mám bratra** (It turns out that I have a brother). With **dát najevo** a person shows something or chooses not to: **Tom dal jasně najevo, co od nás chce**; **Nedala najevo žádné emoce** (She didn’t display any type of emotion).",
    "A proverb argues without asserting. If you answer a rumour with **Není kouře bez ohně**, you have not said that it is true, but you have suggested that there is something in it. Two proverbs built on **kdo …, ten …** can even support opposite advice: **Kdo dřív přijde, ten dřív mele** (first come, first served) urges speed, while **Kdo si počká, ten se dočká** (all things come to those who wait) recommends patience. **Vrána k vráně sedá** comments on the company people keep.",
    "When a hint is misread, repair it with **mít na mysli**: **Měl jsem na mysli něco jiného** (I had something else in mind). When you want no hints at all, say **Mluvme na rovinu** (Let’s talk frankly). Some idioms match English in sense but not in image: **Zabil jsem dvě mouchy jednou ranou** has flies and one blow where English has birds and a stone."
   ],
   "ex": [
    [
     "Tom mi leze na nervy čím dál tím víc.",
     "Tom is getting on my nerves more and more."
    ],
    [
     "Toto mokré počasí mi už leze krkem.",
     "I am fed up with this wet weather."
    ],
    [
     "Vím, že už máte Toma až po krk.",
     "I know that you are fed up with Tom."
    ],
    [
     "Pravda pomalu vychází najevo.",
     "The truth is slowly surfacing."
    ],
    [
     "Tom dal jasně najevo, co od nás chce.",
     "Tom has been very clear about what he expects us to do."
    ],
    [
     "Není kouře bez ohně.",
     "There’s no smoke without fire."
    ]
   ],
   "drills": [
    [
     "Say in Czech, with lézt na nervy: Tom is getting on my nerves more and more.",
     [
      "Tom mi leze na nervy čím dál tím víc.",
      "Tom mi čím dál tím víc leze na nervy."
     ]
    ],
    [
     "Complete the idiom with one word: Toto mokré počasí mi už leze ___. (I am fed up with this wet weather.)",
     [
      "krkem"
     ]
    ],
    [
     "Say in Czech, with vycházet: The truth is slowly surfacing.",
     [
      "Pravda pomalu vychází najevo.",
      "Pravda vychází pomalu najevo."
     ]
    ],
    [
     "Someone has misread your hint. Say: I had something else in mind.",
     [
      "Měl jsem na mysli něco jiného.",
      "Měla jsem na mysli něco jiného."
     ]
    ],
    [
     "Suggest with the proverb about smoke that a rumour may have something in it.",
     [
      "Není kouře bez ohně."
     ]
    ],
    [
     "Finish the proverb that recommends patience: Kdo si počká, ___.",
     [
      "ten se dočká"
     ]
    ]
   ],
   "mistake": [
    "Já lezu krkem toto mokré počasí.",
    "Toto mokré počasí mi už leze krkem.",
    "The nuisance is the subject; the person who is fed up is in the dative (mi)."
   ]
  },
  "dialogue": {
   "title": "Mluvme na rovinu",
   "lines": [
    [
     "A",
     "Mluvme na rovinu. Leze ti Tom na nervy?",
     "Let’s talk frankly. Is Tom getting on your nerves?"
    ],
    [
     "B",
     "Čím dál tím víc. Už mi s ním dochází trpělivost.",
     "More and more. I’m losing my patience with him."
    ],
    [
     "A",
     "Říká se, že chce odejít.",
     "They say he wants to leave."
    ],
    [
     "B",
     "Není kouře bez ohně.",
     "There’s no smoke without fire."
    ],
    [
     "A",
     "Takže si myslíš, že je to pravda?",
     "So you think it’s true?"
    ],
    [
     "B",
     "To jsem neřekl. Zeptal jsem se ho, ale nedal nic najevo.",
     "I didn’t say that. I asked him, but he gave nothing away."
    ],
    [
     "A",
     "Takže musíme čekat.",
     "So we have to wait."
    ],
    [
     "B",
     "Kdo si počká, ten se dočká. Jednou pravda vyjde najevo.",
     "All things come to those who wait. One day the truth will come."
    ]
   ],
   "qs": [
    {
     "q": "What does B suggest with the proverb about smoke?",
     "a": [
      "that the rumour may be true",
      "there is something in the rumour",
      "Tom may really want to leave",
      "the rumour has some truth"
     ]
    },
    {
     "q": "Does B commit himself when A asks directly?",
     "a": [
      "no",
      "no, he says he did not say that",
      "no, he backs away"
     ]
    },
    {
     "q": "How did Tom react to B’s question?",
     "a": [
      "he gave nothing away",
      "he showed nothing",
      "he did not show anything"
     ]
    }
   ]
  }
 }
]);
