import { advBlock } from './_adv.js';

// Catalan B1–C2 depth block: 3 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_CA_5 = advBlock('ca', 63, [
 {
  "level": "A2",
  "title": "Perdó pel retard: giving reasons",
  "goal": "Explain why something happened, or why you are late, and say what happened as a result.",
  "can": [
   "I can give a reason after the result with perquè: Menjo perquè tinc gana.",
   "I can put the reason first with com que: Com que estic malalt, no hi aniré.",
   "I can name a cause with a causa de and give the result with per això."
  ],
  "words": [
   [
    "a causa de",
    "because of",
    "prep"
   ],
   [
    "per això",
    "that is why, so",
    "conj"
   ],
   [
    "el retard",
    "delay, lateness",
    "n"
   ],
   [
    "perdó",
    "sorry",
    "phrase"
   ],
   [
    "la pressa",
    "hurry, rush",
    "n"
   ],
   [
    "la tempesta",
    "storm",
    "n"
   ],
   [
    "la reunió",
    "meeting",
    "n"
   ],
   [
    "cancel·lar",
    "to cancel",
    "v"
   ],
   [
    "el despertador",
    "alarm clock",
    "n"
   ],
   [
    "sonar",
    "to ring, to sound",
    "v"
   ],
   [
    "esmorzar",
    "to have breakfast",
    "v"
   ],
   [
    "el paraigua",
    "umbrella",
    "n"
   ],
   [
    "el taxi",
    "taxi",
    "n"
   ],
   [
    "a peu",
    "on foot",
    "adv"
   ],
   [
    "mitja hora",
    "half an hour",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Giving reasons: perquè, com que, a causa de, per això",
   "summary": "Use perquè after the result and com que when the reason comes first: Com que estic malalt, no hi aniré amb vostè. (Since I am ill, I won’t go there with you.)",
   "body": [
    "**Perquè** (because) joins a result to its reason. The result comes first: **Menjo perquè tinc gana.** (I eat because I am hungry.) Written as one word, it gives the answer; **per què**, two words, asks the question.",
    "When you want to start with the reason, begin with **com que** (since, as) and put a comma before the result: **Com que he viscut a Tòquio, conec bastant bé la ciutat.** (Since I have lived in Tokyo, I know the city quite well.)",
    "**A causa de** (because of) is followed by a noun: **Ells van arribar tard a causa de la tempesta.** (They arrived late because of the storm.)",
    "**Per això** (that is why) works the other way round: first the reason, then **per això** and the result. A text about snow says **la neu és enganxosa, per això necessita una empenta**: snow is sticky, and that is why it needs a push."
   ],
   "ex": [
    [
     "Ella no va poder venir perquè estava malalta.",
     "She couldn't come because she was ill."
    ],
    [
     "Menjo perquè tinc gana.",
     "I eat because I'm hungry."
    ],
    [
     "Com que estic malalt, no hi aniré amb vostè.",
     "As I'm sick, I won't go with you."
    ],
    [
     "Com que he viscut a Tòquio, conec bastant bé la ciutat.",
     "Since I lived in Tokyo, I know that city pretty well."
    ],
    [
     "Ells van arribar tard a causa de la tempesta.",
     "They arrived late because of the storm."
    ],
    [
     "El partit de beisbol va ser cancel·lat a causa de la pluja.",
     "The baseball game was cancelled because of the rain."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: I eat because I’m hungry.",
     [
      "Menjo perquè tinc gana."
     ]
    ],
    [
     "Say in Catalan: She couldn’t come because she was ill. (Use va poder and estava.)",
     [
      "Ella no va poder venir perquè estava malalta.",
      "No va poder venir perquè estava malalta."
     ]
    ],
    [
     "Say in Catalan: They arrived late because of the storm. (Use van arribar.)",
     [
      "Ells van arribar tard a causa de la tempesta.",
      "Van arribar tard a causa de la tempesta."
     ]
    ],
    [
     "Complete with two words meaning “since”: ___ tinc pressa, no puc esperar.",
     [
      "Com que"
     ]
    ],
    [
     "Complete with two words meaning “that is why”: Plou molt, ___ no volem sortir.",
     [
      "per això"
     ]
    ],
    [
     "Say in Catalan: Sorry for the delay.",
     [
      "Perdó pel retard."
     ]
    ]
   ],
   "mistake": [
    "Perquè estic malalt, no hi aniré.",
    "Com que estic malalt, no hi aniré.",
    "When the reason opens the sentence, use com que. Perquè normally follows the result: No hi aniré perquè estic malalt."
   ]
  },
  "dialogue": {
   "title": "Més val tard que mai",
   "lines": [
    [
     "A",
     "Per fi! Fa mitja hora que espero.",
     "At last! I’ve been waiting for half an hour."
    ],
    [
     "B",
     "Perdó pel retard. He perdut l'autobús.",
     "Sorry I’m late. I missed the bus."
    ],
    [
     "A",
     "I per què no m'has trucat?",
     "And why didn’t you call me?"
    ],
    [
     "B",
     "Perquè tenia pressa i he deixat el mòbil a casa.",
     "Because I was in a hurry and left my phone at home."
    ],
    [
     "A",
     "No has trobat cap taxi?",
     "Didn’t you find a taxi?"
    ],
    [
     "B",
     "No. Com que plou tant, tots van plens. Per això he vingut a peu.",
     "No. Since it’s raining so much, they’re all full. That’s why I came on foot."
    ],
    [
     "A",
     "Més val tard que mai.",
     "Better late than never."
    ],
    [
     "B",
     "Gràcies. Podem prendre un cafè? Tinc fred.",
     "Thanks. Can we have a coffee? I’m cold."
    ]
   ],
   "qs": [
    {
     "q": "How long has A been waiting?",
     "a": [
      "half an hour",
      "30 minutes"
     ]
    },
    {
     "q": "Why didn’t B call?",
     "a": [
      "B left the phone at home",
      "the phone was at home"
     ]
    },
    {
     "q": "Why did B come on foot?",
     "a": [
      "all the taxis were full",
      "there were no free taxis"
     ]
    }
   ]
  },
  "text": {
   "title": "Un matí de pluja",
   "kind": "Story",
   "paras": [
    [
     "Ahir la Maria es va despertar tard perquè el despertador no va sonar. Com que tenia pressa, va sortir de casa sense esmorzar. Feia mal temps i no portava paraigua.",
     "Yesterday Maria woke up late because the alarm clock did not ring. As she was in a hurry, she left home without having breakfast. The weather was bad and she had no umbrella with her."
    ],
    [
     "A causa de la tempesta, l'autobús no arribava. Per això la Maria va decidir anar a la feina a peu. Va arribar a l'oficina amb mitja hora de retard, cansada i amb gana.",
     "Because of the storm, the bus was not coming. That is why Maria decided to walk to work. She got to the office half an hour late, tired and hungry."
    ],
    [
     "A la sala no hi havia ningú. Va trucar a un company i ell li va dir: «S'ha cancel·lat la reunió d'avui». La Maria no estava enfadada. Com que ara tenia temps, va anar al bar i va esmorzar molt bé.",
     "There was nobody in the room. She called a colleague and he told her: “Today’s meeting has been cancelled.” Maria was not angry. Since she now had time, she went to the bar and had a very good breakfast."
    ]
   ],
   "qs": [
    {
     "q": "Why did Maria wake up late?",
     "a": [
      "the alarm clock did not ring",
      "her alarm didn’t go off"
     ]
    },
    {
     "q": "Why did she decide to walk?",
     "a": [
      "the bus was not coming because of the storm",
      "the bus didn’t come"
     ]
    },
    {
     "q": "Why was there nobody in the room?",
     "a": [
      "the meeting had been cancelled",
      "the meeting was cancelled"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You arrived late to something important yesterday. Write to a friend and explain what happened and why (6 to 8 sentences).",
   "sub": "Give at least three reasons, using perquè, com que and a causa de, and say what happened in the end with per això.",
   "use": [
    "a causa de",
    "per això",
    "la reunió"
   ],
   "model": [
    "Hola, Anna! Ahir vaig arribar tard a la feina. El despertador no va sonar i em vaig despertar a les nou. Com que tenia pressa, vaig sortir sense esmorzar. A causa de la pluja, el tren tenia retard, per això vaig agafar un taxi. Quan vaig arribar, la reunió ja havia començat. La directora no estava contenta i li vaig demanar perdó. Avui vull dormir més perquè estic molt cansat.",
    "Each event is tied to its cause with a different link, and the story stays in time order."
   ]
  }
 },
 {
  "level": "B2",
  "title": "Em va dir que fes exercici: reporting requests and advice",
  "goal": "Report what someone asked, advised or ordered, choosing the right mood and tense after que.",
  "can": [
   "I can report advice and orders in the past with the imperfect subjunctive: Em va dir que no expliqués mentides.",
   "I can tell a reported statement (va dir que era) from a reported request (va dir que fes).",
   "I can choose between demanar, aconsellar, proposar and the formal sol·licitar."
  ],
  "words": [
   [
    "aconsellar",
    "to advise",
    "v"
   ],
   [
    "sol·licitar",
    "to request (formal)",
    "v"
   ],
   [
    "ordenar",
    "to order",
    "v"
   ],
   [
    "proposar",
    "to propose, to suggest",
    "v"
   ],
   [
    "pregar",
    "to beg, to ask earnestly",
    "v"
   ],
   [
    "prometre",
    "to promise",
    "v"
   ],
   [
    "fer cas",
    "to pay attention, to take notice",
    "phrase"
   ],
   [
    "fer exercici",
    "to exercise",
    "phrase"
   ],
   [
    "la mentida",
    "lie",
    "n"
   ],
   [
    "els manifestants",
    "demonstrators, protesters",
    "n"
   ],
   [
    "la vorera",
    "pavement, sidewalk",
    "n"
   ],
   [
    "cridar",
    "to shout",
    "v"
   ],
   [
    "queixar-se",
    "to complain",
    "v"
   ],
   [
    "la paret",
    "wall",
    "n"
   ],
   [
    "arribar a un acord",
    "to reach an agreement",
    "phrase"
   ],
   [
    "la presidenta",
    "president, chairwoman",
    "n"
   ],
   [
    "el soroll",
    "noise",
    "n"
   ],
   [
    "dir la seva",
    "to have one’s say",
    "phrase"
   ]
  ],
  "grammar": {
   "title": "Reported requests and advice: va dir que fes",
   "summary": "A reported request takes the subjunctive: Em va dir que no expliqués mentides. (He told me not to tell lies.)",
   "body": [
    "**Dir que** has two meanings, and the verb after it shows which one you want. With the indicative it reports a statement: **La Maria va dir que ella no era capaç de fer-ho** (she said she was not able to). With the subjunctive it reports a request or an order: **Em va dir que no expliqués mentides** (he told me not to).",
    "The tense follows the moment of asking. When the request is present or future, use the present subjunctive: **Li diré que em truqui** (I’ll tell him to call me). When it was made in the past, use the imperfect subjunctive: **El metge de la Mary li va aconsellar que fes exercici.**",
    "You already know the imperfect subjunctive from **si tingués**. In these examples, the **-ar** verbs **explicar** and **tornar** give **expliqués** and **tornessin**, and the irregular verb **fer** gives **fes**. The **-ir** verb **obrir** gives **obrís**.",
    "The person who is asked is an indirect object: **em**, **li**, or **a** + noun. In formal reports **sol·licitar** can replace **demanar**: **la policia va sol·licitar als manifestants que tornessin a la vorera**. An order can also leave out the person addressed: **van ordenar que ningú no disparés** (they ordered that no one should shoot).",
    "Keep **demanar que** apart from **demanar si**. **La meva mare em va demanar si podia portar-li una mica de llet** reports a question; **em va demanar que li portés llet** reports a direct request."
   ],
   "ex": [
    [
     "Em va dir que no expliqués mentides.",
     "He told me not to tell lies."
    ],
    [
     "El metge de la Mary li va aconsellar que fes exercici.",
     "Mary's doctor advised her to exercise."
    ],
    [
     "No puc fer el que em va dir que fes.",
     "I can't do what he told me to do."
    ],
    [
     "La Maria va dir que ella no era capaç de fer-ho.",
     "Mary said that she wasn't able to do that."
    ],
    [
     "A les 11:20, la policia va sol·licitar als manifestants que tornessin a la vorera argumentant que havien de trobar l'equilibri entre el dret de protesta i l'augment del trànsit.",
     "At 11:20, the police asked the protesters to move back on to the pavement, stating that they needed to balance the right to protest with the traffic building up."
    ],
    [
     "Li diré que em truqui.",
     "I’ll tell him to call me."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: He told me not to tell lies. (Use va dir and explicar.)",
     [
      "Em va dir que no expliqués mentides.",
      "Ell em va dir que no expliqués mentides."
     ]
    ],
    [
     "Say in Catalan: Mary’s doctor advised her to exercise. (Start with El metge; use va aconsellar.)",
     [
      "El metge de la Mary li va aconsellar que fes exercici."
     ]
    ],
    [
     "Say in Catalan: I can’t do what he told me to do. (Use va dir.)",
     [
      "No puc fer el que em va dir que fes."
     ]
    ],
    [
     "Put the verb in the right form: Ahir em van demanar que (tornar, jo) ___ més tard.",
     [
      "tornés"
     ]
    ],
    [
     "Put the verb in the right form: Li diré que em (trucar) ___ demà. (a request)",
     [
      "truqui"
     ]
    ],
    [
     "Put the verb in the right form: Em va demanar que (obrir, jo) ___ la finestra.",
     [
      "obrís"
     ]
    ]
   ],
   "mistake": [
    "Em va demanar que faig l'informe.",
    "Em va demanar que fes l'informe.",
    "A request after demanar que needs the subjunctive, and a past request needs the imperfect subjunctive."
   ]
  },
  "dialogue": {
   "title": "Què et va dir la metgessa?",
   "lines": [
    [
     "A",
     "Què et va dir ahir la metgessa?",
     "What did the doctor tell you yesterday?"
    ],
    [
     "B",
     "Em va dir que mengés millor i que fes exercici cada dia.",
     "She told me to eat better and to exercise every day."
    ],
    [
     "A",
     "Jo et vaig dir el mateix fa un mes, i no em vas fer cas.",
     "I told you the same thing a month ago, and you took no notice."
    ],
    [
     "B",
     "Ja ho sé. També em va aconsellar que no continués treballant de nit.",
     "I know. She also advised me not to go on working at night."
    ],
    [
     "A",
     "I què faràs?",
     "And what will you do?"
    ],
    [
     "B",
     "No ho sé. La directora em va demanar que acabés l'informe abans de divendres.",
     "I don’t know. The director asked me to finish the report before Friday."
    ],
    [
     "A",
     "Doncs parla amb ella. Li pots demanar que et doni més temps.",
     "Then talk to her. You can ask her to give you more time."
    ],
    [
     "B",
     "Tens raó. Li diré que la metgessa no em deixa treballar de nit.",
     "You’re right. I’ll tell her that the doctor won’t let me work at night."
    ]
   ],
   "qs": [
    {
     "q": "What did the doctor tell B to do every day?",
     "a": [
      "exercise",
      "to exercise",
      "do exercise"
     ]
    },
    {
     "q": "Who wants the report before Friday?",
     "a": [
      "the director",
      "B’s director"
     ]
    },
    {
     "q": "What does A advise B to ask for?",
     "a": [
      "more time"
     ]
    }
   ]
  },
  "text": {
   "title": "Els estudiants del pis de dalt",
   "kind": "Story",
   "paras": [
    [
     "Fa un any, uns estudiants van llogar el pis de dalt. Cada nit hi havia música fins tard i ningú no podia dormir. Els veïns es van queixar. El senyor Pere va demanar als estudiants que tanquessin les finestres, però no li van fer cas.",
     "A year ago, some students rented the flat upstairs. Every night there was music until late and nobody could sleep. The neighbours complained. Mr Pere asked the students to close the windows, but they took no notice of him."
    ],
    [
     "Llavors la presidenta de la comunitat va proposar que tots els veïns es trobessin a casa seva. Abans de començar, els va pregar que parlessin sense cridar i que tothom digués la seva. Els estudiants van explicar que treballaven fins a mitjanit i que ningú no els havia dit mai que les parets eren tan primes.",
     "Then the chairwoman of the residents’ association proposed that all the neighbours should meet at her home. Before starting, she begged them to speak without shouting and asked that everyone have their say. The students explained that they worked until midnight and that nobody had ever told them that the walls were so thin."
    ],
    [
     "Al final van arribar a un acord. Els estudiants van prometre que farien menys soroll a la nit, i els veïns van acceptar que fessin una festa cada mes. El senyor Pere, que havia estat el més enfadat de tots, només va demanar una cosa: que la festa no comencés mai sense ell.",
     "In the end they reached an agreement. The students promised that they would make less noise at night, and the neighbours agreed to let them have a party every month. Mr Pere, who had been the angriest of all, asked for only one thing: that the party should never start without him."
    ]
   ],
   "qs": [
    {
     "q": "What did Mr Pere first ask the students to do?",
     "a": [
      "close the windows",
      "to close the windows"
     ]
    },
    {
     "q": "How did the chairwoman beg the neighbours to speak?",
     "a": [
      "without shouting"
     ]
    },
    {
     "q": "What was Mr Pere’s last request?",
     "a": [
      "that the party never start without him",
      "not to start the party without him"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "You shared a problem at work, at school or at home with two people, and each gave you different advice. Report what they told you to do and what you decided (80–150 words).",
   "sub": "Report at least three pieces of advice or requests with que + imperfect subjunctive, use two different reporting verbs, and end with your decision.",
   "use": [
    "aconsellar",
    "fer exercici",
    "fer cas"
   ],
   "model": [
    "Fa un mes estava molt cansat perquè treballava massa, i vaig demanar ajuda a dues persones. La metgessa em va aconsellar que mengés millor i que comencés a fer exercici. La meva germana, en canvi, em va dir que deixés la feina i que tornés a casa dels pares. No podia fer cas a totes dues. Al final vaig demanar a la directora que em donés dues setmanes de vacances, i ella va acceptar. Ara camino una hora cada dia, estic millor i encara tinc feina.",
    "Past reporting verbs are followed by the imperfect subjunctive throughout, and the two opinions are contrasted before the decision."
   ]
  }
 },
 {
  "level": "C1",
  "title": "La qual cosa, del qual: relative clauses in academic prose",
  "goal": "Build and follow dense argumentative sentences in which el qual, del qual and la qual cosa carry the links between ideas.",
  "can": [
   "I can attach a comment to a whole statement with la qual cosa, cosa que and per la qual cosa.",
   "I can use preposition + el qual: És un tema del qual se sol parlar poc.",
   "I can express “whose” with noun + del qual: una artista la vida de la qual …"
  ],
  "words": [
   [
    "la qual cosa",
    "which (referring to a whole statement)",
    "phrase"
   ],
   [
    "cosa que",
    "which, something that (referring to a whole statement)",
    "phrase"
   ],
   [
    "per la qual cosa",
    "for which reason, and so",
    "phrase"
   ],
   [
    "plantejar",
    "to raise, to frame (a question)",
    "v"
   ],
   [
    "transmetre",
    "to transmit, to convey",
    "v"
   ],
   [
    "adquirir",
    "to acquire",
    "v"
   ],
   [
    "negar",
    "to deny",
    "v"
   ],
   [
    "disposar de",
    "to have at one’s disposal",
    "v"
   ],
   [
    "facilitar",
    "to make easier, to facilitate",
    "v"
   ],
   [
    "eina",
    "tool",
    "n"
   ],
   [
    "la conclusió",
    "conclusion",
    "n"
   ],
   [
    "basar-se",
    "to be based",
    "v"
   ],
   [
    "refutar",
    "to refute",
    "v"
   ],
   [
    "renunciar",
    "to give up",
    "v"
   ],
   [
    "la hipòtesi",
    "hypothesis, assumption",
    "n"
   ],
   [
    "evident",
    "evident, obvious",
    "adj"
   ],
   [
    "precís",
    "precise",
    "adj"
   ],
   [
    "la traducció",
    "translation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Relatives with qual: del qual, la qual cosa, cosa que",
   "summary": "El qual links a noun to a clause through a preposition, and la qual cosa comments on a whole statement: És un tema del qual se sol parlar poc. (It is a subject that is not usually talked about much.)",
   "body": [
    "After a preposition, the relative **el qual, la qual, els quals, les quals** agrees with the noun it picks up, and the preposition is the one the clause requires. **Parlar de** gives **un tema del qual se sol parlar poc**; **per** gives **el motiu pel qual va anar-hi**. For things, **què** can do the same work after a short preposition: **la línia aèria amb què vola més sovint**.",
    "For “whose”, place the thing possessed first, with its article, and then **del qual, de la qual, dels quals** or **de les quals**. The form agrees with the possessor, not with the thing possessed. In **una artista la vida de la qual està dictada per un amor**, **la qual** is the artist. In **altres el lloc de treball dels quals és el lloc que acaben de deixar**, **dels quals** is plural because of **altres**, although **lloc** is singular.",
    "To comment on a whole statement rather than on one noun, use **la qual cosa** or **cosa que** after a comma. In **Alemanya era l'enemic comú a la Segona Guerra Mundial, la qual cosa va facilitar la col·laboració**, what made cooperation easier was not the war or Germany as such, but the whole fact just stated.",
    "With **per** the same phrase draws a consequence: the army’s weapons had been lost, **per la qual cosa l'exèrcit era més aviat feble**. Compare **per tant**, which can open a new sentence; **per la qual cosa** hangs the result on the statement before it, which suits reports and essays.",
    "When you read, ask two questions at each **qual**: which earlier noun has the same gender and number, and what is the preposition doing in the clause? If the form is **la qual cosa**, look for a whole statement instead."
   ],
   "ex": [
    [
     "És un tema del qual se sol parlar poc.",
     "It's a topic that's not often discussed."
    ],
    [
     "No sé el motiu pel qual va anar-hi.",
     "I don't know the reason why he went there."
    ],
    [
     "La història presentada a l'òpera francesa, per Camille Saint-Saens, és d'una artista \"la vida de la qual està dictada per un amor per les drogues i pel Japó\".",
     "The story presented in the French opera, by Camille Saint-Saens, is of an artist \"whose life is dictated by a love for drugs and Japan.\""
    ],
    [
     "Cada matí, la gent surt en cotxe dels petits pobles rurals per a anar al seu lloc de treball i passen al costat d'altres el lloc de treball dels quals és el lloc que acaben de deixar.",
     "Every morning, people leave small country towns in cars to go their workplace and are passed by others whose work destination is the place they have just left."
    ],
    [
     "Alemanya era l'enemic comú a la Segona Guerra Mundial, la qual cosa va facilitar la col·laboració entre la Unió Soviètica i els Estats Units. Amb l'armistici va arribar la topada de sistemes, processos i cultures, i tots dos països es van enemistar.",
     "Germany was a common enemy in World War 2, leading to cooperation between the USSR and USA. With the end of the war the clashes of system, process and culture led to the countries falling out."
    ],
    [
     "La majoria de les armes pesades i els subministraments de l'exèrcit britànic s'havien perdut a l'evacuació de Dunkerque, per la qual cosa l'exèrcit era més aviat feble.",
     "Most of the British Army’s heavy weapons and supplies had been lost in the evacuation of Dunkirk, so the army was fairly weak."
    ]
   ],
   "drills": [
    [
     "Say in Catalan: It’s a subject that is not usually talked about much. (Use del qual, se sol and poc.)",
     [
      "És un tema del qual se sol parlar poc."
     ]
    ],
    [
     "Say in Catalan: I don’t know the reason why he went there. (Use el motiu and va anar.)",
     [
      "No sé el motiu pel qual va anar-hi.",
      "No sé el motiu pel qual hi va anar."
     ]
    ],
    [
     "Say in Catalan: This is the reason why she entered university. (Use la raó and va entrar.)",
     [
      "Aquesta és la raó per la qual va entrar a la universitat."
     ]
    ],
    [
     "Join the two sentences with a relative that refers to the whole first statement: El text és curt. Això facilita la lectura.",
     [
      "El text és curt, la qual cosa facilita la lectura.",
      "El text és curt, cosa que facilita la lectura."
     ]
    ],
    [
     "Complete so that it means “whose books”: És una autora els llibres ___ són molt coneguts.",
     [
      "de la qual"
     ]
    ],
    [
     "Complete with article + qual: Són conceptes sense ___ no s'entén la teoria.",
     [
      "els quals"
     ]
    ]
   ],
   "mistake": [
    "El text és curt, lo qual facilita la lectura.",
    "El text és curt, la qual cosa facilita la lectura.",
    "Lo qual copies Spanish and is not standard Catalan. Use la qual cosa or cosa que."
   ]
  },
  "dialogue": {
   "title": "Una conclusió massa segura",
   "lines": [
    [
     "A",
     "He llegit el teu article. És interessant, però hi ha una afirmació amb la qual no estic d'acord.",
     "I’ve read your article. It’s interesting, but there’s one claim I don’t agree with."
    ],
    [
     "B",
     "Quina?",
     "Which one?"
    ],
    [
     "A",
     "Dius que, amb la traducció automàtica, aprendre idiomes ja no té sentit. És una conclusió de la qual no dones cap prova.",
     "You say that, with machine translation, learning languages no longer makes sense. It’s a conclusion for which you give no evidence."
    ],
    [
     "B",
     "És veritat, però és un text que vol fer pensar, no pas una recerca.",
     "That’s true, but it’s a text meant to make people think, not a research study."
    ],
    [
     "A",
     "Precisament per això has de ser més precís. També dius que tothom disposa d'aquestes eines, cosa que no és certa.",
     "That’s precisely why you have to be more precise. You also say that everyone has these tools at their disposal, which isn’t true."
    ],
    [
     "B",
     "Tens raó: hi ha llengües els parlants de les quals no en tenen cap.",
     "You’re right: there are languages whose speakers have none."
    ],
    [
     "A",
     "Doncs hauries de dir-ho. Un argument els límits del qual són clars sempre és més difícil de refutar.",
     "Then you should say so. An argument whose limits are clear is always harder to refute."
    ],
    [
     "B",
     "D'acord. Tornaré a escriure el darrer paràgraf, el to del qual, ara que hi penso, és massa segur.",
     "All right. I’ll rewrite the last paragraph, the tone of which, now that I think about it, is too confident."
    ]
   ],
   "qs": [
    {
     "q": "What is A’s objection to the conclusion about learning languages?",
     "a": [
      "B gives no evidence for it",
      "there is no proof for it"
     ]
    },
    {
     "q": "How does B first defend the text?",
     "a": [
      "it is meant to make people think, it is not research",
      "it’s not a research study"
     ]
    },
    {
     "q": "According to A, what makes an argument harder to refute?",
     "a": [
      "clear limits",
      "that its limits are clear"
     ]
    }
   ]
  },
  "text": {
   "title": "Traduir no és entendre",
   "kind": "Opinion",
   "paras": [
    [
     "Avui qualsevol mòbil tradueix un text en pocs segons, la qual cosa hauria semblat impossible fa unes dècades. Seria absurd negar els avantatges d'aquesta eina: hi ha viatgers, metges i estudiants per als quals una traducció ràpida, encara que tingui errors, és molt millor que el silenci. Ara bé, d'aquest fet evident se sol treure una conclusió que no ho és tant: que aprendre idiomes ha deixat de tenir sentit.",
     "Today any mobile phone translates a text in a few seconds, which would have seemed impossible a few decades ago. It would be absurd to deny the advantages of this tool: there are travellers, doctors and students for whom a quick translation, even if it has mistakes, is far better than silence. However, from this evident fact people tend to draw a conclusion that is not so evident: that learning languages has stopped making sense."
    ],
    [
     "Aquesta conclusió es basa en una hipòtesi segons la qual parlar consisteix només a transmetre informació. Però una conversa és també una relació, l'humor i el ritme de la qual no sempre arriben a la pantalla. Estudiar un idioma no és simplement adquirir un codi: és descobrir maneres de mirar el món en les quals mai no hauríem pensat, cosa que cap màquina no pot fer per nosaltres.",
     "This conclusion is based on an assumption according to which speaking consists only in conveying information. But a conversation is also a relationship, whose humour and rhythm do not always reach the screen. Studying a language is not simply acquiring a code: it is discovering ways of looking at the world that we would never have thought of, which no machine can do for us."
    ],
    [
     "Potser, doncs, hem de plantejar la qüestió d'una altra manera. No es tracta d'escollir entre la màquina i l'esforç, sinó de saber per a què volem cada cosa. Per entendre un menú o un horari, n'hi ha prou amb una pantalla; per entendre una persona, en canvi, cal un temps que ningú no ens pot estalviar. I és precisament aquest temps, tan poc útil en aparença, el que dona valor al resultat.",
     "Perhaps, then, we have to frame the question in another way. It is not a matter of choosing between the machine and effort, but of knowing what we want each thing for. To understand a menu or a timetable, a screen is enough; to understand a person, by contrast, takes time that nobody can spare us. And it is precisely this time, apparently of so little use, that gives the result its value."
    ]
   ],
   "qs": [
    {
     "q": "In the first paragraph, what does la qual cosa refer to?",
     "a": [
      "that any mobile phone translates a text in a few seconds",
      "that a phone can translate a text in seconds"
     ]
    },
    {
     "q": "What does the writer concede before disagreeing?",
     "a": [
      "that translation tools are useful",
      "the tools are useful"
     ]
    },
    {
     "q": "Which assumption about speaking does the writer reject?",
     "a": [
      "that it consists only in conveying information",
      "that speaking is only transmitting information"
     ]
    },
    {
     "q": "Why does the writer say the time is only “apparently” of little use?",
     "a": [
      "because it is what gives the result its value",
      "it gives value to the result"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A language school plans to replace all its classroom lessons with online ones. Write an opinion piece that concedes one advantage and then challenges the assumption behind the plan (100–130 words).",
   "sub": "Use la qual cosa or cosa que for a whole statement, one preposition + el qual and one “whose” construction; qualify your conclusion.",
   "use": [
    "la qual cosa",
    "la hipòtesi",
    "facilitar"
   ],
   "model": [
    "L'escola vol fer totes les classes per internet, la qual cosa pot facilitar la vida als alumnes que viuen lluny. És un avantatge la importància del qual ningú no pot negar. Tanmateix, la hipòtesi en la qual es basa la proposta és fàcil de refutar: no tothom disposa d'una bona connexió a casa ni d'una habitació tranquil·la per a estudiar. A més, hi ha estudiants per als quals la classe és l'únic lloc on poden parlar. No dic que calgui renunciar a internet; dic, més aviat, que convindria mantenir a l'escola les classes en les quals parlar és essencial i oferir les altres per internet a qui ho prefereixi.",
    "It concedes first, then attacks the assumption rather than the people, and limits the conclusion to certain classes; each qual points to a clear antecedent."
   ]
  }
 }
]);
