import { advBlock } from './_adv.js';

// Russian B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_RU = advBlock('ru', 28, [
 {
  "level": "B2",
  "title": "Evidence and probability",
  "goal": "Distinguish identification, a probable explanation and a merely possible outcome without presenting an inference as a fact.",
  "can": [
   "Use возможно and наверное to qualify a claim.",
   "Contrast точно with крайне маловероятно when assessing evidence."
  ],
  "words": [
   [
    "возможно",
    "possibly",
    "adv",
    "vozmozhno"
   ],
   [
    "наверное",
    "probably",
    "adv",
    "navernoe"
   ],
   [
    "точно",
    "definitely",
    "adv",
    "tochno"
   ],
   [
    "поэтому",
    "for that reason",
    "adv",
    "poetomu"
   ],
   [
    "ошибался",
    "was mistaken",
    "v",
    "oshibalsya"
   ],
   [
    "согласится",
    "will agree",
    "v",
    "soglasitsya"
   ],
   [
    "крайне",
    "extremely",
    "adv",
    "krayne"
   ],
   [
    "маловероятно",
    "unlikely",
    "adv",
    "maloveroyatno"
   ],
   [
    "захочет",
    "will want",
    "v",
    "zakhochet"
   ],
   [
    "починить",
    "to repair",
    "v",
    "pochinitʹ"
   ]
  ],
  "grammar": {
   "title": "Possibility, probability and categorical identification",
   "summary": "Это точно Том. means “It is definitely Tom” and presents an identification as certain.",
   "body": [
    "Separate the proposition from your confidence in it. In **Возможно, я могу починить это.**, **возможно** qualifies the whole claim about being able to repair something; the speaker has not promised success. In **Возможно, я ошибался.**, the same marker qualifies a judgment about the past.",
    "A probable reconstruction is stronger than a bare possibility, but remains an inference. **Том, наверное, плакал.** presents crying as probable; the commas set **наверное** apart from the proposition. This example supports an inference about the past without claiming direct observation.",
    "Reserve categorical language for a categorical claim. **Это точно Том.** identifies Tom without the reservation heard in **Том, наверное, плакал.** The examples contrast degrees of commitment, not a numerical probability scale.",
    "Probability can concern an entire proposed future event. In **Крайне маловероятно, что Том захочет прийти.**, **крайне маловероятно** evaluates the whole following clause. **Наверное, поэтому.** instead offers a probable explanation whose cause must already be clear from the conversation."
   ],
   "ex": [
    [
     "Возможно, я могу починить это.",
     "Vozmozhno, ya mogu pochinitʹ eto. — Maybe I can fix it."
    ],
    [
     "Том, наверное, плакал.",
     "Tom, navernoe, plakal. — Tom probably cried."
    ],
    [
     "Это точно Том.",
     "Eto tochno Tom. — It is definitely Tom."
    ],
    [
     "Наверное, поэтому.",
     "Navernoe, poetomu. — That is probably why."
    ],
    [
     "Возможно, я ошибался.",
     "Vozmozhno, ya oshibalsya. — Perhaps I was wrong."
    ],
    [
     "Крайне маловероятно, что Том захочет прийти.",
     "Krayne maloveroyatno, chto Tom zakhochet priyti. — It is very unlikely that Tom will want to come."
    ]
   ],
   "drills": [
    [
     "Say that you may be able to fix it, using возможно.",
     [
      "Возможно, я могу починить это."
     ]
    ],
    [
     "Say that Tom probably cried, using наверное.",
     [
      "Том, наверное, плакал."
     ]
    ],
    [
     "Identify someone as definitely Tom.",
     [
      "Это точно Том."
     ]
    ],
    [
     "Say that perhaps you were wrong; use the masculine form shown.",
     [
      "Возможно, я ошибался."
     ]
    ],
    [
     "Say that it is extremely unlikely Tom will want to come.",
     [
      "Крайне маловероятно, что Том захочет прийти."
     ]
    ],
    [
     "Give the short reply “That is probably why.”",
     [
      "Наверное, поэтому."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Will Tom join the project?",
   "lines": [
    [
     "A",
     "Расскажи мне о вашем проекте.",
     "Rasskazhi mne o vashem proekte. — Tell me about your project."
    ],
    [
     "B",
     "Возможно, Том согласится.",
     "Vozmozhno, Tom soglasitsya. — Maybe Tom will agree."
    ],
    [
     "A",
     "Крайне маловероятно, что Том захочет прийти.",
     "Krayne maloveroyatno, chto Tom zakhochet priyti. — It is very unlikely that Tom will want to come."
    ],
    [
     "B",
     "Он это попробует.",
     "On eto poprobuet. — He will try it."
    ],
    [
     "A",
     "Возможно, я ошибался.",
     "Vozmozhno, ya oshibalsya. — Perhaps I was wrong."
    ],
    [
     "B",
     "Думаю, я согласен.",
     "Dumayu, ya soglasen. — I think I agree."
    ]
   ],
   "qs": [
    {
     "q": "Does the dialogue establish that Tom has agreed?",
     "a": [
      "No.",
      "No, his agreement is only a possibility."
     ]
    },
    {
     "q": "Which speaker initially judges his attendance very unlikely?",
     "a": [
      "A.",
      "Speaker A."
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Reporting claims and assumptions",
  "goal": "Report a claim, an insistence and a former assumption while keeping the original speaker and the reporter distinct.",
  "can": [
   "Use утверждает, что and настаивает на том, что to attribute statements.",
   "Interpret я and он inside reported speech.",
   "Use Я думал to introduce an earlier assumption."
  ],
  "words": [
   [
    "утверждает",
    "claims",
    "v",
    "utverzhdaet"
   ],
   [
    "плакал",
    "cried",
    "v",
    "plakal"
   ],
   [
    "бледная",
    "pale (feminine)",
    "adj",
    "blednaya"
   ],
   [
    "настаивает",
    "insists",
    "v",
    "nastaivaet"
   ],
   [
    "на том, что",
    "on the claim that",
    "phrase",
    "na tom, chto"
   ],
   [
    "правду",
    "the truth (object form)",
    "n",
    "pravdu"
   ],
   [
    "думал",
    "thought (masculine)",
    "v",
    "dumal"
   ],
   [
    "терпеть не можешь",
    "cannot stand",
    "phrase",
    "terpetʹ ne mozheshʹ"
   ],
   [
    "чеснок",
    "garlic",
    "n",
    "chesnok"
   ],
   [
    "обнимать",
    "to hug",
    "v",
    "obnimatʹ"
   ]
  ],
  "grammar": {
   "title": "Attribution and the reporter’s viewpoint",
   "summary": "Том утверждает, что он не плакал. means “Tom claims that he did not cry” and attributes the denial to Tom.",
   "body": [
    "Choose a reporting verb that preserves the speaker’s position. **Том утверждает, что он не плакал.** reports a claim; it does not independently establish that the denial is true. The following **он** refers back to Tom in this example.",
    "An insistence has a fuller frame: **Она настаивает на том, что говорит правду.** Keep **на том, что** together when reproducing this pattern. The report conveys her insistence on her truthfulness, rather than the reporter’s confirmation of it.",
    "Track who each pronoun identifies. In **Том сказал, что я бледная.**, **я** is the person now reporting Tom’s words, and **бледная** describes that female reporter. In **Том сказал, что он больше не будет обнимать Мэри.**, **он** refers to Tom and the future commitment remains inside his reported statement.",
    "A former assumption can be reported without the overt connector used above: **Я думал, ты терпеть не можешь чеснок.** The first clause frames the second as the speaker’s earlier belief. It can open a correction, but the sentence alone does not tell us what the addressee actually thinks of garlic."
   ],
   "ex": [
    [
     "Том утверждает, что он не плакал.",
     "Tom utverzhdaet, chto on ne plakal. — Tom claims that he did not cry."
    ],
    [
     "Она настаивает на том, что говорит правду.",
     "Ona nastaivaet na tom, chto govorit pravdu. — She insists that she is telling the truth."
    ],
    [
     "Том сказал, что я бледная.",
     "Tom skazal, chto ya blednaya. — Tom said I looked pale."
    ],
    [
     "Том сказал, что он больше не будет обнимать Мэри.",
     "Tom skazal, chto on bolʹshe ne budet obnimatʹ Meri. — Tom said that he will not hug Mary anymore."
    ],
    [
     "Я думал, ты терпеть не можешь чеснок.",
     "Ya dumal, ty terpetʹ ne mozheshʹ chesnok. — I thought you could not stand garlic."
    ],
    [
     "Я не хочу знать, почему Том не хочет этого делать.",
     "Ya ne khochu znatʹ, pochemu Tom ne khochet etogo delatʹ. — I do not want to know why Tom does not want to do that."
    ]
   ],
   "drills": [
    [
     "Report Tom’s claim that he did not cry, using утверждает.",
     [
      "Том утверждает, что он не плакал."
     ]
    ],
    [
     "Report that she insists she is telling the truth.",
     [
      "Она настаивает на том, что говорит правду."
     ]
    ],
    [
     "As the female reporter, say that Tom said you looked pale.",
     [
      "Том сказал, что я бледная."
     ]
    ],
    [
     "Report Tom’s statement that he will not hug Mary anymore.",
     [
      "Том сказал, что он больше не будет обнимать Мэри."
     ]
    ],
    [
     "As a male speaker, say you thought the addressee could not stand garlic.",
     [
      "Я думал, ты терпеть не можешь чеснок."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Conflicting accounts",
   "lines": [
    [
     "A",
     "Том утверждает, что он не плакал.",
     "Tom utverzhdaet, chto on ne plakal. — Tom claims that he did not cry."
    ],
    [
     "B",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchitʹ obʺyasnenie. — I would like an explanation."
    ],
    [
     "A",
     "Она настаивает на том, что говорит правду.",
     "Ona nastaivaet na tom, chto govorit pravdu. — She insists that she is telling the truth."
    ],
    [
     "B",
     "Скажи откровенно, что, по-твоему, правильно.",
     "Skazhi otkrovenno, chto, po-tvoemu, pravilʹno. — Say frankly what you think is right."
    ],
    [
     "A",
     "Том сказал, что он больше не будет обнимать Мэри.",
     "Tom skazal, chto on bolʹshe ne budet obnimatʹ Meri. — Tom said that he will not hug Mary anymore."
    ],
    [
     "B",
     "Я не хочу знать, почему Том не хочет этого делать.",
     "Ya ne khochu znatʹ, pochemu Tom ne khochet etogo delatʹ. — I do not want to know why Tom does not want to do that."
    ]
   ],
   "qs": [
    {
     "q": "Who claims that he did not cry?",
     "a": [
      "Tom."
     ]
    },
    {
     "q": "Does B want to investigate Tom’s refusal at the end?",
     "a": [
      "No.",
      "No, B does not want to know why."
     ]
    }
   ]
  },
  "text": {
   "title": "An uncertain account",
   "kind": "Story",
   "paras": [
    [
     "Том утверждает, что он не плакал. Я бы хотел получить объяснение.",
     "Tom utverzhdaet, chto on ne plakal. Ya by khotel poluchitʹ obʺyasnenie. — Tom claims that he did not cry. I would like an explanation."
    ],
    [
     "Она настаивает на том, что говорит правду. Я была нечестной с ним. Я действительно об этом сожалею.",
     "Ona nastaivaet na tom, chto govorit pravdu. Ya byla nechestnoy s nim. Ya deystvitelʹno ob etom sozhaleyu. — She insists that she is telling the truth. I was dishonest with him. I really regret it."
    ],
    [
     "Том сказал, что он больше не будет обнимать Мэри. Я не хочу знать, почему Том не хочет этого делать.",
     "Tom skazal, chto on bolʹshe ne budet obnimatʹ Meri. Ya ne khochu znatʹ, pochemu Tom ne khochet etogo delatʹ. — Tom said that he will not hug Mary anymore. I do not want to know why Tom does not want to do that."
    ]
   ],
   "qs": [
    {
     "q": "Which statement directly admits dishonesty?",
     "a": [
      "The narrator says she was dishonest with him."
     ]
    },
    {
     "q": "Is the woman’s insistence itself proof of her truthfulness?",
     "a": [
      "No.",
      "No, it is an attributed claim."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word account of conflicting statements among acquaintances. Attribute a denial to Tom, report a woman’s insistence, and include one statement about the reporter. Keep claims separate from what the narrator personally admits. Use the supplied sentence frames and vocabulary; you may reuse complete attested sentences.",
   "sub": "A good answer makes the sources of statements clear, keeps pronoun reference stable, and ends with the narrator’s response rather than an unsupported verdict.",
   "use": [
    "утверждает",
    "настаивает",
    "бледная"
   ],
   "model": [
    "Вчера вечером Том и Мэри поссорились, и теперь каждый рассказывает свою историю. Том утверждает, что он не плакал. Мэри говорит, что видела слёзы у него на глазах. Она настаивает на том, что говорит правду. Я не знаю, кто из них прав, потому что я пришла позже. Потом Том сказал, что я бледная. Я ответила, что просто устала, но это была неправда. На самом деле я боялась, что они поссорились из-за меня. Я была нечестной с Томом. Я действительно об этом сожалею и завтра всё ему расскажу.",
    "The model separates the attributed claims (утверждает, говорит, настаивает) from the female narrator’s report and her own admission; she gives no verdict on who is right."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Keeping a thread across sentences",
  "goal": "Maintain reference across connected statements and interpret short replies by recovering their missing content.",
  "can": [
   "Link об этом to a preceding event and их to a preceding object.",
   "Distinguish затем as sequencing from наконец-то as eventual resolution.",
   "Recover the implied content of Надеюсь and Думаю, да."
  ],
  "words": [
   [
    "нечестной",
    "dishonest (feminine predicate form)",
    "adj",
    "nechestnoy"
   ],
   [
    "действительно",
    "really",
    "adv",
    "deystvitelʹno"
   ],
   [
    "об этом",
    "about this / about it",
    "phrase",
    "ob etom"
   ],
   [
    "сожалею",
    "I regret",
    "v",
    "sozhaleyu"
   ],
   [
    "помыла",
    "washed",
    "v",
    "pomyla"
   ],
   [
    "тарелки",
    "plates",
    "n",
    "tarelki"
   ],
   [
    "затем",
    "then",
    "adv",
    "zatem"
   ],
   [
    "высушила их",
    "dried them",
    "phrase",
    "vysushila ikh"
   ],
   [
    "доставленные неудобства",
    "inconvenience caused",
    "phrase",
    "dostavlennye neudobstva"
   ],
   [
    "потратили",
    "spent",
    "v",
    "potratili"
   ],
   [
    "наконец-то",
    "finally, at last",
    "adv",
    "nakonets-to"
   ],
   [
    "смогли найти",
    "managed to find",
    "phrase",
    "smogli nayti"
   ]
  ],
  "grammar": {
   "title": "Reference, event links and recoverable replies",
   "summary": "Я была нечестной с ним. Я действительно об этом сожалею. means “I was dishonest with him; I really regret it”, with об этом referring to the preceding admission.",
   "body": [
    "A reference can point to an event rather than a noun. In **Я была нечестной с ним. Я действительно об этом сожалею.**, **об этом** refers to the speaker’s dishonesty. A reader must connect the two sentences to understand what she regrets.",
    "A pronoun can retain an object while a sequencing word moves the account forward. In **Она помыла тарелки, затем высушила их.**, **их** picks up **тарелки**, while **затем** orders the washing and drying. Those two elements do different jobs: one maintains reference and the other advances the sequence.",
    "Distinguish a next step from an eventual result. **Мы потратили много времени, но наконец-то смогли найти это.** presents finding something as a resolution after time and effort. Here **это** requires the object to be known from context; the sentence itself does not name it.",
    "Short replies rely on a proposition already available to both speakers. **Надеюсь.** can mean “I hope so”, and **Думаю, да.** can mean “I think so”. After **Они извинились за доставленные неудобства.**, a reply of **Надеюсь.** expresses hope that the apology happened; it is not a new factual confirmation."
   ],
   "ex": [
    [
     "Я была нечестной с ним. Я действительно об этом сожалею.",
     "Ya byla nechestnoy s nim. Ya deystvitelʹno ob etom sozhaleyu. — I was dishonest with him. I really regret it."
    ],
    [
     "Она помыла тарелки, затем высушила их.",
     "Ona pomyla tarelki, zatem vysushila ikh. — She washed the dishes, then dried them."
    ],
    [
     "Мы потратили много времени, но наконец-то смогли найти это.",
     "My potratili mnogo vremeni, no nakonets-to smogli nayti eto. — We spent a lot of time, but finally managed to find it."
    ],
    [
     "Они извинились за доставленные неудобства.",
     "Oni izvinilisʹ za dostavlennye neudobstva. — They apologized for the inconvenience caused."
    ],
    [
     "Надеюсь.",
     "Nadeyusʹ. — I hope so."
    ],
    [
     "Думаю, да.",
     "Dumayu, da. — I think so."
    ]
   ],
   "drills": [
    [
     "Give the two-sentence feminine admission: “I was dishonest with him. I really regret it.”",
     [
      "Я была нечестной с ним. Я действительно об этом сожалею."
     ]
    ],
    [
     "Say that she washed the plates and then dried them, referring back to the plates with a pronoun.",
     [
      "Она помыла тарелки, затем высушила их."
     ]
    ],
    [
     "Say that we spent a lot of time but finally managed to find it.",
     [
      "Мы потратили много времени, но наконец-то смогли найти это."
     ]
    ],
    [
     "Say that they apologized for the inconvenience caused.",
     [
      "Они извинились за доставленные неудобства."
     ]
    ],
    [
     "Reply “I hope so” in the one-word form shown.",
     [
      "Надеюсь."
     ]
    ],
    [
     "Reply “I think so” with the short form containing да.",
     [
      "Думаю, да."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "After a difficult conversation",
   "lines": [
    [
     "A",
     "Я была нечестной с ним. Я действительно об этом сожалею.",
     "Ya byla nechestnoy s nim. Ya deystvitelʹno ob etom sozhaleyu. — I was dishonest with him. I really regret it."
    ],
    [
     "B",
     "Я тоже.",
     "Ya tozhe. — So did I."
    ],
    [
     "A",
     "Ты всё ещё злишься?",
     "Ty vsyo eshchyo zlishʹsya? — Are you still angry?"
    ],
    [
     "B",
     "Думаю, да.",
     "Dumayu, da. — I think so."
    ],
    [
     "A",
     "Они извинились за доставленные неудобства.",
     "Oni izvinilisʹ za dostavlennye neudobstva. — They apologized for the inconvenience caused."
    ],
    [
     "B",
     "Надеюсь.",
     "Nadeyusʹ. — I hope so."
    ]
   ],
   "qs": [
    {
     "q": "What does A regret in the opening?",
     "a": [
      "Being dishonest with him.",
      "Her dishonesty."
     ]
    },
    {
     "q": "What proposition does the final reply refer to?",
     "a": [
      "That they apologized for the inconvenience."
     ]
    }
   ]
  }
 },
 {
  "level": "C1",
  "title": "Reading the scope of a long sentence",
  "goal": "Unpack causal, temporal and embedded clauses without changing the relationships or scope of the original claim.",
  "can": [
   "Separate the cause introduced by поскольку from the time relation introduced by когда.",
   "Interpret parallel change in по мере того как.",
   "Keep a что clause within the scope of Никто не может гарантировать."
  ],
  "words": [
   [
    "поскольку",
    "since; because",
    "conj",
    "poskolʹku"
   ],
   [
    "экватора",
    "of the Equator",
    "n",
    "ekvatora"
   ],
   [
    "полушарии",
    "in the hemisphere",
    "n",
    "polusharii"
   ],
   [
    "наоборот",
    "vice versa",
    "adv",
    "naoborot"
   ],
   [
    "по мере того как",
    "as; in step with",
    "conj",
    "po mere togo kak"
   ],
   [
    "ухудшалось",
    "was declining",
    "v",
    "ukhudshalosʹ"
   ],
   [
    "оказался отрезанным",
    "found itself cut off",
    "phrase",
    "okazalsya otrezannym"
   ],
   [
    "философских",
    "philosophical (plural oblique form)",
    "adj",
    "filosofskikh"
   ],
   [
    "гарантировать",
    "to guarantee",
    "v",
    "garantirovatʹ"
   ],
   [
    "какой-либо",
    "any; some unspecified",
    "adj",
    "kakoy-libo"
   ],
   [
    "текущей ситуации",
    "current situation (oblique form)",
    "phrase",
    "tekushchey situatsii"
   ],
   [
    "надвигающийся хаос",
    "impending chaos",
    "phrase",
    "nadvigayushchiysya khaos"
   ]
  ],
  "grammar": {
   "title": "Clause relationships and the scope of a claim",
   "summary": "По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней. links declining knowledge to the West’s separation from its Greek intellectual roots.",
   "body": [
    "First locate the main relationship, then the relation inside it. In **Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот.**, **поскольку** gives the geographical reason; **когда** aligns the opposing seasons. **И наоборот** reverses that seasonal pairing, not the geographical fact.",
    "A process can frame another development. **По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней.** presents the loss of access alongside declining knowledge. **По мере того как** should not be reduced to a single clock time or to a condition about an imagined future.",
    "Keep an embedded proposition under its governing claim. In **Он предупреждает: \"Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос\".**, the warning concerns the absence of a guarantee. It does not say that every plan has already failed. The three objects after **остановить** belong to the same embedded proposition.",
    "Read a smaller clause within the limits of the larger one. In **Я не хочу знать, почему Том не хочет этого делать.**, **почему** introduces the explanation the speaker declines to seek. In **Если твои чувства всё ещё те же, что и в прошлом апреле, скажи об этом прямо сейчас.**, the comparison with April sits inside the condition; the requested action comes after it."
   ],
   "ex": [
    [
     "Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот.",
     "Poskolʹku Montevideo nakhoditsya k yugu ot ekvatora, tam leto, kogda v Severnom polusharii zima, i naoborot. — Since Montevideo is south of the Equator, it is summer there when it is winter in the Northern Hemisphere, and vice versa."
    ],
    [
     "По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней.",
     "Po mere togo kak znanie grecheskogo yazyka ukhudshalosʹ, Zapad okazalsya otrezannym ot svoikh filosofskikh i nauchnykh grecheskikh korney. — As knowledge of Greek declined, the West found itself cut off from its Greek philosophical and scientific roots."
    ],
    [
     "Он предупреждает: \"Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос\".",
     "On preduprezhdaet: \"Nikto ne mozhet garantirovatʹ, chto kakoy-libo plan deystviy v Irake v tekushchey situatsii smozhet ostanovitʹ religioznuyu voynu, rastushchee nasilie ili nadvigayushchiysya khaos\". — He warns: \"No one can guarantee that any plan of action in Iraq in the current situation will be able to stop religious war, growing violence or impending chaos.\""
    ],
    [
     "Я не хочу знать, почему Том не хочет этого делать.",
     "Ya ne khochu znatʹ, pochemu Tom ne khochet etogo delatʹ. — I do not want to know why Tom does not want to do that."
    ],
    [
     "Если твои чувства всё ещё те же, что и в прошлом апреле, скажи об этом прямо сейчас.",
     "Esli tvoi chuvstva vsyo eshchyo te zhe, chto i v proshlom aprele, skazhi ob etom pryamo seychas. — If your feelings are still the same as last April, say so right now."
    ],
    [
     "Она настаивает на том, что говорит правду.",
     "Ona nastaivaet na tom, chto govorit pravdu. — She insists that she is telling the truth."
    ]
   ],
   "drills": [
    [
     "Reproduce the geographical explanation about Montevideo, including the opposite seasons and “vice versa”.",
     [
      "Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот."
     ]
    ],
    [
     "Reproduce the sentence linking declining knowledge of Greek to the West’s loss of its Greek roots.",
     [
      "По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней."
     ]
    ],
    [
     "Reproduce the warning about Iraq, retaining “He warns” and the absence of a guarantee.",
     [
      "Он предупреждает: \"Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос\"."
     ]
    ],
    [
     "Say that you do not want to know why Tom does not want to do that.",
     [
      "Я не хочу знать, почему Том не хочет этого делать."
     ]
    ],
    [
     "Reproduce the request to state feelings now if they are the same as last April.",
     [
      "Если твои чувства всё ещё те же, что и в прошлом апреле, скажи об этом прямо сейчас."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Discussing a project’s argument",
   "lines": [
    [
     "A",
     "Расскажи мне о вашем проекте.",
     "Rasskazhi mne o vashem proekte. — Tell me about your project."
    ],
    [
     "B",
     "По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней.",
     "Po mere togo kak znanie grecheskogo yazyka ukhudshalosʹ, Zapad okazalsya otrezannym ot svoikh filosofskikh i nauchnykh grecheskikh korney. — As knowledge of Greek declined, the West found itself cut off from its Greek philosophical and scientific roots."
    ],
    [
     "A",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchitʹ obʺyasnenie. — I would like an explanation."
    ],
    [
     "B",
     "Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот.",
     "Poskolʹku Montevideo nakhoditsya k yugu ot ekvatora, tam leto, kogda v Severnom polusharii zima, i naoborot. — Since Montevideo is south of the Equator, it is summer there when it is winter in the Northern Hemisphere, and vice versa."
    ],
    [
     "A",
     "Думаю, я согласен.",
     "Dumayu, ya soglasen. — I think I agree."
    ],
    [
     "B",
     "Надеюсь, вы поняли.",
     "Nadeyusʹ, vy ponyali. — I hope you understood."
    ]
   ],
   "qs": [
    {
     "q": "Which two subject areas illustrate the project’s argument?",
     "a": [
      "Greek intellectual history and seasonal geography.",
      "Greek history and geography."
     ]
    },
    {
     "q": "What does A request after hearing the historical claim?",
     "a": [
      "An explanation."
     ]
    }
   ]
  },
  "text": {
   "title": "Three relationships to unpack",
   "kind": "Article",
   "paras": [
    [
     "Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот. По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней.",
     "Poskolʹku Montevideo nakhoditsya k yugu ot ekvatora, tam leto, kogda v Severnom polusharii zima, i naoborot. Po mere togo kak znanie grecheskogo yazyka ukhudshalosʹ, Zapad okazalsya otrezannym ot svoikh filosofskikh i nauchnykh grecheskikh korney. — Since Montevideo is south of the Equator, it is summer there when it is winter in the Northern Hemisphere, and vice versa. As knowledge of Greek declined, the West found itself cut off from its Greek philosophical and scientific roots."
    ],
    [
     "Он предупреждает: \"Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос\". Опыт важен.",
     "On preduprezhdaet: \"Nikto ne mozhet garantirovatʹ, chto kakoy-libo plan deystviy v Irake v tekushchey situatsii smozhet ostanovitʹ religioznuyu voynu, rastushchee nasilie ili nadvigayushchiysya khaos\". Opyt vazhen. — He warns: \"No one can guarantee that any plan of action in Iraq in the current situation will be able to stop religious war, growing violence or impending chaos.\" Experience is important."
    ],
    [
     "Если твои чувства всё ещё те же, что и в прошлом апреле, скажи об этом прямо сейчас. Скажи откровенно, что, по-твоему, правильно.",
     "Esli tvoi chuvstva vsyo eshchyo te zhe, chto i v proshlom aprele, skazhi ob etom pryamo seychas. Skazhi otkrovenno, chto, po-tvoemu, pravilʹno. — If your feelings are still the same as last April, say so right now. Say frankly what you think is right."
    ]
   ],
   "qs": [
    {
     "q": "Does the Iraq warning assert that no plan can ever work?",
     "a": [
      "No; it says that success cannot be guaranteed."
     ]
    },
    {
     "q": "What does “vice versa” reverse?",
     "a": [
      "The pairing of summer and winter between the hemispheres."
     ]
    },
    {
     "q": "What is compared with the present in the final paragraph?",
     "a": [
      "The addressee’s feelings last April."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 100–130 words as a short explanatory note for a discussion group. Use a geographical cause, a historical process and a carefully scoped warning to illustrate different relationships between clauses. Keep each example’s content intact. You may reuse the full supplied sentences, adding a brief closing stance from the attested material.",
   "sub": "A good answer preserves cause versus time, the parallel development in the historical example, and the difference between an absent guarantee and certain failure.",
   "use": [
    "поскольку",
    "по мере того как",
    "гарантировать"
   ],
   "model": [
    "Вот три примера того, как могут быть связаны части длинного предложения. Первый пример объясняет причину: «Поскольку Монтевидео находится к югу от экватора, там лето, когда в Северном полушарии зима, и наоборот». Слово «когда» указывает здесь только на время. Во втором примере два процесса идут вместе: «По мере того как знание греческого языка ухудшалось, Запад оказался отрезанным от своих философских и научных греческих корней». В третьем примере автор предупреждает: «Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос». Это не значит, что любой план обязательно закончится неудачей. Автор говорит только о том, что гарантии нет. Поэтому читайте такие предложения медленно и не спешите с выводами. Опыт важен, но внимание ещё важнее.",
    "The model keeps three different clause relationships intact, names each one, and separates an absent guarantee from certain failure."
   ]
  }
 },
 {
  "level": "C2",
  "title": "Building and testing a spoken argument",
  "goal": "Use a scale, a consequence and a direct challenge to shape an argument while distinguishing persuasive force from evidence.",
  "can": [
   "Use не говоря уже о to build a scalar argument.",
   "Identify the rhetorical force of не имеет смысла and только время терять.",
   "Invite an explicit position with откровенно and по-твоему."
  ],
  "words": [
   [
    "опыт",
    "experience",
    "n",
    "opyt"
   ],
   [
    "важен",
    "important (short masculine form)",
    "adj",
    "vazhen"
   ],
   [
    "не имеет смысла",
    "makes no sense",
    "phrase",
    "ne imeet smysla"
   ],
   [
    "позволить",
    "to afford; to allow",
    "v",
    "pozvolitʹ"
   ],
   [
    "не говоря уже о",
    "let alone",
    "phrase",
    "ne govorya uzhe o"
   ],
   [
    "принесёт",
    "will bring",
    "v",
    "prinesyot"
   ],
   [
    "вреда",
    "harm (genitive form)",
    "n",
    "vreda"
   ],
   [
    "откровенно",
    "frankly",
    "adv",
    "otkrovenno"
   ],
   [
    "по-твоему",
    "in your opinion",
    "adv",
    "po-tvoemu"
   ],
   [
    "время терять",
    "to waste time",
    "phrase",
    "vremya teryatʹ"
   ]
  ],
  "grammar": {
   "title": "Scalar arguments, consequences and challenges",
   "summary": "Он не может себе позволить купить машину, не говоря уже о доме. means “He cannot afford a car, let alone a house”, placing the house further along a scale of expense.",
   "body": [
    "A scalar argument lets one limitation support a stronger conclusion. **Он не может себе позволить купить машину, не говоря уже о доме.** treats a house as a still less affordable purchase. **Не говоря уже о** works here because the audience can follow the intended scale; the phrase itself does not supply evidence about anyone’s finances.",
    "A consequence can make an appeal more concrete. **Курение принесёт тебе много вреда.** argues through predicted harm to the addressee, whereas **Опыт важен.** states a general value. Both are assertions in the supplied examples; neither sentence, by itself, supplies the supporting evidence a demanding audience might request.",
    "A strong challenge can target an explanation or dismiss the usefulness of further discussion. **Ваше объяснение не имеет смысла.** rejects the explanation. **С ним разговаривать — только время терять.** evaluates conversation with that person as wasted time. The second is broader and more dismissive; neither should be mistaken for a reasoned demonstration merely because it sounds decisive.",
    "An argument can also invite an explicit position instead of delivering one. **Скажи откровенно, что, по-твоему, правильно.** asks for a frank personal judgment. **Откровенно** requests candour and **по-твоему** marks whose assessment is being sought. This is a useful opening when the audience’s actual position is still unknown."
   ],
   "ex": [
    [
     "Он не может себе позволить купить машину, не говоря уже о доме.",
     "On ne mozhet sebe pozvolitʹ kupitʹ mashinu, ne govorya uzhe o dome. — He cannot afford to buy himself a car, let alone a house."
    ],
    [
     "Курение принесёт тебе много вреда.",
     "Kurenie prinesyot tebe mnogo vreda. — Smoking will do you a lot of harm."
    ],
    [
     "Опыт важен.",
     "Opyt vazhen. — Experience is important."
    ],
    [
     "Ваше объяснение не имеет смысла.",
     "Vashe obʺyasnenie ne imeet smysla. — Your explanation makes no sense."
    ],
    [
     "С ним разговаривать — только время терять.",
     "S nim razgovarivatʹ – tolʹko vremya teryatʹ. — Talking to him is just a waste of time."
    ],
    [
     "Скажи откровенно, что, по-твоему, правильно.",
     "Skazhi otkrovenno, chto, po-tvoemu, pravilʹno. — Say frankly what you think is right."
    ]
   ],
   "drills": [
    [
     "State that he cannot afford a car, let alone a house, preserving the scale in the example.",
     [
      "Он не может себе позволить купить машину, не говоря уже о доме."
     ]
    ],
    [
     "State the warning that smoking will do the addressee much harm.",
     [
      "Курение принесёт тебе много вреда."
     ]
    ],
    [
     "State concisely that experience is important.",
     [
      "Опыт важен."
     ]
    ],
    [
     "Challenge the addressee’s explanation as making no sense.",
     [
      "Ваше объяснение не имеет смысла."
     ]
    ],
    [
     "Dismiss talking to him as just wasting time.",
     [
      "С ним разговаривать — только время терять."
     ]
    ],
    [
     "Ask for a frank statement of what the addressee personally thinks is right.",
     [
      "Скажи откровенно, что, по-твоему, правильно."
     ]
    ]
   ],
   "mistake": [
    "С ним разговаривать — только время терять.",
    "Ваше объяснение не имеет смысла.",
    "For a task asking you to challenge the explanation itself, the first sentence is the wrong rhetorical target: it dismisses conversation with a third person. Both are grammatical; the correction addresses the explanation directly."
   ]
  },
  "dialogue": {
   "title": "Challenging a financial explanation",
   "lines": [
    [
     "A",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchitʹ obʺyasnenie. — I would like an explanation."
    ],
    [
     "B",
     "Он не может себе позволить купить машину, не говоря уже о доме.",
     "On ne mozhet sebe pozvolitʹ kupitʹ mashinu, ne govorya uzhe o dome. — He cannot afford to buy himself a car, let alone a house."
    ],
    [
     "A",
     "Ваше объяснение не имеет смысла.",
     "Vashe obʺyasnenie ne imeet smysla. — Your explanation makes no sense."
    ],
    [
     "B",
     "Скажи откровенно, что, по-твоему, правильно.",
     "Skazhi otkrovenno, chto, po-tvoemu, pravilʹno. — Say frankly what you think is right."
    ],
    [
     "A",
     "Опыт важен.",
     "Opyt vazhen. — Experience is important."
    ],
    [
     "B",
     "Думаю, я согласен.",
     "Dumayu, ya soglasen. — I think I agree."
    ]
   ],
   "qs": [
    {
     "q": "What scale does B invoke?",
     "a": [
      "A car followed by the more expensive house.",
      "The relative expense of a car and a house."
     ]
    },
    {
     "q": "Does A provide financial evidence for the objection?",
     "a": [
      "No.",
      "No, A offers an objection and a general statement about experience."
     ]
    }
   ]
  }
 },
 {
  "level": "C2",
  "title": "Explaining a specialist report accurately",
  "goal": "Adapt legal and scientific reports for a general audience while preserving attribution, limits and distinctions between outcomes.",
  "can": [
   "Retain по сообщениям полиции and как говорится в иске when relaying sourced claims.",
   "Distinguish a likely absence of уголовное обвинение from a finding about innocence.",
   "Preserve the difference between prevention and treatment when shortening a scientific report."
  ],
  "words": [
   [
    "по сообщениям полиции",
    "according to police reports",
    "phrase",
    "po soobshcheniyam politsii"
   ],
   [
    "предъявлено",
    "brought; formally presented",
    "v",
    "predʺyavleno"
   ],
   [
    "уголовное обвинение",
    "criminal charge",
    "phrase",
    "ugolovnoe obvinenie"
   ],
   [
    "в иске",
    "in the lawsuit",
    "phrase",
    "v iske"
   ],
   [
    "отходы",
    "waste",
    "n",
    "otkhody"
   ],
   [
    "санитарную обработку",
    "sanitation treatment (object form)",
    "phrase",
    "sanitarnuyu obrabotku"
   ],
   [
    "бактерии",
    "bacteria",
    "n",
    "bakterii"
   ],
   [
    "приток",
    "tributary",
    "n",
    "pritok"
   ],
   [
    "экспериментальная вакцина",
    "experimental vaccine",
    "phrase",
    "eksperimentalʹnaya vaktsina"
   ],
   [
    "явного эффекта",
    "a clear effect (genitive form)",
    "phrase",
    "yavnogo effekta"
   ],
   [
    "существующей инфекции",
    "an existing infection (oblique form)",
    "phrase",
    "sushchestvuyushchey infektsii"
   ]
  ],
  "grammar": {
   "title": "Preserving the claim when changing the audience",
   "summary": "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение. attributes a likely charging outcome to police reports rather than declaring innocence.",
   "body": [
    "Before simplifying, identify what the specialist sentence actually establishes. **По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение.** reports a probable charging outcome. **По сообщениям полиции** preserves the source and **скорее всего** preserves the uncertainty; the absence of charges is not an assertion that the driver did not hit the photographer.",
    "Keep an allegation attached to its source. In **Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити.**, **как говорится в иске** attributes the account to a lawsuit. A shorter version may omit geographical detail, but should retain that attribution and the reported sanitation-to-contamination link.",
    "Preserve distinctions that matter to a non-specialist reader. **Несмотря на то, что нашлась экспериментальная вакцина, способная снизить смертность от вируса Эбола, пока еще ни одно лекарство не продемонстрировало явного эффекта в лечении существующей инфекции.** contrasts a vaccine’s potential with the absence of demonstrated drug treatment effects at the time described. A summary must not turn it into a claim that the vaccine cures an existing infection. Treat this supplied passage as a language example, not a current medical update.",
    "A limitation and a benefit can both be essential. **Сама по себе практика правильного питания не приведет к высочайшим результатам, но она способна значительно повлиять на общее состояние здоровья молодых спортсменов.** distinguishes top performance from overall health. Removing either side would distort the message for a general audience, even if the remaining clause were easier to read."
   ],
   "ex": [
    [
     "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение.",
     "Po soobshcheniyam politsii, voditelyu avtomobilya, sbivshego fotografa, skoree vsego, ne budet predʺyavleno ugolovnoe obvinenie. — According to police reports, the driver of the vehicle that hit the photographer will most likely not face criminal charges."
    ],
    [
     "Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити.",
     "Kak govoritsya v iske, otkhody iz lagerya OON ne proshli nadlezhashchuyu sanitarnuyu obrabotku, v rezulʹtate chego bakterii popali v pritok reki Artibonit, odnoy iz krupneyshikh v Gaiti. — According to the lawsuit, waste from the UN camp did not undergo proper sanitation, as a result of which bacteria entered a tributary of the Artibonite River, one of the largest in Haiti."
    ],
    [
     "Несмотря на то, что нашлась экспериментальная вакцина, способная снизить смертность от вируса Эбола, пока еще ни одно лекарство не продемонстрировало явного эффекта в лечении существующей инфекции.",
     "Nesmotrya na to, chto nashlasʹ eksperimentalʹnaya vaktsina, sposobnaya snizitʹ smertnostʹ ot virusa Ebola, poka eshche ni odno lekarstvo ne prodemonstrirovalo yavnogo effekta v lechenii sushchestvuyushchey infektsii. — Although an experimental vaccine capable of reducing Ebola mortality was found, no drug has yet demonstrated a clear effect in treating an existing infection."
    ],
    [
     "Сама по себе практика правильного питания не приведет к высочайшим результатам, но она способна значительно повлиять на общее состояние здоровья молодых спортсменов.",
     "Sama po sebe praktika pravilʹnogo pitaniya ne privedet k vysochayshim rezulʹtatam, no ona sposobna znachitelʹno povliyatʹ na obshchee sostoyanie zdorovʹya molodykh sportsmenov. — Proper nutrition alone will not produce the highest results, but it can significantly affect young athletes’ overall health."
    ],
    [
     "Он предупреждает: \"Никто не может гарантировать, что какой-либо план действий в Ираке в текущей ситуации сможет остановить религиозную войну, растущее насилие или надвигающийся хаос\".",
     "On preduprezhdaet: \"Nikto ne mozhet garantirovatʹ, chto kakoy-libo plan deystviy v Irake v tekushchey situatsii smozhet ostanovitʹ religioznuyu voynu, rastushchee nasilie ili nadvigayushchiysya khaos\". — He warns: \"No one can guarantee that any plan of action in Iraq in the current situation will be able to stop religious war, growing violence or impending chaos.\""
    ],
    [
     "Они анализировали результаты.",
     "Oni analizirovali rezulʹtaty. — They analyzed the results."
    ]
   ],
   "drills": [
    [
     "Reproduce the police report about the driver and possible criminal charges, keeping both attribution and probability.",
     [
      "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение."
     ]
    ],
    [
     "Reproduce the lawsuit’s account of sanitation and bacteria entering the Artibonite tributary.",
     [
      "Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити."
     ]
    ],
    [
     "Reproduce the contrast between an experimental Ebola vaccine and demonstrated treatment of existing infection.",
     [
      "Несмотря на то, что нашлась экспериментальная вакцина, способная снизить смертность от вируса Эбола, пока еще ни одно лекарство не продемонстрировало явного эффекта в лечении существующей инфекции."
     ]
    ],
    [
     "Reproduce the distinction between nutrition’s effect on top performance and on general health.",
     [
      "Сама по себе практика правильного питания не приведет к высочайшим результатам, но она способна значительно повлиять на общее состояние здоровья молодых спортсменов."
     ]
    ],
    [
     "Give the short factual statement that they analyzed the results.",
     [
      "Они анализировали результаты."
     ]
    ]
   ],
   "mistake": [
    "По сообщениям полиции, водителю автомобиля, сбившего фотографа, не будет предъявлено уголовное обвинение.",
    "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение.",
    "The first version is grammatical but overstates the supplied report by removing its probability qualifier. Restore скорее всего to preserve the source’s degree of commitment."
   ]
  },
  "dialogue": {
   "title": "An editor checks a plain-language account",
   "lines": [
    [
     "A",
     "Я бы хотел получить объяснение.",
     "Ya by khotel poluchitʹ obʺyasnenie. — I would like an explanation."
    ],
    [
     "B",
     "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение.",
     "Po soobshcheniyam politsii, voditelyu avtomobilya, sbivshego fotografa, skoree vsego, ne budet predʺyavleno ugolovnoe obvinenie. — According to police reports, the driver of the vehicle that hit the photographer will most likely not face criminal charges."
    ],
    [
     "A",
     "Давайте начистоту.",
     "Davayte nachistotu. — Let us be frank."
    ],
    [
     "B",
     "Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити.",
     "Kak govoritsya v iske, otkhody iz lagerya OON ne proshli nadlezhashchuyu sanitarnuyu obrabotku, v rezulʹtate chego bakterii popali v pritok reki Artibonit, odnoy iz krupneyshikh v Gaiti. — According to the lawsuit, waste from the UN camp did not undergo proper sanitation, as a result of which bacteria entered a tributary of the Artibonite River, one of the largest in Haiti."
    ],
    [
     "A",
     "Думаю, я согласен.",
     "Dumayu, ya soglasen. — I think I agree."
    ],
    [
     "B",
     "Надеюсь, вы поняли.",
     "Nadeyusʹ, vy ponyali. — I hope you understood."
    ]
   ],
   "qs": [
    {
     "q": "What is the source of the contamination account?",
     "a": [
      "The lawsuit."
     ]
    },
    {
     "q": "What outcome is described as probable rather than certain?",
     "a": [
      "That criminal charges will not be brought against the driver."
     ]
    }
   ]
  },
  "text": {
   "title": "A report and its shorter restatement",
   "kind": "Article",
   "paras": [
    [
     "По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение. По сообщениям полиции, скорее всего, не будет предъявлено уголовное обвинение.",
     "Po soobshcheniyam politsii, voditelyu avtomobilya, sbivshego fotografa, skoree vsego, ne budet predʺyavleno ugolovnoe obvinenie. Po soobshcheniyam politsii, skoree vsego, ne budet predʺyavleno ugolovnoe obvinenie. — According to police reports, the driver of the vehicle that hit the photographer will most likely not face criminal charges. According to police reports, criminal charges will most likely not be brought."
    ],
    [
     "Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити. Как говорится в иске, отходы не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит.",
     "Kak govoritsya v iske, otkhody iz lagerya OON ne proshli nadlezhashchuyu sanitarnuyu obrabotku, v rezulʹtate chego bakterii popali v pritok reki Artibonit, odnoy iz krupneyshikh v Gaiti. Kak govoritsya v iske, otkhody ne proshli nadlezhashchuyu sanitarnuyu obrabotku, v rezulʹtate chego bakterii popali v pritok reki Artibonit. — According to the lawsuit, waste from the UN camp did not undergo proper sanitation, as a result of which bacteria entered a tributary of the Artibonite River, one of the largest in Haiti. According to the lawsuit, waste did not undergo proper sanitation, as a result of which bacteria entered a tributary of the Artibonite River."
    ],
    [
     "Сама по себе практика правильного питания не приведет к высочайшим результатам, но она способна значительно повлиять на общее состояние здоровья молодых спортсменов. Практика правильного питания способна значительно повлиять на общее состояние здоровья молодых спортсменов.",
     "Sama po sebe praktika pravilʹnogo pitaniya ne privedet k vysochayshim rezulʹtatam, no ona sposobna znachitelʹno povliyatʹ na obshchee sostoyanie zdorovʹya molodykh sportsmenov. Praktika pravilʹnogo pitaniya sposobna znachitelʹno povliyatʹ na obshchee sostoyanie zdorovʹya molodykh sportsmenov. — Proper nutrition alone will not produce the highest results, but it can significantly affect young athletes’ overall health. Proper nutritional practice can significantly affect young athletes’ overall health."
    ]
   ],
   "qs": [
    {
     "q": "Does the shorter police account establish innocence?",
     "a": [
      "No; it only reports a likely absence of charges."
     ]
    },
    {
     "q": "Which cause-and-effect link must the lawsuit summary retain?",
     "a": [
      "Inadequate sanitation followed by bacteria entering the tributary."
     ]
    },
    {
     "q": "Does the nutrition passage promise the highest performance?",
     "a": [
      "No."
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write an 80–150-word briefing for a general audience using two of the specialist reports in this unit. Keep the source of each claim visible. Preserve uncertainty about criminal charges, and retain the causal link in the lawsuit account. You may shorten background detail using only supplied wording. Include a short closing statement without adding a verdict about guilt or scientific proof.",
   "sub": "A good answer reduces background detail while preserving attribution, probability, and the scope of each claim. It does not present an allegation as an independently verified fact.",
   "use": [
    "по сообщениям полиции",
    "уголовное обвинение",
    "бактерии"
   ],
   "model": [
    "Коротко о двух сообщениях, которые легко понять неправильно. Первое касается дорожной аварии. По сообщениям полиции, водителю автомобиля, сбившего фотографа, скорее всего, не будет предъявлено уголовное обвинение. Это не означает, что водитель невиновен: полиция говорит лишь о том, что обвинение маловероятно. Второе сообщение касается судебного дела. Как говорится в иске, отходы из лагеря ООН не прошли надлежащую санитарную обработку, в результате чего бактерии попали в приток реки Артибонит, одной из крупнейших в Гаити. Подчеркнём, что это утверждают авторы иска, а сам по себе иск ещё ничего не доказывает. В обоих случаях важно помнить, кто говорит и насколько он уверен. Мы не делаем собственных выводов, а только передаём то, что сказано в источниках.",
    "The model retains the reported sources, the likelihood qualifier and the lawsuit’s causal chain, and says openly what each report does not establish."
   ]
  }
 }
]);
