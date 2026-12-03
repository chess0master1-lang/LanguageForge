import { advBlock } from './_adv.js';

// Modern Standard Arabic B1–C2 depth block: 4 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_ARB_3 = advBlock('arb', 37, [
 {
  "level": "A2",
  "title": "Register: polite requests with من فضلك and لو سمحت",
  "goal": "Add من فضلك or لو سمحت to a request and use the masculine or feminine command for the person you ask.",
  "can": [
   "I can say تعال من فضلك to a man and تعالي من فضلك to a woman.",
   "I can say من فضلك أغلق الباب and لو سمحت، كم الساعة؟",
   "I can say لحظة من فضلك! and دقيقة من فضلك."
  ],
  "words": [
   [
    "من فضلك",
    "please",
    "phrase",
    "min faḍlika"
   ],
   [
    "لو سمحت",
    "excuse me, please",
    "phrase",
    "law samaḥta"
   ],
   [
    "تعال",
    "come (to a man)",
    "v",
    "taʿāla"
   ],
   [
    "تعالي",
    "come (to a woman)",
    "v",
    "taʿālay"
   ],
   [
    "أغلق",
    "close",
    "v",
    "ʔaḡlaqa"
   ],
   [
    "انتظر",
    "wait",
    "v",
    "intaẓara"
   ],
   [
    "لحظة",
    "moment",
    "n",
    "laḥẓa"
   ],
   [
    "دقيقة",
    "minute",
    "n",
    "dqīqa"
   ],
   [
    "اتصل",
    "call",
    "v",
    "ittaṣala"
   ],
   [
    "ساعدني",
    "help me",
    "v",
    "sāʿidnī"
   ]
  ],
  "grammar": {
   "title": "Asking politely: من فضلك, لو سمحت and the command",
   "summary": "Arabic makes a command polite with من فضلك or لو سمحت, and the command ends differently for a man and a woman: تعال من فضلك, تعالي من فضلك.",
   "body": [
    "A command can stand with **من فضلك** (“please”), before or after it: **من فضلك أغلق الباب** (“Please close the door”), **اِجلس من فضلك** (“Sit down, please”), **من فضلك ساعدني** (“Could you help me?”). A short request can drop the verb: **لحظة من فضلك!** (“Just a moment, please!”), **دقيقة من فضلك** (“Just a minute”).",
    "The command changes for the person you ask. To a man: **تعال من فضلك** (“Please come”). To a woman, the command ends in ـي: **تعالي من فضلك** (“Please come”). The pair **تعال / تعالي** shows the difference.",
    "**لو سمحت** is used to get someone's attention or to ask a question politely: **لو سمحت، كم الساعة؟** (“Excuse me, what time is it?”), **لو سمحت!** (“Excuse me!”).",
    "A command to someone you do not know can begin with **أنت هناك!** (“Hey you!”) and still carry **من فضلك**: **أنت هناك! انتظر من فضلك** (“Hey you! Please wait”). Another request with a clause: **من فضلك اتصل بي قبل أن تأتي** (“Please phone me before you come”)."
   ],
   "ex": [
    [
     "تعال من فضلك",
     "taʿāla min faḍlika — Please come."
    ],
    [
     "تعالي من فضلك.",
     "taʿālay min faḍliki. — Please come."
    ],
    [
     "اِجلس من فضلك.",
     "ijlis min faḍlika. — Sit down, please."
    ],
    [
     "من فضلك أغلق الباب.",
     "min faḍlika aghliq al-bāb. — Please close the door."
    ],
    [
     "لو سمحت، كم الساعة؟",
     "law samaḥta, kam as-sāʿa? — Excuse me, what time is it?"
    ],
    [
     "لحظة من فضلك!",
     "laḥẓa min faḍlika! — Just a moment, please!"
    ],
    [
     "أنت هناك! انتظر من فضلك.",
     "anta hunāka! intaẓir min faḍlika. — Hey you! Please wait."
    ]
   ],
   "drills": [
    [
     "Ask a man politely in Arabic: Please come.",
     [
      "تعال من فضلك"
     ]
    ],
    [
     "Ask a woman politely in Arabic: Please come.",
     [
      "تعالي من فضلك."
     ]
    ],
    [
     "Ask politely in Arabic: Please close the door.",
     [
      "من فضلك أغلق الباب."
     ]
    ],
    [
     "Ask politely in Arabic: Sit down, please.",
     [
      "اِجلس من فضلك."
     ]
    ],
    [
     "Ask a stranger in Arabic: Excuse me, what time is it?",
     [
      "لو سمحت، كم الساعة؟"
     ]
    ],
    [
     "Ask politely in Arabic: Just a moment, please!",
     [
      "لحظة من فضلك!"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "من فضلك",
   "lines": [
    [
     "A",
     "أنت هناك! انتظر من فضلك.",
     "anta hunāka! intaẓir min faḍlika. — Hey you! Please wait."
    ],
    [
     "B",
     "لحظة من فضلك!",
     "laḥẓa min faḍlika! — Just a moment, please!"
    ],
    [
     "A",
     "لو سمحت، كم الساعة؟",
     "law samaḥta, kam as-sāʿa? — Excuse me, what time is it?"
    ],
    [
     "B",
     "دقيقة من فضلك.",
     "daqīqa min faḍlika. — Just a minute."
    ],
    [
     "A",
     "من فضلك أغلق الباب.",
     "min faḍlika aghliq al-bāb. — Please close the door."
    ],
    [
     "B",
     "اِجلس من فضلك.",
     "ijlis min faḍlika. — Sit down, please."
    ],
    [
     "A",
     "تعالي من فضلك.",
     "taʿālay min faḍliki. — Please come."
    ],
    [
     "B",
     "من فضلك ساعدني.",
     "min faḍlika sāʿidnī. — Could you help me?"
    ]
   ],
   "qs": [
    {
     "q": "What does A ask the time with?",
     "a": [
      "law samaḥta",
      "لو سمحت",
      "excuse me"
     ]
    },
    {
     "q": "What does A ask B to close?",
     "a": [
      "the door",
      "door"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write four or five short polite requests in Arabic: ask a man to come, ask a woman to come, ask someone to close the door and ask a stranger the time.",
   "sub": "Uses من فضلك with the masculine and feminine commands and لو سمحت for the question.",
   "use": [
    "من فضلك",
    "تعال",
    "أغلق"
   ],
   "model": [
    "تعال من فضلك. تعالي من فضلك. من فضلك أغلق الباب. لو سمحت، كم الساعة؟ لحظة من فضلك!",
    "The model gives the man and woman forms of the same request, then a door request, a time question and a short request."
   ]
  },
  "situations": [
   {
    "prompt": "You are at a bus stop and want to know the time. Ask a man you do not know politely.",
    "criteria": [
     "Uses لو سمحت",
     "Asks what time it is"
    ],
    "model": [
     "لو سمحت، كم الساعة؟",
     "law samaḥta, kam as-sāʿa? — Excuse me, what time is it?"
    ],
    "evidence": [
     "لو سمحت!",
     "law samaḥta! — Excuse me!"
    ]
   },
   {
    "prompt": "A woman colleague is standing outside your office. Ask her politely to come in, using the feminine command.",
    "criteria": [
     "Uses the feminine command تعالي",
     "Adds من فضلك"
    ],
    "model": [
     "تعالي من فضلك.",
     "taʿālay min faḍliki. — Please come."
    ],
    "evidence": [
     "تعال من فضلك",
     "taʿāla min faḍlika — Please come."
    ]
   },
   {
    "prompt": "A man next to the door is letting in a draught. Ask him politely to close the door.",
    "criteria": [
     "Uses من فضلك",
     "Uses the command أغلق for one man"
    ],
    "model": [
     "من فضلك أغلق الباب.",
     "min faḍlika aghliq al-bāb. — Please close the door."
    ],
    "evidence": [
     "من فضلك اتصل بي قبل أن تأتي.",
     "min faḍlika ittaṣil bī qabla an taʾtiya. — Please phone me before you come."
    ]
   }
  ]
 },
 {
  "level": "B1",
  "title": "Register: asking with هل بإمكانك and هلّا",
  "goal": "Turn a request into a polite question with هل بإمكانك, هل يمكنك and هلّا and the past verb.",
  "can": [
   "I can ask هل بإمكانك الاتصال به؟",
   "I can ask a woman هل يمكنكِ تعليمي الإنجليزية.",
   "I can ask هلّا أغلقت النافذة من فضلك؟"
  ],
  "words": [
   [
    "بإمكانك",
    "you are able (lit. in your ability)",
    "phrase",
    "bi-imkānika"
   ],
   [
    "يمكنك",
    "you can (to a man)",
    "v",
    "yumkinuka"
   ],
   [
    "يمكنكِ",
    "you can (to a woman)",
    "v",
    "yumkinuki"
   ],
   [
    "هلّا",
    "would you (polite question word)",
    "particle",
    "hallā"
   ],
   [
    "النافذة",
    "the window",
    "n",
    "an-nāfidha"
   ],
   [
    "الاتصال",
    "calling",
    "n",
    "al-ittiṣāl"
   ],
   [
    "حمل",
    "carrying, picking up",
    "n",
    "ḥaml"
   ],
   [
    "العلبة",
    "the box",
    "n",
    "al-ʿulba"
   ],
   [
    "المرآب",
    "the garage",
    "n",
    "al-marāb"
   ],
   [
    "تعليمي",
    "teaching me",
    "n",
    "taʿlīmī"
   ],
   [
    "أغلقت",
    "you closed",
    "v",
    "aghlaqta"
   ],
   [
    "انتظرت",
    "you waited",
    "v",
    "intaẓarta"
   ]
  ],
  "grammar": {
   "title": "Requests as questions: هل بإمكانك, هل يمكنك and هلّا",
   "summary": "Arabic turns a request into a question with هل بإمكانك or هل يمكنك and a masdar, or with هلّا and the past verb: هلّا أغلقت النافذة من فضلك؟",
   "body": [
    "With **هل بإمكانك** (“can you?”) the action follows as a verbal noun or an **أن** clause: **هل بإمكانك الاتصال به؟** (“Can you call him?”), **هل بإمكانك حمل هذه العلبة؟** (“Can you pick up this box?”), **هل بإمكانك أن تقول لي ما هذا؟** (“Can you tell me what this is?”).",
    "**هل يمكنك** works the same way: **هل يمكنك وضع السيارة في المرآب؟** (“Can you keep the car in the garage?”). To a woman the ending changes: **هل يمكنكِ تعليمي الإنجليزية** (“Can you teach me English?”).",
    "**هلّا** (or **هلا**) is followed by the past verb: **هلّا أغلقت النافذة من فضلك؟** (“Would you please shut the window?”), **هلا انتظرت من فضلك؟** (“Would you please hold on?”). To a woman the past verb ends in ـتِ: **هلاّ جلستِ؟** (“Could you please sit?”).",
    "Compare the direct command with من فضلك: **من فضلك أغلق الباب** (“Please close the door”) against the question **هلّا أغلقت النافذة من فضلك؟**. The question form is a second way to make the same request."
   ],
   "ex": [
    [
     "هل بإمكانك الاتصال به؟",
     "hal bi-imkānika al-ittiṣāl bihi? — Can you call him?"
    ],
    [
     "هل بإمكانك حمل هذه العلبة؟",
     "hal bi-imkānika ḥamla hādhihi al-ʿulba? — Can you pick up this box?"
    ],
    [
     "هل يمكنك وضع السيارة في المرآب؟",
     "hal yumkinuka waḍʿa as-sayyāra fī al-marāb? — Can you keep the car in the garage?"
    ],
    [
     "هل يمكنكِ تعليمي الإنجليزية.",
     "hal yumkinuki taʿlīmī al-injlīziyya. — Can you teach me English?"
    ],
    [
     "هلّا أغلقت النافذة من فضلك؟",
     "hallā aghlaqta an-nāfidha min faḍlika? — Would you please shut the window?"
    ],
    [
     "هلاّ جلستِ؟",
     "hallā jalasti? — Could you please sit?"
    ]
   ],
   "drills": [
    [
     "Ask a man in Arabic: Can you call him?",
     [
      "هل بإمكانك الاتصال به؟"
     ]
    ],
    [
     "Ask a man in Arabic: Can you pick up this box?",
     [
      "هل بإمكانك حمل هذه العلبة؟"
     ]
    ],
    [
     "Ask a woman in Arabic: Can you teach me English?",
     [
      "هل يمكنكِ تعليمي الإنجليزية."
     ]
    ],
    [
     "Ask a man in Arabic: Can you keep the car in the garage?",
     [
      "هل يمكنك وضع السيارة في المرآب؟"
     ]
    ],
    [
     "Ask politely in Arabic: Would you please shut the window?",
     [
      "هلّا أغلقت النافذة من فضلك؟"
     ]
    ],
    [
     "Ask a woman politely in Arabic: Could you please sit?",
     [
      "هلاّ جلستِ؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "هل بإمكانك؟",
   "lines": [
    [
     "A",
     "هل بإمكانك الاتصال به؟",
     "hal bi-imkānika al-ittiṣāl bihi? — Can you call him?"
    ],
    [
     "B",
     "هل بإمكانك حمل هذه العلبة؟",
     "hal bi-imkānika ḥamla hādhihi al-ʿulba? — Can you pick up this box?"
    ],
    [
     "A",
     "هلّا أغلقت النافذة من فضلك؟",
     "hallā aghlaqta an-nāfidha min faḍlika? — Would you please shut the window?"
    ],
    [
     "B",
     "هلا انتظرت من فضلك؟",
     "hallā intaẓarta min faḍlika? — Would you please hold on?"
    ],
    [
     "A",
     "هل يمكنكِ تعليمي الإنجليزية.",
     "hal yumkinuki taʿlīmī al-injlīziyya. — Can you teach me English?"
    ],
    [
     "B",
     "هلاّ جلستِ؟",
     "hallā jalasti? — Could you please sit?"
    ],
    [
     "A",
     "هل يمكنك وضع السيارة في المرآب؟",
     "hal yumkinuka waḍʿa as-sayyāra fī al-marāb? — Can you keep the car in the garage?"
    ],
    [
     "B",
     "من فضلك أغلق الباب.",
     "min faḍlika aghliq al-bāb. — Please close the door."
    ]
   ],
   "qs": [
    {
     "q": "What is B asked to shut?",
     "a": [
      "the window",
      "window"
     ]
    },
    {
     "q": "What does A ask the woman to teach?",
     "a": [
      "English"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are carrying shopping and a man you know slightly is nearby. Ask him whether he can pick up this box.",
    "criteria": [
     "Uses هل بإمكانك",
     "Names the box and the action حمل"
    ],
    "model": [
     "هل بإمكانك حمل هذه العلبة؟",
     "hal bi-imkānika ḥamla hādhihi al-ʿulba? — Can you pick up this box?"
    ],
    "evidence": [
     "هل بإمكانك الاتصال به؟",
     "hal bi-imkānika al-ittiṣāl bihi? — Can you call him?"
    ]
   },
   {
    "prompt": "You want a woman who speaks English well to teach you. Ask her politely, using the feminine form.",
    "criteria": [
     "Uses the feminine form يمكنكِ",
     "Names the action taʿlīmī, teaching me"
    ],
    "model": [
     "هل يمكنكِ تعليمي الإنجليزية.",
     "hal yumkinuki taʿlīmī al-injlīziyya. — Can you teach me English?"
    ],
    "evidence": [
     "هل يمكنكِ تعليمي الإنجليزية.",
     "hal yumkinuki taʿlīmī al-injlīziyya. — Can you teach me English?"
    ]
   },
   {
    "prompt": "A man in your office has left the window open. Ask him politely with هلّا and the past verb.",
    "criteria": [
     "Uses هلّا with the past verb أغلقت",
     "Adds من فضلك"
    ],
    "model": [
     "هلّا أغلقت النافذة من فضلك؟",
     "hallā aghlaqta an-nāfidha min faḍlika? — Would you please shut the window?"
    ],
    "evidence": [
     "هلا انتظرت من فضلك؟",
     "hallā intaẓarta min faḍlika? — Would you please hold on?"
    ]
   }
  ]
 },
 {
  "level": "B2",
  "title": "Register: address by relationship or by title (يا رفاق, يا سيدي, أيها الطبيب)",
  "goal": "Address a person with يا and a family or friend word, or with يا or أيها and a title.",
  "can": [
   "I can say ماذا تفعل يا أبي؟ and عمّ تتكلّمون يا رفاق؟",
   "I can say هل من مشكل يا سيدي؟ and شكراً جزيلاً لك يا دكتور.",
   "I can say هل الوضع خطير أيها الطبيب؟"
  ],
  "words": [
   [
    "يا",
    "O (calling someone)",
    "particle",
    "yā"
   ],
   [
    "أيها",
    "O (before a title)",
    "particle",
    "ayyuhā"
   ],
   [
    "سيدي",
    "sir",
    "n",
    "sayyidī"
   ],
   [
    "دكتور",
    "doctor",
    "n",
    "duktūr"
   ],
   [
    "الطبيب",
    "the doctor",
    "n",
    "aṭ-ṭabīb"
   ],
   [
    "أبي",
    "my father",
    "n",
    "abī"
   ],
   [
    "أخي",
    "my brother",
    "n",
    "akhī"
   ],
   [
    "رفاق",
    "friends, guys",
    "n",
    "rifāq"
   ],
   [
    "خطير",
    "serious, dangerous",
    "adj",
    "ḵaṭīr"
   ],
   [
    "الوضع",
    "the situation",
    "n",
    "al-waḍʿ"
   ],
   [
    "جزيلاً",
    "greatly",
    "adv",
    "jazīlan"
   ],
   [
    "مشكل",
    "problem",
    "n",
    "muškil"
   ]
  ],
  "grammar": {
   "title": "Address: يا with relationship words, يا and أيها with titles",
   "summary": "Arabic calls a person with يا and a family or friend word, or with يا or أيها and a title: ماذا تفعل يا أبي؟ against هل الوضع خطير أيها الطبيب؟",
   "body": [
    "To call someone close to you, put **يا** and a family or friend word at the end of the sentence: **ماذا تفعل يا أبي؟** (“What are you doing, Dad?”), **ماذا تريد يا أخي؟** (“What is it you want, brother?”), **عمّ تتكلّمون يا رفاق؟** (“Hey, what are you guys talking about?”).",
    "For a person you address by title, the same يا is used with **دكتور** or **سيدي**: **شكراً جزيلاً لك يا دكتور** (“Thank you very much, doctor”), **هل من مشكل يا سيدي؟** (“Is there a problem, sir?”). Both دكتور and سيدي are titles.",
    "The pair **أيها الطبيب** (“doctor”) uses **أيها** with the title and **ال**: **هل الوضع خطير أيها الطبيب؟** (“Is it serious, doctor?”). The title takes the article after أيها.",
    "A group of friends is **رفاق**: **شكرا يا رفاق** (“Thank you, guys”), **آسف يا رفاق** (“I'm sorry guys”). Choose the family or friend word for people you know well, and the title for a doctor or a stranger."
   ],
   "ex": [
    [
     "ماذا تفعل يا أبي؟",
     "mādhā tafʿalu yā abī? — What are you doing, Dad?"
    ],
    [
     "ماذا تريد يا أخي؟",
     "mādhā turīdu yā akhī? — What is it you want, brother?"
    ],
    [
     "عمّ تتكلّمون يا رفاق؟",
     "ʿamma tatakallamūna yā rifāq? — Hey, what are you guys talking about?"
    ],
    [
     "شكراً جزيلاً لك يا دكتور.",
     "shukran jazīlan laka yā duktūr. — Thank you very much, doctor."
    ],
    [
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ],
    [
     "هل الوضع خطير أيها الطبيب؟",
     "hal al-waḍʿu khaṭīr ayyuhā aṭ-ṭabīb? — Is it serious, doctor?"
    ]
   ],
   "drills": [
    [
     "Say in Arabic to your father: What are you doing, Dad?",
     [
      "ماذا تفعل يا أبي؟"
     ]
    ],
    [
     "Say in Arabic to a friend: What is it you want, brother?",
     [
      "ماذا تريد يا أخي؟"
     ]
    ],
    [
     "Say in Arabic to a group of friends: Hey, what are you guys talking about?",
     [
      "عمّ تتكلّمون يا رفاق؟"
     ]
    ],
    [
     "Say in Arabic to a doctor: Thank you very much, doctor.",
     [
      "شكراً جزيلاً لك يا دكتور."
     ]
    ],
    [
     "Say in Arabic to a stranger: Is there a problem, sir?",
     [
      "هل من مشكل يا سيدي؟"
     ]
    ],
    [
     "Say in Arabic to a doctor: Is it serious, doctor?",
     [
      "هل الوضع خطير أيها الطبيب؟"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "يا أبي ويا سيدي",
   "lines": [
    [
     "A",
     "ماذا تفعل يا أبي؟",
     "mādhā tafʿalu yā abī? — What are you doing, Dad?"
    ],
    [
     "B",
     "إلى أين أنت ذاهبٌ يا أبي؟",
     "ilā ayna anta dhāhibun yā abī? — Where are you going, Dad?"
    ],
    [
     "A",
     "شكراً جزيلاً لك يا دكتور.",
     "shukran jazīlan laka yā duktūr. — Thank you very much, doctor."
    ],
    [
     "B",
     "هل الوضع خطير أيها الطبيب؟",
     "hal al-waḍʿu khaṭīr ayyuhā aṭ-ṭabīb? — Is it serious, doctor?"
    ],
    [
     "A",
     "عمّ تتكلّمون يا رفاق؟",
     "ʿamma tatakallamūna yā rifāq? — Hey, what are you guys talking about?"
    ],
    [
     "B",
     "آسف يا رفاق. ربّما في المرّة القادمة.",
     "āsif yā rifāq. rubbamā fī al-marra al-qādima. — I'm sorry guys. Maybe next time."
    ],
    [
     "A",
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ],
    [
     "B",
     "شكرا يا رفاق.",
     "shukran yā rifāq. — Thank you, guys."
    ]
   ],
   "qs": [
    {
     "q": "Whom does A call Dad?",
     "a": [
      "his father",
      "her father"
     ]
    },
    {
     "q": "Whom does B ask whether it is serious?",
     "a": [
      "the doctor"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You are talking with your father in the kitchen. Ask him what he is doing, calling him Dad.",
    "criteria": [
     "Uses يا أبي",
     "Asks what he is doing"
    ],
    "model": [
     "ماذا تفعل يا أبي؟",
     "mādhā tafʿalu yā abī? — What are you doing, Dad?"
    ],
    "evidence": [
     "إلى أين أنت ذاهبٌ يا أبي؟",
     "ilā ayna anta dhāhibun yā abī? — Where are you going, Dad?"
    ]
   },
   {
    "prompt": "The doctor has just treated you. Thank him, using his title.",
    "criteria": [
     "Uses يا دكتور",
     "Thanks him"
    ],
    "model": [
     "شكراً جزيلاً لك يا دكتور.",
     "shukran jazīlan laka yā duktūr. — Thank you very much, doctor."
    ],
    "evidence": [
     "شكراً جزيلاً لك يا دكتور.",
     "shukran jazīlan laka yā duktūr. — Thank you very much, doctor."
    ]
   },
   {
    "prompt": "A stranger at a counter looks worried. Ask politely whether there is a problem.",
    "criteria": [
     "Uses يا سيدي",
     "Asks هل من مشكل"
    ],
    "model": [
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ],
    "evidence": [
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ]
   },
   {
    "prompt": "You cannot join your friends today. Say sorry to the group and suggest next time.",
    "criteria": [
     "Uses يا رفاق",
     "Says sorry and maybe next time"
    ],
    "model": [
     "آسف يا رفاق. ربّما في المرّة القادمة.",
     "āsif yā rifāq. rubbamā fī al-marra al-qādima. — I'm sorry guys. Maybe next time."
    ],
    "evidence": [
     "شكرا يا رفاق.",
     "shukran yā rifāq. — Thank you, guys."
    ]
   }
  ]
 },
 {
  "level": "C2",
  "title": "Register: softening a request with أودّ and هلّا … سيدي",
  "goal": "Phrase a formal wish with أود and a title, and tell it apart from the plain أريد أن.",
  "can": [
   "I can say أود التحدث معك للحظة لو سمحت to a stranger.",
   "I can ask هلا أريتني رخصتك، سيدي؟",
   "I can say أريد أن أعرف as the plain wish."
  ],
  "words": [
   [
    "أودّ",
    "I would like",
    "v",
    "awaddu"
   ],
   [
    "للحظة",
    "for a moment",
    "phrase",
    "lil-laḥẓa"
   ],
   [
    "التحدث",
    "speaking",
    "n",
    "at-taḥaddu th"
   ],
   [
    "رخصتك",
    "your licence",
    "n",
    "rukhṣataka"
   ],
   [
    "طلبي",
    "my request",
    "n",
    "ṭalabī"
   ],
   [
    "مساعدة",
    "help",
    "n",
    "musāʿada"
   ],
   [
    "رؤيتك",
    "seeing you",
    "n",
    "ruʾyataka"
   ],
   [
    "مجددا",
    "again",
    "adv",
    "mujaddadan"
   ],
   [
    "كثيراً",
    "very much",
    "adv",
    "kathīran"
   ],
   [
    "عفواً",
    "excuse me",
    "phrase",
    "ʿafwan"
   ]
  ],
  "grammar": {
   "title": "Softening a wish: أودّ against أريد, and هلّا with سيدي",
   "summary": "Arabic states a plain wish with أريد أن and a softened one with أودّ; a title and لو سمحت add courtesy: أود التحدث معك للحظة لو سمحت.",
   "body": [
    "The plain wish is **أريد أن** (“I want to”): **أريد أن أعرف** (“I want to know”), **أريد أن أراك مرة أخرى** (“I want to see you again”). It states the wish plainly.",
    "The softer wish is **أودّ** (“I would like”): **أودّ أن أعلم ما يحدث هنا** (“I'd love to know what's going on here”), **أود الذهاب** (“I'd like to go”), **أود رؤيتك مجددا** (“I'd like to see you again”). With a second person, **أودّ منك** and **أود كثيراً أن** make the wish into a request: **أودّ منك مساعدة توم** (“I'd like you to help Tom”), **أود كثيراً أن تقبل طلبي** (“I'd like you very much to accept my request”).",
    "To a stranger, add **لو سمحت**: **أود التحدث معك للحظة لو سمحت** (“Excuse me, I'd like to talk with you for a moment”). With **عفواً** (“Excuse me”) you open the exchange.",
    "To a person addressed with a title, use **هلا** and the past verb with **سيدي**: **هلا أريتني رخصتك، سيدي؟** (“May I see your driver's license, sir?”). Choose أود with لو سمحت or سيدي for a stranger, and أريد أن with a friend."
   ],
   "ex": [
    [
     "أريد أن أعرف.",
     "urīdu an aʿrifa. — I want to know."
    ],
    [
     "أودّ أن أعلم ما يحدث هنا.",
     "awaddu an aʿlama mā yaḥduthu hunā. — I'd love to know what's going on here."
    ],
    [
     "أود التحدث معك للحظة لو سمحت.",
     "awaddu at-taḥaddutha maʿaka lil-laḥẓa law samaḥta. — Excuse me, I'd like to talk with you for a moment."
    ],
    [
     "أودّ منك مساعدة توم.",
     "awaddu minka musāʿadata tūm. — I'd like you to help Tom."
    ],
    [
     "أود كثيراً أن تقبل طلبي.",
     "awaddu kathīran an taqbala ṭalabī. — I'd like you very much to accept my request."
    ],
    [
     "هلا أريتني رخصتك، سيدي؟",
     "hallā araytanī rukhṣataka, sayyidī? — May I see your driver's license, sir?"
    ]
   ],
   "drills": [
    [
     "Say plainly in Arabic: I want to know.",
     [
      "أريد أن أعرف."
     ]
    ],
    [
     "Say politely in Arabic: I'd love to know what's going on here.",
     [
      "أودّ أن أعلم ما يحدث هنا."
     ]
    ],
    [
     "Say politely to a stranger in Arabic: Excuse me, I'd like to talk with you for a moment.",
     [
      "أود التحدث معك للحظة لو سمحت."
     ]
    ],
    [
     "Say politely in Arabic: I'd like you to help Tom.",
     [
      "أودّ منك مساعدة توم."
     ]
    ],
    [
     "Ask a man politely in Arabic: May I see your driver's license, sir?",
     [
      "هلا أريتني رخصتك، سيدي؟"
     ]
    ]
   ],
   "mistake": [
    "أريد أن أتحدث معك للحظة لو سمحت.",
    "أود التحدث معك للحظة لو سمحت.",
    "The attested polite request to a stranger pairs أود with لو سمحت; أريد أن is the plain wish, as in أريد أن أعرف."
   ]
  },
  "dialogue": {
   "title": "عفواً",
   "lines": [
    [
     "A",
     "عفواً.",
     "ʿafwan. — Excuse me."
    ],
    [
     "B",
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ],
    [
     "A",
     "أود التحدث معك للحظة لو سمحت.",
     "awaddu at-taḥaddutha maʿaka lil-laḥẓa law samaḥta. — Excuse me, I'd like to talk with you for a moment."
    ],
    [
     "B",
     "أودّ منك مساعدة توم.",
     "awaddu minka musāʿadata tūm. — I'd like you to help Tom."
    ],
    [
     "A",
     "هلا أريتني رخصتك، سيدي؟",
     "hallā araytanī rukhṣataka, sayyidī? — May I see your driver's license, sir?"
    ],
    [
     "B",
     "أريد أن أعرف.",
     "urīdu an aʿrifa. — I want to know."
    ],
    [
     "A",
     "أود كثيراً أن تقبل طلبي.",
     "awaddu kathīran an taqbala ṭalabī. — I'd like you very much to accept my request."
    ],
    [
     "B",
     "أود رؤيتك مجددا.",
     "awaddu ruʾyataka mujaddadan. — I'd like to see you again."
    ]
   ],
   "qs": [
    {
     "q": "Which wish is the plain one?",
     "a": [
      "أريد أن أعرف",
      "I want to know"
     ]
    },
    {
     "q": "How does A address B?",
     "a": [
      "sir",
      "sayyidi"
     ]
    }
   ]
  },
  "situations": [
   {
    "prompt": "You stop a man you do not know in a corridor and want to talk with him briefly. Ask politely.",
    "criteria": [
     "Uses أود",
     "Adds لو سمحت"
    ],
    "model": [
     "أود التحدث معك للحظة لو سمحت.",
     "awaddu at-taḥaddutha maʿaka lil-laḥẓa law samaḥta. — Excuse me, I'd like to talk with you for a moment."
    ],
    "evidence": [
     "أود الذهاب.",
     "awaddu adh-dhahāb. — I'd like to go."
    ]
   },
   {
    "prompt": "You are a clerk and need to see a customer's licence. Ask politely, using a title.",
    "criteria": [
     "Uses هلا with the past verb",
     "Uses سيدي"
    ],
    "model": [
     "هلا أريتني رخصتك، سيدي؟",
     "hallā araytanī rukhṣataka, sayyidī? — May I see your driver's license, sir?"
    ],
    "evidence": [
     "هل من مشكل يا سيدي؟",
     "hal min mushkil yā sayyidī? — Is there a problem, sir?"
    ]
   },
   {
    "prompt": "A friend asks what you want. Say plainly that you want to see him again.",
    "criteria": [
     "Uses the plain أريد أن",
     "Does not use أود"
    ],
    "model": [
     "أريد أن أراك مرة أخرى.",
     "urīdu an arāka marra ukhrā. — I want to see you again."
    ],
    "evidence": [
     "أريد أن أعرف.",
     "urīdu an aʿrifa. — I want to know."
    ]
   }
  ]
 }
]);
