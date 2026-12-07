import { advBlock } from './_adv.js';

// French B1–C2 depth block: 6 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_FR_4 = advBlock('fr', 44, [
 {
  "level": "A1",
  "title": "Ma voiture est rouge : colours, sizes and qualities",
  "goal": "Describe an object by its colour, size, price and quality with c'est or elle est + adjective.",
  "can": [
   "Name a colour after the noun: une voiture rouge, un livre noir",
   "Comment with c'est + adjective graded by très, trop, assez: C'est trop difficile",
   "Ask about and prefer a colour: Quelle couleur aimez-vous ? Je préfère le noir"
  ],
  "words": [
   [
    "rouge",
    "red",
    "adj"
   ],
   [
    "bleu",
    "blue",
    "adj"
   ],
   [
    "vert",
    "green",
    "adj"
   ],
   [
    "noir",
    "black",
    "adj"
   ],
   [
    "jaune",
    "yellow",
    "adj"
   ],
   [
    "couleur",
    "colour",
    "n"
   ],
   [
    "cher",
    "expensive",
    "adj"
   ],
   [
    "facile",
    "easy",
    "adj"
   ],
   [
    "difficile",
    "difficult",
    "adj"
   ],
   [
    "propre",
    "clean",
    "adj"
   ],
   [
    "ouvert",
    "open",
    "adj"
   ],
   [
    "veste",
    "jacket",
    "n"
   ],
   [
    "préférer",
    "to prefer",
    "v"
   ]
  ],
  "grammar": {
   "title": "Describing things: colours, sizes and c'est + adjective",
   "summary": "Ma voiture est rouge. (My car is red.) A colour adjective follows the noun and agrees with it; a general comment uses c'est + adjective.",
   "body": [
    "A colour adjective comes **after** the noun it describes, as French adjectives normally do: **J'ai une voiture rouge.** (I have a red car.) Only a few short adjectives such as nouvelle go before the noun, so the two can frame it: **J'ai une nouvelle voiture rouge.** The colour agrees with the noun in number: **Tes yeux sont rouges.** (Your eyes are red.) has a plural -s.",
    "To describe a specific thing you have named, use **il est / elle est** + adjective: **Le chat est noir.** (The cat is black.) **La voiture est jaune.** (The car is yellow.) **Elle est vieille.** (It is old, of a feminine noun.) To comment on something you point at, or on a whole situation, use **c'est** + adjective, which stays in the masculine singular: **C'est vert.** (It's green.) **C'est cher.** (This is expensive.) **C'est nouveau.** (It's new.)",
    "Grade the adjective with **très** (very), **trop** (too) and **assez** (quite, enough): **C'est très petit.** (It's very small.) **C'est trop difficile.** (It's too difficult.) **C'est assez grand.** (It's quite large.) The same words make a question with rising intonation or est-ce: **Est-ce trop petit ?** (Is it too small?) **C'est assez grand ?** (Is it large enough?)",
    "Ask about colour with **quelle couleur**: **Quelle couleur aimez-vous ?** (What colour do you like?) **As-tu ça dans une autre couleur ?** (Do you have this in another colour?) A colour used as a noun takes **le**: **J'aime le bleu.** (I like blue.) **Je préfère le noir.** (I prefer the black one.)",
    "For price, **cher** means expensive and **bon marché** means cheap; bon marché never changes its form: **C'est bon marché.** (It's cheap.) **Ce n'est pas cher.** (It isn't expensive.) **Ce pain coûte trop cher.** (This bread is too expensive.)"
   ],
   "ex": [
    [
     "Ma voiture est rouge.",
     "My car is red."
    ],
    [
     "J'ai une nouvelle voiture rouge.",
     "I have a new red car."
    ],
    [
     "Le chat est noir.",
     "The cat is black."
    ],
    [
     "C'est très petit.",
     "It's very small."
    ],
    [
     "C'est trop difficile.",
     "It's too difficult."
    ],
    [
     "Quelle couleur aimez-vous ?",
     "What colour do you like?"
    ]
   ],
   "drills": [
    [
     "Say in French: My car is red.",
     [
      "Ma voiture est rouge."
     ]
    ],
    [
     "Say in French: It's too difficult.",
     [
      "C'est trop difficile."
     ]
    ],
    [
     "Say in French: The cat is black.",
     [
      "Le chat est noir."
     ]
    ],
    [
     "Say in French: It's cheap.",
     [
      "C'est bon marché."
     ]
    ],
    [
     "Ask a stranger in French (vous): What colour do you like?",
     [
      "Quelle couleur aimez-vous ?"
     ]
    ],
    [
     "Ask in French: Is it too small?",
     [
      "Est-ce trop petit ?"
     ]
    ]
   ],
   "mistake": [
    "C'est une rouge voiture.",
    "C'est une voiture rouge.",
    "A colour adjective follows the noun in French; only a few short adjectives such as nouvelle go before it."
   ]
  },
  "dialogue": {
   "title": "Dans le magasin",
   "lines": [
    [
     "A",
     "Puis-je vous aider ?",
     "Can I help you?"
    ],
    [
     "B",
     "Je veux cette veste bleue.",
     "I want that blue jacket."
    ],
    [
     "A",
     "Elle est très belle.",
     "It's very beautiful."
    ],
    [
     "B",
     "Est-ce trop petit ?",
     "Is it too small?"
    ],
    [
     "A",
     "Non, c'est assez grand.",
     "No, it's large enough."
    ],
    [
     "B",
     "Avez-vous ça dans une autre couleur ?",
     "Do you have this in another colour?"
    ],
    [
     "A",
     "Oui, en rouge et en noir.",
     "Yes, in red and in black."
    ],
    [
     "B",
     "Je préfère le noir.",
     "I prefer the black one."
    ]
   ],
   "qs": [
    {
     "q": "Which jacket does the customer ask for first?",
     "a": [
      "the blue one",
      "a blue jacket"
     ]
    },
    {
     "q": "Which colour does the customer prefer in the end?",
     "a": [
      "black"
     ]
    }
   ]
  },
  "text": {
   "title": "Ma nouvelle voiture",
   "kind": "Story",
   "paras": [
    [
     "J'ai une nouvelle voiture rouge. Elle est très petite, mais elle est propre.",
     "I have a new red car. It is very small, but it is clean."
    ],
    [
     "Ma sœur a une grande voiture. Elle est très belle, mais elle est très chère. Ma voiture est bon marché.",
     "My sister has a big car. It is very beautiful, but it is very expensive. My car is cheap."
    ],
    [
     "Le chat est noir et la maison est jaune. J'aime le bleu, mais je préfère le rouge.",
     "The cat is black and the house is yellow. I like blue, but I prefer red."
    ]
   ],
   "qs": [
    {
     "q": "What colour is the narrator's new car?",
     "a": [
      "red"
     ]
    },
    {
     "q": "Is the sister's car cheap?",
     "a": [
      "no",
      "no, it is very expensive"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe three things you own (a car, a bag, a book, a jacket) in 5 or 6 short sentences: give the colour of each, say whether it is big or small, cheap or expensive, and which colour you prefer.",
   "sub": "Colour adjectives after the noun, c'est or elle est + adjective, très / trop / assez, cher and bon marché, quelle couleur and le + colour.",
   "use": [
    "rouge",
    "couleur"
   ],
   "model": [
    "J'ai une nouvelle voiture rouge. Elle est assez petite, mais elle est très chère. J'ai aussi un petit livre noir ; c'est un livre bon marché et très facile à lire. Ma veste bleue est trop grande, mais elle n'est pas chère. Quelle couleur aimez-vous ? Moi, j'aime le bleu, mais je préfère le rouge.",
    "Places every colour after its noun, uses c'est + noun for a comment and elle est for a named thing, and grades with assez, très and trop."
   ]
  }
 },
 {
  "level": "A2",
  "title": "Tu peux venir dîner ce soir ? Invitations and arrangements",
  "goal": "Invite someone, accept or decline politely, and fix a time and place to meet.",
  "can": [
   "Invite with vouloir or pouvoir + infinitive: Tu peux venir dîner ce soir ?",
   "Ask Es-tu libre ce soir ? and answer Je viens volontiers or Désolé, je ne peux pas",
   "Propose another time with à la place and fix a meeting: Rendez-vous devant l'entrée principale"
  ],
  "words": [
   [
    "libre",
    "free, available",
    "adj"
   ],
   [
    "dîner",
    "to have dinner",
    "v"
   ],
   [
    "théâtre",
    "theatre",
    "n"
   ],
   [
    "concert",
    "concert",
    "n"
   ],
   [
    "inviter",
    "to invite",
    "v"
   ],
   [
    "rendez-vous",
    "appointment, meeting",
    "n"
   ],
   [
    "volontiers",
    "gladly",
    "adv"
   ],
   [
    "bien sûr",
    "of course",
    "phrase"
   ],
   [
    "désolé",
    "sorry",
    "adj"
   ],
   [
    "à la place",
    "instead",
    "phrase"
   ],
   [
    "ce soir",
    "tonight, this evening",
    "phrase"
   ],
   [
    "week-end",
    "weekend",
    "n"
   ],
   [
    "entrée",
    "entrance",
    "n"
   ],
   [
    "demi-heure",
    "half an hour",
    "n"
   ]
  ],
  "grammar": {
   "title": "Inviting, accepting and declining: vouloir and pouvoir + infinitive",
   "summary": "Tu peux venir dîner ce soir ? (Can you come for dinner tonight?) An invitation is a question with veux / peux and a second verb in the infinitive.",
   "body": [
    "An invitation is a question built with **vouloir** or **pouvoir** and a second verb that stays in the **infinitive**: **Tu peux venir dîner ce soir ?** (Can you come for dinner tonight?) **Est-ce que tu veux venir manger chez nous ?** (Do you want to come and eat at our house?) With a stranger or a group use vous, and inversion makes it more formal: **Voulez-vous aller au théâtre ce soir ?** (Would you like to go to the theatre this evening?)",
    "Before inviting, ask whether the person is free with **libre**: **Es-tu libre ce soir ?** (Are you free tonight?) **Es-tu libre demain ?** (Are you free tomorrow?) A suggestion can also take the form **Pourquoi ne pas** + infinitive: **Pourquoi ne pas dîner avec nous ?** (Why not have dinner with us?)",
    "To accept, say **Bien sûr.** (Certainly.) or use **volontiers** (gladly): **Je viens volontiers avec toi ce soir.** (I am happy to come with you this evening.) To decline, start with **Désolé** and give the reason with ne … pas pouvoir or **Je suis occupé.** (I'm busy.), as in **Désolé, je ne peux pas aider.** (Sorry, I can't help.) Offer another day with **à la place** (instead): **Vous pouvez venir lundi à la place.** (You can come on Monday instead.)",
    "Fix the details with **À quelle heure … ?**: **À quelle heure pouvez-vous venir ?** (What time can you come?) Confirm with **On se voit** + time or **Rendez-vous** + place and time: **On se voit à 2 heures cet après-midi.** (See you at two this afternoon.) **Rendez-vous devant l'entrée principale à deux heures et demie.** (Let's meet in front of the main entrance at half past two.) **J'ai pris rendez-vous pour demain.** (I made an appointment for tomorrow.)"
   ],
   "ex": [
    [
     "Tu peux venir dîner ce soir ?",
     "Can you come for dinner tonight?"
    ],
    [
     "Voulez-vous aller au théâtre ce soir ?",
     "Would you like to go to the theatre this evening?"
    ],
    [
     "Es-tu libre ce soir ?",
     "Are you free tonight?"
    ],
    [
     "Je viens volontiers avec toi ce soir.",
     "I am happy to come with you this evening."
    ],
    [
     "Vous pouvez venir lundi à la place.",
     "You can come on Monday instead."
    ],
    [
     "On se voit à 2 heures cet après-midi.",
     "See you at two this afternoon."
    ]
   ],
   "drills": [
    [
     "Ask a friend in French: Are you free tonight?",
     [
      "Es-tu libre ce soir ?"
     ]
    ],
    [
     "Ask a friend in French: Can you come for dinner tonight?",
     [
      "Tu peux venir dîner ce soir ?"
     ]
    ],
    [
     "Ask a stranger in French (vous, inversion): Would you like to go to the theatre this evening?",
     [
      "Voulez-vous aller au théâtre ce soir ?"
     ]
    ],
    [
     "Say in French (vous): You can come on Monday instead.",
     [
      "Vous pouvez venir lundi à la place."
     ]
    ],
    [
     "Suggest in French: Why not have dinner with us?",
     [
      "Pourquoi ne pas dîner avec nous ?"
     ]
    ],
    [
     "Say in French: See you at two this afternoon.",
     [
      "On se voit à 2 heures cet après-midi."
     ]
    ]
   ],
   "mistake": [
    "Tu peux viens dîner ce soir ?",
    "Tu peux venir dîner ce soir ?",
    "After peux or veux the second verb stays in the infinitive (venir), as in Voulez-vous aller au théâtre ce soir ?"
   ]
  },
  "dialogue": {
   "title": "Une invitation",
   "lines": [
    [
     "A",
     "Es-tu libre ce soir ?",
     "Are you free tonight?"
    ],
    [
     "B",
     "Pourquoi ?",
     "Why?"
    ],
    [
     "A",
     "Tu peux venir dîner ce soir ?",
     "Can you come for dinner tonight?"
    ],
    [
     "B",
     "Désolé, je ne peux pas. Je suis occupé.",
     "Sorry, I can't. I'm busy."
    ],
    [
     "A",
     "Es-tu libre demain ?",
     "Are you free tomorrow?"
    ],
    [
     "B",
     "Oui, je viens volontiers avec toi.",
     "Yes, I'll gladly come with you."
    ],
    [
     "A",
     "Rendez-vous devant l'entrée principale à deux heures et demie.",
     "Let's meet in front of the main entrance at half past two."
    ],
    [
     "B",
     "D'accord, très bien.",
     "OK, very good."
    ]
   ],
   "qs": [
    {
     "q": "Why can B not come tonight?",
     "a": [
      "B is busy",
      "busy"
     ]
    },
    {
     "q": "Where and when will they meet?",
     "a": [
      "in front of the main entrance at half past two",
      "main entrance, 2:30"
     ]
    }
   ]
  },
  "text": {
   "title": "Un message pour Marie",
   "kind": "Letter",
   "paras": [
    [
     "Es-tu libre ce week-end ? Je serai à Boston ce week-end et j'aimerais aller au concert avec toi.",
     "Are you free this weekend? I'll be in Boston this weekend and I'd like to go to the concert with you."
    ],
    [
     "Le concert est samedi soir, à huit heures. Pourquoi ne pas dîner avec nous avant ? Tom vient volontiers aussi.",
     "The concert is on Saturday evening, at eight. Why not have dinner with us before? Tom is gladly coming too."
    ],
    [
     "Si tu ne peux pas venir samedi, tu peux venir dimanche à la place. Rendez-vous devant l'entrée principale à sept heures. À bientôt !",
     "If you can't come on Saturday, you can come on Sunday instead. Let's meet in front of the main entrance at seven. See you soon!"
    ]
   ],
   "qs": [
    {
     "q": "What does the writer invite Marie to?",
     "a": [
      "a concert",
      "dinner and a concert"
     ]
    },
    {
     "q": "What is the alternative if Saturday is impossible?",
     "a": [
      "Sunday",
      "come on Sunday instead"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short message (6 to 8 sentences) inviting a friend to do something this weekend: ask whether they are free, suggest an activity with veux or peux + infinitive, fix a time and place to meet, and say what to do if they cannot come.",
   "sub": "Es-tu libre … ?, a question with veux / peux + infinitive, a time and a meeting place, à la place for an alternative day.",
   "use": [
    "libre",
    "dîner",
    "à la place"
   ],
   "model": [
    "Salut Paul, es-tu libre samedi soir ? Tu peux venir dîner chez moi ? Marie et Tom viennent aussi. Après le dîner, nous allons au concert. Rendez-vous chez moi à sept heures. Si tu ne peux pas venir samedi, tu peux venir déjeuner dimanche à la place. Téléphone-moi avant vendredi. À bientôt !",
    "Asks about availability, invites with peux + infinitive, fixes a time and place, and offers an alternative day with à la place."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tu dois, tu devrais, tu n'es pas obligé : obligation, permission and advice",
  "goal": "Say what someone must, need not, may and may not do, and give advice with devrais and ferais mieux de.",
  "can": [
   "State an obligation with devoir or il faut que: Nous devons y aller maintenant",
   "Give advice with tu devrais and tu ferais mieux de + infinitive",
   "Say what is allowed or forbidden with avoir le droit de, ne pas être obligé de and interdit"
  ],
  "words": [
   [
    "devoir",
    "to have to, must",
    "v"
   ],
   [
    "obligé",
    "obliged, required",
    "adj"
   ],
   [
    "permission",
    "permission",
    "n"
   ],
   [
    "droit",
    "right (to do something)",
    "n"
   ],
   [
    "interdit",
    "forbidden",
    "adj"
   ],
   [
    "défense de",
    "no (doing something), prohibited",
    "phrase"
   ],
   [
    "autorisé",
    "allowed, authorised",
    "adj"
   ],
   [
    "fumer",
    "to smoke",
    "v"
   ],
   [
    "se reposer",
    "to rest",
    "v"
   ],
   [
    "trottoir",
    "pavement, sidewalk",
    "n"
   ],
   [
    "vélo",
    "bicycle",
    "n"
   ],
   [
    "pièce",
    "room",
    "n"
   ],
   [
    "déjeuner",
    "lunch",
    "n"
   ],
   [
    "règle",
    "rule",
    "n"
   ]
  ],
  "grammar": {
   "title": "Obligation, permission and advice: devoir, il faut que, avoir le droit de",
   "summary": "Puisque tu es fatiguée, tu devrais te reposer. (Since you're tired, you should rest.) Devoir in the present states an obligation; in the conditional it gives advice.",
   "body": [
    "An obligation is **devoir** + infinitive in the present: **Nous devons y aller maintenant.** (We must go now.) **Je dois apprendre le français.** (I must learn French.) **Tu dois partir.** (You have to go.) A necessity felt by the speaker can also be **il faut que** + subjunctive, the construction you already know: **Il faut que je travaille maintenant.** (I have to work now.)",
    "Advice uses devoir in the **conditional**: **Tu devrais faire ça.** (You should do that.) **On devrait toujours dire la vérité.** (You should always tell the truth.) **Puisque tu es fatiguée, tu devrais te reposer.** (Since you're tired, you should rest.) Stronger advice is **tu ferais mieux de** + infinitive: **Tu ferais mieux d'essayer quelque chose d'autre.** / **Vous feriez mieux d'essayer quelque chose d'autre.** (You'd better try something else.)",
    "The absence of obligation is **ne pas être obligé de** + infinitive: **Tu n'es pas obligé de venir me voir.** (You don't have to come and see me.) **Vous n'êtes pas obligé de le faire ici.** (You don't have to do it here.) Do not use il ne faut pas for this: **Il ne faut pas dire du mal des morts.** (You must not speak ill of the dead.) is a prohibition, not a permission.",
    "Permission is **avoir le droit de** + infinitive: **Tu as le droit d'apporter ton propre déjeuner à l'école.** (You may bring your own lunch to school.) In the negative it forbids: **Vous n'avez pas le droit de fumer dans cette pièce.** (You may not smoke in this room.) **On n'a pas le droit de rouler sur le trottoir à vélo.** (You are not allowed to ride your bike on the pavement.) Signs and rules use **interdit** and **défense de**: **Les chiens sont interdits.** (Dogs are forbidden.) **Défense de fumer dans le restaurant.** (No smoking in the restaurant.) A person who was given permission is **autorisé à**: **Tom n'était pas autorisé à dire à Mary tout ce qu'il savait.** (Tom wasn't allowed to tell Mary everything he knew.)"
   ],
   "ex": [
    [
     "Nous devons y aller maintenant.",
     "We must go now."
    ],
    [
     "Il faut que je travaille maintenant.",
     "I have to work now."
    ],
    [
     "Puisque tu es fatiguée, tu devrais te reposer.",
     "Since you're tired, you should rest."
    ],
    [
     "Tu ferais mieux d'essayer quelque chose d'autre.",
     "You'd better try something else."
    ],
    [
     "Tu n'es pas obligé de venir me voir.",
     "You don't have to come and see me."
    ],
    [
     "Vous n'avez pas le droit de fumer dans cette pièce.",
     "You may not smoke in this room."
    ]
   ],
   "drills": [
    [
     "Say in French: We must go now.",
     [
      "Nous devons y aller maintenant."
     ]
    ],
    [
     "Say to a friend in French: You should do that.",
     [
      "Tu devrais faire ça."
     ]
    ],
    [
     "Say to a friend in French: You'd better try something else.",
     [
      "Tu ferais mieux d'essayer quelque chose d'autre."
     ]
    ],
    [
     "Say in French (vous): You don't have to do it here.",
     [
      "Vous n'êtes pas obligé de le faire ici."
     ]
    ],
    [
     "Say in French (vous): You may not smoke in this room.",
     [
      "Vous n'avez pas le droit de fumer dans cette pièce."
     ]
    ],
    [
     "Say in French: Dogs are forbidden.",
     [
      "Les chiens sont interdits."
     ]
    ]
   ],
   "mistake": [
    "Tu n'es pas obligé venir me voir.",
    "Tu n'es pas obligé de venir me voir.",
    "obligé takes de before the infinitive, like avoir le droit de and tu ferais mieux de."
   ]
  },
  "dialogue": {
   "title": "À l'hôtel",
   "lines": [
    [
     "A",
     "Bonjour. Puis-je fumer dans la chambre ?",
     "Hello. May I smoke in the room?"
    ],
    [
     "B",
     "Non, vous n'avez pas le droit de fumer dans cette pièce.",
     "No, you may not smoke in this room."
    ],
    [
     "A",
     "D'accord. Je dois payer maintenant ?",
     "OK. Do I have to pay now?"
    ],
    [
     "B",
     "Non, vous n'êtes pas obligé de le faire ici. Vous pouvez payer demain.",
     "No, you don't have to do it here. You can pay tomorrow."
    ],
    [
     "A",
     "À quelle heure est le petit déjeuner ?",
     "What time is breakfast?"
    ],
    [
     "B",
     "À sept heures. Vous devriez venir tôt.",
     "At seven. You should come early."
    ],
    [
     "A",
     "Puis-je venir avec mon chien ?",
     "May I come with my dog?"
    ],
    [
     "B",
     "Désolé, les chiens sont interdits.",
     "Sorry, dogs are forbidden."
    ]
   ],
   "qs": [
    {
     "q": "May the guest smoke in the room?",
     "a": [
      "no"
     ]
    },
    {
     "q": "When does the guest have to pay?",
     "a": [
      "not now; tomorrow is fine",
      "tomorrow"
     ]
    },
    {
     "q": "Are dogs allowed in the hotel?",
     "a": [
      "no, dogs are forbidden",
      "no"
     ]
    }
   ]
  },
  "text": {
   "title": "Les règles de l'école",
   "kind": "Article",
   "paras": [
    [
     "Dans cette école, il y a des règles. Tu as le droit d'apporter ton propre déjeuner à l'école. Mais on n'a pas le droit de fumer.",
     "In this school there are rules. You may bring your own lunch to school. But smoking is not allowed."
    ],
    [
     "On n'a pas le droit de rouler sur le trottoir à vélo. Les chiens sont interdits. Défense de fumer dans le restaurant.",
     "You are not allowed to ride your bike on the pavement. Dogs are forbidden. No smoking in the restaurant."
    ],
    [
     "Tu n'es pas obligé de manger à l'école, mais tu dois arriver à l'heure. Puisque tu es nouveau, tu ferais mieux de demander à un professeur.",
     "You don't have to eat at school, but you must arrive on time. Since you are new, you'd better ask a teacher."
    ]
   ],
   "qs": [
    {
     "q": "What may pupils bring to school?",
     "a": [
      "their own lunch"
     ]
    },
    {
     "q": "What must a pupil do, even if eating at school is optional?",
     "a": [
      "arrive on time"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is starting at your school or workplace. Write them a note with the rules: what they must do, what they are allowed to do, what they need not do, what is forbidden, and one piece of advice. 80–150 words.",
   "sub": "devoir or il faut que for obligation, avoir le droit de for permission, ne pas être obligé de for no obligation, interdit or défense de for prohibition, devrais or ferais mieux de for advice.",
   "use": [
    "droit",
    "obligé",
    "interdit"
   ],
   "model": [
    "Bienvenue ! Ici, il y a quelques règles. Tu dois arriver à huit heures, mais tu n'es pas obligé de rester après six heures. Tu as le droit d'apporter ton propre déjeuner. Il est interdit de fumer dans les bureaux, et les chiens sont interdits. Puisque tu es nouveau, tu devrais demander de l'aide : tu ferais mieux de parler avec Marie, elle est très gentille. Si tu es malade, tu dois téléphoner avant neuf heures. Et si tu as une question, appelle-moi.",
    "Separates obligation (tu dois), no obligation (tu n'es pas obligé de), permission (tu as le droit de), prohibition (interdit) and advice (tu devrais, tu ferais mieux de)."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Car, donc, à cause de : cause and effect",
  "goal": "Link a cause and its effect within and across sentences with car, puisque, à cause de, grâce à, donc, alors, c'est pourquoi and par conséquent.",
  "can": [
   "Add a cause with car, puisque or comme and with à cause de, grâce à or en raison de + noun",
   "Draw the effect with donc, alors, c'est pourquoi or par conséquent",
   "Name the cause or the result with causer, provoquer and le résultat de"
  ],
  "words": [
   [
    "car",
    "for, because (after a comma)",
    "conj"
   ],
   [
    "puisque",
    "since (a reason the listener knows)",
    "conj"
   ],
   [
    "à cause de",
    "because of",
    "phrase"
   ],
   [
    "grâce à",
    "thanks to",
    "phrase"
   ],
   [
    "en raison de",
    "owing to (formal)",
    "phrase"
   ],
   [
    "donc",
    "therefore, so",
    "conj"
   ],
   [
    "alors",
    "so, then",
    "adv"
   ],
   [
    "c'est pourquoi",
    "that is why",
    "phrase"
   ],
   [
    "par conséquent",
    "consequently",
    "phrase"
   ],
   [
    "conséquence",
    "consequence",
    "n"
   ],
   [
    "résultat",
    "result",
    "n"
   ],
   [
    "cause",
    "cause",
    "n"
   ],
   [
    "causer",
    "to cause",
    "v"
   ],
   [
    "provoquer",
    "to cause, to bring about",
    "v"
   ],
   [
    "tempête",
    "storm",
    "n"
   ],
   [
    "dégâts",
    "damage",
    "n"
   ]
  ],
  "grammar": {
   "title": "Cause and effect: car, puisque, à cause de, grâce à, donc, c'est pourquoi",
   "summary": "Je suis tombé à vélo, alors j'ai mal à l'épaule. (I fell off my bike, so my shoulder hurts.) The cause comes first and alors introduces its effect.",
   "body": [
    "A cause added after the statement, following a comma, takes **car**: **Je connais ton nom, car je t’ai rencontré auparavant.** (I know your name, because I've met you before.) **La table n'est pas stable, car ses pieds sont de longueur inégale.** (The table wobbles because its legs are of unequal length.) A cause the listener already knows comes first with **puisque** or **comme**: **Puisque je suis ici, laisse-moi t'aider.** (Since I'm here, let me help you.) **Comme il a plu toute la journée, je suis resté à l'intérieur.** (Since it rained the whole day, I stayed indoors.)",
    "A cause expressed as a noun takes **à cause de** when the outcome is bad or neutral: **Ils ont été en retard à cause de la tempête.** (They were late because of the storm.) **Je ne pouvais pas respirer à cause de la fumée.** (I couldn't breathe because of the smoke.) When the outcome is good, use **grâce à**: **Cette chanteuse est devenue populaire grâce à son apparence physique.** (This singer became popular thanks to her looks.) Official notices prefer **en raison de**: **En raison de fortes chutes de neige, le trafic ferroviaire est interrompu.** (Owing to heavy snowfall, rail traffic is interrupted.)",
    "The effect is introduced by **donc**, **alors**, **c'est pourquoi** or, more formally, **par conséquent**: **Nous pensons, donc nous sommes.** (We think, therefore we are.) **Je suis tombé à vélo, alors j'ai mal à l'épaule.** (I fell off my bike, so my shoulder hurts.) **Elle va régulièrement chez le dentiste, c'est pourquoi elle a rarement mal aux dents.** (She goes to the dentist regularly, which is why she seldom has toothache.) **Je suis conscient de ne pas avoir un bon niveau ; par conséquent, j'ai besoin de pratiquer plus.** (I'm aware I'm not at a good level; consequently, I need to practise more.) These words can also open a new sentence and so link one sentence to the next.",
    "Cause and effect can be the verb or the noun itself: **C'est ce qui a causé notre problème.** (That's what caused our problem.) **La cigarette provoque des maladies.** (Cigarettes cause illness.) **Tous ces dégâts sont le résultat de la tempête.** (All this damage is the result of the storm.) **Il pense que c'est la chance qui est la cause de son succès.** (He thinks his success is due to luck.)"
   ],
   "ex": [
    [
     "La table n'est pas stable, car ses pieds sont de longueur inégale.",
     "The table wobbles because its legs are of unequal length."
    ],
    [
     "Comme il a plu toute la journée, je suis resté à l'intérieur.",
     "Since it rained the whole day, I stayed indoors."
    ],
    [
     "Ils ont été en retard à cause de la tempête.",
     "They were late because of the storm."
    ],
    [
     "Cette chanteuse est devenue populaire grâce à son apparence physique.",
     "This singer became popular thanks to her looks."
    ],
    [
     "Elle va régulièrement chez le dentiste, c'est pourquoi elle a rarement mal aux dents.",
     "She goes to the dentist regularly, which is why she seldom has toothache."
    ],
    [
     "Je suis conscient de ne pas avoir un bon niveau ; par conséquent, j'ai besoin de pratiquer plus.",
     "I'm aware I'm not at a good level; consequently, I need to practise more."
    ]
   ],
   "drills": [
    [
     "Say in French: They were late because of the storm.",
     [
      "Ils ont été en retard à cause de la tempête."
     ]
    ],
    [
     "Say in French, starting with Comme: Since it rained the whole day, I stayed indoors.",
     [
      "Comme il a plu toute la journée, je suis resté à l'intérieur."
     ]
    ],
    [
     "Say to a friend in French, starting with Puisque: Since I'm here, let me help you.",
     [
      "Puisque je suis ici, laisse-moi t'aider."
     ]
    ],
    [
     "Say in French, using alors: I fell off my bike, so my shoulder hurts.",
     [
      "Je suis tombé à vélo, alors j'ai mal à l'épaule."
     ]
    ],
    [
     "Say in French, formally with En raison de: Owing to heavy snowfall, rail traffic is interrupted.",
     [
      "En raison de fortes chutes de neige, le trafic ferroviaire est interrompu."
     ]
    ],
    [
     "Say in French: All this damage is the result of the storm.",
     [
      "Tous ces dégâts sont le résultat de la tempête."
     ]
    ]
   ],
   "mistake": [
    "Ils ont été en retard grâce à la tempête.",
    "Ils ont été en retard à cause de la tempête.",
    "grâce à introduces a cause with a welcome outcome; a storm that makes you late calls for à cause de."
   ]
  },
  "dialogue": {
   "title": "En retard au bureau",
   "lines": [
    [
     "A",
     "Pourquoi êtes-vous en retard ?",
     "Why are you late?"
    ],
    [
     "B",
     "Je suis tombé à vélo, alors j'ai mal à l'épaule.",
     "I fell off my bike, so my shoulder hurts."
    ],
    [
     "A",
     "Pourquoi êtes-vous venu à vélo ?",
     "Why did you come by bike?"
    ],
    [
     "B",
     "À cause de la pluie ma voiture est tombée en panne.",
     "Because of the rain my car broke down."
    ],
    [
     "A",
     "Vous devriez aller chez le médecin.",
     "You should go to the doctor."
    ],
    [
     "B",
     "Ce n'est pas nécessaire, car je vais déjà mieux.",
     "That's not necessary, because I'm already feeling better."
    ],
    [
     "A",
     "Puisque vous êtes ici, on peut commencer la réunion.",
     "Since you're here, we can start the meeting."
    ],
    [
     "B",
     "D'accord. Désolé pour le retard.",
     "OK. Sorry for the delay."
    ]
   ],
   "qs": [
    {
     "q": "Why does B's shoulder hurt?",
     "a": [
      "B fell off the bike",
      "a fall from the bike"
     ]
    },
    {
     "q": "Why did B come by bike?",
     "a": [
      "the car broke down because of the rain",
      "the car broke down"
     ]
    }
   ]
  },
  "text": {
   "title": "Après la tempête",
   "kind": "Article",
   "paras": [
    [
     "La semaine dernière, il y a eu une tempête. En raison de fortes chutes de neige, le trafic ferroviaire est interrompu. Beaucoup de gens ont été en retard à cause de la tempête.",
     "Last week there was a storm. Owing to heavy snowfall, rail traffic is interrupted. Many people were late because of the storm."
    ],
    [
     "Tous ces dégâts sont le résultat de la tempête. Des arbres sont tombés sur les voitures, c'est pourquoi les routes sont fermées. Les écoles sont fermées aussi, donc les enfants restent à la maison.",
     "All this damage is the result of the storm. Trees fell on the cars, which is why the roads are closed. The schools are closed too, so the children stay at home."
    ],
    [
     "Grâce à l'aide des voisins, personne n'a été blessé. Comme il fait encore très froid, les autorités demandent aux gens de rester chez eux. Par conséquent, la ville est très calme.",
     "Thanks to the neighbours' help, nobody was injured. Since it is still very cold, the authorities ask people to stay at home. Consequently, the town is very quiet."
    ]
   ],
   "qs": [
    {
     "q": "Why are the roads closed?",
     "a": [
      "trees fell on the cars",
      "fallen trees"
     ]
    },
    {
     "q": "Why was nobody injured?",
     "a": [
      "thanks to the neighbours' help"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Explain in writing why you were late for a meeting (or missed an appointment) and what happened as a result: give at least two causes and two consequences, using car or puisque as well as à cause de or grâce à. 80–150 words.",
   "sub": "car, puisque or comme for a clause; à cause de, grâce à, en raison de for a noun; donc, alors, c'est pourquoi, par conséquent for the effect, also at the start of a new sentence.",
   "use": [
    "car",
    "à cause de",
    "c'est pourquoi"
   ],
   "model": [
    "Je suis arrivé en retard à la réunion de ce matin, car ma voiture est tombée en panne à cause de la pluie. Comme il n'y avait pas de bus, j'ai pris mon vélo. Malheureusement, je suis tombé, alors j'ai mal à l'épaule ; c'est pourquoi je n'ai pas pu travailler cet après-midi. Grâce à l'aide d'un collègue, la réunion a quand même commencé à l'heure. Par conséquent, nous n'avons pas perdu de temps. Je vous prie de m'excuser. Demain, je partirai plus tôt !",
    "Chains two causes (car, à cause de, comme) to their effects (alors, c'est pourquoi, par conséquent) and contrasts a bad cause (à cause de) with a good one (grâce à)."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Le nombre de touristes a augmenté : describing data and trends",
  "goal": "Describe figures and their movement precisely: increases and falls with amounts, doubling, averages, shares and the pace of change.",
  "can": [
   "Report a movement with augmenter, diminuer, baisser or doubler and the amount with de + figure: augmenté de vingt pour cent",
   "Use le nombre de … a augmenté, ne cesse de + infinitive and de plus en plus for continuing change",
   "Give averages, multiples and shares: en moyenne, trois fois plus … que, la moitié, la plupart"
  ],
  "words": [
   [
    "augmenter",
    "to increase, to rise",
    "v"
   ],
   [
    "diminuer",
    "to decrease",
    "v"
   ],
   [
    "baisser",
    "to fall, to go down",
    "v"
   ],
   [
    "doubler",
    "to double",
    "v"
   ],
   [
    "progresser",
    "to progress, to advance",
    "v"
   ],
   [
    "augmentation",
    "increase, rise",
    "n"
   ],
   [
    "pour cent",
    "per cent",
    "phrase"
   ],
   [
    "en moyenne",
    "on average",
    "phrase"
   ],
   [
    "moitié",
    "half",
    "n"
   ],
   [
    "le double",
    "double, twice as much",
    "phrase"
   ],
   [
    "taux",
    "rate",
    "n"
   ],
   [
    "ventes",
    "sales",
    "n"
   ],
   [
    "bénéfices",
    "profits",
    "n"
   ],
   [
    "considérablement",
    "considerably",
    "adv"
   ],
   [
    "légèrement",
    "slightly",
    "adv"
   ],
   [
    "ces dernières années",
    "in recent years",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Describing data and trends: augmenter de, doubler, ne cesse de, en moyenne, pour cent",
   "summary": "Nos ventes ont augmenté de vingt pour cent cette année. (Our sales increased by twenty per cent this year.) The amount of a change follows the verb with de.",
   "body": [
    "A movement in a figure is a verb in the passé composé with avoir: **augmenter** (rise), **diminuer** or **baisser** (fall), **doubler** (double), **progresser** (advance). The amount of the change follows **de**: **Nos ventes ont augmenté de vingt pour cent cette année.** (Our sales increased by twenty per cent this year.) **Le prix du riz a augmenté de plus de trois pour cent.** (The price of rice rose by more than three per cent.) Without a figure the verb simply gives the direction: **Les taux d'intérêt ont augmenté.** (Interest rates rose.) **Le cours de l'action de la société a baissé.** (The company's share price has fallen.) **La qualité de leurs produits a diminué au fil des années.** (The quality of their products has gone down over the years.)",
    "When the subject is **le nombre de** + plural noun, the verb agrees with the singular nombre: **Le nombre de touristes a augmenté considérablement ces dernières années.** (The number of tourists has increased greatly in recent years.) **Le nombre de personnes souffrant de problèmes cardiaques a augmenté.** (The number of people suffering from heart disease has increased.) A change that is still going on is **ne cesse de** + infinitive: **Le nombre d'adhérents à notre association ne cesse d'augmenter.** (The membership of our association keeps on increasing.) A gradual change is **de plus en plus**: **L'industrie japonaise a de plus en plus recours aux robots.** (Japanese industry makes increasing use of robots.)",
    "Multiples and fractions: **doubler** takes a time frame with **en**: **Ses bénéfices ont doublé en deux ans.** (His profits have doubled in two years.) **Depuis les années 1980, l'Algérie a doublé sa population.** (Since the 1980s, Algeria has doubled its population.) Compare with **X fois plus … que**: **Ma chambre est trois fois plus grande que la tienne.** (My room is three times as large as yours.) **Le double** and **la moitié** are nouns followed by de: **Mon frère a payé le double du prix.** (My brother paid double the price.) **Il y a seulement la moitié du travail de fait.** (Only half the work is done.)",
    "Averages and shares: **en moyenne** goes after the verb or at the start: **Je fais en moyenne dix erreurs par jour.** (I make an average of ten mistakes a day.) **Je vais en moyenne au cinéma trois fois par semaine.** (On average I go to the cinema three times a week.) **La plupart de** + plural noun takes a plural verb: **La plupart des gens ne tombent pas malades à cause du virus.** (Most people don't get sick from the virus.) The pace is an adverb after the verb: **considérablement**, **légèrement** (**Trois personnes ont été légèrement blessées.**, Three people were slightly injured), **lentement** (**Les négociations ont progressé lentement.**, The negotiations progressed slowly)."
   ],
   "ex": [
    [
     "Nos ventes ont augmenté de vingt pour cent cette année.",
     "Our sales increased by twenty per cent this year."
    ],
    [
     "Le nombre de touristes a augmenté considérablement ces dernières années.",
     "The number of tourists has increased greatly in recent years."
    ],
    [
     "La qualité de leurs produits a diminué au fil des années.",
     "The quality of their products has gone down over the years."
    ],
    [
     "Ses bénéfices ont doublé en deux ans.",
     "His profits have doubled in two years."
    ],
    [
     "Le nombre d'adhérents à notre association ne cesse d'augmenter.",
     "The membership of our association keeps on increasing."
    ],
    [
     "Je fais en moyenne dix erreurs par jour.",
     "I make an average of ten mistakes a day."
    ]
   ],
   "drills": [
    [
     "Say in French: Interest rates rose.",
     [
      "Les taux d'intérêt ont augmenté."
     ]
    ],
    [
     "Say in French: Our sales increased by twenty per cent this year.",
     [
      "Nos ventes ont augmenté de vingt pour cent cette année."
     ]
    ],
    [
     "Say in French: The company's share price has fallen.",
     [
      "Le cours de l'action de la société a baissé."
     ]
    ],
    [
     "Say in French: His profits have doubled in two years.",
     [
      "Ses bénéfices ont doublé en deux ans."
     ]
    ],
    [
     "Say to a friend in French: My room is three times as large as yours.",
     [
      "Ma chambre est trois fois plus grande que la tienne."
     ]
    ],
    [
     "Say in French: The negotiations progressed slowly.",
     [
      "Les négociations ont progressé lentement."
     ]
    ]
   ],
   "mistake": [
    "Le nombre de touristes ont augmenté ces dernières années.",
    "Le nombre de touristes a augmenté considérablement ces dernières années.",
    "The verb agrees with the singular head noun le nombre, not with the plural touristes."
   ]
  },
  "dialogue": {
   "title": "Les chiffres de l'année",
   "lines": [
    [
     "A",
     "Avez-vous vu les chiffres de cette année ?",
     "Have you seen this year's figures?"
    ],
    [
     "B",
     "Oui. Nos ventes ont augmenté de vingt pour cent cette année.",
     "Yes. Our sales increased by twenty per cent this year."
    ],
    [
     "A",
     "Et les bénéfices ?",
     "And the profits?"
    ],
    [
     "B",
     "Ils ont doublé en deux ans.",
     "They have doubled in two years."
    ],
    [
     "A",
     "Et le nombre de clients ?",
     "And the number of customers?"
    ],
    [
     "B",
     "Le nombre de touristes a augmenté considérablement ces dernières années.",
     "The number of tourists has increased greatly in recent years."
    ],
    [
     "A",
     "Mais le cours de l'action ?",
     "But the share price?"
    ],
    [
     "B",
     "Le cours de l'action de la société a baissé.",
     "The company's share price has fallen."
    ]
   ],
   "qs": [
    {
     "q": "By how much did sales increase this year?",
     "a": [
      "twenty per cent",
      "20%"
     ]
    },
    {
     "q": "What has fallen?",
     "a": [
      "the company's share price",
      "the share price"
     ]
    }
   ]
  },
  "text": {
   "title": "Le tourisme en Laponie",
   "kind": "Article",
   "paras": [
    [
     "De nos jours, de nombreux Sâmes pratiquent des métiers modernes. Le tourisme constitue une importante source de revenus en Laponie, la région sâme.",
     "Today many Sámi work in modern trades. Tourism is an important source of income in Lapland, the Sámi region."
    ],
    [
     "Le nombre de touristes a augmenté considérablement ces dernières années. En moyenne, les visiteurs restent trois jours. Les visites sont moins chères pour les grands groupes.",
     "The number of tourists has increased greatly in recent years. On average, visitors stay three days. Tours are cheaper for large groups."
    ],
    [
     "Mais les prix ont augmenté de plus de dix pour cent en deux ans, et la moitié des habitants pensent que la région change trop vite. Le nombre de voitures ne cesse d'augmenter.",
     "But prices have risen by more than ten per cent in two years, and half the inhabitants think the region is changing too fast. The number of cars keeps on increasing."
    ]
   ],
   "qs": [
    {
     "q": "How long do visitors stay on average?",
     "a": [
      "three days"
     ]
    },
    {
     "q": "By how much have prices risen in two years?",
     "a": [
      "more than ten per cent"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Describe the figures of a company, a club or a town over the last few years (members, sales, prices, visitors): give at least three trends with figures, one average and one comparison. 100–130 words.",
   "sub": "augmenter / diminuer de + figure, doubler en + time, ne cesse de + infinitive, en moyenne, X fois plus … que, time frames such as cette année and ces dernières années.",
   "use": [
    "augmenter",
    "en moyenne",
    "pour cent"
   ],
   "model": [
    "Le nombre d'adhérents à notre association ne cesse d'augmenter : il a doublé en deux ans, passant de trois cents à six cents. En moyenne, nous avons gagné une douzaine de membres par mois. Les étudiants sont aujourd'hui deux fois plus nombreux que les retraités. Nos ventes de billets ont augmenté de vingt pour cent cette année, surtout grâce aux concerts du samedi. En revanche, nos bénéfices ont diminué de trois pour cent, car nous avons dû changer de salle. La nouvelle est trois fois plus grande que l'ancienne, mais le loyer est aussi plus élevé. Ces dernières années, le prix de la carte de membre n'a pas changé. Si les dépenses continuent d'augmenter, il faudra sans doute en parler.",
    "Gives several movements with figures and time frames, an average with en moyenne, multiples with deux fois and trois fois plus … que, and keeps the verb singular after le nombre de."
   ]
  }
 },
 {
  "level": "C1",
  "title": "Je ne suis pas tout à fait d'accord : conceding and disagreeing politely",
  "goal": "Disagree without offence: grant what is right, then object with a hedge and a concessive link.",
  "can": [
   "Agree partly with dans l'ensemble, la majeure partie and pas tout à fait d'accord",
   "Concede then turn with certes … mais, je reconnais que and il n'en reste pas moins que",
   "Object with je crains que, je doute que, je ne suis pas sûr que + subjunctive, même si, malgré and toutefois"
  ],
  "words": [
   [
    "d'accord",
    "in agreement",
    "phrase"
   ],
   [
    "tout à fait",
    "entirely, quite",
    "adv"
   ],
   [
    "dans l'ensemble",
    "on the whole",
    "phrase"
   ],
   [
    "reconnaître",
    "to admit, to acknowledge",
    "v"
   ],
   [
    "admettre",
    "to admit",
    "v"
   ],
   [
    "convaincu",
    "convinced",
    "adj"
   ],
   [
    "douter",
    "to doubt",
    "v"
   ],
   [
    "craindre",
    "to fear",
    "v"
   ],
   [
    "toutefois",
    "however",
    "adv"
   ],
   [
    "pourtant",
    "yet, and yet",
    "adv"
   ],
   [
    "malgré",
    "despite",
    "prep"
   ],
   [
    "même si",
    "even if, even though",
    "phrase"
   ],
   [
    "il n'en reste pas moins que",
    "the fact remains that",
    "phrase"
   ],
   [
    "coupable",
    "guilty",
    "adj"
   ],
   [
    "majeure partie",
    "greater part, most",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Conceding and disagreeing politely: dans l'ensemble, pas tout à fait, je crains que, il n'en reste pas moins que",
   "summary": "Je ne suis pas tout à fait d'accord avec toi. (I don't fully agree with you.) Partial agreement softens the disagreement that follows.",
   "body": [
    "Polite disagreement begins by measuring the agreement. **Dans l'ensemble, je suis d'accord avec vous.** (On the whole, I agree with you.) and **Je suis d'accord avec la majeure partie de ce qu'il dit.** (I agree with most of what he says.) grant the main point; **Je ne suis pas tout à fait d'accord avec toi.** (I don't fully agree with you.) is far softer than the flat **Je ne suis pas d'accord.** (I don't agree.)",
    "Next, concede what is right, then turn. **Certes** or **il est vrai que** opens the concession and **mais** the objection: **Certes, votre programme a du sens, mais je persiste à croire qu'il sera très difficile à réaliser.** (Admittedly, your plan makes sense, but I still think it will be very hard to carry out.) **Les femmes ont certes aujourd'hui davantage de droits. Mais elles avaient auparavant davantage de pouvoir.** You can also admit in the first person, **Je reconnais qu'il a raison.** (I admit that he is right.) **J'admets que cela est vrai.** (I admit it is true.), and then insist with **il n'en reste pas moins que**: **Il n'en reste pas moins qu'il est coupable.** (The fact remains that he is guilty.)",
    "The objection itself is hedged with a verb of fear or doubt, and the clause after **je crains que**, **je doute que** and **je ne suis pas sûr que** takes the **subjunctive**: **Je crains que cela ne fonctionne pas.** (I'm afraid it's not going to work out.) **Je doute que nous puissions le faire, même si nous le tentions.** (I doubt we could do it, even if we tried.) **Je ne suis pas sûr que ce soit une si bonne idée.** (I'm not sure this is such a good idea.) Or say that you remain unpersuaded: **Je n'en suis pas convaincue.** (I'm not convinced of that.) **Ton explication ne m'a pas convaincu.** (Your explanation didn't convince me.) Deny an implication with **Je ne dis pas que c'est de ta faute.** (I'm not saying this is your fault.)",
    "Concessive links hold the two sides together. **Même si** + indicative: **Même si je sais parler chinois, je ne peux pas le lire.** (Even though I can speak Chinese, I can't read it.) **Malgré** + noun: **Malgré toute sa richesse, il n'est pas généreux.** (Despite all his wealth, he is not generous.) Between sentences, **toutefois** and **cependant** mark the turn: **Ce boulot n'était pas très intéressant. Toutefois, la paie était bonne.** (That job wasn't very interesting. However, the pay was good.) **Il y a trois salles vides. Cependant, nous ne pouvons en utiliser aucune.** (There are three empty rooms. However, we can't use any of them.)"
   ],
   "ex": [
    [
     "Dans l'ensemble, je suis d'accord avec vous.",
     "On the whole, I agree with you."
    ],
    [
     "Je ne suis pas tout à fait d'accord avec toi.",
     "I don't fully agree with you."
    ],
    [
     "Certes, votre programme a du sens, mais je persiste à croire qu'il sera très difficile à réaliser.",
     "Admittedly, your plan makes sense, but I still think it will be very hard to carry out."
    ],
    [
     "Il n'en reste pas moins qu'il est coupable.",
     "The fact remains that he is guilty."
    ],
    [
     "Je ne suis pas sûr que ce soit une si bonne idée.",
     "I'm not sure this is such a good idea."
    ],
    [
     "Ce boulot n'était pas très intéressant. Toutefois, la paie était bonne.",
     "That job wasn't very interesting. However, the pay was good."
    ]
   ],
   "drills": [
    [
     "Say in French (vous): On the whole, I agree with you.",
     [
      "Dans l'ensemble, je suis d'accord avec vous."
     ]
    ],
    [
     "Say to a friend in French: I don't fully agree with you.",
     [
      "Je ne suis pas tout à fait d'accord avec toi."
     ]
    ],
    [
     "Say in French: The fact remains that he is guilty.",
     [
      "Il n'en reste pas moins qu'il est coupable."
     ]
    ],
    [
     "Say in French: I'm not sure this is such a good idea.",
     [
      "Je ne suis pas sûr que ce soit une si bonne idée."
     ]
    ],
    [
     "Say in French, with je crains que: I'm afraid it's not going to work out.",
     [
      "Je crains que cela ne fonctionne pas."
     ]
    ],
    [
     "Say in French, with je reconnais: I admit that he is right.",
     [
      "Je reconnais qu'il a raison."
     ]
    ]
   ],
   "mistake": [
    "Je ne suis pas sûr que c'est une si bonne idée.",
    "Je ne suis pas sûr que ce soit une si bonne idée.",
    "After a negated or doubting main clause (je ne suis pas sûr que, je doute que, je crains que) the subordinate verb is in the subjunctive: soit, puissions."
   ]
  },
  "dialogue": {
   "title": "Le nouveau programme",
   "lines": [
    [
     "A",
     "Qu'est-ce que vous pensez de mon programme ?",
     "What do you think of my plan?"
    ],
    [
     "B",
     "Dans l'ensemble, je suis d'accord avec vous.",
     "On the whole, I agree with you."
    ],
    [
     "A",
     "Mais vous n'êtes pas convaincu ?",
     "But you are not convinced?"
    ],
    [
     "B",
     "Certes, votre programme a du sens, mais je persiste à croire qu'il sera très difficile à réaliser.",
     "Admittedly, your plan makes sense, but I still think it will be very hard to carry out."
    ],
    [
     "A",
     "Nous avons le temps et l'argent.",
     "We have the time and the money."
    ],
    [
     "B",
     "Je ne suis pas sûr que ce soit une si bonne idée. Il n'en reste pas moins que le coût est très élevé.",
     "I'm not sure this is such a good idea. The fact remains that the cost is very high."
    ],
    [
     "A",
     "Je reconnais que vous avez raison sur ce point.",
     "I admit you are right on that point."
    ],
    [
     "B",
     "Je ne dis pas que c'est impossible. Toutefois, il faut un autre plan.",
     "I'm not saying it is impossible. However, we need another plan."
    ]
   ],
   "qs": [
    {
     "q": "Does B agree with the plan at all?",
     "a": [
      "partly; on the whole yes, but with doubts",
      "on the whole yes"
     ]
    },
    {
     "q": "What is B's main objection?",
     "a": [
      "the cost is very high",
      "it will be very hard to carry out and costs too much"
     ]
    }
   ]
  },
  "text": {
   "title": "Faut-il interdire les téléphones à l'école ?",
   "kind": "Opinion",
   "paras": [
    [
     "Beaucoup de parents pensent qu'il faut interdire les téléphones à l'école. Dans l'ensemble, je suis d'accord avec eux. Il est vrai que les élèves regardent leurs messages en classe.",
     "Many parents think phones must be banned at school. On the whole, I agree with them. It is true that pupils look at their messages in class."
    ],
    [
     "Certes, un téléphone est utile, mais il n'en reste pas moins que les élèves ne se concentrent pas. Même si les professeurs font de leur mieux, je doute que les règles actuelles fonctionnent.",
     "Admittedly, a phone is useful, but the fact remains that pupils do not concentrate. Even if the teachers do their best, I doubt that the current rules work."
    ],
    [
     "Je ne dis pas que les téléphones sont le seul problème. Toutefois, je crains que la situation ne devienne pire. Malgré les difficultés, il faut essayer.",
     "I'm not saying phones are the only problem. However, I fear the situation will get worse. Despite the difficulties, we must try."
    ]
   ],
   "qs": [
    {
     "q": "Does the writer agree with the parents?",
     "a": [
      "on the whole, yes",
      "yes, partly"
     ]
    },
    {
     "q": "What does the writer concede about phones?",
     "a": [
      "that a phone is useful"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A colleague has proposed a plan you only partly agree with. Write a reply that concedes what is right, states your objection politely with a hedge, and ends with a condition or an alternative. 100–130 words.",
   "sub": "dans l'ensemble or pas tout à fait, certes … mais or je reconnais que, il n'en reste pas moins que, je crains que / je doute que + subjunctive, toutefois or même si.",
   "use": [
    "dans l'ensemble",
    "tout à fait",
    "toutefois"
   ],
   "model": [
    "Chère collègue, merci pour votre proposition, que j'ai lue avec intérêt. Dans l'ensemble, je suis d'accord avec votre plan, mais je ne suis pas tout à fait convaincu par le calendrier. Certes, il est logique de commencer avant l'été, et je reconnais que le coût est raisonnable. Il n'en reste pas moins que le délai est très court. Je crains que nous ne puissions pas finir en deux mois, même si toute l'équipe travaille dur, car plusieurs d'entre nous seront en vacances en juillet. Je doute aussi que le client puisse nous répondre aussi vite. Toutefois, si vous acceptez un délai de trois mois, je soutiendrai le projet sans hésiter. Nous pourrions aussi commencer par la partie la plus simple. Qu'en pensez-vous ?",
    "Measures the agreement, concedes with certes and je reconnais que, insists with il n'en reste pas moins que, hedges with je crains que and je doute que + subjunctive, and closes with a condition after toutefois and an alternative."
   ]
  }
 }
]);
