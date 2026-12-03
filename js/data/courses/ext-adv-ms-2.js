import { advBlock } from './_adv.js';

// Malay B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MS_2 = advBlock('ms', 35, [
 {
  "level": "A2",
  "title": "Awak or anda: informal and polite you",
  "goal": "Choose between awak and anda, and use a title such as encik or tuan, when you ask someone where they live and what they are doing.",
  "can": [
   "Ask Awak tinggal di mana? to a friend and Anda tinggal di mana? politely",
   "Ask Awak buat apa? and Apa yang anda lakukan?",
   "Use a title instead of you: Encik mahu minum apa?"
  ],
  "words": [
   [
    "awak",
    "you (informal)",
    "pron"
   ],
   [
    "anda",
    "you (polite)",
    "pron"
   ],
   [
    "kamu",
    "you (informal)",
    "pron"
   ],
   [
    "encik",
    "sir, Mr",
    "n"
   ],
   [
    "tuan",
    "sir",
    "n"
   ],
   [
    "tinggal",
    "to live, to stay",
    "v"
   ],
   [
    "lakukan",
    "to do",
    "v"
   ],
   [
    "buat",
    "to do, to make",
    "v"
   ],
   [
    "minum",
    "to drink",
    "v"
   ],
   [
    "menunggu",
    "to wait",
    "v"
   ],
   [
    "duduk",
    "to sit",
    "v"
   ],
   [
    "bersama",
    "together with",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Awak and anda: informal and polite you",
   "summary": "Malay changes only the pronoun, not the verb: Awak tinggal di mana? to a friend, Anda tinggal di mana? politely.",
   "body": [
    "Malay verbs do not change for who you address. Only the word for you changes. To a friend you use **awak** (or **kamu**): **Awak tinggal di mana?** (Where do you live?). To someone you address politely you use **anda**: **Anda tinggal di mana?** (Where do you live?). The verb tinggal is the same in both.",
    "The same switch works in other questions. **Awak buat apa?** and **Apa yang anda lakukan?** both mean What are you doing? In statements the pair is **Awak mesti datang bersama saya.** (You've got to come with me.) and **Anda mesti buat itu sekarang.** (You've got to do it now.).",
    "With a stranger or a customer, Malay often leaves out the pronoun and uses a title: **Encik mahu minum apa?** (What would you like to drink, sir?) and **Tuan nak pergi mana?** (Where do you want to go, sir?). The title stands where awak or anda would stand.",
    "The first unit of this course teaches encik, puan and awak. Keep one choice through the whole exchange: anda or a title with a stranger, awak or kamu with a friend."
   ],
   "ex": [
    [
     "Awak tinggal di mana?",
     "Where do you live?"
    ],
    [
     "Anda tinggal di mana?",
     "Where do you live? (polite)"
    ],
    [
     "Awak buat apa?",
     "What are you doing?"
    ],
    [
     "Apa yang anda lakukan?",
     "What are you doing? (polite)"
    ],
    [
     "Awak mesti datang bersama saya.",
     "You've got to come with me."
    ],
    [
     "Anda mesti buat itu sekarang.",
     "You've got to do it now. (polite)"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Where do you live?",
     [
      "Awak tinggal di mana?"
     ]
    ],
    [
     "Ask someone politely with anda: Where do you live?",
     [
      "Anda tinggal di mana?"
     ]
    ],
    [
     "Ask a friend: What are you doing?",
     [
      "Awak buat apa?"
     ]
    ],
    [
     "Ask someone politely with anda: What are you doing?",
     [
      "Apa yang anda lakukan?"
     ]
    ],
    [
     "Tell a friend: You've got to come with me.",
     [
      "Awak mesti datang bersama saya."
     ]
    ],
    [
     "Tell someone politely with anda: You've got to do it now.",
     [
      "Anda mesti buat itu sekarang."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Di kafe",
   "lines": [
    [
     "A",
     "Encik mahu minum apa?",
     "What would you like to drink, sir?"
    ],
    [
     "B",
     "Kopi, terima kasih.",
     "Coffee, thank you."
    ],
    [
     "A",
     "Anda tinggal di mana?",
     "Where do you live?"
    ],
    [
     "B",
     "Saya tinggal di sini.",
     "I live here."
    ],
    [
     "A",
     "Apa yang anda lakukan?",
     "What are you doing?"
    ],
    [
     "B",
     "Saya sedang menunggu bas.",
     "I am waiting for the bus."
    ],
    [
     "A",
     "Sila duduk.",
     "Please sit down."
    ],
    [
     "B",
     "Terima kasih.",
     "Thank you."
    ]
   ],
   "qs": [
    {
     "q": "What is B waiting for?",
     "a": [
      "The bus",
      "For the bus"
     ]
    },
    {
     "q": "Does A use awak or anda?",
     "a": [
      "Anda",
      "The polite form"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are registering a customer you do not know at a counter. Ask politely where they live.",
    "criteria": [
     "Uses anda, not awak",
     "Keeps the verb tinggal"
    ],
    "model": [
     "Anda tinggal di mana?",
     "Where do you live?"
    ],
    "evidence": [
     "Anda tinggal di mana?",
     "Where do you live? (polite)"
    ]
   },
   {
    "prompt": "You are chatting with your close friend on the phone. Ask your friend where they live.",
    "criteria": [
     "Uses awak, not anda",
     "Keeps the verb tinggal"
    ],
    "model": [
     "Awak tinggal di mana?",
     "Where do you live?"
    ],
    "evidence": [
     "Awak tinggal di mana?",
     "Where do you live?"
    ]
   },
   {
    "prompt": "A man you do not know sits at your cafe table. Ask him what he would like to drink, using a title.",
    "criteria": [
     "Uses the title encik instead of a pronoun",
     "Uses mahu and minum apa"
    ],
    "model": [
     "Encik mahu minum apa?",
     "What would you like to drink, sir?"
    ],
    "evidence": [
     "Encik mahu minum apa?",
     "What would you like to drink, sir?"
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Informal and polite wording: tak, nak, dah and tidak, mahu, telah",
  "goal": "Match the wording of a sentence to the person you address, noticing the short forms tak, nak and dah beside awak and the full forms tidak, mahu and telah beside anda.",
  "can": [
   "Say Kamu tak perlu cakap apa-apa to a friend and Anda tidak perlu lagi berbuat sedemikian politely",
   "Ask Awak dah berhenti merokok, kan? and Anda telah hilang berat badan?",
   "Ask Awak nak buat dengan saya tak? and Anda mahu kopi?"
  ],
  "words": [
   [
    "tak",
    "not (short form)",
    "particle"
   ],
   [
    "nak",
    "to want (short form)",
    "v"
   ],
   [
    "dah",
    "already (short form)",
    "adv"
   ],
   [
    "merokok",
    "to smoke",
    "v"
   ],
   [
    "berhenti",
    "to stop",
    "v"
   ],
   [
    "perlu",
    "necessary, need to",
    "v"
   ],
   [
    "sedemikian",
    "like that",
    "adv"
   ],
   [
    "berat",
    "weight, heavy",
    "n"
   ],
   [
    "kopi",
    "coffee",
    "n"
   ]
  ],
  "grammar": {
   "title": "Informal and polite wording",
   "summary": "Short forms tak, nak, dah appear beside awak and kamu, full forms tidak, mahu, telah beside anda: Kamu tak perlu cakap apa-apa against Anda tidak perlu lagi berbuat sedemikian.",
   "body": [
    "Besides the pronoun, the small words in a sentence also change. Compare **Kamu tak perlu cakap apa-apa.** (You don't need to say anything.) with **Anda tidak perlu lagi berbuat sedemikian.** (You do not need to do that anymore.). The first uses the short **tak** and the second the full **tidak**.",
    "The same pattern appears with already: **Awak dah berhenti merokok, kan?** (You've quit smoking, right?) uses **dah**, and **Anda telah hilang berat badan?** (Have you lost weight?) uses **telah**. With want it appears as **Awak nak buat dengan saya tak?** (Do you want to do it with me?) against **Anda mahu kopi?** (Would you like some coffee?).",
    "The tag at the end of a question changes too. **Awak tak takut, kan?** (You're not scared, are you?) uses **kan**, while **Anda ada sebuah kereta, bukan?** (You've got a car, right?) uses **bukan**.",
    "This is a tendency and not a strict rule. The full forms can also follow awak, as in **Awak tidak memiliki ramai kawan, kan?** (You don't have very many friends, do you?). So choose the pronoun first, then keep the other small words in the same style through the whole exchange."
   ],
   "ex": [
    [
     "Kamu tak perlu cakap apa-apa.",
     "You don't need to say anything."
    ],
    [
     "Anda tidak perlu lagi berbuat sedemikian.",
     "You do not need to do that anymore. (polite)"
    ],
    [
     "Awak dah berhenti merokok, kan?",
     "You've quit smoking, right?"
    ],
    [
     "Anda telah hilang berat badan?",
     "Have you lost weight? (polite)"
    ],
    [
     "Awak nak buat dengan saya tak?",
     "Do you want to do it with me?"
    ],
    [
     "Anda mahu kopi?",
     "Would you like some coffee? (polite)"
    ]
   ],
   "drills": [
    [
     "Tell a friend: You don't need to say anything.",
     [
      "Kamu tak perlu cakap apa-apa."
     ]
    ],
    [
     "Tell someone politely with anda: You do not need to do that anymore.",
     [
      "Anda tidak perlu lagi berbuat sedemikian."
     ]
    ],
    [
     "Ask a friend: You've quit smoking, right?",
     [
      "Awak dah berhenti merokok, kan?"
     ]
    ],
    [
     "Ask someone politely with anda: Have you lost weight?",
     [
      "Anda telah hilang berat badan?"
     ]
    ],
    [
     "Ask a friend: Do you want to do it with me?",
     [
      "Awak nak buat dengan saya tak?"
     ]
    ],
    [
     "Ask someone politely with anda: Would you like some coffee?",
     [
      "Anda mahu kopi?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Dua kawan",
   "lines": [
    [
     "A",
     "Awak dah berhenti merokok, kan?",
     "You've quit smoking, right?"
    ],
    [
     "B",
     "Ya, saya dah berhenti.",
     "Yes, I've stopped."
    ],
    [
     "A",
     "Awak tak takut, kan?",
     "You're not scared, are you?"
    ],
    [
     "B",
     "Saya tak takut.",
     "I'm not scared."
    ],
    [
     "A",
     "Awak nak buat dengan saya tak?",
     "Do you want to do it with me?"
    ],
    [
     "B",
     "Ya, boleh.",
     "Yes, all right."
    ]
   ],
   "qs": [
    {
     "q": "Has B stopped smoking?",
     "a": [
      "Yes",
      "Yes, B has stopped"
     ]
    },
    {
     "q": "Is B scared?",
     "a": [
      "No",
      "No, B is not scared"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking to a customer you do not know. Ask politely whether they would like some coffee.",
    "criteria": [
     "Uses anda",
     "Uses the full form mahu, not nak"
    ],
    "model": [
     "Anda mahu kopi?",
     "Would you like some coffee?"
    ],
    "evidence": [
     "Anda mahu kopi?",
     "Would you like some coffee? (polite)"
    ]
   },
   {
    "prompt": "Your friend is worried about speaking in a meeting. Tell your friend, using kamu, that there is no need to say anything.",
    "criteria": [
     "Uses kamu",
     "Uses the short form tak"
    ],
    "model": [
     "Kamu tak perlu cakap apa-apa.",
     "You don't need to say anything."
    ],
    "evidence": [
     "Kamu tak perlu cakap apa-apa.",
     "You don't need to say anything."
    ]
   },
   {
    "prompt": "You write politely to a client you address as anda. Tell the client that they no longer need to do that.",
    "criteria": [
     "Uses anda",
     "Uses the full form tidak"
    ],
    "model": [
     "Anda tidak perlu lagi berbuat sedemikian.",
     "You do not need to do that anymore."
    ],
    "evidence": [
     "Anda tidak perlu lagi berbuat sedemikian.",
     "You do not need to do that anymore. (polite)"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register in requests: sila, boleh anda and titles",
  "goal": "Make polite requests with sila, boleh awak, boleh anda and a title, and choose the right one for who you ask.",
  "can": [
   "Ask a friend Bolehkah awak tolong saya?",
   "Ask politely Bolehkah anda menterjemahkan sedikit ayat untuk saya?",
   "Say Sila tunjukkan tiket anda and Tuan nak pergi mana?"
  ],
  "words": [
   [
    "boleh",
    "can, may",
    "v"
   ],
   [
    "tunjukkan",
    "to show",
    "v"
   ],
   [
    "menterjemahkan",
    "to translate",
    "v"
   ],
   [
    "maaf",
    "sorry",
    "phrase"
   ],
   [
    "ulang",
    "to repeat",
    "v"
   ],
   [
    "sedikit",
    "a few",
    "adv"
   ],
   [
    "ayat",
    "sentence",
    "n"
   ],
   [
    "hantar",
    "to send",
    "v"
   ],
   [
    "surat",
    "letter",
    "n"
   ],
   [
    "tolong saya",
    "help me",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Register in requests",
   "summary": "A friend is asked with awak and a polite request uses anda or a title: Bolehkah awak tolong saya? against Sila tunjukkan tiket anda.",
   "body": [
    "Requests that start with **Bolehkah** or **Boleh** take the pronoun for the person you ask: **Bolehkah awak tolong saya?** (Can you give me a hand with that?) to a friend, and **Bolehkah anda menterjemahkan sedikit ayat untuk saya?** (Could you translate some sentences for me?) politely.",
    "A polite instruction starts with **sila**: **Sila tunjukkan tiket anda.** (Please show your ticket.) and **Sila duduk.** (Please sit down.). With a stranger the pronoun that follows is anda, and sila makes the request polite without extra words.",
    "A title can replace the pronoun: **Encik mahu minum apa?** (What would you like to drink, sir?) and **Tuan nak pergi mana?** (Where do you want to go, sir?). The title is the polite way to address a man you do not know.",
    "To soften a request, start with **Maaf**: **Maaf, boleh awak ulang?** (Sorry, could you repeat that, please?). Keep the pronoun consistent: awak for a friend, anda or a title for a stranger."
   ],
   "ex": [
    [
     "Bolehkah awak tolong saya?",
     "Can you give me a hand with that?"
    ],
    [
     "Bolehkah anda menterjemahkan sedikit ayat untuk saya?",
     "Could you translate some sentences for me? (polite)"
    ],
    [
     "Sila tunjukkan tiket anda.",
     "Please show your ticket."
    ],
    [
     "Encik mahu minum apa?",
     "What would you like to drink, sir?"
    ],
    [
     "Tuan nak pergi mana?",
     "Where do you want to go, sir?"
    ],
    [
     "Maaf, boleh awak ulang?",
     "Sorry, could you repeat that, please?"
    ]
   ],
   "drills": [
    [
     "Ask a friend: Can you give me a hand with that?",
     [
      "Bolehkah awak tolong saya?"
     ]
    ],
    [
     "Ask someone politely with anda: Could you translate some sentences for me?",
     [
      "Bolehkah anda menterjemahkan sedikit ayat untuk saya?"
     ]
    ],
    [
     "Tell a passenger politely: Please show your ticket.",
     [
      "Sila tunjukkan tiket anda."
     ]
    ],
    [
     "Ask a man politely, using encik: What would you like to drink?",
     [
      "Encik mahu minum apa?"
     ]
    ],
    [
     "Ask a man politely, using tuan: Where do you want to go?",
     [
      "Tuan nak pergi mana?"
     ]
    ],
    [
     "Say sorry and ask a friend to repeat it.",
     [
      "Maaf, boleh awak ulang?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Di stesen bas",
   "lines": [
    [
     "A",
     "Tuan nak pergi mana?",
     "Where do you want to go, sir?"
    ],
    [
     "B",
     "Saya mahu pergi ke Boston.",
     "I want to go to Boston."
    ],
    [
     "A",
     "Sila tunjukkan tiket anda.",
     "Please show your ticket."
    ],
    [
     "B",
     "Maaf, boleh anda ulang?",
     "Sorry, could you repeat that?"
    ],
    [
     "A",
     "Sila tunjukkan tiket anda.",
     "Please show your ticket."
    ],
    [
     "B",
     "Ini tiket saya.",
     "Here is my ticket."
    ]
   ],
   "qs": [
    {
     "q": "Where does B want to go?",
     "a": [
      "Boston",
      "To Boston"
     ]
    },
    {
     "q": "What does A ask B to show?",
     "a": [
      "The ticket",
      "His ticket"
     ]
    }
   ]
  },
  "text": {
   "title": "Di kaunter",
   "kind": "Story",
   "paras": [
    [
     "Sila tunjukkan tiket anda. Tuan nak pergi mana?",
     "Please show your ticket. Where do you want to go, sir?"
    ],
    [
     "Bolehkah anda menterjemahkan sedikit ayat untuk saya? Sila duduk.",
     "Could you translate some sentences for me? Please sit down."
    ],
    [
     "Encik mahu minum apa? Terima kasih untuk kopi ini.",
     "What would you like to drink, sir? Thank you for the coffee."
    ]
   ],
   "qs": [
    {
     "q": "What title does the story use for a man?",
     "a": [
      "Tuan and encik",
      "Sir"
     ]
    },
    {
     "q": "What does the speaker ask politely to be translated?",
     "a": [
      "Some sentences",
      "A few sentences"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "Your friend is carrying boxes and you want to ask for help with something. Ask your friend, using awak, whether they can give you a hand.",
    "criteria": [
     "Uses awak",
     "Uses bolehkah and tolong saya"
    ],
    "model": [
     "Bolehkah awak tolong saya?",
     "Can you give me a hand with that?"
    ],
    "evidence": [
     "Bolehkah awak tolong saya?",
     "Can you give me a hand with that?"
    ]
   },
   {
    "prompt": "You are an inspector on a bus. Politely ask a passenger you do not know to show the ticket.",
    "criteria": [
     "Starts with sila",
     "Uses anda"
    ],
    "model": [
     "Sila tunjukkan tiket anda.",
     "Please show your ticket."
    ],
    "evidence": [
     "Sila tunjukkan tiket anda.",
     "Please show your ticket."
    ]
   },
   {
    "prompt": "You are a driver speaking to a man you do not know who is getting into your taxi. Ask him politely, with a title, where he wants to go.",
    "criteria": [
     "Uses the title tuan, not awak",
     "Asks nak pergi mana"
    ],
    "model": [
     "Tuan nak pergi mana?",
     "Where do you want to go, sir?"
    ],
    "evidence": [
     "Tuan nak pergi mana?",
     "Where do you want to go, sir?"
    ]
   }
  ]
 },
 {
  "level": "C1",
  "title": "Formal correspondence: apology, hope, thanks and invitation",
  "goal": "Write a short formal message that apologises, expresses hope, thanks and invites, using saya and anda.",
  "can": [
   "Apologise with Saya memohon maaf atas …",
   "Express hope with Saya harap and Saya berharap",
   "Thank with Terima kasih untuk … and invite with Sila menghadiri …"
  ],
  "words": [
   [
    "memohon",
    "to ask, to apply",
    "v"
   ],
   [
    "kejadian",
    "incident",
    "n"
   ],
   [
    "berlaku",
    "to happen",
    "v"
   ],
   [
    "harap",
    "hope",
    "v"
   ],
   [
    "berharap",
    "to hope",
    "v"
   ],
   [
    "saudara",
    "relative, brother",
    "n"
   ],
   [
    "sila menghadiri",
    "please attend",
    "phrase"
   ],
   [
    "pesta",
    "party",
    "n"
   ],
   [
    "ulang tahun",
    "birthday",
    "n"
   ],
   [
    "terima kasih untuk",
    "thank you for",
    "phrase"
   ],
   [
    "berterima kasih",
    "to be grateful",
    "v"
   ],
   [
    "atas",
    "for, on",
    "prep"
   ],
   [
    "sempat",
    "to have time",
    "v"
   ]
  ],
  "grammar": {
   "title": "Formal correspondence",
   "summary": "A formal message apologises, hopes, thanks and invites: Saya memohon maaf atas kejadian yang berlaku hari ini.",
   "body": [
    "To apologise formally, use **memohon maaf atas** with the thing you apologise for: **Saya memohon maaf atas kejadian yang berlaku hari ini.** (I sincerely apologize for the incident that happened today.). A shorter form is **Maaf kerana saya tidak sempat datang petang semalam.** (Sorry I couldn't make it last night.).",
    "To express a hope, use **Saya harap** or **Saya berharap**: **Saya harap bahawa saudara anda lebih baik.** (I hope that your brother is better.) and **Saya berharap Tom tidak lagi berada di Australia.** (I hope that Tom isn't still in Australia.).",
    "To thank, use **Terima kasih untuk** with the thing: **Terima kasih untuk kopi ini.** (Thank you for the coffee.). A fuller form is **Saya berterima kasih atas nasihat awak.** (I'm very grateful to you for your advice.).",
    "To invite, use **sila**: **Sila menghadiri pesta ulang tahun saya.** (Please attend my birthday party.). In a formal message use anda for you, as in the hope above, and keep saya for I."
   ],
   "ex": [
    [
     "Saya memohon maaf atas kejadian yang berlaku hari ini.",
     "I sincerely apologize for the incident that happened today."
    ],
    [
     "Maaf kerana saya tidak sempat datang petang semalam.",
     "Sorry I couldn't make it last night."
    ],
    [
     "Saya harap bahawa saudara anda lebih baik.",
     "I hope that your brother is better."
    ],
    [
     "Saya berharap Tom tidak lagi berada di Australia.",
     "I hope that Tom isn't still in Australia."
    ],
    [
     "Terima kasih untuk kopi ini.",
     "Thank you for the coffee."
    ],
    [
     "Sila menghadiri pesta ulang tahun saya.",
     "Please attend my birthday party."
    ]
   ],
   "drills": [
    [
     "Apologise formally for the incident that happened today.",
     [
      "Saya memohon maaf atas kejadian yang berlaku hari ini."
     ]
    ],
    [
     "Say: Sorry I couldn't make it last night.",
     [
      "Maaf kerana saya tidak sempat datang petang semalam."
     ]
    ],
    [
     "Say: I hope that your brother is better.",
     [
      "Saya harap bahawa saudara anda lebih baik."
     ]
    ],
    [
     "Say: Thank you for the coffee.",
     [
      "Terima kasih untuk kopi ini."
     ]
    ],
    [
     "Say: I'm very grateful to you for your advice.",
     [
      "Saya berterima kasih atas nasihat awak."
     ]
    ],
    [
     "Invite someone: Please attend my birthday party.",
     [
      "Sila menghadiri pesta ulang tahun saya."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Selepas pesta",
   "lines": [
    [
     "A",
     "Sila menghadiri pesta ulang tahun saya.",
     "Please attend my birthday party."
    ],
    [
     "B",
     "Maaf kerana saya tidak sempat datang petang semalam.",
     "Sorry I couldn't make it last night."
    ],
    [
     "A",
     "Saya harap bahawa saudara anda lebih baik.",
     "I hope that your brother is better."
    ],
    [
     "B",
     "Saya berterima kasih atas nasihat awak.",
     "I'm very grateful to you for your advice."
    ],
    [
     "A",
     "Terima kasih untuk kopi ini.",
     "Thank you for the coffee."
    ],
    [
     "B",
     "Sila duduk.",
     "Please sit down."
    ]
   ],
   "qs": [
    {
     "q": "What does A invite B to?",
     "a": [
      "A birthday party",
      "A's birthday party"
     ]
    },
    {
     "q": "What does B apologise for?",
     "a": [
      "Not coming last night",
      "For not making it last night"
     ]
    }
   ]
  },
  "text": {
   "title": "Sebuah surat",
   "kind": "Letter",
   "paras": [
    [
     "Saya memohon maaf atas kejadian yang berlaku hari ini. Maaf kerana saya tidak sempat datang petang semalam.",
     "I sincerely apologize for the incident that happened today. Sorry I couldn't make it last night."
    ],
    [
     "Saya harap bahawa saudara anda lebih baik. Terima kasih untuk kopi ini.",
     "I hope that your brother is better. Thank you for the coffee."
    ],
    [
     "Sila menghadiri pesta ulang tahun saya. Saya berharap Tom tidak lagi berada di Australia.",
     "Please attend my birthday party. I hope that Tom isn't still in Australia."
    ]
   ],
   "qs": [
    {
     "q": "What does the writer apologise for?",
     "a": [
      "The incident today",
      "An incident that happened today"
     ]
    },
    {
     "q": "What is the reader invited to?",
     "a": [
      "A birthday party",
      "The writer's birthday party"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short formal message to someone you address as anda. Apologise for something, say that you hope their brother is better, thank them, and invite them to a party. Aim for 80 to 150 words if you can add more.",
   "sub": "The message apologises with memohon maaf, hopes with harap, thanks with terima kasih untuk and invites with sila.",
   "use": [
    "memohon",
    "harap",
    "sila menghadiri"
   ],
   "model": [
    "Saya memohon maaf atas kejadian yang berlaku hari ini. Saya harap bahawa saudara anda lebih baik. Terima kasih untuk kopi ini. Sila menghadiri pesta ulang tahun saya.",
    "The model apologises, hopes, thanks and invites in four short formal sentences."
   ]
  }
 }
]);
