import { advBlock } from './_adv.js';

// Malagasy B1–C2 depth block: 7 units produced by the curriculum factory (scripts/curriculum/factory.mjs),
// every target-language string attested against the course's licensed corpora (scripts/curriculum/attest.mjs).
// Model-assisted authoring; awaiting native-speaker review.
export const EXT_ADV_MG = advBlock('mg', 25, [
 {
  "level": "A2",
  "title": "Any avaratra, any atsimo: where places are",
  "goal": "Say where a country, island or region lies using compass words and position words.",
  "can": [
   "Locate places with any avaratra, any atsimo, andrefana and atsinanana",
   "Say on top of, under and near with eo ambon’ny, ao ambanin’ny and akaikin’ny",
   "Ask Aiza …? and answer with a direction"
  ],
  "words": [
   [
    "avaratra",
    "north",
    "n"
   ],
   [
    "atsimo",
    "south",
    "n"
   ],
   [
    "andrefana",
    "west",
    "n"
   ],
   [
    "atsinanana",
    "east",
    "n"
   ],
   [
    "nosy",
    "island",
    "n"
   ],
   [
    "ranomasina",
    "sea",
    "n"
   ],
   [
    "morontsiraka",
    "coast",
    "n"
   ],
   [
    "faritra",
    "region, area",
    "n"
   ],
   [
    "ambony",
    "above, on top",
    "adv"
   ],
   [
    "ambany",
    "below, under",
    "adv"
   ],
   [
    "akaiky",
    "near",
    "adj"
   ],
   [
    "lavitra",
    "far",
    "adj"
   ],
   [
    "firenena",
    "country, nation",
    "n"
   ]
  ],
  "grammar": {
   "title": "Locating places: directions and positions",
   "summary": "Place phrases follow the predicate: Misy nosy ao anaty ranomasina means There are islands in the sea.",
   "body": [
    "The four compass words are **avaratra** (north), **atsimo** (south), **andrefana** (west) and **atsinanana** (east). Put the place word **any** (there, somewhere away from us) in front and they mean in the north, in the south and so on: **Any avaratra dia voafaritry ny Sahel ny faritra, ary any atsimo sy andrefana dia ny ranomasimbe Atlantika** (In the north the region is bounded by the Sahel, and in the south and west by the Atlantic Ocean).",
    "Compass words combine, with north or south first: **avaratra andrefana** (northwest) and **avaratra atsinanana** (northeast). A storm report says Fred **mikisaka makany avaratra andrefana** (is moving towards the northwest).",
    "When a direction word is followed by the place it is measured from, it links to that place with **-n’**, the noun-then-possessor order of Malagasy: **atsimon’ilay nosy** (south of the island), **andrefan’i Texas** (west of Texas). Example: **Ellsworth dia faritra atsimon’ilay nosy izay voadidin’ny ranomasina Bellingshausen**.",
    "Position words work the same way. **ambony** (above) becomes **ambon’ny** or **ambonin’ny** (on top of the), **ambany** (below) becomes **ambanin’ny** (under the), and **akaiky** (near) becomes **akaikin’ny** (near the). Put **eo** (there, nearby) or **ao** (there, inside) in front: **Misy rano miparitaka eo ambon’ny fefiloha** (Water is spilling over the levee); **Manify kokoa ny ao ambanin’ny maria** (It is thinner under the maria).",
    "The predicate still comes first and the subject last, so the place you are describing goes at the end: **Firenena nosy i Madagasikara** (Madagascar is an island country), literally island country, Madagascar. To ask where something is, put **Aiza** first: **Aiza i Madagasikara?**"
   ],
   "ex": [
    [
     "Misy nosy ao anaty ranomasina.",
     "There are islands in the sea."
    ],
    [
     "Any avaratra dia voafaritry ny Sahel ny faritra, ary any atsimo sy andrefana dia ny ranomasimbe Atlantika.",
     "In the north the region is bounded by the Sahel, and in the south and west by the Atlantic Ocean."
    ],
    [
     "Ellsworth dia faritra atsimon’ilay nosy izay voadidin’ny ranomasina Bellingshausen.",
     "Ellsworth is the region south of the peninsula, bounded by the Bellingshausen Sea."
    ],
    [
     "Misy rano miparitaka eo ambon’ny fefiloha mameno faritra 100 feet.",
     "Water is spilling over the levee in a section 100 feet wide."
    ],
    [
     "Manify kokoa ny ao ambanin’ny maria ary matevina kokoa ny ao ambanin’ny faritra avo.",
     "It is thinner under the maria and thicker under the highlands."
    ],
    [
     "Misy lavabato kiritika izay tsy maintsy lalovana akaikin'ny tampony, ambany ihany izy io no sady somary tery.",
     "There is a tiny cave near the top that must be passed through; it is quite low and a rather tight squeeze."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: There are islands in the sea.",
     [
      "Misy nosy ao anaty ranomasina."
     ]
    ],
    [
     "Say in Malagasy: Madagascar is an island country.",
     [
      "Firenena nosy i Madagasikara."
     ]
    ],
    [
     "Say in Malagasy: Where is Madagascar?",
     [
      "Aiza i Madagasikara?"
     ]
    ],
    [
     "Say in Malagasy, starting with Any: The Comoros are northwest of Madagascar.",
     [
      "Any avaratra andrefan’i Madagasikara i Kaomaoro."
     ]
    ],
    [
     "Say in Malagasy: Water is spilling over the levee in a section 100 feet wide.",
     [
      "Misy rano miparitaka eo ambon’ny fefiloha mameno faritra 100 feet."
     ]
    ],
    [
     "Say in Malagasy: The steel needle floats on top of the water because of surface tension.",
     [
      "Mitsingevana eo ambonin’ny rano ilay fanjaitra noho ny fihenjanana ambonin'ny ranoka."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Aiza i Kaomaoro?",
   "lines": [
    [
     "A",
     "Aiza i Madagasikara?",
     "Where is Madagascar?"
    ],
    [
     "B",
     "Ao amin’ny Ranomasim-be Indiana i Madagasikara.",
     "Madagascar is in the Indian Ocean."
    ],
    [
     "A",
     "Firenena nosy ve i Madagasikara?",
     "Is Madagascar an island country?"
    ],
    [
     "B",
     "Eny, firenena nosy i Madagasikara.",
     "Yes, Madagascar is an island country."
    ],
    [
     "A",
     "Misy nosy hafa ve eo akaiky?",
     "Are there other islands nearby?"
    ],
    [
     "B",
     "Eny, misy nosy kely maro.",
     "Yes, there are many small islands."
    ],
    [
     "A",
     "Aiza i Kaomaoro?",
     "Where are the Comoros?"
    ],
    [
     "B",
     "Any avaratra andrefan’i Madagasikara i Kaomaoro.",
     "The Comoros are northwest of Madagascar."
    ]
   ],
   "qs": [
    {
     "q": "In which ocean is Madagascar?",
     "a": [
      "The Indian Ocean",
      "Indian Ocean"
     ]
    },
    {
     "q": "Where are the Comoros, according to B?",
     "a": [
      "Northwest of Madagascar",
      "to the northwest of Madagascar"
     ]
    }
   ]
  },
  "text": {
   "title": "Ireo Nosin’ny Afrika Atsinanana",
   "kind": "Article",
   "paras": [
    [
     "Ireo Nosin’ny Afrika Atsinanana dia ao amin’ny Ranomasim-be Indiana manila ny morontsiraka atsinanan’I Afrika. Madagasikara no lehibe indrindra hatreto, ary tanibe iray mihitsy raha resaka bibidia.",
     "The East African Islands are in the Indian Ocean off the eastern coast of Africa. Madagascar is by far the biggest, and a continent on its own when it comes to wildlife."
    ],
    [
     "Ny ankamaroan’ireo nosy kely dia firenena tsy miankina na misy ifandraisany amin’i Frantsa, ary fantatra ho toy ny toeram-pialantsasatra amorontsiraka mihaja.",
     "Most of the smaller islands are independent nations, or associated with France, and known as luxury beach resorts."
    ],
    [
     "Nitondra ny fivavahana silamo ny arabo, ary niantraika be tao Kaomaoro sy Mayote izany. Nanomboka tamin’ny taonjato faha-15 ny fitaomana sy fanjanahantany eoropeanina tamin’ny nahitan’ilay Portogey mpikaroka tany vao Vasco da Gama ny Lalan’ny Cap mampifandray an’i Eoropa sy India.",
     "The Arabs brought Islam, and it took hold strongly in the Comoros and Mayotte. European influence and colonialism began in the 15th century, when the Portuguese explorer Vasco da Gama found the Cape Route linking Europe and India."
    ]
   ],
   "qs": [
    {
     "q": "In which ocean are the East African Islands?",
     "a": [
      "The Indian Ocean",
      "Indian Ocean"
     ]
    },
    {
     "q": "Which island is the biggest?",
     "a": [
      "Madagascar"
     ]
    },
    {
     "q": "Who brought Islam to the islands?",
     "a": [
      "The Arabs",
      "Arabs"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write a short description (80–150 words) of where your country or an island you know lies: which sea it is in, what lies to the north, south, east and west of it, and what is near it.",
   "sub": "A good answer uses any with compass words, the -n’ link (andrefan’i …), misy for what is there, and ends the sentence with the place being described.",
   "use": [
    "avaratra",
    "nosy",
    "akaiky"
   ],
   "model": [
    "Firenena nosy i Madagasikara. Ao amin’ny Ranomasim-be Indiana i Madagasikara. Any avaratra andrefan’i Madagasikara i Kaomaoro. Misy nosy kely maro eo akaiky. Misy nosy ao anaty ranomasina.",
    "The model keeps the predicate first and the place last, and uses any avaratra andrefan’i to give a direction from a named place."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Nilaza … fa: reporting what someone said",
  "goal": "Report what people said, both in your own words with nilaza … fa and as a quotation with hoe and hoy.",
  "can": [
   "Report a statement with Nilaza X fa …",
   "Quote words exactly with hoe before the quote or hoy after it",
   "Report a prediction with nilaza fa … mety …"
  ],
  "words": [
   [
    "nilaza",
    "said",
    "v"
   ],
   [
    "milaza",
    "say, tell",
    "v"
   ],
   [
    "hoy",
    "said (after a quotation)",
    "particle"
   ],
   [
    "hoe",
    "that, saying (introduces words or a name)",
    "particle"
   ],
   [
    "tatitra",
    "report",
    "n"
   ],
   [
    "tranga",
    "case, incident",
    "n"
   ],
   [
    "manadihady",
    "investigate",
    "v"
   ],
   [
    "naratra",
    "injured",
    "adj"
   ],
   [
    "ratra",
    "injury",
    "n"
   ],
   [
    "voatatitra",
    "reported",
    "adj"
   ],
   [
    "mponina",
    "residents, population",
    "n"
   ],
   [
    "nipoaka",
    "exploded",
    "v"
   ],
   [
    "polisy",
    "police",
    "n"
   ]
  ],
  "grammar": {
   "title": "Reporting speech: nilaza fa, hoe and hoy",
   "summary": "Nilaza ny polisy fa … means The police said that …; the reported words follow fa.",
   "body": [
    "To report what someone said, start with **nilaza** (said, the past form of **milaza**), then the speaker, then **fa** (that) and the reported clause: **Nilaza ny biraon’ny governora fa ny sivy ambin’ny folo amin’ireo maratra dia polisy** (The governor’s office said nineteen of the injured were police officers). The verb comes first, as always in Malagasy.",
    "The reported clause after **fa** keeps the tense of the original words. In **Nilaza ihany koa ny tafika an-dranomasina amerikanina fa manadihady ilay tranga izy ireo**, the verb stays present, **manadihady** (are investigating), where English shifts to were investigating.",
    "A reported prediction keeps its future or possibility words too: **Nilaza i Pittman fa any amin'ny herinandro ambony any vao mety hihatsara ny toetrandro** (Pittman said conditions might only improve next week). **mety** (may) and the future **h-** form stay inside the fa-clause.",
    "To quote exact words, put **hoe** before the quotation: **Nilaza izy hoe, “zava-doza ity raharaha ity…”** (He said, “This case is serious…”). Or give the quotation first and add **hoy** + the speaker after it: **Izy dia nanamboatra lakolosim-baravarana misy WiFi, hoy izy** (He built a WiFi door bell, he said)."
   ],
   "ex": [
    [
     "Nilaza ihany koa ny tafika an-dranomasina amerikanina fa manadihady ilay tranga izy ireo.",
     "The US Navy also said they were investigating the incident."
    ],
    [
     "Nilaza ny biraon’ny governora fa ny sivy ambin’ny folo amin’ireo maratra dia polisy.",
     "The governor's office said nineteen of the injured were police officers."
    ],
    [
     "Nilaza ny polisy fa efa teo nandritra ny iray andro teo ilay faty raha ny fahitana azy.",
     "Police said that the body appeared to have been there for about a day."
    ],
    [
     "Nilaza i Pittman fa any amin'ny herinandro ambony any vao mety hihatsara ny toetrandro.",
     "Pittman suggested that conditions wouldn't improve until sometime next week."
    ],
    [
     "Nilaza izy hoe, “zava-doza ity raharaha ity. Matokia fa efa manao izay azo atao ny rafitra misy eto aminay.”",
     "He went on to say, \"This case is serious. Rest assured that our system is working as well as it should.\""
    ],
    [
     "Izy dia nanamboatra lakolosim-baravarana misy WiFi, hoy izy.",
     "He built a WiFi door bell, he said."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: The US Navy also said they were investigating the incident.",
     [
      "Nilaza ihany koa ny tafika an-dranomasina amerikanina fa manadihady ilay tranga izy ireo."
     ]
    ],
    [
     "Say in Malagasy: He built a WiFi door bell, he said.",
     [
      "Izy dia nanamboatra lakolosim-baravarana misy WiFi, hoy izy."
     ]
    ],
    [
     "Say in Malagasy: Police said that the body appeared to have been there for about a day.",
     [
      "Nilaza ny polisy fa efa teo nandritra ny iray andro teo ilay faty raha ny fahitana azy."
     ]
    ],
    [
     "Say in Malagasy: The governor's office said nineteen of the injured were police officers.",
     [
      "Nilaza ny biraon’ny governora fa ny sivy ambin’ny folo amin’ireo maratra dia polisy."
     ]
    ],
    [
     "Say in Malagasy: Police said they suspect an alleged Daesh (ISIL) militant of responsibility for the attack.",
     [
      "Nilaza ny polisy fa miahiahy miaramilan’ny Daesh (ISIL) ho tomponandraikitra tamin’ny fanafihana izy ireo."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Inona ny vaovao?",
   "lines": [
    [
     "A",
     "Inona ny vaovao?",
     "What's new?"
    ],
    [
     "B",
     "Araka ireo tatitra, nisy ampahan-trano fanofa iray tany amin’ny Macbeth Street nipoaka noho ny fiparitahan’ny gazy.",
     "According to reports, an apartment on Macbeth Street exploded because of a gas leak."
    ],
    [
     "A",
     "Tsy mampino! Nisy naratra ve?",
     "Unbelievable! Was anyone injured?"
    ],
    [
     "B",
     "Tsy nisy ratra mafy voatatitra.",
     "No serious injuries were reported."
    ],
    [
     "A",
     "Ary ny trano? Nisy olona tao ve?",
     "And the building? Was anyone inside?"
    ],
    [
     "B",
     "Nilaza izy ireo fa tsy nisy olona tao amin’ilay trano.",
     "They said there was no one inside the building."
    ],
    [
     "A",
     "Ary ny mponina?",
     "And the residents?"
    ],
    [
     "B",
     "Tamin’izany fotoana izany dia manakaiky ny mponina 100 no nafindra toerana.",
     "At the time, nearly 100 residents were evacuated from the area."
    ]
   ],
   "qs": [
    {
     "q": "What caused the explosion?",
     "a": [
      "A gas leak",
      "gas"
     ]
    },
    {
     "q": "How many residents were moved away?",
     "a": [
      "Nearly 100",
      "about 100",
      "100"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Voalohany, avy eo, taorian’izay: telling events in order",
  "goal": "Tell a sequence of past events in order with first, then, before, after and finally.",
  "can": [
   "Order steps with voalohany aloha, avy eo, taorian’izay and ny farany",
   "Place events with talohan’ny … and taorian’ny …",
   "Close a sequence with ho famaranana"
  ],
  "words": [
   [
    "voalohany aloha",
    "first of all",
    "phrase"
   ],
   [
    "avy eo",
    "then, next",
    "phrase"
   ],
   [
    "talohan’ny",
    "before (the)",
    "prep"
   ],
   [
    "taorian’ny",
    "after (the)",
    "prep"
   ],
   [
    "taorian’izay",
    "after that, afterwards",
    "phrase"
   ],
   [
    "ny farany",
    "in the end, finally",
    "phrase"
   ],
   [
    "ho famaranana",
    "to finish, finally",
    "phrase"
   ],
   [
    "nandritra",
    "during",
    "prep"
   ],
   [
    "nandresy",
    "defeated, won",
    "v"
   ],
   [
    "niofana",
    "trained",
    "v"
   ],
   [
    "nosoloina",
    "was replaced",
    "v"
   ],
   [
    "fahitalavitra",
    "television",
    "n"
   ]
  ],
  "grammar": {
   "title": "Sequencing events: voalohany, avy eo, taorian’ny",
   "summary": "Avy eo means then: Avy eo i Maroochydore dia nandresy an’i Caboolture (Maroochydore then defeated Caboolture).",
   "body": [
    "Open a sequence with **voalohany aloha** (first of all) and link it to the action with **dia**: **Voalohany aloha dia mila mipika ny famonoana an’ilay jiro na tsoahina ny kabla** (First, the switch for the light needs to be turned off or the cable disconnected).",
    "**avy eo** (then, next) moves the story on. It can open the sentence, **Avy eo i Maroochydore dia nandresy an’i Caboolture** (Maroochydore then defeated Caboolture), or follow **dia** in the middle: **Niofana ho lasa dokoteram-behivavy izy dia avy eo niasa tao amin’ny Hopitalim-behivavy Nasionaly** (He trained as an obstetrician and then worked at the National Women’s Hospital).",
    "**talohan’ny** (before the) and **taorian’ny** (after the) are followed by a noun or event: **Talohan’ny Simpsons dia niasa tamina fandaharana maro … i Simon** (Before The Simpsons Simon had worked on several shows); **Niaina fotoam-pilaminana lava i Angletera taorian’ny fakana indray an’i Danelaw** (England had a long period of peace after the reconquest of the Danelaw). As in the first example, a time phrase placed at the front is joined to the rest by **dia**.",
    "**taorian’izay** (after that) refers back to the last event: **… nentina tany amin’ny hôpitaly i Gibson nefa maty fotoana fohy taorian’izay** (Gibson was taken to hospital but died shortly afterwards). End a sequence with **ny farany** (in the end) or **Ho famaranana** (to finish): **Ho famaranana, ny tarika mpandiha Tiorka Fire of Anatolia dia nanao ny seho “Troy”**."
   ],
   "ex": [
    [
     "Voalohany aloha dia mila mipika ny famonoana an’ilay jiro na tsoahina ny kabla.",
     "First, the switch for the light fixture needs to be turned off or the cable disconnected."
    ],
    [
     "Avy eo i Maroochydore dia nandresy an’i Caboolture nandritra ny Famaranana Savaranonando.",
     "Maroochydore then defeated Caboolture in the Preliminary Final."
    ],
    [
     "Niofana ho lasa dokoteram-behivavy izy dia avy eo niasa tao amin’ny Hopitalim-behivavy Nasionaly ao Aucklands tamin’ny 1959.",
     "He trained as an obstetrician and then began to work at Auckland's National Women's Hospital in 1959."
    ],
    [
     "Talohan’ny Simpsons dia niasa tamina fandaharana maro izay nitanany toerana samihafa i Simon.",
     "Before The Simpsons Simon had worked on several shows in various positions."
    ],
    [
     "Niaina fotoam-pilaminana lava i Angletera taorian’ny fakana indray an’i Danelaw.",
     "England had experienced a long period of peace after the reconquest of the Danelaw."
    ],
    [
     "Ho famaranana, ny tarika mpandiha Tiorka Fire of Anatolia dia nanao ny seho “Troy”.",
     "To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\"."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: Before The Simpsons Simon had worked on several shows in various positions.",
     [
      "Talohan’ny Simpsons dia niasa tamina fandaharana maro izay nitanany toerana samihafa i Simon."
     ]
    ],
    [
     "Say in Malagasy: Maroochydore then defeated Caboolture in the Preliminary Final.",
     [
      "Avy eo i Maroochydore dia nandresy an’i Caboolture nandritra ny Famaranana Savaranonando."
     ]
    ],
    [
     "Say in Malagasy: England had experienced a long period of peace after the reconquest of the Danelaw.",
     [
      "Niaina fotoam-pilaminana lava i Angletera taorian’ny fakana indray an’i Danelaw."
     ]
    ],
    [
     "Say in Malagasy: To finish, Turkish dance group Fire of Anatolia performed the show \"Troy\".",
     [
      "Ho famaranana, ny tarika mpandiha Tiorka Fire of Anatolia dia nanao ny seho “Troy”."
     ]
    ],
    [
     "Say in Malagasy: After the accident occurred, Gibson was taken to a hospital but died shortly afterwards.",
     [
      "Taorian’ilay lozam-pifamoivozana, dia nentina tany amin’ny hôpitaly i Gibson nefa maty fotoana fohy taorian’izay."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Inona no nitranga omaly?",
   "lines": [
    [
     "A",
     "Inona no nitranga omaly?",
     "What happened yesterday?"
    ],
    [
     "B",
     "Voalohany aloha dia niasa aho.",
     "First of all, I worked."
    ],
    [
     "A",
     "Ary avy eo?",
     "And then?"
    ],
    [
     "B",
     "Avy eo dia nandeha tany amin’ny tsena aho.",
     "Then I went to the market."
    ],
    [
     "A",
     "Ary taorian’izay?",
     "And after that?"
    ],
    [
     "B",
     "Taorian’izay dia nandeha tany amin’ny namako aho.",
     "After that I went to my friend's."
    ],
    [
     "A",
     "Ary ny farany?",
     "And in the end?"
    ],
    [
     "B",
     "Ny farany dia nijery fahitalavitra aho.",
     "In the end I watched television."
    ]
   ],
   "qs": [
    {
     "q": "What did B do first?",
     "a": [
      "Worked",
      "B worked"
     ]
    },
    {
     "q": "What did B do in the end?",
     "a": [
      "Watched television",
      "watched TV"
     ]
    }
   ]
  },
  "text": {
   "title": "Ny lalamby voalohany",
   "kind": "Article",
   "paras": [
    [
     "Ny làlan’ny fiaran-dalam-by dia niorina tao Angletera tamin’ny voalohan’ny taon-jato faha16.",
     "Wagonways were built in England as early as the 16th century."
    ],
    [
     "Nampidirina alohaloha ihany ireo bara mitsivalana mba hitazonana ny lalamby amin’ny toerany. Na izany aza, hita miandalana fa hahomby kokoa ny lalamby raha nisy sosom-by teo an-tampony.",
     "Crossties were introduced fairly early to hold the tracks in place. Gradually, however, it was realised that tracks would be more efficient with a strip of iron on top."
    ],
    [
     "Nosoloina kodiarana vy ireo kodiarana hazo ny farany. Tamin’ny 1767, nampidirana ireo lalamby voalohany.",
     "In the end, the wooden wheels were replaced by iron wheels. In 1767, the first (iron) rails were introduced."
    ]
   ],
   "qs": [
    {
     "q": "When were the first wagonways built in England?",
     "a": [
      "In the 16th century",
      "the 16th century"
     ]
    },
    {
     "q": "What replaced the wooden wheels in the end?",
     "a": [
      "Iron wheels"
     ]
    },
    {
     "q": "In which year were the first rails introduced?",
     "a": [
      "1767",
      "In 1767"
     ]
    }
   ]
  }
 },
 {
  "level": "B1",
  "title": "Tokony sy azo: advice and permission",
  "goal": "Give and ask for advice and permission with tokony (should), azo (may, can be) and azo atao (it is possible).",
  "can": [
   "Advise with tokony + h- verb and tokony ho + adjective",
   "Say what may or can be done with azo + passive verb and azo atao ny …",
   "Ask Azo … ve? and Tokony … ve aho?"
  ],
  "words": [
   [
    "tokony",
    "should, ought to",
    "v"
   ],
   [
    "azo",
    "may, can be (done)",
    "v"
   ],
   [
    "sotroina",
    "be drunk (of a drink)",
    "v"
   ],
   [
    "tavoahangy",
    "bottle",
    "n"
   ],
   [
    "paompy",
    "tap, pump",
    "n"
   ],
   [
    "milasy",
    "camp",
    "v"
   ],
   [
    "fiofanana",
    "training",
    "n"
   ],
   [
    "hevitra",
    "advice, idea",
    "n"
   ],
   [
    "takelaka",
    "sign, notice",
    "n"
   ],
   [
    "fampitandremana",
    "warning",
    "n"
   ],
   [
    "voatery",
    "obliged, necessarily",
    "adj"
   ],
   [
    "manampahefana",
    "authorities",
    "n"
   ]
  ],
  "grammar": {
   "title": "Advice and permission: tokony and azo",
   "summary": "Tokony means should: … tokony hahazo fiofanana manara-penitra (… should get professional training).",
   "body": [
    "**tokony** (should) comes before the verb, which takes the future **h-** form: **Izay olona mikasa hanao fitsidihana … dia tokony hahazo fiofanana manara-penitra** (Anyone planning a visit … should get professional training). Before an adjective use **tokony ho**: **Tokony ho lalina tsara ny sarisary** (The pattern should be deep enough).",
    "**tokony afaka** means should be able to: **Ny mpanome tolotra finday … dia tokony afaka hanome fanampim-panazavana bebe kokoa** (Your telephone provider should be able to give more information).",
    "**azo** with a passive verb says what may or can be done to something: **Azo sotroina tsara ny rano amin’ny paompy eo an-toerana** (The local tap water can safely be drunk). The thing affected is the subject, at the end. **Azo atao ny** + verb means it is possible or allowed to: **Azo atao ny milasy anaty fiara raha …** (Car camping is possible if …).",
    "For direct advice, use the imperative you know: **Na izany aza, makà hevitra any amin’ny manampahefana, hajao ny takelaka rehetra** (Still, take advice from the authorities, obey all signs). To ask, add **ve**: **Tokony hividy rano amin’ny tavoahangy ve aho?** (Should I buy bottled water?)."
   ],
   "ex": [
    [
     "Izay olona mikasa hanao fitsidihana amin’ny firenena voasokajy ho faritra miady dia tokony hahazo fiofanana manara-penitra.",
     "Anyone planning a visit to a country that could be considered a war zone should get professional training."
    ],
    [
     "Tokony ho lalina tsara ny sarisary, 5 mm (1/5 inch) na mihoatra, ary ny akora kosa tokony halefaka tsara anatin’ny maripana mangatsiaka.",
     "The pattern should be deep enough, 5 mm (1/5 inch) or more, and the material soft enough in cold temperatures."
    ],
    [
     "Ny mpanome tolotra finday eny amin’ny toerana misy anao dia tokony afaka hanome fanampim-panazavana bebe kokoa mahakasika ny fampiasana io tolotra io.",
     "Your local telephone service provider should be able to give more information about connecting to this service."
    ],
    [
     "Azo sotroina tsara ny rano amin’ny paompy eo an-toerana, fa mora hita ny rano amin’ny tavoahangy raha manahy ianao.",
     "The local tap water is perfectly safe to drink, but bottled water is easy to find if you are worried."
    ],
    [
     "Azo atao ny milasy anaty fiara raha manana kamiao kely malalaka ianao, SUV, Sedan na Station Wagon misy seza azo ampandriana.",
     "Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down."
    ],
    [
     "Na izany aza, makà hevitra any amin’ny manampahefana, hajao ny takelaka rehetra, hajao manokana ny fampitandremana miaro amin’ny loza.",
     "Still, take advice from authorities, obey all signs, and pay close attention to safety warnings."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: Anyone planning a visit to a country that could be considered a war zone should get professional training.",
     [
      "Izay olona mikasa hanao fitsidihana amin’ny firenena voasokajy ho faritra miady dia tokony hahazo fiofanana manara-penitra."
     ]
    ],
    [
     "Say in Malagasy: The local tap water is perfectly safe to drink, but bottled water is easy to find if you are worried.",
     [
      "Azo sotroina tsara ny rano amin’ny paompy eo an-toerana, fa mora hita ny rano amin’ny tavoahangy raha manahy ianao."
     ]
    ],
    [
     "Say in Malagasy: Car camping is possible if you have a large minivan, SUV, Sedan or Station Wagon with seats that lay down.",
     [
      "Azo atao ny milasy anaty fiara raha manana kamiao kely malalaka ianao, SUV, Sedan na Station Wagon misy seza azo ampandriana."
     ]
    ],
    [
     "Say in Malagasy: Still, take advice from authorities, obey all signs, and pay close attention to safety warnings.",
     [
      "Na izany aza, makà hevitra any amin’ny manampahefana, hajao ny takelaka rehetra, hajao manokana ny fampitandremana miaro amin’ny loza."
     ]
    ],
    [
     "Say in Malagasy: Should I buy bottled water?",
     [
      "Tokony hividy rano amin’ny tavoahangy ve aho?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Azo sotroina ve ny rano?",
   "lines": [
    [
     "A",
     "Azafady, azo sotroina ve ny rano eto?",
     "Excuse me, can the water here be drunk?"
    ],
    [
     "B",
     "Azo sotroina tsara ny rano amin’ny paompy eo an-toerana, fa mora hita ny rano amin’ny tavoahangy raha manahy ianao.",
     "The local tap water is perfectly safe to drink, but bottled water is easy to find if you are worried."
    ],
    [
     "A",
     "Tokony hividy rano amin’ny tavoahangy ve aho?",
     "Should I buy bottled water?"
    ],
    [
     "B",
     "Tsy voatery.",
     "Not necessarily."
    ],
    [
     "A",
     "Azo atao ve ny milasy anaty fiara?",
     "Is it possible to camp in the car?"
    ],
    [
     "B",
     "Na izany aza, makà hevitra any amin’ny manampahefana, hajao ny takelaka rehetra, hajao manokana ny fampitandremana miaro amin’ny loza.",
     "Still, take advice from the authorities, obey all signs, and pay close attention to safety warnings."
    ],
    [
     "A",
     "Misaotra betsaka!",
     "Thank you very much!"
    ],
    [
     "B",
     "Tsy misy fisaorana.",
     "You're welcome."
    ]
   ],
   "qs": [
    {
     "q": "Is the tap water safe to drink?",
     "a": [
      "Yes",
      "Yes, it is safe"
     ]
    },
    {
     "q": "Whose advice does B tell A to take?",
     "a": [
      "The authorities'",
      "the authorities"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "A friend is about to travel and asks you for advice. Write 80–150 words telling them what they should do, what is allowed or possible, and what they need.",
   "sub": "A good answer uses tokony + h- verb, azo + passive verb or azo atao ny …, at least one imperative, and keeps verbs before their subjects.",
   "use": [
    "tokony",
    "azo",
    "tavoahangy"
   ],
   "model": [
    "Azo sotroina tsara ny rano amin’ny paompy eo an-toerana. Tokony hividy rano amin’ny tavoahangy ianao raha manahy. Azo atao ny milasy anaty fiara. Na izany aza, makà hevitra any amin’ny manampahefana, hajao ny takelaka rehetra, hajao manokana ny fampitandremana miaro amin’ny loza.",
    "The model mixes permission (azo, azo atao), advice (tokony + h- verb) and direct imperatives."
   ]
  }
 },
 {
  "level": "B1",
  "title": "Efa … ve? Experiences and results so far",
  "goal": "Talk about experiences and results up to now with efa (already), hatreto (so far) and hatramin’izay (since then).",
  "can": [
   "Say something has already happened with efa",
   "Ask about experiences with Efa … ve?",
   "Say so far and since with hatreto, hatramin’izay and hatramin’ny"
  ],
  "words": [
   [
    "efa",
    "already",
    "adv"
   ],
   [
    "hatreto",
    "so far, up to now",
    "adv"
   ],
   [
    "hatramin’izay",
    "since then",
    "phrase"
   ],
   [
    "hatramin’ny",
    "since, from (the)",
    "prep"
   ],
   [
    "zatra",
    "used to, familiar with",
    "adj"
   ],
   [
    "nankany",
    "went to, has been to",
    "v"
   ],
   [
    "voamarina",
    "confirmed",
    "adj"
   ],
   [
    "nitombo",
    "grew, has grown",
    "v"
   ],
   [
    "nianatra",
    "studied",
    "v"
   ],
   [
    "mianatra",
    "learn, study",
    "v"
   ],
   [
    "mahay",
    "know how to, be good at",
    "v"
   ]
  ],
  "grammar": {
   "title": "Already and so far: efa, hatreto, hatramin’izay",
   "summary": "Efa means already: efa nipetraka teo (were already living there).",
   "body": [
    "**efa** (already) stands before the verb or adjective. With a past verb it says an action was complete by the time in question: **ny foko Eskimô dia efa nipetraka teo tamin’izany fotoana** (Eskimo tribes were already living there at the time). With an adjective: **efa zatra** (already used to): **ianao dia mety ho efa zatra mamily ny fiaranao** (you are probably already used to driving your car).",
    "Its opposite is **mbola tsy** (not yet, still not), which you know: **Mbola tsy fantatr’ireo manam-pahefana ny anarany** (His name is still unknown to the authorities). To ask about an experience, add the question particle **ve** after the predicate: **Efa nankany Madagasikara ve ianao?** (Have you been to Madagascar?).",
    "**hatreto** (so far, up to now) sums up a result: **miisa enina kosa farafahakeliny no voamarina fa maty hatreto** (at least six have been confirmed dead so far).",
    "**hatramin’izay** (since then) and **hatramin’ny** + event (since …) mark the starting point. Malagasy uses the past **n-** form where English uses has: **Hatramin’izay dia nitombo avo 90 heny ny harin-karena faoben’ny Sina** (Since then, China’s economy has grown 90 times); **Hatramin’ny nifindrana tao amin’ny renivohitry ny Katalana dia nilalao kilalao 49 … i Vidal** (Since moving to the Catalan capital, Vidal had played 49 games)."
   ],
   "ex": [
    [
     "Tsy miankina amin’ny fahitany, ny foko Eskimô dia efa nipetraka teo tamin’izany fotoana.",
     "But regardless of his discovery, Eskimo tribes were already living there at the time."
    ],
    [
     "Tsy tahaka ireo fiara lehibe, ianao dia mety ho efa zatra mamily ny fiaranao ary mahalala ny fetrany.",
     "Unlike larger vehicles, you are probably already familiar with driving your car and know its limitations."
    ],
    [
     "Mbola tsy fantatr’ireo manam-pahefana ny anarany, fa fantany hoe mpikambana ao amin’ny vondrom-poko mitondra ny anarana Uighur izy.",
     "His name is still unknown to authorities, although they do know he is a member of the Uighur ethnic group."
    ],
    [
     "Takalon’aina maro no avotra ary miisa enina kosa farafahakeliny no voamarina fa maty hatreto.",
     "Several hostages have been rescued and at least six have been confirmed dead so far."
    ],
    [
     "Hatramin’izay dia nitombo avo 90 heny ny harin-karena faoben’ny Sina.",
     "Since then, China's economic size has grown by 90 times."
    ],
    [
     "Hatramin’ny nifindrana tao amin’ny renivohitry ny Katalana dia nilalao kilalao 49 ho an’i klioba i Vidal.",
     "Since moving to the Catalan capital, Vidal had played 49 games for the club."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: Since then, China's economic size has grown by 90 times.",
     [
      "Hatramin’izay dia nitombo avo 90 heny ny harin-karena faoben’ny Sina."
     ]
    ],
    [
     "Say in Malagasy: Long time no see!",
     [
      "Ela tsy nihaonana!"
     ]
    ],
    [
     "Say in Malagasy: Since moving to the Catalan capital, Vidal had played 49 games for the club.",
     [
      "Hatramin’ny nifindrana tao amin’ny renivohitry ny Katalana dia nilalao kilalao 49 ho an’i klioba i Vidal."
     ]
    ],
    [
     "Say in Malagasy: Several hostages have been rescued and at least six have been confirmed dead so far.",
     [
      "Takalon’aina maro no avotra ary miisa enina kosa farafahakeliny no voamarina fa maty hatreto."
     ]
    ],
    [
     "Say in Malagasy: Have you been to Madagascar?",
     [
      "Efa nankany Madagasikara ve ianao?"
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ela tsy nihaonana!",
   "lines": [
    [
     "A",
     "Ela tsy nihaonana!",
     "Long time no see!"
    ],
    [
     "B",
     "Faly miarahaba anao, ra-namana!",
     "Hello, my friend!"
    ],
    [
     "A",
     "Efa nankany Madagasikara ve ianao?",
     "Have you been to Madagascar?"
    ],
    [
     "B",
     "Eny, efa nankany Madagasikara aho.",
     "Yes, I have been to Madagascar."
    ],
    [
     "A",
     "Efa nianatra teny malagasy ve ianao?",
     "Have you studied Malagasy?"
    ],
    [
     "B",
     "Eny, hatramin’ny taona 2009.",
     "Yes, since 2009."
    ],
    [
     "A",
     "Efa mahay miteny tsara ianao!",
     "You already speak well!"
    ],
    [
     "B",
     "Misaotra! Mbola mianatra aho.",
     "Thanks! I'm still learning."
    ]
   ],
   "qs": [
    {
     "q": "Has B been to Madagascar?",
     "a": [
      "Yes"
     ]
    },
    {
     "q": "Since when has B studied Malagasy?",
     "a": [
      "Since 2009",
      "2009"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "Fampiasana, fikarohana: abstract nouns",
  "goal": "Recognise and use abstract nouns made from verbs and states, and build sentences with them as subjects.",
  "can": [
   "Turn m- verbs into f- nouns: mampiasa → fampiasana, mifandray → fifandraisana",
   "Recognise faha- … -ana nouns such as fahafatesana and fahavononana",
   "Attach a doer with -n’ny and an object directly after the noun"
  ],
  "words": [
   [
    "fampiasana",
    "use, using",
    "n"
   ],
   [
    "fikarohana",
    "research, study",
    "n"
   ],
   [
    "fifandraisana",
    "communication, relationship",
    "n"
   ],
   [
    "fahafatesana",
    "death",
    "n"
   ],
   [
    "fahalalahana",
    "freedom",
    "n"
   ],
   [
    "fahavononana",
    "willingness, readiness",
    "n"
   ],
   [
    "fitsidihana",
    "visit",
    "n"
   ],
   [
    "fanaintainana",
    "pain",
    "n"
   ],
   [
    "fanoratana",
    "writing",
    "n"
   ],
   [
    "fanavaozana",
    "reform, renewal",
    "n"
   ],
   [
    "fakana",
    "taking",
    "n"
   ],
   [
    "fiainana",
    "life",
    "n"
   ]
  ],
  "grammar": {
   "title": "Abstract nouns: fan-, fi- and faha-",
   "summary": "Many verbs in m- have a noun in f- ending in -ana: Ny fampiasana sambo … (Using ships …).",
   "body": [
    "Many verbs that begin with **m-** have an abstract noun that begins with **f-** and ends in **-ana**. Pairs found in the course texts: **mampiasa** (use) → **fampiasana** (use, using); **mifandray** (be connected) → **fifandraisana** (communication); **manoratra** (write) → **fanoratana** (writing). Compare **… dia mifandray amin’ny fanaintainana** (are connected with pain) with **Ny fifandraisana tsy miaraka …** (Asynchronous communication …).",
    "A second type is **faha- … -ana**, made from a state: **maty** (dead) → **fahafatesana** (death), as in **… no nitarika ny fahafatesana** (… caused the death). Learn these as words; the stem may change.",
    "These nouns behave like any noun: they take **ny** and can be the subject. **Ny fikarohana dia nahitana fa …** (The study found that …). An object follows the noun directly: **Ny fampiasana sambo** (using ships), **ny fakana fotoana** (taking time).",
    "The doer is attached with **-n’ny** or **-n’i**, the possessive link: **ny fahavononan’ny governemanta vahiny** (the willingness of foreign governments), **Ny fitsidihan’ny mpizaha tany** (tourists’ visits). This lets formal Malagasy pack a whole clause into one noun phrase."
   ],
   "ex": [
    [
     "Ny fampiasana sambo hitateraka entana hatreto no fomba mahomby indrindra hitaterana olona sy entana betsaka hamakivaky ranomasimbe.",
     "Using ships to transport goods is by far the most efficient way to move large amounts of people and goods across oceans."
    ],
    [
     "Ny fifandraisana tsy miaraka dia mandrisika ny fakana fotoana hieritreretana sy hamaliana ny hafa.",
     "Asynchronous communication encourages time for reflection and reaction to others."
    ],
    [
     "Ny fikarohana dia nahitana fa ny fahaketrahana, ny tahotra sy ny loza dia mifandray amin’ny fanaintainana sy ny tsy fahatomombanana amin’ny olona marary lamosina.",
     "The study found that depression, fear and catastrophising mediated the relationship between pain and disability in lower back pain sufferers."
    ],
    [
     "Miovaova be ny fahavononan’ny governemanta vahiny hanaja ireo taratasy ireo.",
     "The willingness of foreign governments to honour these documents varies widely."
    ],
    [
     "Nambara fa homamiadan’ny fantson’ny afero ao anatin’ny aty no nitarika ny fahafatesana.",
     "The cause of death was announced as intrahepatic bile duct cancer."
    ],
    [
     "Miaraka amin’ity fiaraha-miasa napetraka ity , mety ho foana ity fahalalahana ity.",
     "With this arrangement in place, this freedom might end."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: Asynchronous communication encourages time for reflection and reaction to others.",
     [
      "Ny fifandraisana tsy miaraka dia mandrisika ny fakana fotoana hieritreretana sy hamaliana ny hafa."
     ]
    ],
    [
     "Say in Malagasy: The willingness of foreign governments to honour these documents varies widely.",
     [
      "Miovaova be ny fahavononan’ny governemanta vahiny hanaja ireo taratasy ireo."
     ]
    ],
    [
     "Say in Malagasy: The first economic reforms were made under the leadership of Deng Xiaoping.",
     [
      "Ny fanavaozana ara-toe-karena voalohany dia natao tao ambanin’ny fitarihan’I Deng Xiaoping."
     ]
    ],
    [
     "Say in Malagasy: With this arrangement in place, this freedom might end.",
     [
      "Miaraka amin’ity fiaraha-miasa napetraka ity , mety ho foana ity fahalalahana ity."
     ]
    ],
    [
     "Say in Malagasy: Using ships to transport goods is by far the most efficient way to move large amounts of people and goods across oceans.",
     [
      "Ny fampiasana sambo hitateraka entana hatreto no fomba mahomby indrindra hitaterana olona sy entana betsaka hamakivaky ranomasimbe."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Ny fianarana",
   "lines": [
    [
     "A",
     "Inona no tianao amin’ny fianarana?",
     "What do you like about studying?"
    ],
    [
     "B",
     "Tiako ny fanoratana sy ny famakiana.",
     "I like writing and reading."
    ],
    [
     "A",
     "Ary ny fikarohana?",
     "And research?"
    ],
    [
     "B",
     "Tiako koa ny fikarohana, fa mila fotoana be izany.",
     "I like research too, but it needs a lot of time."
    ],
    [
     "A",
     "Marina izany. Ny fifandraisana amin’ny hafa koa dia zava-dehibe.",
     "That's true. Communication with others is important too."
    ],
    [
     "B",
     "Ny fifandraisana tsy miaraka dia mandrisika ny fakana fotoana hieritreretana sy hamaliana ny hafa.",
     "Asynchronous communication encourages time for reflection and reaction to others."
    ]
   ],
   "qs": [
    {
     "q": "What does B like about studying?",
     "a": [
      "Writing and reading",
      "writing, reading and research"
     ]
    },
    {
     "q": "What does B say research needs?",
     "a": [
      "A lot of time",
      "time"
     ]
    }
   ]
  },
  "text": {
   "title": "Antarktika",
   "kind": "Article",
   "paras": [
    [
     "Ny Antarktika no toerana mangatsiaka indrindra eto ambonin’ny tany ary mameno ny Tendron-tany atsimo rehetra izy.",
     "Antarctica is the coldest place on Earth, and surrounds the South Pole."
    ],
    [
     "Ny fitsidihan’ny mpizaha tany dia lafo, mitaky toe-batana matanjaka, amin’ny fotoana fahavaratra Nov-Feb, ary voafetra ho eo amin’ny Saikanosy, Nosy sy ny Ranomasina Ross.",
     "Tourist visits are costly, demand physical fitness, take place only in summer (Nov-Feb), and are largely limited to the Peninsula, the Islands and the Ross Sea."
    ],
    [
     "An'arivony ny mpiasa mipetraka eto rehefa fahavaratra, anatina trano efapolo eo, ao amin’ireo faritra ireo ny ankamaroany; misy vitsivitsy mijanona mandritra ny ririnina.",
     "A couple of thousand staff live here in summer in some four dozen bases, mostly in those areas; a small number stay over winter."
    ]
   ],
   "qs": [
    {
     "q": "What is the coldest place on Earth?",
     "a": [
      "Antarctica"
     ]
    },
    {
     "q": "In which months can tourists visit?",
     "a": [
      "November to February",
      "Nov-Feb",
      "in summer"
     ]
    },
    {
     "q": "Does anyone stay over winter?",
     "a": [
      "Yes, a small number",
      "a few staff",
      "yes"
     ]
    }
   ]
  }
 },
 {
  "level": "B2",
  "title": "X no …: focus and emphasis",
  "goal": "Highlight who or what did something by putting it first and following it with no.",
  "can": [
   "Focus a person or thing with X no …",
   "Deny the focus with Tsy X no …",
   "Ask focus questions such as Iza no …?"
  ],
  "words": [
   [
    "no",
    "focus particle (it is … who / that)",
    "particle"
   ],
   [
    "irery",
    "alone, only",
    "adv"
   ],
   [
    "nanoratra",
    "wrote",
    "v"
   ],
   [
    "voalohany",
    "first",
    "adj"
   ],
   [
    "namaly",
    "answered",
    "v"
   ],
   [
    "fanontaniana",
    "question",
    "n"
   ],
   [
    "fananana",
    "acquisition, possession",
    "n"
   ],
   [
    "andiany",
    "group, pride (of lions)",
    "n"
   ],
   [
    "adiny",
    "hour",
    "n"
   ],
   [
    "namako",
    "my friend",
    "n"
   ],
   [
    "koa",
    "also, too",
    "adv"
   ]
  ],
  "grammar": {
   "title": "Focus and clefts with no",
   "summary": "Put the focused phrase first and add no: Io no fananana lehibe indrindra … (That is the biggest acquisition …).",
   "body": [
    "The neutral Malagasy order puts the predicate first. To highlight the subject instead, move it to the front and follow it with **no**; the rest of the sentence then describes it: **Io no fananana lehibe indrindra azony teo amin’ny tantaran’ny eBay** (It is the biggest acquisition in eBay’s history).",
    "Use it when the subject is the new or important information: **Bomba telo indray no nipoaka akaikin’ny toeram-piasam-panjakana** (Three more bombs exploded near government buildings), where the number of bombs is the news. With **indrindra** it marks the top of a group: **Ny liona no fianakavian’ny saka mahay miara-monina indrindra** (Lions are the most social cats).",
    "To deny the focus, put **Tsy** in front of the whole phrase: **Tsy izaho irery no nanoratra iny taratasy iny** (I wasn’t the one who wrote that letter, literally not I alone was the one who wrote it). A pronoun in focus uses its full form: **Izy no olona voalohany nandinika sela maty** (He was the first person to observe dead cells).",
    "Question words come first, and **iza** (who) is followed by **no**: **Iza moa kay no anaranao?** (What is your name?). A place can also be put in focus with **dia … no**: **Ny ankamaroan’ny fiainan’ny fianakaviana Hebreo dia eny an-kalamanjana no mitranga** (Most of Hebrew family life happened in the open air)."
   ],
   "ex": [
    [
     "Io no fananana lehibe indrindra azony teo amin’ny tantaran’ny eBay.",
     "It is the biggest acquisition in eBay's history."
    ],
    [
     "Bomba telo indray no nipoaka akaikin’ny toeram-piasam-panjakana tanatin’ny adiny roa.",
     "Three more bombs exploded near government buildings in a period of two hours."
    ],
    [
     "Ny liona no fianakavian’ny saka mahay miara-monina indrindra, izy ireo dia miaina anaty vondrona lehibe atao hoe andiany.",
     "Lions are the most social cats, living in large groups called prides."
    ],
    [
     "Tsy izaho irery no nanoratra iny taratasy iny.",
     "I wasn't the one who wrote that letter."
    ],
    [
     "Tahaka ny efitra ireo. Izy no olona voalohany nandinika sela maty.",
     "They looked like rooms. He was the first person to observe dead cells."
    ],
    [
     "Ny ankamaroan’ny fiainan’ny fianakaviana Hebreo dia eny an-kalamanjana no mitranga.",
     "Most of the life of the Hebrew family happened in the open air."
    ]
   ],
   "drills": [
    [
     "Say in Malagasy: I wasn't the one who wrote that letter.",
     [
      "Tsy izaho irery no nanoratra iny taratasy iny."
     ]
    ],
    [
     "Say in Malagasy: It is the biggest acquisition in eBay's history.",
     [
      "Io no fananana lehibe indrindra azony teo amin’ny tantaran’ny eBay."
     ]
    ],
    [
     "Say in Malagasy: Three more bombs exploded near government buildings in a period of two hours.",
     [
      "Bomba telo indray no nipoaka akaikin’ny toeram-piasam-panjakana tanatin’ny adiny roa."
     ]
    ],
    [
     "Say in Malagasy: Who wrote that letter?",
     [
      "Iza no nanoratra iny taratasy iny?"
     ]
    ],
    [
     "Say in Malagasy: Most of the life of the Hebrew family happened in the open air.",
     [
      "Ny ankamaroan’ny fiainan’ny fianakaviana Hebreo dia eny an-kalamanjana no mitranga."
     ]
    ]
   ]
  },
  "dialogue": {
   "title": "Iza no nanoratra azy?",
   "lines": [
    [
     "A",
     "Iza no nanoratra iny taratasy iny?",
     "Who wrote that letter?"
    ],
    [
     "B",
     "Tsy izaho irery no nanoratra iny taratasy iny.",
     "I wasn't the only one who wrote that letter."
    ],
    [
     "A",
     "Iza koa no nanoratra azy?",
     "Who else wrote it?"
    ],
    [
     "B",
     "Ny namako no nanoratra azy koa.",
     "My friend wrote it too."
    ],
    [
     "A",
     "Tsara ilay taratasy!",
     "The letter is good!"
    ],
    [
     "B",
     "Misaotra! Ny namako no mahay manoratra.",
     "Thanks! My friend is the one who writes well."
    ],
    [
     "A",
     "Ary ianao?",
     "And you?"
    ],
    [
     "B",
     "Izaho no namaly ny fanontaniana.",
     "I was the one who answered the questions."
    ]
   ],
   "qs": [
    {
     "q": "Who else wrote the letter?",
     "a": [
      "B's friend",
      "the friend"
     ]
    },
    {
     "q": "What did B do?",
     "a": [
      "Answered the questions",
      "B answered the questions"
     ]
    }
   ]
  },
  "writing": {
   "prompt": "Write 80–150 words about a piece of work you did with other people (a letter, a report, a project). Make clear who did which part, using focus with no, and correct one wrong assumption with Tsy … no ….",
   "sub": "A good answer uses X no … at least three times, one Tsy X no …, and a question with Iza no …?",
   "use": [
    "nanoratra",
    "namaly",
    "namako"
   ],
   "model": [
    "Tsy izaho irery no nanoratra iny taratasy iny. Ny namako no nanoratra azy koa. Izy no mahay manoratra. Izaho no namaly ny fanontaniana. Iza no nanoratra iny taratasy iny?",
    "The model puts each person in focus with no and uses Tsy … no to correct the idea that one person did it all."
   ]
  }
 }
]);
