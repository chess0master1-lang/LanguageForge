import { advBlock } from './_adv.js';

// Danish B1–C2 depth block: 15 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_DA_4 = advBlock('da', 43, [
 {
  "level": "A1",
  "title": "Min familie: family and whose is whose",
  "goal": "Introduce your family and say who belongs to whom with the ending -s.",
  "can": [
   "Name relatives: storebror, lillesøster, onkel, tante, fætter, kusine",
   "Say whose with -s: Marys bror, Toms kone",
   "Count family members: tre sønner, otte søskende"
  ],
  "words": [
   [
    "en bror",
    "a brother",
    "n"
   ],
   [
    "en søster",
    "a sister",
    "n"
   ],
   [
    "søskende",
    "siblings, brothers and sisters",
    "n"
   ],
   [
    "en storebror",
    "an older brother",
    "n"
   ],
   [
    "en lillesøster",
    "a younger sister",
    "n"
   ],
   [
    "en søn",
    "a son",
    "n"
   ],
   [
    "en datter",
    "a daughter",
    "n"
   ],
   [
    "en kone",
    "a wife",
    "n"
   ],
   [
    "en mand",
    "a man; a husband",
    "n"
   ],
   [
    "en onkel",
    "an uncle",
    "n"
   ],
   [
    "en tante",
    "an aunt",
    "n"
   ],
   [
    "en fætter",
    "a male cousin",
    "n"
   ],
   [
    "en kusine",
    "a female cousin",
    "n"
   ],
   [
    "gift med",
    "married to",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Whose? The ending -s and family words",
   "summary": "Add -s to the owner and put the owner first: Tom er Marys bror (Tom is Mary's brother).",
   "body": [
    "To say whose something is, add **-s** to the owner and put the owner first: **Tom er Marys bror.** It works like English *Mary's brother*, but Danish writes no apostrophe here: **Marys**, **Toms**.",
    "The ending also goes on ordinary nouns, not only names: **min mand** (my husband) becomes **min mands** in **Min mands søster bor hos os.**",
    "After an -s owner the next noun has no definite ending. *Tom's room* is **Toms værelse**, not værelset: **Toms værelse er meget lille.**",
    "Danish has one word for a male cousin, **en fætter**, and another for a female cousin, **en kusine**: **Vi er fætter og kusine.** Older and younger are built into the word: **storebror**, **storesøster**, **lillebror**, **lillesøster**, as in **Jeg har en storebror og en lillesøster.**",
    "Some family words have their own plurals: **en søn** becomes **sønner** (**Han har tre sønner.**). **Søskende** covers brothers and sisters together and is already plural: **Jeg har otte søskende.**"
   ],
   "ex": [
    [
     "Tom er Marys bror.",
     "Tom is Mary's brother."
    ],
    [
     "Jeg har en storebror og en lillesøster.",
     "I have an older brother and a younger sister."
    ],
    [
     "Min mands søster bor hos os.",
     "My husband's sister lives with us."
    ],
    [
     "Jeg har otte søskende.",
     "I have eight siblings."
    ],
    [
     "Vi er fætter og kusine.",
     "We are cousins."
    ],
    [
     "Toms værelse er meget lille.",
     "Tom's room is very small."
    ]
   ],
   "drills": [
    [
     "Say in Danish: Tom is Mary's uncle.",
     [
      "Tom er Marys onkel."
     ]
    ],
    [
     "Say in Danish: We have three sons.",
     [
      "Vi har tre sønner."
     ]
    ],
    [
     "Say in Danish: I have a daughter.",
     [
      "Jeg har en datter."
     ]
    ],
    [
     "Say in Danish: Mary isn't Tom's wife.",
     [
      "Mary er ikke Toms kone."
     ]
    ],
    [
     "Say in Danish (to one person): What's your daughter's name? Begin with Hvad.",
     [
      "Hvad hedder din datter?"
     ]
    ],
    [
     "Say in Danish: Her (female) cousin lives in Europe.",
     [
      "Hendes kusine bor i Europa."
     ]
    ]
   ],
   "mistake": [
    "Toms værelset er meget lille.",
    "Toms værelse er meget lille.",
    "After an owner with -s the noun has no definite ending: Toms værelse, not Toms værelset."
   ]
  },
  "dialogue": {
   "title": "Et billede af familien",
   "lines": [
    [
     "A",
     "Hvem er det på billedet?",
     "Who is that in the picture?"
    ],
    [
     "B",
     "Det er min storebror. Han hedder Peter.",
     "That's my older brother. His name is Peter."
    ],
    [
     "A",
     "Er han gift?",
     "Is he married?"
    ],
    [
     "B",
     "Ja, han er gift med Anna. De har en søn og en datter.",
     "Yes, he is married to Anna. They have a son and a daughter."
    ],
    [
     "A",
     "Hvor gammel er Peters søn?",
     "How old is Peter's son?"
    ],
    [
     "B",
     "Han er syv år gammel. Har du søskende?",
     "He is seven years old. Do you have any siblings?"
    ],
    [
     "A",
     "Ja, jeg har en lillesøster.",
     "Yes, I have a younger sister."
    ]
   ],
   "qs": [
    {
     "q": "Who is Peter?",
     "a": [
      "B's older brother",
      "her older brother",
      "his older brother",
      "an older brother"
     ]
    },
    {
     "q": "How many children do Peter and Anna have?",
     "a": [
      "two",
      "2",
      "a son and a daughter"
     ]
    },
    {
     "q": "Who does A have in the family?",
     "a": [
      "a younger sister",
      "a little sister"
     ]
    }
   ]
  },
  "text": {
   "title": "Min familie",
   "kind": "Story",
   "paras": [
    [
     "Jeg hedder Emma, og jeg bor i Odense med min mand og vores to børn. Vores søn er fem år, og vores datter er tre år.",
     "My name is Emma, and I live in Odense with my husband and our two children. Our son is five, and our daughter is three."
    ],
    [
     "Min mands søster bor hos os. Hun hedder Sofie, og hun er lærer.",
     "My husband's sister lives with us. Her name is Sofie, and she is a teacher."
    ],
    [
     "Jeg har også en storebror. Hans kone er fra Italien, og de har tre sønner. Børnene leger tit sammen.",
     "I also have an older brother. His wife is from Italy, and they have three sons. The children often play together."
    ]
   ],
   "qs": [
    {
     "q": "Who is Sofie?",
     "a": [
      "Emma's husband's sister",
      "her husband's sister",
      "Emma's sister-in-law",
      "the husband's sister"
     ]
    },
    {
     "q": "What is Sofie's job?",
     "a": [
      "teacher",
      "a teacher",
      "she is a teacher"
     ]
    },
    {
     "q": "How many sons does Emma's brother have?",
     "a": [
      "three",
      "3"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short presentation of your family for a Danish pen friend (5–7 short sentences, about 40 words): who they are, where one of them lives and what one of them does.",
   "sub": "Names at least three relatives, uses -s once to say whose, and gives one place and one job.",
   "use": [
    "en storebror",
    "en lillesøster",
    "gift med"
   ],
   "model": [
    "Hej Emma! Jeg har en storebror og en lillesøster. Min bror hedder Peter, og han bor i Odense. Han er gift med Maria, og de har en søn. Marias mor er læge. Min lillesøster er ti år, og hun elsker sin hund.",
    "It greets the reader, keeps the sentences short and clear, and uses Marias mor to say whose."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Har du lyst til at …? Invitations and arrangements",
  "goal": "Invite someone, accept or decline in a friendly way, and fix a time and place.",
  "can": [
   "Invite with Har du lyst til at …? and Kunne du tænke dig at …?",
   "Suggest a time with Skal vi mødes …?",
   "Decline with desværre and look forward with Jeg glæder mig til at …"
  ],
  "words": [
   [
    "lyst til",
    "in the mood for, wanting to (have lyst til at)",
    "phrase"
   ],
   [
    "invitere",
    "to invite",
    "v"
   ],
   [
    "en invitation",
    "an invitation",
    "n"
   ],
   [
    "en fest",
    "a party",
    "n"
   ],
   [
    "en fødselsdag",
    "a birthday",
    "n"
   ],
   [
    "mødes",
    "to meet (each other)",
    "v"
   ],
   [
    "desværre",
    "unfortunately",
    "adv"
   ],
   [
    "optaget",
    "busy, occupied",
    "adj"
   ],
   [
    "glæde sig til",
    "to look forward to",
    "phrase"
   ],
   [
    "tænke sig",
    "to imagine; kunne tænke sig = would like",
    "phrase"
   ],
   [
    "weekenden",
    "the weekend",
    "n"
   ],
   [
    "en plan",
    "a plan",
    "n"
   ],
   [
    "en fødselsdagsfest",
    "a birthday party",
    "n"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining",
   "summary": "Have lyst til at + infinitive means feel like doing: Jeg har lyst til at tale fransk i dag (I feel like speaking French today).",
   "body": [
    "**Have lyst til at** + infinitive means *feel like doing*. Only **have** changes with the tense: **Jeg har lyst til at tale fransk i dag.** For the negative, put **ikke** before **lyst**: **Jeg har ikke lyst til at gå ud i aften.**",
    "A slightly more careful invitation is **Kunne du tænke dig at …?** (would you like to …?): **Kunne du tænke dig at tage hen til akvariet sammen med mig?** The little word **dig** belongs to the verb, so it must be there.",
    "Suggest a time with **Skal vi …?** (shall we …?): **Skal vi mødes i morgen tidlig klokken ni?** The verb **mødes** already means *meet each other*, so you do not add an object. To meet a particular person, use **møde**: **Jeg glæder mig til at møde dig.**",
    "To decline, soften the no with **desværre**: **Desværre, det kan jeg ikke gøre for dig.** To explain afterwards why you were not there, use the past: **Jeg kunne ikke komme til hans fødselsdagsfest.**",
    "**Glæde sig til** is *look forward to*, and **sig** changes with the person: **jeg glæder mig**, **du glæder dig**, **vi glæder os**. Compare **Jeg glæder mig til at møde dig.**"
   ],
   "ex": [
    [
     "Skal vi mødes i morgen tidlig klokken ni?",
     "Shall we meet tomorrow morning at nine?"
    ],
    [
     "Jeg har ikke lyst til at gå ud i aften.",
     "I don't feel like going out tonight."
    ],
    [
     "Kunne du tænke dig at tage hen til akvariet sammen med mig?",
     "Would you like to go to the aquarium with me?"
    ],
    [
     "Jeg glæder mig til at møde dig.",
     "I look forward to meeting you."
    ],
    [
     "Jeg har inviteret mine venner over til en kop kaffe.",
     "I invited my friends over for coffee."
    ],
    [
     "Hvad slags planer har du for weekenden?",
     "What kind of plans do you have for the weekend?"
    ]
   ],
   "drills": [
    [
     "Say in Danish: I feel like speaking French today.",
     [
      "Jeg har lyst til at tale fransk i dag.",
      "I dag har jeg lyst til at tale fransk."
     ]
    ],
    [
     "Say in Danish: Shall we meet tomorrow morning at nine? Use mødes and tidlig.",
     [
      "Skal vi mødes i morgen tidlig klokken ni?"
     ]
    ],
    [
     "Say in Danish: I look forward to meeting you (one person). Use glæder.",
     [
      "Jeg glæder mig til at møde dig."
     ]
    ],
    [
     "Say in Danish: I got an invitation. Use modtaget.",
     [
      "Jeg har modtaget en invitation."
     ]
    ],
    [
     "Say in Danish: I don't feel like going out tonight.",
     [
      "Jeg har ikke lyst til at gå ud i aften.",
      "I aften har jeg ikke lyst til at gå ud."
     ]
    ],
    [
     "Say in Danish: Let's visit my grandpa this weekend. Use bedstefar and i weekenden.",
     [
      "Lad os besøge min bedstefar i weekenden."
     ]
    ]
   ],
   "mistake": [
    "Jeg glæder til at møde dig.",
    "Jeg glæder mig til at møde dig.",
    "Glæde sig til needs its pronoun: jeg glæder mig, du glæder dig, vi glæder os."
   ]
  },
  "dialogue": {
   "title": "Hvad laver du i weekenden?",
   "lines": [
    [
     "A",
     "Hej Karen! Hvad slags planer har du for weekenden?",
     "Hi Karen! What kind of plans do you have for the weekend?"
    ],
    [
     "B",
     "Jeg er optaget på lørdag, men på søndag har jeg tid. Hvorfor?",
     "I'm busy on Saturday, but on Sunday I have time. Why?"
    ],
    [
     "A",
     "Har du lyst til at tage med i biografen?",
     "Do you feel like coming along to the cinema?"
    ],
    [
     "B",
     "Ja, meget gerne! Hvornår skal vi mødes?",
     "Yes, I'd love to! When shall we meet?"
    ],
    [
     "A",
     "Skal vi sige klokken syv foran biografen?",
     "Shall we say seven o'clock in front of the cinema?"
    ],
    [
     "B",
     "Klokken syv er desværre lidt for tidligt. Kan vi mødes klokken otte?",
     "Seven is a bit too early, unfortunately. Can we meet at eight?"
    ],
    [
     "A",
     "Det er helt fint. Jeg glæder mig!",
     "That's quite all right. I'm looking forward to it!"
    ]
   ],
   "qs": [
    {
     "q": "When is Karen busy?",
     "a": [
      "Saturday",
      "on Saturday"
     ]
    },
    {
     "q": "Where are they going?",
     "a": [
      "the cinema",
      "to the cinema",
      "cinema"
     ]
    },
    {
     "q": "What time do they agree on?",
     "a": [
      "eight",
      "8",
      "eight o'clock",
      "8 o'clock"
     ]
    }
   ]
  },
  "text": {
   "title": "En invitation fra Mette",
   "kind": "Letter",
   "paras": [
    [
     "Kære Lars! På lørdag har jeg fødselsdag, og jeg holder en lille fest. Har du lyst til at komme?",
     "Dear Lars, On Saturday it's my birthday, and I'm having a little party. Do you feel like coming?"
    ],
    [
     "Festen begynder klokken seks hjemme hos mig. Vi spiser aftensmad i haven, hvis vejret er godt, og min bror spiller guitar.",
     "The party starts at six at my place. We'll have dinner in the garden if the weather is good, and my brother will play the guitar."
    ],
    [
     "Du må gerne tage din kone og børnene med. Skriv til mig før torsdag, hvis I kan komme. Jeg glæder mig til at se jer! Kærlig hilsen Mette",
     "You're welcome to bring your wife and the children. Write to me before Thursday if you can come. I look forward to seeing you! Love, Mette"
    ]
   ],
   "qs": [
    {
     "q": "Why is Mette having a party?",
     "a": [
      "it is her birthday",
      "it's her birthday",
      "her birthday",
      "birthday"
     ]
    },
    {
     "q": "Where will they eat if the weather is good?",
     "a": [
      "in the garden",
      "the garden"
     ]
    },
    {
     "q": "When should Lars write back?",
     "a": [
      "before Thursday",
      "by Wednesday"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an email (60–80 words) inviting a Danish friend to do something at the weekend. Say what, when and where you will meet, and suggest another day in case your friend is busy.",
   "sub": "A friendly greeting, an invitation with lyst til, a time and a place, an alternative day, and a closing line.",
   "use": [
    "lyst til",
    "optaget",
    "weekenden"
   ],
   "model": [
    "Hej Peter! Har du lyst til at tage med til stranden i weekenden? Jeg tænker på lørdag, for vejret bliver godt. Vi kan mødes på stationen klokken ti og tage toget sammen. Jeg tager kaffe og kage med, og du kan tage din guitar med. Hvis du er optaget på lørdag, kan vi også tage af sted på søndag. Skriv til mig i aften. Jeg glæder mig til at se dig! Kærlig hilsen Sofie",
    "It answers every point (what, when, where, plan B), and opens with a direct invitation: Har du lyst til at …?"
   ]
  }
 },
 {
  "level": "A2",
  "title": "Du or De? Informal and polite address",
  "goal": "Choose between du, a softened du-request and the formal De, and switch register within one task.",
  "can": [
   "Use informal du, dig, din with nearly everyone",
   "Recognise and use formal De, Dem, Deres",
   "Make a du-request polite with Vil du være så venlig at …?"
  ],
  "words": [
   [
    "venlig",
    "kind, friendly",
    "adj"
   ],
   [
    "vær venlig at",
    "please … (before an infinitive)",
    "phrase"
   ],
   [
    "hr.",
    "Mr",
    "n"
   ],
   [
    "et kørekort",
    "a driving licence",
    "n"
   ],
   [
    "et brev",
    "a letter",
    "n"
   ],
   [
    "på vegne af",
    "on behalf of",
    "phrase"
   ],
   [
    "modtage",
    "to receive",
    "v"
   ],
   [
    "menukortet",
    "the menu",
    "n"
   ],
   [
    "hvidvin",
    "white wine",
    "n"
   ],
   [
    "rødvin",
    "red wine",
    "n"
   ],
   [
    "se frem til",
    "to look forward to (rather formal)",
    "phrase"
   ],
   [
    "netop",
    "just, just now; exactly",
    "adv"
   ],
   [
    "komme i kontakt med",
    "to get in touch with",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Informal du, polite requests and formal De",
   "summary": "Du is the normal word for you; De is the formal one: Hvad hedder De? (What is your name?)",
   "body": [
    "In Denmark today people say **du** to almost everyone: friends, colleagues, teachers, shop staff. **De** is formal and rare. You may meet it in some letters and in very formal service, or hear it used to show special respect, for example to a very old stranger. If you are unsure, **du** is the safe choice.",
    "The formal set is **De** (subject), **Dem** (object) and **Deres** (your), always with a capital letter. The verb does not change: **Har De et hus?** The capital matters in writing, because **de**, **dem** and **deres** with a small letter mean *they*, *them*, *their*.",
    "The same sentence can be written in both registers. To someone you know: **Jeg skriver til dig på vegne af min mor.** In a very formal letter: **Jeg skriver til Dem på vegne af min mor.** Only **dig** and **Dem** differ.",
    "Politeness in Danish comes mostly from how you ask, not from **De**. Add **venligst** or use **Vil du være så venlig at …?**: **Vil du være så venlig at flytte din bil?** A bare command would sound sharp to a stranger. The formal version of the same pattern is **Ville De være så venlig at komme med menukortet?**",
    "Do not mix the sets in one message. If you write **Jeg har netop modtaget Deres brev**, go on with **Dem**: **Jeg ser frem til at høre fra Dem.**"
   ],
   "ex": [
    [
     "Jeg skriver til dig på vegne af min mor.",
     "I'm writing to you on behalf of my mother. (informal)"
    ],
    [
     "Jeg skriver til Dem på vegne af min mor.",
     "I am writing to you on behalf of my mother. (formal)"
    ],
    [
     "Vil du være så venlig at flytte din bil?",
     "Would you move your car, please? (polite, with du)"
    ],
    [
     "Ville De være så venlig at komme med menukortet?",
     "Would you be so kind as to bring the menu? (formal)"
    ],
    [
     "Vis mig venligst Deres kørekort.",
     "Please show me your driving licence. (formal)"
    ],
    [
     "Jeg ser frem til at høre fra Dem.",
     "I am looking forward to hearing from you. (formal)"
    ]
   ],
   "drills": [
    [
     "Say in Danish, formally: What is your name?",
     [
      "Hvad hedder De?"
     ]
    ],
    [
     "Say in Danish, formally: I have just received your letter. Use netop.",
     [
      "Jeg har netop modtaget Deres brev."
     ]
    ],
    [
     "Say in Danish, formally: Would you like white wine or red wine? Begin with Vil.",
     [
      "Vil De have hvidvin eller rødvin?"
     ]
    ],
    [
     "Say in Danish, to one person, with du: Would you be so kind as to move your car? Begin with Vil.",
     [
      "Vil du være så venlig at flytte din bil?"
     ]
    ],
    [
     "Say in Danish, informally: I'm writing to you on behalf of my mother.",
     [
      "Jeg skriver til dig på vegne af min mor."
     ]
    ],
    [
     "Say in Danish, formally: How can I get in touch with you? Use komme i kontakt.",
     [
      "Hvordan kan jeg komme i kontakt med Dem?"
     ]
    ]
   ],
   "mistake": [
    "Jeg har netop modtaget deres brev.",
    "Jeg har netop modtaget Deres brev.",
    "For formal your, write Deres with a capital. With a small letter, deres brev means their letter."
   ]
  },
  "dialogue": {
   "title": "På en fin restaurant",
   "lines": [
    [
     "A",
     "God aften. Vil De have hvidvin eller rødvin?",
     "Good evening. Would you like white wine or red wine?"
    ],
    [
     "B",
     "Rødvin, tak. Ville De være så venlig at komme med menukortet?",
     "Red wine, please. Would you be so kind as to bring the menu?"
    ],
    [
     "A",
     "Ja, selvfølgelig. Her er det.",
     "Yes, of course. Here it is."
    ],
    [
     "B",
     "Tak. Emma, hvad vil du have?",
     "Thank you. Emma, what do you want?"
    ],
    [
     "C",
     "Jeg tager fisken. Må jeg smage din vin?",
     "I'll have the fish. May I taste your wine?"
    ],
    [
     "B",
     "Ja, men så skal du også købe en is til mig!",
     "Yes, but then you have to buy me an ice cream too!"
    ],
    [
     "A",
     "Ønsker De også et glas vand?",
     "Would you also like a glass of water?"
    ],
    [
     "B",
     "Ja tak, det er meget venligt af Dem.",
     "Yes please, that is very kind of you."
    ]
   ],
   "qs": [
    {
     "q": "Which word for “you” do the waiter and B use to each other?",
     "a": [
      "De",
      "the formal De",
      "formal De"
     ]
    },
    {
     "q": "Which word for “you” does B use to Emma?",
     "a": [
      "du",
      "informal du",
      "the informal du"
     ]
    },
    {
     "q": "What is Emma going to eat?",
     "a": [
      "fish",
      "the fish"
     ]
    }
   ]
  },
  "text": {
   "title": "To breve om det samme",
   "kind": "Letter",
   "paras": [
    [
     "Kære hr. Holm. Jeg skriver til Dem på vegne af min mor. Hun har netop modtaget Deres brev, og hun vil gerne sige tak for hjælpen.",
     "Dear Mr Holm, I am writing to you on behalf of my mother. She has just received your letter, and she would like to say thank you for your help."
    ],
    [
     "Min mor er syg lige nu, men hun vil gerne invitere Dem på kaffe i næste uge. Vi ser frem til at høre fra Dem.",
     "My mother is ill right now, but she would like to invite you for coffee next week. We look forward to hearing from you."
    ],
    [
     "Hej Peter! Jeg skriver til dig på vegne af min mor. Tak for dit brev og for din hjælp! Hun er syg lige nu, men kom og drik kaffe med os i næste uge. Ring til mig, når du har tid.",
     "Hi Peter! I'm writing to you on behalf of my mother. Thanks for your letter and for your help! She's ill right now, but come and have coffee with us next week. Call me when you have time."
    ]
   ],
   "qs": [
    {
     "q": "Who gets the formal letter?",
     "a": [
      "Mr Holm",
      "hr. Holm",
      "Holm"
     ]
    },
    {
     "q": "Why does the mother not write herself?",
     "a": [
      "she is ill",
      "she is sick",
      "she's ill",
      "she's sick"
     ]
    },
    {
     "q": "What are both men invited to do?",
     "a": [
      "have coffee",
      "drink coffee",
      "come for coffee",
      "have coffee next week"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You work at the door of a very formal dinner. An elderly guest you have never met arrives, and you must ask what their name is. Choose the most formal form of address.",
    "criteria": [
     "Uses De, not du",
     "Asks a complete question with the verb before De"
    ],
    "model": [
     "Hvad hedder De?",
     "What is your name? (formal)"
    ],
    "evidence": [
     "Ville De være så venlig at komme med menukortet?",
     "Would you be so kind as to bring the menu? (formal)"
    ]
   },
   {
    "prompt": "A neighbour of your own age, whom you know a little, has parked in front of your door. Ask them politely to move the car, without sounding stiff or giving an order.",
    "criteria": [
     "Uses du and din, not De and Deres",
     "Softens the request with Vil du være så venlig at …",
     "Does not use a bare command"
    ],
    "model": [
     "Vil du være så venlig at flytte din bil?",
     "Would you move your car, please?"
    ],
    "evidence": [
     "Vil du være så venlig at skrive med kuglepen?",
     "Would you please write with a ballpoint pen?"
    ]
   },
   {
    "prompt": "You finish a formal letter to an elderly stranger whom you have addressed as De from the first line. Write the closing sentence: you look forward to hearing from them.",
    "criteria": [
     "Uses Dem with a capital letter",
     "Uses se frem til",
     "Keeps the same register as the rest of the letter"
    ],
    "model": [
     "Jeg ser frem til at høre fra Dem.",
     "I am looking forward to hearing from you. (formal)"
    ],
    "evidence": [
     "Jeg skriver til Dem på vegne af min mor.",
     "I am writing to you on behalf of my mother. (formal)"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Jeg plejer at …: habits and how they change",
  "goal": "Describe what you usually do, what you used to do, and what you have stopped or kept doing.",
  "can": [
   "Say what is usual with plejer at and what used to be with plejede at",
   "Say what has stopped with holde op med at and ikke længere",
   "Say what goes on with blive ved med at"
  ],
  "words": [
   [
    "plejer at",
    "usually do (past: plejede at, used to do)",
    "phrase"
   ],
   [
    "holde op med",
    "to stop, to quit",
    "phrase"
   ],
   [
    "blive ved med",
    "to keep on, to continue",
    "phrase"
   ],
   [
    "ikke længere",
    "no longer",
    "phrase"
   ],
   [
    "sjældent",
    "seldom, rarely",
    "adv"
   ],
   [
    "en vane",
    "a habit",
    "n"
   ],
   [
    "vant til",
    "used to, accustomed to",
    "phrase"
   ],
   [
    "vænne sig til",
    "to get used to",
    "phrase"
   ],
   [
    "ryge",
    "to smoke",
    "v"
   ],
   [
    "stå op",
    "to get up",
    "phrase"
   ],
   [
    "en butik",
    "a shop",
    "n"
   ],
   [
    "begynde",
    "to begin",
    "v"
   ],
   [
    "udskyde",
    "to postpone, to put off",
    "v"
   ],
   [
    "genert",
    "shy",
    "adj"
   ],
   [
    "i de dage",
    "in those days",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Habits and change: plejer at, holde op med at, blive ved med at",
   "summary": "Plejer at is for what is usual now, plejede at for what used to be: Tom plejede at drikke (Tom used to drink).",
   "body": [
    "English has *used to* for the past but no matching verb for the present. Danish has both: **plejer at** (usually do) and **plejede at** (used to do). Compare **Han plejer at spytte på jorden** (he does it as a habit now) with **Tom plejede at drikke** (he used to).",
    "It also works with things and places: **Der plejede at ligge en butik lige her** means that the shop is gone. With a time phrase first, the verb still comes second: **I de dage plejede jeg at stå op ved sekstiden hver morgen.**",
    "When a habit ends, use **holde op med at** + infinitive. To describe the change that has happened, the perfect takes **er**: **Jeg er holdt op med at spise kød.** To say that something is no longer true, use **ikke længere**: **Jeg er ikke længere bange for hunde.**",
    "When something goes on, often to somebody's annoyance, use **blive ved med at**: **Tom bliver ved med at komme i problemer.**",
    "Keep two expressions apart. **Vant til** describes a state (accustomed to): **Bob er vant til hårdt arbejde.** **Vænne sig til** is the process of getting there: **Jeg har vænnet mig til varmen.** Neither of them means *used to do* in the past; that is **plejede at**."
   ],
   "ex": [
    [
     "I de dage plejede jeg at stå op ved sekstiden hver morgen.",
     "In those days, I used to get up at around six every morning."
    ],
    [
     "Der plejede at ligge en butik lige her.",
     "There used to be a store right here."
    ],
    [
     "Jeg er holdt op med at spise kød.",
     "I've given up eating meat."
    ],
    [
     "Tom bliver ved med at komme i problemer.",
     "Tom keeps getting into trouble."
    ],
    [
     "Jeg er ikke længere bange for hunde.",
     "I'm no longer afraid of dogs."
    ],
    [
     "Jeg har vænnet mig til varmen.",
     "I've become accustomed to the heat."
    ]
   ],
   "drills": [
    [
     "Say in Danish: She used to be a very shy girl.",
     [
      "Hun plejede at være en meget genert pige."
     ]
    ],
    [
     "Say in Danish: She quit smoking. Use the simple past of holde op.",
     [
      "Hun holdt op med at ryge."
     ]
    ],
    [
     "Say in Danish: I seldom make mistakes. Use laver.",
     [
      "Jeg laver sjældent fejl."
     ]
    ],
    [
     "Say in Danish: Bob is accustomed to hard work.",
     [
      "Bob er vant til hårdt arbejde."
     ]
    ],
    [
     "Say in Danish: I've given up eating meat. Use holdt op.",
     [
      "Jeg er holdt op med at spise kød."
     ]
    ],
    [
     "Say in Danish: Tom keeps getting into trouble. Use komme i problemer.",
     [
      "Tom bliver ved med at komme i problemer."
     ]
    ]
   ],
   "mistake": [
    "Jeg var vant til at drikke kaffe hver morgen, men nu drikker jeg te.",
    "Jeg plejede at drikke kaffe hver morgen, men nu drikker jeg te.",
    "For a past habit (I used to drink), use plejede at. Vant til means accustomed to."
   ]
  },
  "dialogue": {
   "title": "Du har ændret dig",
   "lines": [
    [
     "A",
     "Vil du have en cigaret?",
     "Do you want a cigarette?"
    ],
    [
     "B",
     "Nej tak, jeg er holdt op med at ryge.",
     "No thanks, I've quit smoking."
    ],
    [
     "A",
     "Virkelig? Du plejede at ryge hele tiden!",
     "Really? You used to smoke all the time!"
    ],
    [
     "B",
     "Ja, men det var en dårlig vane. Nu løber jeg tre kilometer hver morgen.",
     "Yes, but it was a bad habit. Now I run three kilometres every morning."
    ],
    [
     "A",
     "Hvornår plejer du så at stå op?",
     "So when do you usually get up?"
    ],
    [
     "B",
     "Klokken seks. Det var svært i begyndelsen, men jeg har vænnet mig til det.",
     "At six. It was hard in the beginning, but I've got used to it."
    ],
    [
     "A",
     "Jeg bliver ved med at udskyde det. Måske begynder jeg på mandag.",
     "I keep putting it off. Maybe I'll start on Monday."
    ]
   ],
   "qs": [
    {
     "q": "What bad habit has B given up?",
     "a": [
      "smoking",
      "he quit smoking",
      "she quit smoking",
      "cigarettes"
     ]
    },
    {
     "q": "What does B do every morning now?",
     "a": [
      "runs three kilometres",
      "runs three kilometers",
      "runs",
      "running"
     ]
    },
    {
     "q": "What does A keep doing?",
     "a": [
      "putting it off",
      "postponing it",
      "procrastinating",
      "postponing"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a post for a language-exchange site (80–130 words): How has your everyday life changed in the last five or ten years? Describe what you used to do, what you have stopped doing, what you do now and how you feel about the change.",
   "sub": "At least one plejede at, one holdt op med at or ikke længere, one present habit, and a personal opinion with a reason.",
   "use": [
    "ikke længere",
    "sjældent",
    "vant til"
   ],
   "model": [
    "For ti år siden boede jeg i en stor by, og jeg plejede at tage bussen til arbejde hver dag. Jeg kom tit sent hjem, og jeg lavede sjældent mad. Så flyttede vi til en lille by ved havet, og alt blev anderledes. Nu arbejder jeg hjemme tre dage om ugen, og jeg har ikke længere så travlt. Jeg er holdt op med at ryge, og jeg plejer at gå en tur på stranden, før jeg begynder at arbejde. I begyndelsen var det svært, fordi jeg ikke var vant til at være så meget alene. Men jeg sover bedre nu, og jeg har mere tid til mine børn, så jeg vil ikke flytte tilbage.",
    "It contrasts then and now with plejede at and plejer at, names something given up, and closes with an opinion supported by reasons."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Hvis det regner: real conditions",
  "goal": "Say what will happen if something else happens, and give conditions, warnings and exceptions.",
  "can": [
   "Make real conditions with hvis + present and an inverted main clause",
   "Say unless with medmindre or hvis … ikke",
   "Warn with ellers and set limits with så længe"
  ],
  "words": [
   [
    "medmindre",
    "unless",
    "conj"
   ],
   [
    "ellers",
    "otherwise, or else",
    "adv"
   ],
   [
    "så længe",
    "as long as",
    "conj"
   ],
   [
    "i tilfælde af",
    "in case of",
    "phrase"
   ],
   [
    "opføre sig",
    "to behave",
    "v"
   ],
   [
    "ordentligt",
    "properly",
    "adv"
   ],
   [
    "et løfte",
    "a promise",
    "n"
   ],
   [
    "alvorligt",
    "seriously",
    "adv"
   ],
   [
    "låne",
    "to lend; to borrow",
    "v"
   ],
   [
    "slå op",
    "to look up (a word); to break up",
    "phrase"
   ],
   [
    "en ordbog",
    "a dictionary",
    "n"
   ],
   [
    "blive hjemme",
    "to stay at home",
    "phrase"
   ],
   [
    "stille et spørgsmål",
    "to ask a question",
    "phrase"
   ],
   [
    "en brand",
    "a fire (that destroys things)",
    "n"
   ],
   [
    "ligeglad",
    "indifferent, not caring",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Real conditions: hvis, medmindre, ellers",
   "summary": "Use the present after hvis and turn the main clause round: Hvis det regner, bliver vi hjemme (If it rains, we'll stay at home).",
   "body": [
    "A real condition uses the present tense in the **hvis** clause, even about the future: **Hvis det regner i morgen, tager vi bussen.** English needs *we'll go*; Danish is happy with the present **tager**.",
    "When the **hvis** clause comes first, it fills the first place in the sentence, so the main verb comes next and the subject after it: **Hvis det regner, bliver vi hjemme.** When the main clause comes first, the order is normal: **Jeg kommer tilbage i morgen hvis jeg kan.**",
    "You may put **så** between the two parts. It is very common before a command: **Hvis du ikke ved hvad det betyder, så slå det op i ordbogen.**",
    "*Unless* is **medmindre**: **Sig ikke noget, medmindre nogen stiller dig et spørgsmål.** You can also say **hvis … ikke**. Inside the clause **ikke** stands before the verb: **Hvis du ikke opfører dig ordentligt, får du ikke nogen dessert.**",
    "**Ellers** states the bad result: **Vi er nødt til at plukke de æbler med det samme, ellers rådner de.** **Så længe** sets a limit: **Jeg er ligeglad så længe du er glad.** In instructions you will see **i tilfælde af** + noun, as in **i tilfælde af brand** (in case of fire). The emergency number in Denmark is 112."
   ],
   "ex": [
    [
     "Hvis det regner, bliver vi hjemme.",
     "If it rains, we'll stay at home."
    ],
    [
     "Hvis du har brug for en paraply, kan jeg låne dig en.",
     "If you need an umbrella, I can lend you one."
    ],
    [
     "Sig ikke noget, medmindre nogen stiller dig et spørgsmål.",
     "Don't say anything unless someone asks you a question."
    ],
    [
     "Hvis du ikke ved hvad det betyder, så slå det op i ordbogen.",
     "If you don't know what it means, look it up in the dictionary."
    ],
    [
     "Du kan blive her så længe du ønsker.",
     "You can stay here as long as you want."
    ],
    [
     "Hvis du ikke holder dine løfter, vil folk ikke tage dig alvorligt.",
     "If you don't keep your promises, people won't take you seriously."
    ]
   ],
   "drills": [
    [
     "Say in Danish: If it rains tomorrow, we'll go by bus. Begin with Hvis and use tager.",
     [
      "Hvis det regner i morgen, tager vi bussen.",
      "Hvis det regner i morgen, så tager vi bussen."
     ]
    ],
    [
     "Say in Danish: I'll come back tomorrow if I can. Begin with Jeg kommer.",
     [
      "Jeg kommer tilbage i morgen, hvis jeg kan."
     ]
    ],
    [
     "Say in Danish: He can leave if he wants to. Use gå.",
     [
      "Han kan gå, hvis han vil."
     ]
    ],
    [
     "Say in Danish: Don't say anything unless someone asks you a question. Use noget and nogen.",
     [
      "Sig ikke noget, medmindre nogen stiller dig et spørgsmål."
     ]
    ],
    [
     "Say in Danish (to one person): I don't care as long as you are happy. Use ligeglad.",
     [
      "Jeg er ligeglad, så længe du er glad."
     ]
    ],
    [
     "Say in Danish: What are we going to do if that happens? Use skal and sker.",
     [
      "Hvad skal vi gøre, hvis det sker?"
     ]
    ]
   ],
   "mistake": [
    "Hvis det regner, vi bliver hjemme.",
    "Hvis det regner, bliver vi hjemme.",
    "After a hvis clause the main verb comes before its subject: bliver vi, not vi bliver."
   ]
  },
  "dialogue": {
   "title": "Turen til stranden",
   "lines": [
    [
     "A",
     "Skal vi tage til stranden i morgen?",
     "Shall we go to the beach tomorrow?"
    ],
    [
     "B",
     "Ja, hvis det ikke regner. Hvad gør vi, hvis vejret er dårligt?",
     "Yes, if it doesn't rain. What do we do if the weather is bad?"
    ],
    [
     "A",
     "Hvis det regner, bliver vi hjemme og ser en film.",
     "If it rains, we'll stay at home and watch a film."
    ],
    [
     "B",
     "Fint. Må min lillebror komme med?",
     "Fine. Can my little brother come along?"
    ],
    [
     "A",
     "Ja, så længe han opfører sig ordentligt.",
     "Yes, as long as he behaves properly."
    ],
    [
     "B",
     "Det gør han, medmindre han er sulten!",
     "He will, unless he's hungry!"
    ],
    [
     "A",
     "Så må vi hellere tage noget mad med, ellers får vi problemer.",
     "Then we'd better bring some food, or else we'll have problems."
    ]
   ],
   "qs": [
    {
     "q": "What will they do if it rains?",
     "a": [
      "stay at home and watch a film",
      "stay home and watch a movie",
      "stay at home",
      "watch a film"
     ]
    },
    {
     "q": "On what condition may the little brother come?",
     "a": [
      "if he behaves",
      "as long as he behaves properly",
      "he must behave",
      "he has to behave"
     ]
    },
    {
     "q": "What do they decide to bring?",
     "a": [
      "food",
      "some food"
     ]
    }
   ]
  },
  "text": {
   "title": "Til vores gæst",
   "kind": "Letter",
   "paras": [
    [
     "Velkommen til vores hus! Du kan blive her, så længe du ønsker. Hvis du har brug for noget, så ring til os.",
     "Welcome to our house! You can stay here as long as you want. If you need something, call us."
    ],
    [
     "Luk vinduerne, hvis du går ud, ellers løber katten væk. Giv den ikke mad om aftenen, medmindre den er meget sulten.",
     "Close the windows if you go out, otherwise the cat will run away. Don't give it food in the evening unless it is very hungry."
    ],
    [
     "Hvis det bliver koldt, er der et tæppe i soveværelset. I tilfælde af brand skal du gå ud i haven med det samme og ringe 112.",
     "If it gets cold, there is a blanket in the bedroom. In case of fire, you must go out into the garden at once and call 112."
    ]
   ],
   "qs": [
    {
     "q": "How long may the guest stay?",
     "a": [
      "as long as they want",
      "as long as you want",
      "as long as the guest wants"
     ]
    },
    {
     "q": "When may the cat eat in the evening?",
     "a": [
      "if it is very hungry",
      "only if it is very hungry",
      "when it is very hungry"
     ]
    },
    {
     "q": "Where should the guest go in case of fire?",
     "a": [
      "into the garden",
      "the garden",
      "out into the garden",
      "to the garden"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Det må have været Tom: deduction and speculation",
  "goal": "Draw conclusions about what must, may or cannot have happened, and grade how sure you are.",
  "can": [
   "Conclude about the past with må have or må være + participle",
   "Rule something out with kan ikke",
   "Grade certainty with muligvis, måske and helt sikkert"
  ],
  "words": [
   [
    "muligvis",
    "possibly",
    "adv"
   ],
   [
    "helt sikkert",
    "definitely, for certain",
    "phrase"
   ],
   [
    "et fingeraftryk",
    "a fingerprint",
    "n"
   ],
   [
    "mistænkt",
    "suspected; a suspect (en mistænkt)",
    "adj"
   ],
   [
    "anholdt",
    "arrested",
    "v"
   ],
   [
    "en lås",
    "a lock",
    "n"
   ],
   [
    "en nøgle",
    "a key",
    "n"
   ],
   [
    "et mønster",
    "a pattern",
    "n"
   ],
   [
    "en formue",
    "a fortune",
    "n"
   ],
   [
    "hjemve",
    "homesickness",
    "n"
   ],
   [
    "et vidne",
    "a witness",
    "n"
   ],
   [
    "forsvundet",
    "disappeared, vanished",
    "adj"
   ],
   [
    "skræmme",
    "to frighten, to scare",
    "v"
   ],
   [
    "have ret",
    "to be right",
    "phrase"
   ],
   [
    "et bevis",
    "a piece of evidence, a proof",
    "n"
   ]
  ],
  "grammar": {
   "title": "Deduction: må have, må være, kan ikke, muligvis",
   "summary": "Må + infinitive can express a conclusion: Tom må have haft en nøgle (Tom must have had a key).",
   "body": [
    "**Må** means *may* or *must* in rules, but it also expresses a conclusion from evidence. About the present, use **må** + infinitive: **Tom må være et eller andet sted i bygningen.** Nobody is ordering Tom to be there; you are reasoning.",
    "About the past, use **må have** + participle: **Tom må have haft en nøgle.** Verbs that form the perfect with **er** keep it here, so you get **må være** + participle: **Der må være sket noget** (compare der er sket noget) and **Tom må være undsluppet.**",
    "The opposite conclusion uses **kan ikke**, not *må ikke*: **Tom kan ikke have ret i alt.** *Må ikke* would be heard as a ban.",
    "**Kunne have** + participle is different. It speaks of something that was possible but usually did not happen: **Tom kunne have reddet sig selv.** In a question it looks for a candidate: **Hvem ellers kunne have gjort det?**",
    "Adverbs fine-tune the degree of certainty. **Muligvis** and **måske** are weak: **Det vil muligvis regne i morgen.** **Helt sikkert** is strong: **Vi kan helt sikkert finde en taxa som kan køre os til stationen.**"
   ],
   "ex": [
    [
     "Tom må have haft en nøgle.",
     "Tom must've had a key."
    ],
    [
     "Der må være sket noget.",
     "Something must've happened."
    ],
    [
     "Tom kan ikke have ret i alt.",
     "Tom can't be right about everything."
    ],
    [
     "Det må have kostet ham en formue.",
     "That must've cost him a fortune."
    ],
    [
     "Hvem ellers kunne have gjort det?",
     "Who else could've done it?"
    ],
    [
     "Det vil muligvis regne i morgen.",
     "It may rain tomorrow."
    ]
   ],
   "drills": [
    [
     "Say in Danish: It must have been Tom.",
     [
      "Det må have været Tom."
     ]
    ],
    [
     "Say in Danish: There must be a pattern.",
     [
      "Der må være et mønster."
     ]
    ],
    [
     "Say in Danish: Something must have happened. Begin with Der.",
     [
      "Der må være sket noget."
     ]
    ],
    [
     "Say in Danish: She must have told him (it). Use fortalt and end with det.",
     [
      "Hun må have fortalt ham det."
     ]
    ],
    [
     "Say in Danish: Tom must be homesick. Use hjemve.",
     [
      "Tom må have hjemve."
     ]
    ],
    [
     "Say in Danish: Tom could have saved himself.",
     [
      "Tom kunne have reddet sig selv."
     ]
    ]
   ],
   "mistake": [
    "Der må have sket noget.",
    "Der må være sket noget.",
    "Ske forms its perfect with være (der er sket noget), so the deduction is må være sket."
   ]
  },
  "dialogue": {
   "title": "Hvem tog cyklen?",
   "lines": [
    [
     "A",
     "Min cykel er forsvundet! Der må være sket noget i nat.",
     "My bike has vanished! Something must have happened last night."
    ],
    [
     "B",
     "Er låsen i stykker?",
     "Is the lock broken?"
    ],
    [
     "A",
     "Nej, det er det mærkelige. Tyven må have haft en nøgle.",
     "No, that's the strange thing. The thief must have had a key."
    ],
    [
     "B",
     "Hvem ellers har en nøgle til den?",
     "Who else has a key to it?"
    ],
    [
     "A",
     "Kun min bror. Men det kan ikke have været ham, for han er i Italien.",
     "Only my brother. But it can't have been him, because he's in Italy."
    ],
    [
     "B",
     "Måske er han kommet hjem. Har du ringet til ham?",
     "Maybe he has come home. Have you called him?"
    ],
    [
     "A",
     "Han har netop skrevet: “Tak for lån af cyklen!”",
     "He has just written: “Thanks for lending me the bike!”"
    ],
    [
     "B",
     "Så behøver vi i hvert fald ikke ringe til politiet.",
     "Then at least we don't need to call the police."
    ]
   ],
   "qs": [
    {
     "q": "Why does A think the thief had a key?",
     "a": [
      "the lock is not broken",
      "the lock isn't broken",
      "the lock was not broken"
     ]
    },
    {
     "q": "Why does A first rule out the brother?",
     "a": [
      "he is in Italy",
      "he's in Italy",
      "because he is in Italy"
     ]
    },
    {
     "q": "Who took the bike?",
     "a": [
      "the brother",
      "A's brother",
      "his brother",
      "her brother"
     ]
    }
   ]
  },
  "text": {
   "title": "Det tomme hus",
   "kind": "Story",
   "paras": [
    [
     "Da politiet ankom, var døren låst, og alle vinduer var lukket. Alligevel var malerierne forsvundet. Nogen må have haft en nøgle.",
     "When the police arrived, the door was locked, and all the windows were closed. Even so, the paintings had vanished. Somebody must have had a key."
    ],
    [
     "Der var ingen fingeraftryk, så politiet stod på bar bund. Naboen havde set en hvid bil, men han kunne ikke huske nummeret. Det kan muligvis have været en taxa.",
     "There were no fingerprints, so the police had nothing to go on. The neighbour had seen a white car, but he couldn't remember the number. It may possibly have been a taxi."
    ],
    [
     "Dagen efter kom ejeren hjem. “Min søster må have hentet dem,” sagde han roligt. “De skulle jo gøres rene.” Der havde altså slet ikke været nogen tyv.",
     "The next day the owner came home. “My sister must have picked them up,” he said calmly. “They were supposed to be cleaned, you know.” So there hadn't been a thief at all."
    ]
   ],
   "qs": [
    {
     "q": "What had disappeared from the house?",
     "a": [
      "the paintings",
      "paintings"
     ]
    },
    {
     "q": "What colour was the car the neighbour saw?",
     "a": [
      "white"
     ]
    },
    {
     "q": "Who had probably taken them, and why?",
     "a": [
      "the owner's sister, to have them cleaned",
      "his sister, to have them cleaned",
      "the sister, for cleaning",
      "the owner's sister",
      "his sister"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Havde jeg vidst det: unreal conditions",
  "goal": "Talk about what would happen, or would have happened, if things were different.",
  "can": [
   "Imagine the present with hvis + past and ville + infinitive",
   "Imagine the past with havde + participle and ville have / ville være + participle",
   "Drop hvis and begin with the verb: Havde jeg vidst …"
  ],
  "words": [
   [
    "lykkes",
    "to succeed, to work out (det lykkedes = it worked)",
    "v"
   ],
   [
    "nyde",
    "to enjoy",
    "v"
   ],
   [
    "en sikkerhedssele",
    "a seat belt",
    "n"
   ],
   [
    "i live",
    "alive",
    "phrase"
   ],
   [
    "følge",
    "to follow",
    "v"
   ],
   [
    "en frisure",
    "a hairstyle",
    "n"
   ],
   [
    "ændre",
    "to change, to alter",
    "v"
   ],
   [
    "én gang til",
    "once more",
    "phrase"
   ],
   [
    "hårdere",
    "harder",
    "adv"
   ],
   [
    "yngre",
    "younger",
    "adj"
   ],
   [
    "hvis bare",
    "if only",
    "phrase"
   ],
   [
    "en situation",
    "a situation",
    "n"
   ],
   [
    "sandheden",
    "the truth",
    "n"
   ],
   [
    "køre galt",
    "to crash (in a vehicle)",
    "phrase"
   ],
   [
    "indtil",
    "until",
    "conj"
   ]
  ],
  "grammar": {
   "title": "Unreal conditions with and without hvis",
   "summary": "Put the unreal condition one tense back: Hvis jeg var dig, ville jeg følge hans råd (If I were you, I'd follow his advice).",
   "body": [
    "For an unreal present, use the past tense after **hvis** and **ville** + infinitive in the main clause: **Hvis jeg var dig, ville jeg følge hans råd.** The past tense here does not mean past time; it marks distance from reality.",
    "For an unreal past, go one step further back: **havde** + participle after **hvis**, and **ville have** + participle in the main clause: **Hvis du havde taget telefonen, ville jeg have inviteret dig til festen hjemme hos Tom.**",
    "Verbs that take **være** in the perfect keep it: **ville være kommet**, not ville have kommet. **Lykkes** is one of them, and its subject is **det** or the thing that succeeds, not the person; the person follows with **for**: **Hvis vi havde arbejdet hårdere, ville det være lykkedes for os.**",
    "You can drop **hvis** and put the verb first. The style is a little more elegant, but it is heard in speech too: **Havde han prøvet én gang til, ville det være lykkedes for ham.** The main clause may open with **så**: **Havde jeg vidst at du ville være her, så ville jeg ikke være kommet.**",
    "The times can be mixed when a past event has a present result. And **hvis bare** on its own expresses regret: **Hvis bare lægen var kommet lidt tidligere.**"
   ],
   "ex": [
    [
     "Hvis jeg var dig, ville jeg følge hans råd.",
     "If I were you, I'd follow his advice."
    ],
    [
     "Hvis vi havde arbejdet hårdere, ville det være lykkedes for os.",
     "If we'd worked harder, we would've succeeded."
    ],
    [
     "Havde jeg vidst at du ville være her, så ville jeg ikke være kommet.",
     "Had I known you'd be here, I wouldn't have come."
    ],
    [
     "Havde han prøvet én gang til, ville det være lykkedes for ham.",
     "Had he tried it once more, he would have succeeded in it."
    ],
    [
     "Vi ville have nydt turen, hvis det ikke var for regnen.",
     "We would've enjoyed our trip if it wasn't for the rain."
    ],
    [
     "Hvis bare lægen var kommet lidt tidligere.",
     "If only the doctor had come a little sooner."
    ]
   ],
   "drills": [
    [
     "Say in Danish: If I were you, I'd follow his advice. Begin with Hvis.",
     [
      "Hvis jeg var dig, ville jeg følge hans råd."
     ]
    ],
    [
     "Say in Danish: If we'd worked harder, we would have succeeded. Begin with Hvis and use lykkedes.",
     [
      "Hvis vi havde arbejdet hårdere, ville det være lykkedes for os."
     ]
    ],
    [
     "Say the same kind of sentence without hvis: Had he tried once more, he would have succeeded. Begin with Havde and use lykkedes.",
     [
      "Havde han prøvet én gang til, ville det være lykkedes for ham."
     ]
    ],
    [
     "Say in Danish: Would you buy one if it were a little cheaper? Use én and den.",
     [
      "Ville du købe én, hvis den var lidt billigere?"
     ]
    ],
    [
     "Say in Danish: Tom would have helped you (one person).",
     [
      "Tom ville have hjulpet dig."
     ]
    ],
    [
     "Say in Danish: If only I'd been a little taller! Begin with Hvis bare.",
     [
      "Hvis bare jeg havde været lidt højere!"
     ]
    ]
   ],
   "mistake": [
    "Havde jeg vidst det, ville jeg have kommet.",
    "Havde jeg vidst det, ville jeg være kommet.",
    "Komme takes være in the perfect (jeg er kommet), so it is ville være kommet."
   ]
  },
  "dialogue": {
   "title": "Hvis du bare havde ringet",
   "lines": [
    [
     "A",
     "Hvorfor kom du ikke til festen i går?",
     "Why didn't you come to the party yesterday?"
    ],
    [
     "B",
     "Hvilken fest? Havde jeg vidst det, ville jeg være kommet!",
     "What party? If I'd known, I would have come!"
    ],
    [
     "A",
     "Jeg ringede to gange. Hvis du havde taget telefonen, ville du have fået invitationen.",
     "I called twice. If you had picked up the phone, you would have got the invitation."
    ],
    [
     "B",
     "Min telefon ligger på arbejdet. Hvis bare du havde skrevet en mail!",
     "My phone is at work. If only you had written an email!"
    ],
    [
     "A",
     "Det har du ret i. Ville du være kommet, selvom Peter var der?",
     "You're right about that. Would you have come even though Peter was there?"
    ],
    [
     "B",
     "Ja, hvorfor ikke? Hvis jeg var dig, ville jeg ikke tænke så meget på det.",
     "Yes, why not? If I were you, I wouldn't think about it so much."
    ]
   ],
   "qs": [
    {
     "q": "Why didn't B come to the party?",
     "a": [
      "B didn't know about it",
      "she didn't know about it",
      "he didn't know about it",
      "did not know about it"
     ]
    },
    {
     "q": "Where is B's phone?",
     "a": [
      "at work"
     ]
    },
    {
     "q": "What does B wish A had done?",
     "a": [
      "written an email",
      "sent an email",
      "emailed"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a reflective blog entry (110–160 words) about a decision that changed your life: what you decided, what would have happened if you had chosen differently, and what you would advise someone in the same situation.",
   "sub": "One real past event, at least two unreal past conditions (one without hvis), one mixed result in the present, and advice with Hvis jeg var dig.",
   "use": [
    "hårdere",
    "følge",
    "en situation"
   ],
   "model": [
    "For otte år siden fik jeg tilbudt et job i København. Jeg var i en situation, hvor jeg måtte vælge mellem et sikkert liv i min egen by og noget helt nyt. Jeg sagde ja, selvom jeg var bange. Havde jeg sagt nej, ville jeg aldrig have lært dansk, og jeg ville ikke have mødt min mand. Hvis jeg var blevet hjemme, ville jeg sikkert stadig bo tæt på mine forældre, og det savner jeg nogle gange. Det første år var svært, og hvis jeg havde arbejdet hårdere med sproget fra begyndelsen, ville jeg have følt mig mindre alene. Men jeg har aldrig ønsket, at jeg havde valgt anderledes. Hvis jeg var dig og stod i samme situation, ville jeg følge mit hjerte, men jeg ville også tale med nogen, der allerede har prøvet det.",
    "It moves from facts to unreal pasts (Havde jeg sagt nej, ville jeg aldrig have lært dansk), weighs both sides, and ends with the advice the task asks for."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Sådan gør man: processes and procedures",
  "goal": "Explain step by step how something is done or made, in speech and in written instructions.",
  "can": [
   "Explain in general terms with man and hvordan man",
   "Give written steps with imperatives: Skræl, tilsæt, hæld",
   "Say how with ved at + infinitive and describe with the s-passive: spilles, fremstilles"
  ],
  "words": [
   [
    "skrælle",
    "to peel",
    "v"
   ],
   [
    "koge",
    "to boil, to cook in water",
    "v"
   ],
   [
    "tilsæt",
    "add! (an ingredient; infinitive tilsætte)",
    "v"
   ],
   [
    "hælde",
    "to pour",
    "v"
   ],
   [
    "blande",
    "to mix",
    "v"
   ],
   [
    "bage",
    "to bake",
    "v"
   ],
   [
    "mel",
    "flour",
    "n"
   ],
   [
    "smør",
    "butter",
    "n"
   ],
   [
    "peber",
    "pepper",
    "n"
   ],
   [
    "en temperatur",
    "a temperature",
    "n"
   ],
   [
    "grader",
    "degrees",
    "n"
   ],
   [
    "fremstille",
    "to produce, to manufacture",
    "v"
   ],
   [
    "fælde",
    "to fell (a tree)",
    "v"
   ],
   [
    "ved at",
    "by (doing); in the process of (er ved at)",
    "phrase"
   ],
   [
    "dernæst",
    "next, after that",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Describing a process: man, imperatives, ved at and the s-passive",
   "summary": "Use man for how things are done in general: Han ved hvordan man fælder et træ (He knows how to fell a tree).",
   "body": [
    "When you explain orally how something is done, **man** is the natural subject. English *how to* + verb becomes **hvordan man** + present tense, with normal word order: **Han ved hvordan man fælder et træ.**",
    "Recipes and instructions give one command per step. Take the infinitive and remove **-e**; a double consonant becomes single: **skrælle** gives **Skræl kartoflerne**, **tilsætte** gives **Tilsæt lidt salt og peber**, **koge** gives **Kog vandet**.",
    "Descriptions that are not commands often use the s-passive, because the person is unimportant: **Dam spilles på det samme bræt som skak.** In a question: **Fremstilles der stadigvæk kassettebånd?**",
    "**Ved at** + infinitive says by what method: **Efter kortlægning af havbunden fandt man vraget ved at bruge en ROV.** Do not confuse it with **er ved at**, which means that something is in progress: **Slagteren er ved at veje kødet.**",
    "Conditions such as temperature take **ved**, and the amount takes **på**: **Vand koger ved en temperatur på 100 grader celsius.** To order the steps, use **først**, **dernæst** or **derefter**, **indtil** and **til sidst**, with the verb right after the time word."
   ],
   "ex": [
    [
     "Han ved hvordan man fælder et træ.",
     "He knows how to fell a tree."
    ],
    [
     "Tilsæt lidt salt og peber.",
     "Add a little salt and pepper."
    ],
    [
     "Vand koger ved en temperatur på 100 grader celsius.",
     "Water boils at a temperature of 100 degrees centigrade."
    ],
    [
     "Dam spilles på det samme bræt som skak.",
     "Draughts is played on the same board as chess."
    ],
    [
     "Efter kortlægning af havbunden fandt man vraget ved at bruge en ROV.",
     "Following seabed mapping the wreck was found using an ROV."
    ],
    [
     "Slagteren er ved at veje kødet.",
     "The butcher is weighing the meat."
    ]
   ],
   "drills": [
    [
     "Give the written instruction: Peel the potatoes.",
     [
      "Skræl kartoflerne."
     ]
    ],
    [
     "Give the written instruction: Add a little salt and pepper.",
     [
      "Tilsæt lidt salt og peber."
     ]
    ],
    [
     "Say in Danish: Do you know how to prepare fish? Use tilbereder.",
     [
      "Ved du, hvordan man tilbereder fisk?"
     ]
    ],
    [
     "Say in Danish: Boil the water.",
     [
      "Kog vandet."
     ]
    ],
    [
     "Say in Danish, with the s-passive: Draughts is played on the same board as chess.",
     [
      "Dam spilles på det samme bræt som skak."
     ]
    ],
    [
     "Say in Danish: What temperature does water boil at? Begin with Ved.",
     [
      "Ved hvilken temperatur koger vand?"
     ]
    ]
   ],
   "mistake": [
    "Han ved hvordan at fælde et træ.",
    "Han ved hvordan man fælder et træ.",
    "Danish has no how to + infinitive. Use hvordan man + present tense."
   ]
  },
  "dialogue": {
   "title": "Kartoffelsuppe",
   "lines": [
    [
     "A",
     "Ved du, hvordan man laver kartoffelsuppe?",
     "Do you know how to make potato soup?"
    ],
    [
     "B",
     "Ja, det er let. Først skræller man kartoflerne og skærer dem i små stykker.",
     "Yes, it's easy. First you peel the potatoes and cut them into small pieces."
    ],
    [
     "A",
     "Hvor længe skal de koge?",
     "How long do they have to boil?"
    ],
    [
     "B",
     "Indtil de er bløde, cirka tyve minutter.",
     "Until they are soft, about twenty minutes."
    ],
    [
     "A",
     "Og hvordan får man suppen til at smage af noget?",
     "And how do you get the soup to taste of something?"
    ],
    [
     "B",
     "Ved at tilsætte lidt smør, salt og peber.",
     "By adding a little butter, salt and pepper."
    ],
    [
     "A",
     "Vent, vandet er allerede ved at koge!",
     "Wait, the water is already about to boil!"
    ],
    [
     "B",
     "Så kom kartoflerne i, og skru lidt ned for varmen.",
     "Then put the potatoes in, and turn the heat down a little."
    ]
   ],
   "qs": [
    {
     "q": "How long do the potatoes boil?",
     "a": [
      "about twenty minutes",
      "twenty minutes",
      "about 20 minutes",
      "20 minutes",
      "until they are soft"
     ]
    },
    {
     "q": "What gives the soup its taste?",
     "a": [
      "butter, salt and pepper",
      "a little butter, salt and pepper"
     ]
    },
    {
     "q": "What should A do after putting the potatoes in?",
     "a": [
      "turn the heat down",
      "turn down the heat",
      "turn the heat down a little"
     ]
    }
   ]
  },
  "text": {
   "title": "Fra mel til brød",
   "kind": "Article",
   "paras": [
    [
     "Brød er en af verdens ældste fødevarer, og det fremstilles stadig på næsten samme måde som før i tiden. Man skal kun bruge mel, vand, salt og lidt gær.",
     "Bread is one of the world's oldest foods, and it is still made in almost the same way as in the past. You only need flour, water, salt and a little yeast."
    ],
    [
     "Først blandes mel og vand, og dernæst tilsættes salt og gær. Dejen skal hvile, indtil den er blevet dobbelt så stor. Man kan se, om den er klar, ved at trykke let på den med en finger.",
     "First flour and water are mixed, and next salt and yeast are added. The dough has to rest until it has become twice as big. You can see whether it is ready by pressing it lightly with a finger."
    ],
    [
     "Til sidst bages brødet i en meget varm ovn. Det er bedst at vente lidt, før man skærer det første stykke, selvom det kan være svært, når hele huset dufter.",
     "Finally the bread is baked in a very hot oven. It is best to wait a little before cutting the first slice, although that can be hard when the whole house smells so good."
    ]
   ],
   "qs": [
    {
     "q": "Which four ingredients are needed?",
     "a": [
      "flour, water, salt and yeast",
      "flour water salt yeast"
     ]
    },
    {
     "q": "How long does the dough rest?",
     "a": [
      "until it is twice as big",
      "until it has doubled in size",
      "until it doubles"
     ]
    },
    {
     "q": "How can you check that the dough is ready?",
     "a": [
      "press it lightly with a finger",
      "by pressing it with a finger",
      "press it with a finger"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Det skyldes tågen: cause and effect",
  "goal": "Link causes and results across sentences with prepositions, verbs and nouns instead of only fordi.",
  "can": [
   "Name a cause with på grund af, som følge af and takket være",
   "Use skyldes, føre til and forårsage in the right direction",
   "Sum up with resultatet af and grunden til at"
  ],
  "words": [
   [
    "på grund af",
    "because of",
    "phrase"
   ],
   [
    "skyldes",
    "to be due to",
    "v"
   ],
   [
    "takket være",
    "thanks to",
    "phrase"
   ],
   [
    "som følge af",
    "as a result of",
    "phrase"
   ],
   [
    "føre til",
    "to lead to",
    "phrase"
   ],
   [
    "forårsage",
    "to cause",
    "v"
   ],
   [
    "en ulykke",
    "an accident",
    "n"
   ],
   [
    "resultatet",
    "the result",
    "n"
   ],
   [
    "grunden til at",
    "the reason why",
    "phrase"
   ],
   [
    "uagtsomhed",
    "carelessness, negligence",
    "n"
   ],
   [
    "tåge",
    "fog",
    "n"
   ],
   [
    "forsinket",
    "delayed",
    "adj"
   ],
   [
    "en sygdom",
    "an illness, a disease",
    "n"
   ],
   [
    "en succes",
    "a success",
    "n"
   ],
   [
    "alvorlig",
    "serious",
    "adj"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: skyldes, på grund af, føre til",
   "summary": "Skyldes puts the effect first and the cause last: Mange ulykker skyldes uagtsomhed (Many accidents are due to carelessness).",
   "body": [
    "**Fordi** needs a whole clause after it. Before a noun, use **på grund af**: **Lufthavnen var lukket på grund af tågen.** If you put the phrase first, the verb follows at once: **På grund af sygdom måtte han holde op med at ryge.**",
    "**Takket være** is used for causes you are glad about: **Takket være ham kunne jeg få et arbejde.** **Som følge af** is neutral and belongs more to written style: **Han blev blind som følge af ulykken.**",
    "Watch the direction of the verbs. With **skyldes** the effect is the subject and the cause comes last: **Mange ulykker skyldes uagtsomhed.** It always ends in **-s**, but you cannot add *af* after it.",
    "**Føre til** and **forårsage** run the other way, from cause to effect: **Håb og tålmodighed fører til magt** and **Pollen kan forårsage alvorlige allergiske reaktioner.** **Forårsage** is mostly used about harmful effects.",
    "With nouns you can sum up a whole story: **Hans succes er resultatet af hårdt arbejde.** For *the reason why*, say **grunden til at** + clause: **Sig mig grunden til at de ikke er til stede!**"
   ],
   "ex": [
    [
     "Lufthavnen var lukket på grund af tågen.",
     "The airport was closed because of the fog."
    ],
    [
     "Mange ulykker skyldes uagtsomhed.",
     "Many accidents arise from carelessness."
    ],
    [
     "Takket være ham kunne jeg få et arbejde.",
     "Thanks to him, I could get a job."
    ],
    [
     "Han blev blind som følge af ulykken.",
     "He became blind because of the accident."
    ],
    [
     "Pollen kan forårsage alvorlige allergiske reaktioner.",
     "Pollen can cause severe allergic reactions."
    ],
    [
     "Hans succes er resultatet af hårdt arbejde.",
     "His success is the result of hard work."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I stayed home because of the weather. Use blev hjemme.",
     [
      "Jeg blev hjemme på grund af vejret.",
      "På grund af vejret blev jeg hjemme."
     ]
    ],
    [
     "Say in Danish: Many accidents are due to carelessness. Use skyldes.",
     [
      "Mange ulykker skyldes uagtsomhed."
     ]
    ],
    [
     "Say in Danish: His success is the result of hard work.",
     [
      "Hans succes er resultatet af hårdt arbejde."
     ]
    ],
    [
     "Say in Danish: Thanks to him, I could get a job. Use et arbejde.",
     [
      "Takket være ham kunne jeg få et arbejde."
     ]
    ],
    [
     "Say in Danish: The airport was closed because of the fog.",
     [
      "Lufthavnen var lukket på grund af tågen.",
      "På grund af tågen var lufthavnen lukket."
     ]
    ],
    [
     "Say in Danish: He became blind as a result of the accident. Use følge.",
     [
      "Han blev blind som følge af ulykken.",
      "Som følge af ulykken blev han blind."
     ]
    ]
   ],
   "mistake": [
    "Uagtsomhed skyldes mange ulykker.",
    "Mange ulykker skyldes uagtsomhed.",
    "With skyldes the effect is the subject and the cause comes after the verb."
   ]
  },
  "dialogue": {
   "title": "Forsinket igen",
   "lines": [
    [
     "A",
     "Du er forsinket. Mødet begyndte for en time siden.",
     "You're late. The meeting began an hour ago."
    ],
    [
     "B",
     "Undskyld! Toget var forsinket på grund af tågen.",
     "Sorry! The train was delayed because of the fog."
    ],
    [
     "A",
     "I går sagde du, at det skyldtes sne.",
     "Yesterday you said it was due to snow."
    ],
    [
     "B",
     "Ja, og den dårlige planlægning fører til nye problemer hver dag.",
     "Yes, and the bad planning leads to new problems every day."
    ],
    [
     "A",
     "Nå. Takket være Anna fik vi alligevel løst det vigtigste.",
     "Well. Thanks to Anna we still got the most important thing solved."
    ],
    [
     "B",
     "Hvad var resultatet?",
     "What was the result?"
    ],
    [
     "A",
     "At du skal tage bussen fra i morgen.",
     "That you are to take the bus from tomorrow."
    ]
   ],
   "qs": [
    {
     "q": "What does B blame for today's delay?",
     "a": [
      "fog",
      "the fog"
     ]
    },
    {
     "q": "What was the excuse yesterday?",
     "a": [
      "snow"
     ]
    },
    {
     "q": "Who solved the most important thing at the meeting?",
     "a": [
      "Anna"
     ]
    }
   ]
  },
  "text": {
   "title": "Hvorfor lukkede butikken?",
   "kind": "Article",
   "paras": [
    [
     "I tredive år lå der en lille boghandel ved stationen. I sidste uge lukkede den, og mange spørger nu, hvad det skyldes.",
     "For thirty years there was a small bookshop by the station. Last week it closed, and many people are now asking what the reason is."
    ],
    [
     "Ejeren peger på flere grunde. Huslejen er steget, og på grund af internettet køber færre mennesker deres bøger i byen. Det førte til, at hun sidste år måtte sige farvel til to medarbejdere.",
     "The owner points to several reasons. The rent has gone up, and because of the internet fewer people buy their books in town. This led to her having to say goodbye to two employees last year."
    ],
    [
     "Historien ender dog ikke helt trist. Takket være en gruppe faste kunder åbner der til foråret en bogcafé i de samme lokaler. “Det er resultatet af deres arbejde, ikke mit,” siger hun.",
     "The story does not end entirely sadly, though. Thanks to a group of regular customers, a book café will open in the same premises in the spring. “It is the result of their work, not mine,” she says."
    ]
   ],
   "qs": [
    {
     "q": "Name one cause of the shop's closing.",
     "a": [
      "the rent has gone up",
      "higher rent",
      "the rent",
      "the internet",
      "fewer people buy books in town"
     ]
    },
    {
     "q": "How many employees did she lose last year?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What will open in the spring?",
     "a": [
      "a book café",
      "a book cafe",
      "book café"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Stiger til, falder med: describing data and trends",
  "goal": "Describe figures and trends precisely, with the right prepositions, and comment on what they mean.",
  "can": [
   "Report change with stige and falde and the perfect with er",
   "Separate fra, til, med and i when giving figures",
   "Compare with the average, a share or a record"
  ],
  "words": [
   [
    "stige",
    "to rise, to increase",
    "v"
   ],
   [
    "falde",
    "to fall, to drop",
    "v"
   ],
   [
    "en stigning",
    "a rise, an increase",
    "n"
   ],
   [
    "antallet af",
    "the number of",
    "phrase"
   ],
   [
    "befolkning",
    "population",
    "n"
   ],
   [
    "procent",
    "per cent",
    "n"
   ],
   [
    "gennemsnittet",
    "the average",
    "n"
   ],
   [
    "en tredjedel",
    "a third",
    "n"
   ],
   [
    "et niveau",
    "a level",
    "n"
   ],
   [
    "et årti",
    "a decade",
    "n"
   ],
   [
    "leveomkostningerne",
    "the cost of living",
    "n"
   ],
   [
    "samlet",
    "total, overall",
    "adj"
   ],
   [
    "markant",
    "marked, markedly",
    "adj"
   ],
   [
    "stabil",
    "stable",
    "adj"
   ],
   [
    "forventes at",
    "is expected to",
    "phrase"
   ],
   [
    "mindst",
    "at least; least",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Figures and trends: antallet af, stige til, en stigning i",
   "summary": "Antallet af takes a plural noun but a singular idea: Antallet af mennesker med diabetes stiger over hele verden (The number of people with diabetes is rising globally).",
   "body": [
    "The basic verbs are **stige** and **falde**. They describe a change, so the perfect takes **er** and the pluperfect **var**: **Benzinpriserne er faldet.** Using *har* here is a typical learner's error.",
    "The prepositions carry the meaning. **Til** gives the new level: in an OPEC report, **eksporten af råolie var faldet til 2,8 millioner tønder om dagen**. The size of the change comes with **med**, or directly after the verb: **Priserne på landbrugsejendomme var faldet femoghalvtreds procent.** So *faldet til 20 procent* and *faldet med 20 procent* are two very different reports.",
    "The nouns **en stigning** and **et fald** take **i** before the thing that changes: **Der har været en stigning i engrospriserne.** English *of* tempts learners to write *af*, which is kept for the size of the change or for a share: **En tredjedel af ni er tre.**",
    "To place a figure, use **ligge** with **over** or **under**: **Temperaturen ligger denne vinter over gennemsnittet.** For forecasts, reports prefer the passive **forventes at**: **Dødstallet er mindst 15, et tal der forventes at stige.**",
    "Numbers are written the opposite way from English: a decimal comma and a full stop for thousands, as in **2,8 millioner** and **6.500 demonstranter**."
   ],
   "ex": [
    [
     "Antallet af mennesker med diabetes stiger over hele verden.",
     "The number of people with diabetes is rising globally."
    ],
    [
     "Temperaturen ligger denne vinter over gennemsnittet.",
     "The temperature is above average this winter."
    ],
    [
     "Der har været en stigning i engrospriserne.",
     "There's been an increase in wholesale prices."
    ],
    [
     "Priserne på landbrugsejendomme var faldet femoghalvtreds procent.",
     "Farm prices had fallen fifty-five percent."
    ],
    [
     "Dødstallet er mindst 15, et tal der forventes at stige.",
     "The death toll is at least 15, a figure which is expected to rise."
    ],
    [
     "I sin seneste månedsrapport sagde OPEC, at eksporten af råolie var faldet til 2,8 millioner tønder om dagen, hvilket er det laveste niveau i to årtier.",
     "In its most recent monthly report, OPEC said exports of crude had fallen to their lowest level for two decades at 2.8 million barrels per day."
    ]
   ],
   "drills": [
    [
     "Say in Danish: The cost of living is rising. Use one compound noun.",
     [
      "Leveomkostningerne stiger."
     ]
    ],
    [
     "Say in Danish: Oil prices have fallen.",
     [
      "Oliepriserne er faldet."
     ]
    ],
    [
     "Say in Danish: There's been an increase in wholesale prices. Begin with Der.",
     [
      "Der har været en stigning i engrospriserne."
     ]
    ],
    [
     "Say in Danish: Sweden's population is growing. Use vokser.",
     [
      "Sveriges befolkning vokser."
     ]
    ],
    [
     "Say in Danish: The total population of the country is 300 million. Begin with Landets.",
     [
      "Landets samlede befolkning er 300 millioner."
     ]
    ],
    [
     "Say in Danish: The temperature is above average this winter. Begin with Temperaturen and use ligger.",
     [
      "Temperaturen ligger denne vinter over gennemsnittet.",
      "Temperaturen ligger over gennemsnittet denne vinter."
     ]
    ]
   ],
   "mistake": [
    "Priserne har faldet.",
    "Priserne er faldet.",
    "Falde and stige describe a change of state, so the perfect takes er."
   ]
  },
  "dialogue": {
   "title": "Tallene for i år",
   "lines": [
    [
     "A",
     "Hvordan ser tallene ud i år?",
     "What do the figures look like this year?"
    ],
    [
     "B",
     "Antallet af besøgende er steget fra 4.000 til 5.000.",
     "The number of visitors has risen from 4,000 to 5,000."
    ],
    [
     "A",
     "Altså en stigning på 25 procent. Det er markant.",
     "So an increase of 25 per cent. That's marked."
    ],
    [
     "B",
     "Ja, men omkostningerne er også steget, og billetprisen ligger stadig under gennemsnittet.",
     "Yes, but the costs have risen too, and the ticket price is still below average."
    ],
    [
     "A",
     "Hvor stor en del af de besøgende er børn?",
     "How large a share of the visitors are children?"
    ],
    [
     "B",
     "Omkring en tredjedel, og det tal har været stabilt i flere år.",
     "About a third, and that figure has been stable for several years."
    ],
    [
     "A",
     "Så forventes antallet altså at stige igen til næste år?",
     "So the number is expected to rise again next year, then?"
    ],
    [
     "B",
     "Kun hvis vi ikke sætter prisen op.",
     "Only if we don't put the price up."
    ]
   ],
   "qs": [
    {
     "q": "By what percentage has the number of visitors grown?",
     "a": [
      "25",
      "25 per cent",
      "25 percent",
      "25%"
     ]
    },
    {
     "q": "What share of the visitors are children?",
     "a": [
      "about a third",
      "a third",
      "one third",
      "around a third"
     ]
    },
    {
     "q": "How does the ticket price compare with others?",
     "a": [
      "below average",
      "it is below average",
      "under the average"
     ]
    }
   ]
  },
  "text": {
   "title": "En by i vækst",
   "kind": "Article",
   "paras": [
    [
     "For tyve år siden boede der 8.000 mennesker i byen. I dag er tallet 12.000, hvilket svarer til en stigning på 50 procent.",
     "Twenty years ago 8,000 people lived in the town. Today the figure is 12,000, which corresponds to an increase of 50 per cent."
    ],
    [
     "Det er især antallet af unge familier, der er steget. Til gengæld er antallet af butikker faldet fra 60 til 40 i samme periode. En tredjedel af butikkerne er altså lukket.",
     "It is above all the number of young families that has risen. On the other hand, the number of shops has fallen from 60 to 40 in the same period. In other words, a third of the shops have closed."
    ],
    [
     "Befolkningen forventes at vokse til mindst 15.000 i løbet af det næste årti. Om det er godt eller dårligt, siger tallene ikke noget om. Det må borgerne selv tage stilling til.",
     "The population is expected to grow to at least 15,000 over the next decade. Whether that is good or bad, the figures do not say. The citizens must decide that for themselves."
    ]
   ],
   "qs": [
    {
     "q": "By what percentage has the town grown in twenty years?",
     "a": [
      "50",
      "50 per cent",
      "50 percent",
      "50%"
     ]
    },
    {
     "q": "What has happened to the number of shops?",
     "a": [
      "it has fallen from 60 to 40",
      "it has fallen",
      "it fell by a third",
      "fallen by a third"
     ]
    },
    {
     "q": "What is the population expected to reach?",
     "a": [
      "at least 15,000",
      "15,000",
      "15000",
      "at least 15000"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Træffe en beslutning: verb and noun collocations",
  "goal": "Use the fixed verb that Danish pairs with each abstract noun, instead of translating make, do or have.",
  "can": [
   "Pair træffe, begå, stille and tage with the right nouns",
   "Use tillid til, hensyn til and ansvar for with their prepositions",
   "Leave out the article where the fixed phrase has none"
  ],
  "words": [
   [
    "træffe en beslutning",
    "to make a decision",
    "phrase"
   ],
   [
    "træffe foranstaltninger",
    "to take measures",
    "phrase"
   ],
   [
    "begå en fejl",
    "to make a mistake, to commit an error",
    "phrase"
   ],
   [
    "spille en rolle",
    "to play a part, to matter",
    "phrase"
   ],
   [
    "tage hensyn til",
    "to show consideration for, to take into account",
    "phrase"
   ],
   [
    "tage i betragtning",
    "to take into consideration",
    "phrase"
   ],
   [
    "tage ansvar for",
    "to take responsibility for",
    "phrase"
   ],
   [
    "have tillid til",
    "to trust, to have confidence in",
    "phrase"
   ],
   [
    "gøre indtryk på",
    "to impress, to make an impression on",
    "phrase"
   ],
   [
    "finde sted",
    "to take place",
    "phrase"
   ],
   [
    "i stand til",
    "able to, capable of",
    "phrase"
   ],
   [
    "under kontrol",
    "under control",
    "phrase"
   ],
   [
    "holde øje med",
    "to keep an eye on",
    "phrase"
   ],
   [
    "tage alvorligt",
    "to take seriously",
    "phrase"
   ],
   [
    "en handling",
    "an action, an act",
    "n"
   ],
   [
    "udnytte",
    "to make use of; to exploit",
    "v"
   ]
  ],
  "grammar": {
   "title": "Fixed verb and noun pairs: træffe, begå, tage, gøre",
   "summary": "The noun chooses its verb: Tom traf den rigtige beslutning (Tom made the right decision).",
   "body": [
    "English *make* has no single Danish equivalent. A decision is met or taken: **Tom traf den rigtige beslutning**, and also **tage en beslutning**, as in **Jeg vil have dig til at tage en beslutning.** **Træffe** is the more formal choice. Measures go with **træffe** too: **Mange lande træffer foranstaltninger for bedre at beskytte sig mod miltbrand og kopper.**",
    "**Begå** is kept for things one should not do: crimes, errors, blunders. **Jeg begik en fejl** is more serious than **Jeg laver sjældent fejl**, where **lave** is the everyday verb.",
    "Many of these phrases have no article, because the noun no longer stands for a separate thing: **tage ansvar**, **have tillid**, **gøre indtryk**, **finde sted**. **Tom gjorde indtryk på kejserinden. Den officielle middag fandt sted i Det Hvide Hus.**",
    "The preposition is part of the phrase and has to be learnt with it: **tillid til** (**Tom har ikke tillid til politiet**), **ansvar for**, **indtryk på**, **hensyn til**. **Tage i betragtning** often adds **med**, and its object stands in the middle: **For at forstå nutiden skal man tage fortiden med i betragtning.**",
    "Negation shows that the noun is not an ordinary object. In **Tom har ikke tillid til politiet** the negative is **ikke**, where English could say *no confidence*. In the same way: **I dag spiller tysk ikke længere en rolle i videnskaben.**"
   ],
   "ex": [
    [
     "Tom traf den rigtige beslutning.",
     "Tom made the right decision."
    ],
    [
     "Tom har ikke tillid til politiet.",
     "Tom doesn't trust the police."
    ],
    [
     "For at forstå nutiden skal man tage fortiden med i betragtning.",
     "In order to understand the present, one has to consider the past."
    ],
    [
     "I dag spiller tysk ikke længere en rolle i videnskaben.",
     "German doesn't play a role in science anymore today."
    ],
    [
     "Tom måtte til sidst bide i det sure æble og tage ansvar for sine handlinger.",
     "In the end, Tom had to bite the bullet and take responsibility for his actions."
    ],
    [
     "Den officielle middag fandt sted i Det Hvide Hus.",
     "The official dinner took place at the White House."
    ]
   ],
   "drills": [
    [
     "Say in Danish: Tom made the right decision. Use træffe in the past.",
     [
      "Tom traf den rigtige beslutning."
     ]
    ],
    [
     "Say in Danish: I made a mistake. Use begå in the past.",
     [
      "Jeg begik en fejl."
     ]
    ],
    [
     "Say in Danish: The fire is under control.",
     [
      "Branden er under kontrol."
     ]
    ],
    [
     "Say in Danish: Tom impressed the empress. Use indtryk.",
     [
      "Tom gjorde indtryk på kejserinden."
     ]
    ],
    [
     "Say in Danish: Tom doesn't trust the police. Use tillid.",
     [
      "Tom har ikke tillid til politiet."
     ]
    ],
    [
     "Say in Danish (to one person): Are you able to speak French? Use i stand.",
     [
      "Er du i stand til at tale fransk?"
     ]
    ]
   ],
   "mistake": [
    "Tom gjorde den rigtige beslutning.",
    "Tom traf den rigtige beslutning.",
    "A decision is met (træffe) or taken (tage) in Danish, never done or made with gøre."
   ]
  },
  "dialogue": {
   "title": "Efter mødet",
   "lines": [
    [
     "A",
     "Vi er nødt til at træffe en beslutning i dag.",
     "We have to make a decision today."
    ],
    [
     "B",
     "Enig, men vi bør tage hensyn til de nye medarbejdere.",
     "Agreed, but we should show consideration for the new employees."
    ],
    [
     "A",
     "Selvfølgelig. Spiller prisen stadig en rolle?",
     "Of course. Does the price still matter?"
    ],
    [
     "B",
     "Ja, men det vigtigste er, at kunderne har tillid til os.",
     "Yes, but the most important thing is that the customers trust us."
    ],
    [
     "A",
     "Vi begik en fejl sidste år, og den må vi tage ansvar for.",
     "We made a mistake last year, and we must take responsibility for it."
    ],
    [
     "B",
     "Det gjorde faktisk stort indtryk på mig, at du sagde det på mødet.",
     "It actually made a great impression on me that you said so at the meeting."
    ],
    [
     "A",
     "Tak. Næste møde finder sted på fredag. Hold øje med din mail.",
     "Thanks. The next meeting takes place on Friday. Keep an eye on your email."
    ]
   ],
   "qs": [
    {
     "q": "Whom does B want to show consideration for?",
     "a": [
      "the new employees",
      "new employees"
     ]
    },
    {
     "q": "What matters most, according to B?",
     "a": [
      "that the customers trust them",
      "the customers' trust",
      "customer trust",
      "that customers trust them"
     ]
    },
    {
     "q": "When is the next meeting?",
     "a": [
      "Friday",
      "on Friday"
     ]
    }
   ]
  },
  "text": {
   "title": "At sige: Det var min fejl",
   "kind": "Opinion",
   "paras": [
    [
     "Alle begår fejl, men ikke alle er i stand til at indrømme det. Mange tror, at man mister respekt, hvis man siger, at man tog fejl. Jeg er overbevist om det modsatte.",
     "Everybody makes mistakes, but not everybody is able to admit it. Many believe that you lose respect if you say you were wrong. I am convinced of the opposite."
    ],
    [
     "Når en leder tager ansvar for en dårlig beslutning, gør det indtryk. Medarbejderne får større tillid til en chef, der ikke skubber ansvaret over på andre.",
     "When a leader takes responsibility for a bad decision, it makes an impression. Employees gain greater confidence in a boss who doesn't pass the responsibility on to others."
    ],
    [
     "Man skal naturligvis tage situationen i betragtning. En undskyldning er ikke nok, hvis der ikke også træffes foranstaltninger, så det samme ikke sker igen.",
     "The situation must of course be taken into consideration. An apology is not enough unless measures are also taken so that the same thing does not happen again."
    ]
   ],
   "qs": [
    {
     "q": "What do many people fear they will lose by admitting a mistake?",
     "a": [
      "respect"
     ]
    },
    {
     "q": "How do employees react to a boss who takes responsibility?",
     "a": [
      "they trust the boss more",
      "they trust him more",
      "they gain confidence",
      "they have more trust",
      "with more trust"
     ]
    },
    {
     "q": "What is needed besides an apology?",
     "a": [
      "measures",
      "measures must be taken",
      "action",
      "measures so it does not happen again"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Bide i det sure æble: idioms and understatement",
  "goal": "Understand and use everyday idioms and dry understatement, and judge where they fit.",
  "can": [
   "Use idioms such as bide i det sure æble, stå på bar bund and gå som varmt brød",
   "Understate with mildest talt, en smule and alt andet end",
   "Change only the parts of an idiom that can be changed"
  ],
  "words": [
   [
    "bide i det sure æble",
    "to bite the bullet",
    "phrase"
   ],
   [
    "på bar bund",
    "with nothing to go on, at a loss (stå på bar bund)",
    "phrase"
   ],
   [
    "sidde i fedtefadet",
    "to be in trouble, to be in the soup",
    "phrase"
   ],
   [
    "gå som varmt brød",
    "to sell like hot cakes",
    "phrase"
   ],
   [
    "lav profil",
    "a low profile (holde lav profil)",
    "phrase"
   ],
   [
    "en hvepserede",
    "a wasps' nest; a touchy matter",
    "n"
   ],
   [
    "bære nag",
    "to hold a grudge",
    "phrase"
   ],
   [
    "gå agurk",
    "to go ballistic, to lose control",
    "phrase"
   ],
   [
    "få enderne til at mødes",
    "to make ends meet",
    "phrase"
   ],
   [
    "med nød og næppe",
    "only just, by a narrow margin",
    "phrase"
   ],
   [
    "mildest talt",
    "to put it mildly",
    "phrase"
   ],
   [
    "alt andet end",
    "anything but",
    "phrase"
   ],
   [
    "en smule",
    "a little, a bit",
    "phrase"
   ],
   [
    "skuffende",
    "disappointing",
    "adj"
   ],
   [
    "tålmodighed",
    "patience",
    "n"
   ]
  ],
  "grammar": {
   "title": "Idioms and understatement",
   "summary": "Many idioms have frozen nouns but a living verb: Tom måtte bide i det sure æble (Tom had to bite the bullet).",
   "body": [
    "In an idiom the picture is frozen, but the verb behaves normally. **Bide i det sure æble** (do something unpleasant that cannot be avoided) appears with a modal verb in **Tom måtte bide i det sure æble.** You cannot replace **sure** with another adjective or put **æble** in the plural.",
    "Some idioms describe a situation. **Stå på bar bund** means having nothing to go on: **Da der ikke fandtes fingeraftryk, stod politiet på bar bund.** **Sidde i fedtefadet** means being in trouble: **Jeg sidder i fedtefadet.** Learn the position verb as part of the picture: you stand on bare ground, but you sit in the dripping pan.",
    "Others describe behaviour. **Gå agurk**, literally *go cucumber*, is to lose control: **Han gik agurk.** **Stikke hånden i en hvepserede** is to stir up a touchy matter: **Vær forsigtig! Du stikker hånden i en hvepserede.** These are informal, so keep **gå agurk** out of a report.",
    "Danish criticism is often understated. **En smule** makes a negative judgement polite: **Filmen var en smule skuffende.** **Mildest talt** does the opposite and warns that the truth is stronger than the words: **Jeg blev mildest talt overrasket.**",
    "**Alt andet end** denies something strongly, like *anything but*: **Tom er alt andet end en ensporet karrieremager.** Be careful not to read it as *everything except*."
   ],
   "ex": [
    [
     "Tom måtte bide i det sure æble.",
     "Tom had to bite the bullet."
    ],
    [
     "Da der ikke fandtes fingeraftryk, stod politiet på bar bund.",
     "Without fingerprints, the police had nothing to go on."
    ],
    [
     "De friske jordbær gik som varmt brød.",
     "The fresh strawberries went like hot cakes."
    ],
    [
     "Jeg er ikke én, der bærer nag.",
     "I'm not one to hold a grudge."
    ],
    [
     "Jeg blev mildest talt overrasket.",
     "I was surprised, to say the least."
    ],
    [
     "Dette dækker med nød og næppe vores leveomkostninger.",
     "This just barely covers our living expenses."
    ]
   ],
   "drills": [
    [
     "Say with an idiom: Tom had to bite the bullet.",
     [
      "Tom måtte bide i det sure æble."
     ]
    ],
    [
     "Say with an idiom: The fresh strawberries went like hot cakes.",
     [
      "De friske jordbær gik som varmt brød."
     ]
    ],
    [
     "Say with an understatement: The movie was a bit disappointing. Use Filmen.",
     [
      "Filmen var en smule skuffende."
     ]
    ],
    [
     "Say in Danish: I was surprised, to put it mildly. Use blev.",
     [
      "Jeg blev mildest talt overrasket."
     ]
    ],
    [
     "Say with an idiom: He went ballistic.",
     [
      "Han gik agurk."
     ]
    ],
    [
     "Say with an idiom: I am in the soup (in trouble). Use fedtefadet.",
     [
      "Jeg sidder i fedtefadet."
     ]
    ]
   ],
   "mistake": [
    "Jeg er ikke én, der har nag.",
    "Jeg er ikke én, der bærer nag.",
    "Nag is carried in Danish: bære nag. The verb is a fixed part of the expression."
   ]
  },
  "dialogue": {
   "title": "Chefen er mildest talt vred",
   "lines": [
    [
     "A",
     "Hvordan gik mødet med chefen?",
     "How did the meeting with the boss go?"
    ],
    [
     "B",
     "Han var mildest talt ikke tilfreds. Jeg sidder vist i fedtefadet.",
     "He was not happy, to put it mildly. I think I'm in the soup."
    ],
    [
     "A",
     "Gik han agurk?",
     "Did he go ballistic?"
    ],
    [
     "B",
     "Nej, han sagde kun, at resultatet var “en smule skuffende”.",
     "No, he only said that the result was “a bit disappointing”."
    ],
    [
     "A",
     "Av! Så er det alvorligt. Hvad gør du nu?",
     "Ouch! Then it's serious. What will you do now?"
    ],
    [
     "B",
     "Jeg holder lav profil indtil fredag.",
     "I'm keeping a low profile until Friday."
    ],
    [
     "A",
     "Du må hellere bide i det sure æble og sige undskyld. Han er ikke én, der bærer nag.",
     "You'd better bite the bullet and apologise. He's not one to hold a grudge."
    ]
   ],
   "qs": [
    {
     "q": "What did the boss actually say about the result?",
     "a": [
      "it was a bit disappointing",
      "a bit disappointing",
      "a little disappointing",
      "that it was a bit disappointing"
     ]
    },
    {
     "q": "What is B's own plan?",
     "a": [
      "keep a low profile until Friday",
      "keep a low profile",
      "to keep a low profile"
     ]
    },
    {
     "q": "What does A advise?",
     "a": [
      "apologise",
      "to apologise",
      "apologize",
      "bite the bullet and apologise",
      "say sorry"
     ]
    }
   ]
  },
  "text": {
   "title": "Den første sommer i caféen",
   "kind": "Story",
   "paras": [
    [
     "Da Maria åbnede sin café, var begyndelsen alt andet end let. Det regnede hele juni, og hun fik kun med nød og næppe enderne til at mødes.",
     "When Maria opened her café, the beginning was anything but easy. It rained all of June, and she only just managed to make ends meet."
    ],
    [
     "Kaffemaskinen gik i stykker, og ingen vidste hvorfor. Selv manden fra firmaet stod på bar bund. Til sidst måtte hun bide i det sure æble og købe en ny.",
     "The coffee machine broke down, and nobody knew why. Even the man from the company was at a loss. In the end she had to bite the bullet and buy a new one."
    ],
    [
     "Så kom solen, og hendes jordbærkager gik som varmt brød. “Det har været en smule travlt,” siger hun i dag. Hun har ikke haft en fridag i to måneder.",
     "Then the sun came, and her strawberry cakes sold like hot cakes. “It has been a bit busy,” she says today. She has not had a day off in two months."
    ]
   ],
   "qs": [
    {
     "q": "How was the beginning?",
     "a": [
      "anything but easy",
      "hard",
      "difficult",
      "not easy"
     ]
    },
    {
     "q": "What did Maria have to buy?",
     "a": [
      "a new coffee machine",
      "a coffee machine",
      "new coffee machine"
     ]
    },
    {
     "q": "Which fact shows that “en smule travlt” is an understatement?",
     "a": [
      "she has not had a day off in two months",
      "no day off in two months",
      "she hasn't had a day off in two months",
      "two months without a day off"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Jeg anmoder om …: formal complaints in writing",
  "goal": "Write a formal complaint that states the facts, the defect, your demand and a deadline, in a firm but polite tone.",
  "can": [
   "Request formally with anmode om + noun or at-clause",
   "Criticise without attacking: ikke tilfredsstillende, uacceptabelt",
   "Set a time frame with snarest muligt and close the letter correctly"
  ],
  "words": [
   [
    "anmode om",
    "to request (formal)",
    "phrase"
   ],
   [
    "vedrørende",
    "regarding, concerning",
    "prep"
   ],
   [
    "snarest muligt",
    "as soon as possible",
    "phrase"
   ],
   [
    "tilfredsstillende",
    "satisfactory",
    "adj"
   ],
   [
    "uacceptabelt",
    "unacceptable",
    "adj"
   ],
   [
    "defekt",
    "defective, out of order",
    "adj"
   ],
   [
    "kvitteringen",
    "the receipt",
    "n"
   ],
   [
    "en henvendelse",
    "an inquiry, a communication",
    "n"
   ],
   [
    "en erstatning",
    "a replacement; compensation",
    "n"
   ],
   [
    "et beløb",
    "an amount of money",
    "n"
   ],
   [
    "levere",
    "to deliver",
    "v"
   ],
   [
    "bestille",
    "to order (goods, food)",
    "v"
   ],
   [
    "en vaskemaskine",
    "a washing machine",
    "n"
   ],
   [
    "med venlig hilsen",
    "yours sincerely, kind regards",
    "phrase"
   ],
   [
    "en frist",
    "a deadline",
    "n"
   ],
   [
    "godkende",
    "to approve",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal requests and complaints: anmode om, vedrørende, snarest muligt",
   "summary": "Anmode om is the formal version of bede om: Jeg anmoder om tilladelse til at komme ombord (I request permission to come aboard).",
   "body": [
    "**Anmode om** is *bede om* in formal clothes. It takes a noun, **Jeg anmoder om tilladelse til at komme ombord**, or an **at** clause, **Jeg anmoder om at vi godkender forslagene, og at der træffes foranstaltninger så hurtigt som muligt.** In the second half the passive **træffes** avoids saying who must act, which keeps the tone impersonal.",
    "**Vedrørende** replaces **om** in formal writing and is common in subject lines: **Jeg er enig med dig vedrørende denne sag.** One such word per paragraph is plenty; a letter full of them sounds like an authority, not a person.",
    "Criticise the thing, not the reader. **Hans forklaring var ikke tilfredsstillende** is firm but controlled; **Hans forslag var uacceptabelt** is the strongest step before you break off the discussion. A plain fact can be just as effective: **Jeg kan ikke lukke denne dør. Den er defekt.**",
    "State the time frame. **Snarest muligt** means *as soon as possible*: **Gør det snarest muligt.** **Snarest** alone means *shortly* in **Jeg kommer tilbage til dig snarest.** In a complaint a concrete date is stronger than either.",
    "Address a company as **I**, **jer** and **jeres**; that is normal in modern Danish letters, and **De** would look old-fashioned to many readers. Open with **Til** + the company or department, and close with **Med venlig hilsen**, without a comma after it, and your name."
   ],
   "ex": [
    [
     "Jeg anmoder om tilladelse til at komme ombord.",
     "I request permission to come aboard."
    ],
    [
     "Jeg anmoder om at vi godkender forslagene, og at der træffes foranstaltninger så hurtigt som muligt.",
     "I move that these proposals be approved, and that action be taken as soon as possible."
    ],
    [
     "Hans forklaring var ikke tilfredsstillende.",
     "His explanation was not satisfactory."
    ],
    [
     "Hans forslag var uacceptabelt.",
     "His proposal was not acceptable."
    ],
    [
     "Gør det snarest muligt.",
     "Do it as soon as possible."
    ],
    [
     "Jeg kan ikke lukke denne dør. Den er defekt.",
     "I can't close this door. It's broken."
    ]
   ],
   "drills": [
    [
     "Say formally: I request permission to come aboard.",
     [
      "Jeg anmoder om tilladelse til at komme ombord."
     ]
    ],
    [
     "Say in Danish: His explanation was not satisfactory.",
     [
      "Hans forklaring var ikke tilfredsstillende."
     ]
    ],
    [
     "Say in Danish: Do it as soon as possible. Use snarest.",
     [
      "Gør det snarest muligt."
     ]
    ],
    [
     "Say in Danish: His proposal was unacceptable.",
     [
      "Hans forslag var uacceptabelt."
     ]
    ],
    [
     "Say in Danish: I agree with you on this issue. Use vedrørende and sag.",
     [
      "Jeg er enig med dig vedrørende denne sag."
     ]
    ],
    [
     "Say in Danish: Send the receipt to my address.",
     [
      "Send kvitteringen til min adresse."
     ]
    ]
   ],
   "mistake": [
    "Jeg anmoder tilladelse til at komme ombord.",
    "Jeg anmoder om tilladelse til at komme ombord.",
    "Anmode needs om before the thing requested, just like bede om."
   ]
  },
  "dialogue": {
   "title": "Hos kundeservice",
   "lines": [
    [
     "A",
     "Kundeservice, goddag. Hvad kan jeg hjælpe med?",
     "Customer service, good afternoon. How can I help?"
    ],
    [
     "B",
     "Goddag. Jeg ringer vedrørende en vaskemaskine, som I leverede i mandags. Den er defekt.",
     "Good afternoon. I'm calling about a washing machine that you delivered last Monday. It's defective."
    ],
    [
     "A",
     "Det er jeg ked af at høre. Har du kvitteringen?",
     "I'm sorry to hear that. Do you have the receipt?"
    ],
    [
     "B",
     "Ja, og jeg har allerede sendt jer to mails uden at få svar. Det er ikke tilfredsstillende.",
     "Yes, and I have already sent you two emails without getting an answer. That is not satisfactory."
    ],
    [
     "A",
     "Det må du meget undskylde. Vi kan sende en mand på torsdag.",
     "I'm very sorry about that. We can send a man on Thursday."
    ],
    [
     "B",
     "Tak, men jeg vil gerne anmode om en ny maskine, hvis han ikke kan reparere den.",
     "Thank you, but I would like to request a new machine if he can't repair it."
    ],
    [
     "A",
     "Det er i orden. Jeg sender dig en mail, så du har det på skrift.",
     "That's fine. I'll send you an email so that you have it in writing."
    ]
   ],
   "qs": [
    {
     "q": "What is wrong with the washing machine?",
     "a": [
      "it is defective",
      "it's defective",
      "defective",
      "it does not work",
      "it is broken"
     ]
    },
    {
     "q": "What is B dissatisfied with besides the machine?",
     "a": [
      "two emails were not answered",
      "no answer to two emails",
      "they didn't answer the emails",
      "unanswered emails"
     ]
    },
    {
     "q": "What does B request if it can't be repaired?",
     "a": [
      "a new machine",
      "a new washing machine",
      "a replacement"
     ]
    }
   ]
  },
  "text": {
   "title": "Svar fra firmaet",
   "kind": "Letter",
   "paras": [
    [
     "Kære Sofie Holm. Tak for din henvendelse vedrørende den sofa, du har bestilt hos os. Vi beklager, at den endnu ikke er leveret.",
     "Dear Sofie Holm, Thank you for your message regarding the sofa you ordered from us. We are sorry that it has not been delivered yet."
    ],
    [
     "Forsinkelsen skyldes problemer på fabrikken. Vi forventer at levere sofaen senest den 1. marts. Hvis fristen ikke overholdes, kan du få hele beløbet tilbage.",
     "The delay is due to problems at the factory. We expect to deliver the sofa by 1 March at the latest. If the deadline is not met, you can have the full amount back."
    ],
    [
     "Vi vil gerne tilbyde dig to stole som erstatning for ventetiden. Giv os venligst besked, om du ønsker at tage imod tilbuddet. Med venlig hilsen Lars Madsen, kundeservice",
     "We would like to offer you two chairs as compensation for the wait. Please let us know whether you wish to accept the offer. Kind regards, Lars Madsen, customer service"
    ]
   ],
   "qs": [
    {
     "q": "What caused the delay?",
     "a": [
      "problems at the factory",
      "factory problems"
     ]
    },
    {
     "q": "What happens if the deadline is not met?",
     "a": [
      "she gets her money back",
      "she can have the full amount back",
      "a full refund",
      "she gets a refund"
     ]
    },
    {
     "q": "What does the company offer for the wait?",
     "a": [
      "two chairs",
      "2 chairs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You ordered a washing machine online. It came three weeks late and it does not work, and the company has not answered your first email. Write a formal letter of complaint (150–200 words): give the facts in order, say what is wrong, state exactly what you want and by when, and say what you will do if nothing happens.",
   "sub": "A subject line, dated facts, a precise defect, a clear demand with a deadline, a measured consequence, formal vocabulary and a correct closing. The tone stays polite throughout.",
   "use": [
    "vedrørende",
    "defekt",
    "snarest muligt"
   ],
   "model": [
    "Vedrørende defekt vaskemaskine. Til kundeservice. Den 2. marts bestilte jeg en vaskemaskine på jeres hjemmeside. Den skulle have været leveret den 9. marts, men jeg modtog den først den 30. marts, altså tre uger for sent. Desværre er maskinen også defekt. Den tager vand ind, men den stopper efter få minutter, og døren kan ikke åbnes igen. Jeg skrev til jer den 1. april og sendte både kvitteringen og billeder af maskinen, men jeg har endnu ikke fået svar. Det finder jeg ikke tilfredsstillende. Jeg anmoder derfor om, at I enten leverer en ny maskine eller betaler hele beløbet tilbage. Jeg forventer, at det sker senest den 20. april, og at I henter den defekte maskine uden omkostninger for mig. Hvis jeg ikke har hørt fra jer inden da, vil jeg klage til Forbrugerklagenævnet. Jeg håber dog, at vi kan løse sagen uden hjælp fra andre, og jeg beder jer bekræfte snarest muligt, at I har modtaget dette brev. Med venlig hilsen Anna Holm",
    "It lets dated facts carry the criticism, makes one clear demand with two options and a deadline, names a realistic next step (the Danish consumer complaints board), and leaves the door open for an agreement."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Det er jeg stolt af: cohesion and reference",
  "goal": "Tie sentences and paragraphs together with det, hvilket, den ene … den anden and similar links, without repeating yourself.",
  "can": [
   "Replace a whole idea with a fronted det: … og det er jeg stolt af",
   "Comment on a whole clause with hvilket",
   "Pick out members of a group with den ene … den anden, hvoraf and sidstnævnte"
  ],
  "words": [
   [
    "hvoraf",
    "of which, of whom",
    "adv"
   ],
   [
    "sidstnævnte",
    "the latter",
    "adj"
   ],
   [
    "den ene",
    "(the) one (of two)",
    "phrase"
   ],
   [
    "den anden",
    "the other (of two); the second",
    "phrase"
   ],
   [
    "det modsatte",
    "the opposite",
    "phrase"
   ],
   [
    "det samme",
    "the same",
    "phrase"
   ],
   [
    "begge dele",
    "both (things)",
    "phrase"
   ],
   [
    "den slags",
    "that kind of",
    "phrase"
   ],
   [
    "sådanne",
    "such (plural)",
    "adj"
   ],
   [
    "herefter",
    "after this, from now on",
    "adv"
   ],
   [
    "tværtimod",
    "on the contrary",
    "adv"
   ],
   [
    "stolt af",
    "proud of",
    "phrase"
   ],
   [
    "overbevist",
    "convinced",
    "adj"
   ],
   [
    "bryde sig om",
    "to care for, to like",
    "phrase"
   ],
   [
    "en reaktion",
    "a reaction",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cohesion: fronted det, hvilket, den ene … den anden",
   "summary": "Det can stand for a whole statement and come first: Jeg bor i Belarus, og det er jeg stolt af (I live in Belarus and I am proud of it).",
   "body": [
    "Danish links sentences by moving what is already known to the front. **Det** picks up the previous statement, the verb follows, then the subject: **Jeg bor i Belarus, og det er jeg stolt af.** The preposition **af** stays behind at the end. A version without fronting, *og jeg er stolt af det*, is correct but links less closely.",
    "The same **det** replaces a verb phrase. An ordinary verb is picked up by **gør**: **De fleste bryder sig ikke om søndage, men det gør jeg.** **Have**, **være** and modal verbs are repeated instead: **“Jeg har lyst til at spille kort.” “Det har jeg også.”**",
    "**Hvilket** refers back to a whole clause and comments on it, like English *which*: **I går samlede vi næsten et halvt kilo glasskår på stranden indenfor en time, hvilket var ny rekord.** Here **som** would be wrong, because **som** points to a noun.",
    "To divide a group, use **den ene … den anden**: **Jeg har to sønner, den ene er i Tokyo, den anden i Nagoya.** In writing, **hvoraf** does it in one clause: **Spækhuggeren dræbte tre mennesker, hvoraf to var dens trænere.** **Sidstnævnte** points to the last of the things mentioned and saves you from repeating a long name.",
    "Contrast can be packed into a noun phrase: **De siger at han er skyldig, men jeg er overbevist om det modsatte.** **Tværtimod** does the same as a single adverb after a negative statement: **Desværre ikke; tværtimod.**"
   ],
   "ex": [
    [
     "Jeg bor i Belarus, og det er jeg stolt af.",
     "I live in Belarus and I take pride in this fact."
    ],
    [
     "De fleste bryder sig ikke om søndage, men det gør jeg.",
     "People don't tend to like Sundays, but I do."
    ],
    [
     "I går samlede vi næsten et halvt kilo glasskår på stranden indenfor en time, hvilket var ny rekord.",
     "Yesterday we collected nearly half a kilo of pieces of broken glass on the beach within an hour, which was a record result."
    ],
    [
     "Jeg har to sønner, den ene er i Tokyo, den anden i Nagoya.",
     "I have two sons, one in Tokyo and the other in Nagoya."
    ],
    [
     "Spækhuggeren dræbte tre mennesker, hvoraf to var dens trænere.",
     "The killer whale killed three people, two of whom were its trainers."
    ],
    [
     "De siger at han er skyldig, men jeg er overbevist om det modsatte.",
     "They say he is guilty, but I believe the contrary."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I live in Belarus, and I am proud of it. Front det in the second half.",
     [
      "Jeg bor i Belarus, og det er jeg stolt af."
     ]
    ],
    [
     "Someone says: Jeg har lyst til at spille kort. Answer: So do I.",
     [
      "Det har jeg også."
     ]
    ],
    [
     "Say in Danish: Most people don't like Sundays, but I do. Use bryder sig om and front det.",
     [
      "De fleste bryder sig ikke om søndage, men det gør jeg."
     ]
    ],
    [
     "Say in Danish: I have two sons, one is in Tokyo, the other in Nagoya.",
     [
      "Jeg har to sønner, den ene er i Tokyo, den anden i Nagoya."
     ]
    ],
    [
     "Say in Danish: Tom's reaction was the opposite of what Mary had expected.",
     [
      "Toms reaktion var det modsatte af hvad Mary havde forventet."
     ]
    ],
    [
     "Complete with one word (which, about the whole clause): Vi samlede et halvt kilo glasskår, ___ var ny rekord.",
     [
      "hvilket"
     ]
    ]
   ],
   "mistake": [
    "De fleste bryder sig ikke om søndage, men det er jeg.",
    "De fleste bryder sig ikke om søndage, men det gør jeg.",
    "Bryde sig om is an ordinary verb, so it is picked up by gør, not er."
   ]
  },
  "dialogue": {
   "title": "To søstre, to meninger",
   "lines": [
    [
     "A",
     "Jeg elsker at bo på landet.",
     "I love living in the country."
    ],
    [
     "B",
     "Det gør jeg ikke. Jeg har brug for en by med liv.",
     "I don't. I need a town with some life in it."
    ],
    [
     "A",
     "Men du har aldrig boet på landet!",
     "But you've never lived in the country!"
    ],
    [
     "B",
     "Jo, det har jeg da. Vi boede der, til jeg var fire, hvilket var nok for mig.",
     "Yes, I certainly have. We lived there until I was four, which was enough for me."
    ],
    [
     "A",
     "Mor siger, at vi er lige glade for byen og landet.",
     "Mum says we are equally fond of the town and the country."
    ],
    [
     "B",
     "Tværtimod! Den ene af os vil have ro, og den anden vil have kaffe på hvert hjørne.",
     "On the contrary! One of us wants peace and quiet, and the other wants coffee on every corner."
    ],
    [
     "A",
     "Kan man ikke få begge dele?",
     "Can't you have both?"
    ],
    [
     "B",
     "Det kan man. Det hedder en weekend hos dig.",
     "You can. It's called a weekend at your place."
    ]
   ],
   "qs": [
    {
     "q": "How old was B when they moved from the country?",
     "a": [
      "four",
      "4",
      "four years old"
     ]
    },
    {
     "q": "What does the sister who prefers the town want on every corner?",
     "a": [
      "coffee"
     ]
    },
    {
     "q": "How can B have both town and country?",
     "a": [
      "by spending a weekend at her sister's",
      "a weekend at A's place",
      "a weekend at her sister's",
      "weekends with her sister",
      "a weekend with her sister"
     ]
    }
   ]
  },
  "text": {
   "title": "To byer, én vej",
   "kind": "Article",
   "paras": [
    [
     "Der ligger to små byer ved floden. Den ene er gammel og kendt for sin kirke, den anden er ny og kendt for sin fabrik. I sidstnævnte bor der flest unge, hvilket man tydeligt kan høre om aftenen.",
     "There are two small towns by the river. One is old and known for its church, the other is new and known for its factory. Most of the young people live in the latter, which you can clearly hear in the evening."
    ],
    [
     "Sidste år foreslog regeringen at bygge en ny vej mellem byerne. Den slags planer plejer at skabe problemer, og det gjorde denne også. Der blev holdt fem møder, hvoraf to varede til efter midnat.",
     "Last year the government proposed building a new road between the towns. Plans of that kind usually create problems, and so did this one. Five meetings were held, two of which lasted until after midnight."
    ],
    [
     "Mange troede, at vejen ville gøre de to byer til fjender. Det modsatte skete. Herefter holdt de en fælles fest, og det er de stadig stolte af.",
     "Many believed that the road would turn the two towns into enemies. The opposite happened. After this they held a joint party, and they are still proud of it."
    ]
   ],
   "qs": [
    {
     "q": "In which town do most of the young people live?",
     "a": [
      "the new one",
      "the new town",
      "the town with the factory",
      "the factory town"
     ]
    },
    {
     "q": "How many of the five meetings lasted until after midnight?",
     "a": [
      "two",
      "2"
     ]
    },
    {
     "q": "What are the two towns still proud of?",
     "a": [
      "the joint party",
      "a joint party",
      "their party",
      "the party"
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Uanset hvad der sker: complex sentences",
  "goal": "Build long, controlled sentences with uanset, uden at, i stedet for at, så vidt and hverken … eller.",
  "can": [
   "Open a sentence with uanset + question word and keep the word order under control",
   "Choose between uden at + infinitive and uden at + clause",
   "Limit a claim with så vidt jeg ved and compare ideas with snarere end"
  ],
  "words": [
   [
    "uanset",
    "regardless of, no matter",
    "prep"
   ],
   [
    "uden at",
    "without (doing)",
    "conj"
   ],
   [
    "i stedet for",
    "instead of",
    "phrase"
   ],
   [
    "så vidt jeg ved",
    "as far as I know",
    "phrase"
   ],
   [
    "hverken",
    "neither (hverken … eller: neither … nor)",
    "conj"
   ],
   [
    "snarere",
    "rather",
    "adv"
   ],
   [
    "hvorvidt",
    "whether (formal)",
    "conj"
   ],
   [
    "selv om",
    "even if; even though",
    "conj"
   ],
   [
    "skønt",
    "although (literary as a conjunction); lovely",
    "conj"
   ],
   [
    "omkostningerne",
    "the costs",
    "n"
   ],
   [
    "en kontrakt",
    "a contract",
    "n"
   ],
   [
    "gennemføre",
    "to carry out, to complete",
    "v"
   ],
   [
    "en holdning",
    "an attitude, a position",
    "n"
   ],
   [
    "en følelse",
    "a feeling, an emotion",
    "n"
   ],
   [
    "ændre mening",
    "to change one's mind",
    "phrase"
   ],
   [
    "basere",
    "to base",
    "v"
   ]
  ],
  "grammar": {
   "title": "Complex subordination: uanset, uden at, så vidt, hverken … eller",
   "summary": "Uanset + question word means no matter: Jeg kommer ikke til at ændre mening, uanset hvad der sker (I shall not change my mind, no matter what happens).",
   "body": [
    "**Uanset** takes a noun, **Hun vil gennemføre sine planer uanset omkostningerne**, or a question-word clause: **Jeg kommer ikke til at ændre mening, uanset hvad der sker.** When the question word is itself the subject of its clause, add **der**: **hvad der sker**, not hvad sker.",
    "A subordinate clause in first place normally makes the main verb come next: **Uanset hvor du er, vil vi give dig et rart arbejdsmiljø.** You can also take up the thread with **så**: **Uanset, hvor meget hun spiser, så tager hun aldrig på i vægt.**",
    "**Uden at** has two patterns. If the subject is the same, use the infinitive: **Tom vasker sit hår uden at bruge shampoo.** If the subject is different, use a full clause: **Der går ikke en dag, uden at jeg tænker på dig.** **I stedet for at** + infinitive works like the first pattern: **I stedet for at vente på en kontrakt, kan vi klare det over telefonen.**",
    "**Så vidt jeg ved** limits your responsibility for a claim, and it also counts as first place: **Så vidt jeg ved, er romanen ikke oversat til japansk.**",
    "**Hverken … eller** is already negative, so there is no **ikke**: **Han kan hverken læse eller skrive.** **Snarere end** weighs two ideas against each other: **De fleste mennesker baserer deres politiske holdninger på følelser snarere end beviser.** In formal texts **hvorvidt** replaces **om** (*whether*)."
   ],
   "ex": [
    [
     "Jeg kommer ikke til at ændre mening, uanset hvad der sker.",
     "I shall not change my mind, no matter what happens."
    ],
    [
     "Uanset hvor du er, vil vi give dig et rart arbejdsmiljø.",
     "Wherever you are, we'll provide a comfortable work environment."
    ],
    [
     "Der går ikke en dag, uden at jeg tænker på dig.",
     "There isn't a day that goes by that I don't think of you."
    ],
    [
     "I stedet for at vente på en kontrakt, kan vi klare det over telefonen.",
     "Instead of waiting for a contract, we can handle it over the phone."
    ],
    [
     "Så vidt jeg ved, er romanen ikke oversat til japansk.",
     "As far as I know, the novel is not translated into Japanese."
    ],
    [
     "De fleste mennesker baserer deres politiske holdninger på følelser snarere end beviser.",
     "Most people base their political positions on feelings rather than evidence."
    ]
   ],
   "drills": [
    [
     "Say in Danish: I shall not change my mind, no matter what happens. Begin with Jeg kommer ikke til at.",
     [
      "Jeg kommer ikke til at ændre mening, uanset hvad der sker."
     ]
    ],
    [
     "Say in Danish: He can neither read nor write.",
     [
      "Han kan hverken læse eller skrive."
     ]
    ],
    [
     "Say in Danish: As far as I know, he was born in Italy. Use blev født.",
     [
      "Så vidt jeg ved, blev han født i Italien."
     ]
    ],
    [
     "Say in Danish: She will carry out her plans, regardless of the costs. Use vil gennemføre.",
     [
      "Hun vil gennemføre sine planer uanset omkostningerne.",
      "Uanset omkostningerne vil hun gennemføre sine planer."
     ]
    ],
    [
     "Say in Danish: Let's play cards instead of watching television. Use fjernsyn.",
     [
      "Lad os spille kort i stedet for at se fjernsyn."
     ]
    ],
    [
     "Say in Danish (to one person): There isn't a day that goes by without my thinking of you. Begin with Der går.",
     [
      "Der går ikke en dag, uden at jeg tænker på dig."
     ]
    ]
   ],
   "mistake": [
    "Han kan ikke hverken læse eller skrive.",
    "Han kan hverken læse eller skrive.",
    "Hverken … eller is negative in itself, so ikke must go."
   ]
  },
  "dialogue": {
   "title": "Skal vi skrive under?",
   "lines": [
    [
     "A",
     "Spørgsmålet er, hvorvidt vi skal skrive under i dag.",
     "The question is whether we should sign today."
    ],
    [
     "B",
     "Så vidt jeg ved, har ingen af os læst hele kontrakten.",
     "As far as I know, none of us has read the whole contract."
    ],
    [
     "A",
     "Det er rigtigt. Men vi kan ikke blive ved med at vente uden at miste kunden.",
     "That's true. But we can't go on waiting without losing the customer."
    ],
    [
     "B",
     "Uanset hvor travlt vi har, skriver jeg ikke under på noget, jeg ikke forstår.",
     "No matter how busy we are, I'm not signing anything I don't understand."
    ],
    [
     "A",
     "Du har hverken tillid til dem eller til mig!",
     "You trust neither them nor me!"
    ],
    [
     "B",
     "Det er snarere et spørgsmål om ansvar end om tillid.",
     "It's a question of responsibility rather than trust."
    ],
    [
     "A",
     "Godt. I stedet for at diskutere kan vi læse den sammen nu.",
     "Fine. Instead of arguing we can read it together now."
    ]
   ],
   "qs": [
    {
     "q": "What has nobody done, as far as B knows?",
     "a": [
      "read the whole contract",
      "read the contract",
      "read all of the contract"
     ]
    },
    {
     "q": "What does A fear will happen if they wait?",
     "a": [
      "they will lose the customer",
      "losing the customer",
      "lose the customer"
     ]
    },
    {
     "q": "According to B, what is it a question of?",
     "a": [
      "responsibility",
      "responsibility rather than trust"
     ]
    }
   ]
  },
  "text": {
   "title": "Skal alle kunne svømme?",
   "kind": "Opinion",
   "paras": [
    [
     "Der er vand overalt i Danmark, og uanset hvor man bor, er der aldrig langt til havet. Alligevel er der børn, som forlader skolen uden at kunne svømme.",
     "There is water everywhere in Denmark, and no matter where you live, it is never far to the sea. Even so, there are children who leave school without being able to swim."
    ],
    [
     "Nogle mener, at det er forældrenes ansvar snarere end skolens. Det lyder rimeligt, men mange forældre har hverken tid eller penge til det, og nogle kan ikke selv svømme.",
     "Some think that it is the parents' responsibility rather than the school's. That sounds reasonable, but many parents have neither the time nor the money for it, and some cannot swim themselves."
    ],
    [
     "I stedet for at diskutere, hvorvidt skolen har råd, burde vi spørge, hvad det koster at lade være. Selv om det bliver dyrt, er et barns liv mere værd.",
     "Instead of discussing whether the school can afford it, we ought to ask what it costs not to do it. Even if it turns out to be expensive, a child's life is worth more."
    ]
   ],
   "qs": [
    {
     "q": "What can some children not do when they leave school?",
     "a": [
      "swim"
     ]
    },
    {
     "q": "What do many parents lack?",
     "a": [
      "time and money",
      "time or money",
      "both time and money"
     ]
    },
    {
     "q": "What does the writer think we should ask?",
     "a": [
      "what it costs not to do it",
      "what it costs not to teach them",
      "the cost of not doing it"
     ]
    }
   ]
  }
 }
]);
