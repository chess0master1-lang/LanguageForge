// Free-time and home units for nine mid-size courses, and a home unit for Tagalog.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  leisure: ['Hobbies: play, like, how often', 'Talk about hobbies, what you like doing and how often you do it.'],
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const te = topics('te', 18,
  { cat: 'leisure', title: 'ఖాళీ సమయం: hobbies', can: ['Say what you do in your free time', 'Choose ఆడు or వాయించు', 'Say నాకు … ఇష్టం'],
    words: [['ఖాళీ సమయం', 'free time', 'khāḷī samayaṁ'], ['హాబీ', 'hobby', 'hābī'], ['క్రికెట్', 'cricket', 'krikeṭ'], ['గిటార్', 'guitar', 'giṭār'], ['ఆడు', 'to play (games)', 'āḍu', 'v'], ['వాయించు', 'to play (instruments)', 'vāyin̄cu', 'v'], ['సినిమా', 'film', 'sinimā']],
    sum: 'ఆడు for games and sports (క్రికెట్ ఆడతాను) but వాయించు for instruments (గిటార్ వాయిస్తాను); నాకు … ఇష్టం (I like …): నాకు చదవడం ఇష్టం; తరచుగా, అప్పుడప్పుడు, వారానికి ఒకసారి.',
    body: ['**ఖాళీ సమయంలో ఏం చేస్తారు?** — *సినిమాలు చూస్తాను, పుస్తకాలు చదువుతాను*.', '**Two kinds of “play”**: *ఆడు* for games and sports, *వాయించు* for instruments (*వీణ వాయిస్తాను*).', '**Liking**: *నాకు చదవడం ఇష్టం*. **How often**: *తరచుగా, అప్పుడప్పుడు, వారానికి ఒకసారి*.'],
    ex: [['ఖాళీ సమయంలో నేను గిటార్ వాయిస్తాను.', 'khāḷī samayanlō nēnu giṭār vāyistānu. — In my free time I play the guitar.'], ['నాకు క్రికెట్ ఆడటం ఇష్టం.', 'nāku krikeṭ āḍaṭaṁ iṣṭaṁ. — I like playing cricket.']],
    drills: [{ p: 'I play the guitar: గిటార్ ___', a: ['వాయిస్తాను', 'vāyistānu', 'vayistanu'] }, { p: 'I like …: నాకు ___', a: ['ఇష్టం', 'iṣṭaṁ', 'ishtam'] }, { p: 'once a week: వారానికి ___', a: ['ఒకసారి', 'okasāri', 'okasari'] }] },
  { cat: 'home', title: 'మా ఇల్లు: home', can: ['Name rooms and furniture', 'Say వంటగదిలో … ఉంది', 'Talk about అద్దె'],
    words: [['గది', 'room', 'gadi'], ['వంటగది', 'kitchen', 'vaṇṭagadi'], ['పడకగది', 'bedroom', 'paḍakagadi'], ['బాత్రూమ్', 'bathroom', 'bātrūm'], ['మంచం', 'bed', 'man̄caṁ'], ['కుర్చీ', 'chair', 'kurcī'], ['కిటికీ', 'window', 'kiṭikī'], ['అద్దె', 'rent', 'adde']],
    sum: 'ఉంది = there is; ఉన్నాయి = there are (మా ఇంట్లో రెండు గదులు ఉన్నాయి); అద్దెకు ఉంటున్నాను (I live in rented accommodation).',
    body: ['**There is / are**: *వంటగదిలో ఒక పెద్ద బల్ల ఉంది*, *మా ఇంట్లో రెండు గదులు ఉన్నాయి*.', '**Rooms**: *వంటగది* (kitchen), *పడకగది* (bedroom), *బాత్రూమ్*.', '**Renting**: *అద్దెకు ఉంటున్నాను*, *అద్దె ఎంత?*'],
    ex: [['మా ఇంట్లో రెండు గదులు ఉన్నాయి.', 'mā iṇṭlō reṇḍu gadulu unnāyi. — Our house has two rooms.'], ['వంటగదిలో ఒక పెద్ద బల్ల ఉంది.', 'vaṇṭagadilō oka pedda balla undi. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['గది', 'gadi'] }, { p: 'rent: ___', a: ['అద్దె', 'adde'] }, { p: 'there is: ___', a: ['ఉంది', 'undi'] }] });

const hy = topics('hy', 19,
  { cat: 'leisure', title: 'Ազատ ժամանակ: hobbies', can: ['Say what you do in your free time', 'Choose խաղալ or նվագել', 'Say սիրում եմ + infinitive'],
    words: [['ազատ ժամանակ', 'free time', 'azat zhamanak'], ['հոբբի', 'hobby', 'hobbi'], ['խաղալ', 'to play (games)', 'khaghal', 'v'], ['նվագել', 'to play (instruments)', 'nvagel', 'v'], ['կիթառ', 'guitar', 'kitar'], ['լուսանկարել', 'to take photos', 'lusankarel', 'v'], ['զբոսնել', 'to go for a walk', 'zbosnel', 'v']],
    sum: 'խաղալ for games and sports (ֆուտբոլ եմ խաղում) but նվագել for instruments (կիթառ եմ նվագում); սիրում եմ + infinitive (սիրում եմ կարդալ); հաճախ, երբեմն, շաբաթը մեկ անգամ.',
    body: ['**Ի՞նչ ես անում ազատ ժամանակ։** — *Զբոսնում եմ, լուսանկարում եմ*.', '**Two kinds of “play”**: *խաղալ* for games and sports, *նվագել* for instruments (*դուդուկ եմ նվագում*).', '**Liking**: *Սիրում եմ կարդալ*. **How often**: *հաճախ, երբեմն, շաբաթը մեկ անգամ*.'],
    ex: [['Ազատ ժամանակ կիթառ եմ նվագում։', 'Azat zhamanak kitar em nvagum. — In my free time I play the guitar.'], ['Շաբաթը մեկ անգամ ֆուտբոլ եմ խաղում։', 'Shabatə mek angam futbol em khaghum. — I play football once a week.']],
    drills: [{ p: 'to play (an instrument): ___', a: ['նվագել', 'nvagel'] }, { p: 'I like reading: սիրում եմ ___', a: ['կարդալ', 'kardal'] }, { p: 'to play (a game): ___', a: ['խաղալ', 'khaghal'] }] },
  { cat: 'home', title: 'Տանը: home', can: ['Name rooms and furniture', 'Say խոհանոցում … կա', 'Say երկսենյականոց բնակարան'],
    words: [['բնակարան', 'flat; apartment', 'bnakaran'], ['սենյակ', 'room', 'senyak'], ['խոհանոց', 'kitchen', 'khohanots'], ['ննջասենյակ', 'bedroom', 'nnjasenyak'], ['լոգարան', 'bathroom', 'logaran'], ['մահճակալ', 'bed', 'mahchakal'], ['պատուհան', 'window', 'patuhan'], ['վարձ', 'rent', 'vardz']],
    sum: 'կա = there is (խոհանոցում մեծ սեղան կա); կան = there are; երկսենյականոց բնակարան (two-room flat); վարձով եմ ապրում (I rent).',
    body: ['**There is / are**: *Խոհանոցում մեծ սեղան կա*, *Բնակարանում երկու սենյակ կա*.', '**Your home**: *Ապրում եմ բնակարանում*; *երկսենյականոց բնակարան*.', '**Renting**: *Վարձով եմ ապրում*, *Որքա՞ն է վարձը։*'],
    ex: [['Ես ապրում եմ երկսենյականոց բնակարանում։', 'Yes aprum em yerksenyakanots bnakaranum. — I live in a two-room flat.'], ['Խոհանոցում մեծ սեղան կա։', 'Khohanotsum mets seghan ka. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['կա', 'ka'] }, { p: 'room: ___', a: ['սենյակ', 'senyak'] }, { p: 'rent: ___', a: ['վարձ', 'vardz'] }] });

const eu = topics('eu', 19,
  { cat: 'leisure', title: 'Aisialdia: hobbies', can: ['Say what you do in your free time', 'Choose jokatu or jo', 'Say … gustatzen zait'],
    words: [['aisialdia', 'free time; leisure'], ['zaletasuna', 'hobby'], ['mendira joan', 'to go to the mountains', null, 'v'], ['bizikletan ibili', 'to cycle', null, 'v'], ['jokatu', 'to play (games, sports)', null, 'v'], ['jo', 'to play (an instrument); to hit', null, 'v'], ['gitarra', 'guitar'], ['argazkiak atera', 'to take photos', null, 'v']],
    sum: 'jokatu for games and sports, with the inessive (futbolean jokatu) but jo for instruments (gitarra jo); gustatzen zait (I like): irakurtzea gustatzen zait; askotan, batzuetan, inoiz ez, astean behin.',
    body: ['**Zer egiten duzu aisialdian?** — *Mendira joaten naiz, bizikletan ibiltzen naiz*.', '**Two kinds of “play”**: *futbolean / xakean jokatu* (games, inessive), *gitarra / pianoa jo* (instruments).', '**Liking**: *Irakurtzea gustatzen zait*. **How often**: *askotan, batzuetan, inoiz ez; astean behin*.'],
    ex: [['Aisialdian gitarra jotzen dut eta mendira joaten naiz.', 'In my free time I play the guitar and go to the mountains.'], ['Astean behin futbolean jokatzen dut.', 'I play football once a week.']],
    drills: [{ p: 'to play the guitar: gitarra ___', a: ['jo', 'jotzen'] }, { p: 'once a week: astean ___', a: ['behin'] }, { p: 'I like reading: irakurtzea ___ zait', a: ['gustatzen'] }] },
  { cat: 'home', title: 'Etxean: home', can: ['Name rooms and furniture', 'Say sukaldean … dago', 'Say bi logelako pisua'],
    words: [['pisua', 'flat; apartment'], ['gela', 'room'], ['sukaldea', 'kitchen'], ['logela', 'bedroom'], ['komuna', 'toilet; bathroom'], ['egongela', 'living room'], ['ohea', 'bed'], ['aulkia', 'chair'], ['leihoa', 'window'], ['alokairua', 'rent; renting']],
    sum: 'dago / daude = there is / are (of location): sukaldean mahai handi bat dago; bi logelako pisua (two-bedroom flat); alokairuan bizi naiz (I rent).',
    body: ['**There is / are** (location) with *egon*: *Sukaldean mahai handi bat dago*, *Bi logela daude*.', '**Your home**: *Pisu batean bizi naiz*; *bi logelako pisua*.', '**Renting**: *Alokairuan bizi naiz*, *Zenbat da alokairua?*'],
    ex: [['Bi logelako pisu batean bizi naiz.', 'I live in a two-bedroom flat.'], ['Sukaldean mahai handi bat dago.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: mahai bat ___', a: ['dago'] }, { p: 'kitchen: ___', a: ['sukaldea'] }, { p: 'rent: ___', a: ['alokairua'] }] });

const ne = topics('ne', 20,
  { cat: 'leisure', title: 'फुर्सद: hobbies', can: ['Say what you do in your free time', 'Choose खेल्नु or बजाउनु', 'Say मलाई … मन पर्छ'],
    words: [['फुर्सद', 'free time', 'phursad'], ['सोख', 'hobby; interest', 'sokh'], ['खेल्नु', 'to play (games)', 'khelnu', 'v'], ['बजाउनु', 'to play (instruments)', 'bajāunu', 'v'], ['गितार', 'guitar', 'gitār'], ['फुटबल', 'football', 'phuṭbal'], ['घुम्नु', 'to go around; to travel', 'ghumnu', 'v']],
    sum: 'खेल्नु for games and sports (फुटबल खेल्छु) but बजाउनु for instruments (गितार बजाउँछु); मलाई … मन पर्छ (I like …): मलाई किताब पढ्न मन पर्छ; प्रायः, कहिलेकाहीँ, हप्तामा एक पटक.',
    body: ['**फुर्सदमा के गर्नुहुन्छ?** — *घुम्छु, किताब पढ्छु, साथीहरूसँग भेट्छु*.', '**Two kinds of “play”**: *खेल्नु* for games and sports, *बजाउनु* for instruments (*मादल बजाउँछु*).', '**Liking**: *मलाई किताब पढ्न मन पर्छ*. **How often**: *प्रायः, कहिलेकाहीँ, हप्तामा एक पटक*.'],
    ex: [['फुर्सदमा म गितार बजाउँछु।', 'phursadmā ma gitār bajāũchu. — In my free time I play the guitar.'], ['मलाई किताब पढ्न मन पर्छ।', 'malāī kitāb paḍhna man parcha. — I like reading books.']],
    drills: [{ p: 'I play the guitar: गितार ___', a: ['बजाउँछु', 'bajāũchu', 'bajauchu', 'bajaunchu'] }, { p: 'I like …: मलाई … ___ पर्छ', a: ['मन', 'man'] }, { p: 'once a week: हप्तामा एक ___', a: ['पटक', 'paṭak', 'patak'] }] },
  { cat: 'home', title: 'घर: home', can: ['Name rooms and furniture', 'Say भान्छामा … छ', 'Say भाडामा बस्छु'],
    words: [['कोठा', 'room', 'koṭhā'], ['भान्छा', 'kitchen', 'bhānchā'], ['सुत्ने कोठा', 'bedroom', 'sutne koṭhā'], ['शौचालय', 'toilet', 'śaucālay'], ['खाट', 'bed', 'khāṭ'], ['कुर्सी', 'chair', 'kursī'], ['झ्याल', 'window', 'jhyāl'], ['भाडा', 'rent', 'bhāḍā']],
    sum: 'छ = there is (भान्छामा ठूलो टेबल छ); छन् = there are; दुई कोठाको फ्ल्याट (two-room flat); भाडामा बस्छु (I rent).',
    body: ['**There is / are**: *भान्छामा ठूलो टेबल छ*, *घरमा तीन कोठा छन्*.', '**Rooms**: *भान्छा* (kitchen), *सुत्ने कोठा* (bedroom), *शौचालय* (toilet).', '**Renting**: *भाडामा बस्छु*, *भाडा कति हो?*'],
    ex: [['म भाडामा बस्छु।', 'ma bhāḍāmā baschu. — I live in rented accommodation.'], ['भान्छामा ठूलो टेबल छ।', 'bhānchāmā ṭhūlo ṭebal cha. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['कोठा', 'koṭhā', 'kotha'] }, { p: 'rent: ___', a: ['भाडा', 'bhāḍā', 'bhada'] }, { p: 'kitchen: ___', a: ['भान्छा', 'bhānchā', 'bhancha'] }] });

const ta = topics('ta', 21,
  { cat: 'leisure', title: 'ஓய்வு நேரம்: hobbies', can: ['Say what you do in your free time', 'Choose விளையாடு or வாசி', 'Say எனக்கு … பிடிக்கும்'],
    words: [['ஓய்வு நேரம்', 'free time', 'ōyvu nēram'], ['பொழுதுபோக்கு', 'hobby; pastime', 'poḻutupōkku'], ['விளையாடு', 'to play (games)', 'viḷaiyāṭu', 'v'], ['வாசி', 'to play (an instrument); to read', 'vāci', 'v'], ['கிரிக்கெட்', 'cricket', 'kirikkeṭ'], ['கிட்டார்', 'guitar', 'kiṭṭār'], ['திரைப்படம்', 'film', 'tiraippaṭam']],
    sum: 'விளையாடு for games and sports (கிரிக்கெட் விளையாடுகிறேன்) but வாசி for instruments (கிட்டார் வாசிக்கிறேன்); எனக்கு … பிடிக்கும் (I like …); அடிக்கடி, சில நேரம், வாரம் ஒருமுறை.',
    body: ['**ஓய்வு நேரத்தில் என்ன செய்வீர்கள்?** — *திரைப்படம் பார்ப்பேன், புத்தகம் படிப்பேன்*.', '**Two kinds of “play”**: *விளையாடு* for games and sports, *வாசி* for instruments (*வீணை வாசிக்கிறேன்*).', '**Liking**: *எனக்குப் படிக்கப் பிடிக்கும்*. **How often**: *அடிக்கடி, சில நேரம், வாரம் ஒருமுறை*.'],
    ex: [['ஓய்வு நேரத்தில் கிட்டார் வாசிக்கிறேன்.', 'ōyvu nērattil kiṭṭār vācikkiṟēṉ. — In my free time I play the guitar.'], ['எனக்கு கிரிக்கெட் விளையாடப் பிடிக்கும்.', 'eṉakku kirikkeṭ viḷaiyāṭap piṭikkum. — I like playing cricket.']],
    drills: [{ p: 'I like …: எனக்கு … ___', a: ['பிடிக்கும்', 'piṭikkum', 'pidikkum'] }, { p: 'to play (an instrument): ___', a: ['வாசி', 'vāci', 'vaasi', 'vasi'] }, { p: 'once a week: வாரம் ___', a: ['ஒருமுறை', 'orumuṟai', 'orumurai'] }] },
  { cat: 'home', title: 'வீடு: home', can: ['Name rooms and furniture', 'Say சமையலறையில் … இருக்கிறது', 'Say வாடகை வீடு'],
    words: [['அறை', 'room', 'aṟai'], ['சமையலறை', 'kitchen', 'camaiyalaṟai'], ['படுக்கையறை', 'bedroom', 'paṭukkaiyaṟai'], ['குளியலறை', 'bathroom', 'kuḷiyalaṟai'], ['கட்டில்', 'bed', 'kaṭṭil'], ['நாற்காலி', 'chair', 'nāṟkāli'], ['ஜன்னல்', 'window', 'jaṉṉal'], ['வாடகை', 'rent', 'vāṭakai']],
    sum: 'இருக்கிறது = there is (சமையலறையில் ஒரு மேசை இருக்கிறது); இரண்டு அறை வீடு (two-room house); வாடகை வீட்டில் இருக்கிறேன் (I live in a rented house).',
    body: ['**There is / are**: *சமையலறையில் ஒரு பெரிய மேசை இருக்கிறது*, *வீட்டில் இரண்டு அறைகள் இருக்கின்றன*.', '**Rooms** end in *-அறை*: *சமையலறை, படுக்கையறை, குளியலறை*.', '**Renting**: *வாடகை வீட்டில் இருக்கிறேன்*, *வாடகை எவ்வளவு?*'],
    ex: [['நான் வாடகை வீட்டில் இருக்கிறேன்.', 'nāṉ vāṭakai vīṭṭil irukkiṟēṉ. — I live in a rented house.'], ['சமையலறையில் ஒரு பெரிய மேசை இருக்கிறது.', 'camaiyalaṟaiyil oru periya mēcai irukkiṟatu. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['அறை', 'aṟai', 'arai'] }, { p: 'rent: ___', a: ['வாடகை', 'vāṭakai', 'vadagai', 'vaadagai'] }, { p: 'kitchen: ___', a: ['சமையலறை', 'camaiyalaṟai', 'samaiyalarai'] }] });

const ka = topics('ka', 20,
  { cat: 'leisure', title: 'თავისუფალი დრო: hobbies', can: ['Say what you do in your free time', 'Choose თამაში or დაკვრა', 'Say მიყვარს + verbal noun'],
    words: [['თავისუფალი დრო', 'free time', 'tavisupali dro'], ['ჰობი', 'hobby', 'hobi'], ['გიტარა', 'guitar', 'git\'ara'], ['ფეხბურთი', 'football', 'pekhburti'], ['კითხვა', 'reading', 'kitkhva'], ['ლაშქრობა', 'hiking', 'lashkroba']],
    sum: 'თამაში for games (ფეხბურთს ვთამაშობ) but დაკვრა for instruments (გიტარაზე ვუკრავ — “on the guitar”); მიყვარს + verbal noun (მიყვარს კითხვა = I love reading); ხშირად, ხანდახან, კვირაში ერთხელ.',
    body: ['**რას აკეთებ თავისუფალ დროს?** — *ვკითხულობ, ლაშქრობაზე დავდივარ*.', '**Two kinds of “play”**: *ვთამაშობ* for games, *ვუკრავ* + *-ზე* for instruments (*პიანინოზე ვუკრავ*).', '**Liking**: *მიყვარს კითხვა*. **How often**: *ხშირად, ხანდახან, კვირაში ერთხელ*.'],
    ex: [['თავისუფალ დროს გიტარაზე ვუკრავ.', 'Tavisupal dros git\'araze vuk\'rav. — In my free time I play the guitar.'], ['კვირაში ერთხელ ფეხბურთს ვთამაშობ.', 'K\'virashi ertkhel pekhburts vtamashob. — I play football once a week.']],
    drills: [{ p: 'once a week: კვირაში ___', a: ['ერთხელ', 'ertkhel'] }, { p: 'I play the guitar: გიტარაზე ___', a: ['ვუკრავ', 'vuk\'rav', 'vukrav'] }, { p: 'football: ___', a: ['ფეხბურთი', 'pekhburti'] }] },
  { cat: 'home', title: 'სახლში: home', can: ['Name rooms and furniture', 'Say ოროთახიანი ბინა', 'Talk about ქირა'],
    words: [['ბინა', 'flat; apartment', 'bina'], ['ოთახი', 'room', 'otakhi'], ['სამზარეულო', 'kitchen', 'samzareulo'], ['საძინებელი', 'bedroom', 'sadzinebeli'], ['აბაზანა', 'bathroom', 'abazana'], ['საწოლი', 'bed', 'sats\'oli'], ['სკამი', 'chair', 'sk\'ami'], ['ფანჯარა', 'window', 'panjara'], ['ქირა', 'rent', 'kira']],
    sum: 'არის = there is (სამზარეულოში დიდი მაგიდაა: -ა is short for არის); ოროთახიანი ბინა (two-room flat); ქირით ვცხოვრობ (I rent).',
    body: ['**There is**: *სამზარეულოში დიდი მაგიდაა* (*-ა* = *არის*), *ბინაში ორი ოთახია*.', '**Your home**: *ბინაში ვცხოვრობ*; *ოროთახიანი ბინა*.', '**Renting**: *ქირით ვცხოვრობ*, *რა ღირს ქირა?*'],
    ex: [['ოროთახიან ბინაში ვცხოვრობ.', 'Orotakhian binashi vtskhovrob. — I live in a two-room flat.'], ['სამზარეულოში დიდი მაგიდაა.', 'Samzareuloshi didi magidaa. — There is a big table in the kitchen.']],
    drills: [{ p: 'flat: ___', a: ['ბინა', 'bina'] }, { p: 'room: ___', a: ['ოთახი', 'otakhi'] }, { p: 'rent: ___', a: ['ქირა', 'kira'] }] });

const mr = topics('mr', 21,
  { cat: 'leisure', title: 'फावला वेळ: hobbies', can: ['Say what you do in your free time', 'Choose खेळणे or वाजवणे', 'Say मला … आवडते'],
    words: [['फावला वेळ', 'free time', 'phāvlā veḷ'], ['छंद', 'hobby', 'chanda'], ['खेळणे', 'to play (games)', 'kheḷṇe', 'v'], ['वाजवणे', 'to play (instruments)', 'vājavṇe', 'v'], ['गिटार', 'guitar', 'giṭār'], ['वाचन', 'reading', 'vācan']],
    sum: 'खेळणे for games and sports (क्रिकेट खेळतो) but वाजवणे for instruments (गिटार वाजवतो); मला … आवडते (I like …): मला वाचायला आवडते; नेहमी, कधीकधी, आठवड्यातून एकदा.',
    body: ['**फावल्या वेळात काय करता?** — *वाचन करतो, फिरायला जातो*.', '**Two kinds of “play”**: *खेळणे* for games and sports, *वाजवणे* for instruments (*तबला वाजवतो*).', '**Liking**: *मला वाचायला आवडते*. **How often**: *नेहमी, कधीकधी, आठवड्यातून एकदा*.'],
    ex: [['फावल्या वेळात मी गिटार वाजवतो.', 'phāvlyā veḷāt mī giṭār vājavto. — In my free time I play the guitar.'], ['मला क्रिकेट खेळायला आवडते.', 'malā krikeṭ kheḷāylā āvaḍte. — I like playing cricket.']],
    drills: [{ p: 'I play the guitar: गिटार ___', a: ['वाजवतो', 'वाजवते', 'vājavto', 'vajavto'] }, { p: 'I like reading: मला वाचायला ___', a: ['आवडते', 'āvaḍte', 'avadte'] }, { p: 'hobby: ___', a: ['छंद', 'chanda', 'chand'] }] },
  { cat: 'home', title: 'घर: home', can: ['Name rooms and furniture', 'Say स्वयंपाकघरात … आहे', 'Say भाड्याच्या घरात राहतो'],
    words: [['खोली', 'room', 'kholī'], ['स्वयंपाकघर', 'kitchen', 'svayampākghar'], ['न्हाणीघर', 'bathroom', 'nhāṇīghar'], ['पलंग', 'bed', 'palaṅg'], ['खुर्ची', 'chair', 'khurcī'], ['खिडकी', 'window', 'khiḍkī'], ['भाडे', 'rent', 'bhāḍe']],
    sum: 'आहे = there is (स्वयंपाकघरात एक मोठे टेबल आहे); आहेत = there are; दोन खोल्यांचे घर (two-room home); भाड्याने राहतो (I rent).',
    body: ['**There is / are**: *स्वयंपाकघरात एक मोठे टेबल आहे*, *घरात तीन खोल्या आहेत*.', '**Rooms**: *स्वयंपाकघर* (kitchen), *न्हाणीघर* (bathroom), *खोली* (room).', '**Renting**: *मी भाड्याच्या घरात राहतो*, *भाडे किती आहे?*'],
    ex: [['मी भाड्याच्या घरात राहतो.', 'mī bhāḍyācyā gharāt rāhto. — I live in a rented house.'], ['स्वयंपाकघरात एक मोठे टेबल आहे.', 'svayampākgharāt ek moṭhe ṭebal āhe. — There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['खोली', 'kholī', 'kholi'] }, { p: 'rent: ___', a: ['भाडे', 'bhāḍe', 'bhade'] }, { p: 'window: ___', a: ['खिडकी', 'khiḍkī', 'khidki'] }] });

const az = topics('az', 21,
  { cat: 'leisure', title: 'Boş vaxt: hobbies', can: ['Say what you do in your free time', 'Choose oynamaq or çalmaq', 'Say -mağı sevirəm'],
    words: [['boş vaxt', 'free time'], ['hobbi', 'hobby'], ['oynamaq', 'to play (games)', null, 'v'], ['çalmaq', 'to play (instruments)', null, 'v'], ['gitara', 'guitar'], ['gəzmək', 'to walk around; to travel', null, 'v']],
    sum: 'oynamaq for games and sports (futbol oynayıram) but çalmaq for instruments (gitara çalıram); -mağı / -məyi sevirəm (oxumağı sevirəm = I like reading); tez-tez, bəzən, həftədə bir dəfə.',
    body: ['**Boş vaxtında nə edirsən?** — *Kitab oxuyuram, gəzirəm*.', '**Two kinds of “play”**: *oynamaq* for games and sports, *çalmaq* for instruments (*tar çalıram*).', '**Liking**: *Oxumağı sevirəm*. **How often**: *tez-tez, bəzən; həftədə bir dəfə*.'],
    ex: [['Boş vaxtımda gitara çalıram.', 'In my free time I play the guitar.'], ['Həftədə bir dəfə futbol oynayıram.', 'I play football once a week.']],
    drills: [{ p: 'I play the guitar: gitara ___', a: ['çalıram', 'caliram'] }, { p: 'I like reading: oxumağı ___', a: ['sevirəm', 'sevirem'] }, { p: 'once a week: həftədə bir ___', a: ['dəfə', 'defe'] }] },
  { cat: 'home', title: 'Evdə: home', can: ['Name rooms and furniture', 'Say mətbəxdə … var', 'Say ikiotaqlı mənzil'],
    words: [['mənzil', 'flat; apartment'], ['otaq', 'room'], ['mətbəx', 'kitchen'], ['yataq otağı', 'bedroom'], ['hamam', 'bathroom'], ['çarpayı', 'bed'], ['stul', 'chair'], ['pəncərə', 'window'], ['kirayə', 'rent']],
    sum: 'var = there is / are (mətbəxdə böyük masa var); ikiotaqlı mənzil (two-room flat); kirayədə qalıram (I rent).',
    body: ['**There is / are**: place + *-da / -də* + *var*: *Mətbəxdə böyük masa var*.', '**Your home**: *Mənzildə yaşayıram*; *ikiotaqlı mənzil*.', '**Renting**: *Kirayədə qalıram*, *Kirayə neçədir?*'],
    ex: [['İkiotaqlı mənzildə yaşayıram.', 'I live in a two-room flat.'], ['Mətbəxdə böyük masa var.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['var'] }, { p: 'kitchen: ___', a: ['mətbəx', 'metbex'] }, { p: 'rent: ___', a: ['kirayə', 'kiraye'] }] });

const uz = topics('uz', 21,
  { cat: 'leisure', title: 'Bo\'sh vaqt: hobbies', can: ['Say what you do in your free time', 'Choose o\'ynamoq or chalmoq', 'Say …-ni yaxshi ko\'raman'],
    words: [['bo\'sh vaqt', 'free time'], ['sevimli mashg\'ulot', 'hobby'], ['o\'ynamoq', 'to play (games)', null, 'v'], ['chalmoq', 'to play (instruments)', null, 'v'], ['gitara', 'guitar'], ['sayr qilmoq', 'to go for a walk', null, 'v']],
    sum: 'o\'ynamoq for games and sports (futbol o\'ynayman) but chalmoq for instruments (gitara chalaman); -ni yaxshi ko\'raman (kitob o\'qishni yaxshi ko\'raman = I like reading); tez-tez, ba\'zan, haftada bir marta.',
    body: ['**Bo\'sh vaqtingizda nima qilasiz?** — *Kitob o\'qiyman, sayr qilaman*.', '**Two kinds of “play”**: *o\'ynamoq* for games and sports, *chalmoq* for instruments (*dutor chalaman*).', '**Liking**: *Kitob o\'qishni yaxshi ko\'raman*. **How often**: *tez-tez, ba\'zan; haftada bir marta*.'],
    ex: [['Bo\'sh vaqtimda gitara chalaman.', 'In my free time I play the guitar.'], ['Haftada bir marta futbol o\'ynayman.', 'I play football once a week.']],
    drills: [{ p: 'I play the guitar: gitara ___', a: ['chalaman'] }, { p: 'once a week: haftada bir ___', a: ['marta'] }, { p: 'to play (an instrument): ___', a: ['chalmoq'] }] },
  { cat: 'home', title: 'Uyda: home', can: ['Name rooms and furniture', 'Say oshxonada … bor', 'Say ikki xonali kvartira'],
    words: [['kvartira', 'flat; apartment'], ['xona', 'room'], ['oshxona', 'kitchen'], ['yotoqxona', 'bedroom'], ['hammom', 'bathroom'], ['karavot', 'bed'], ['deraza', 'window'], ['ijara', 'rent; lease']],
    sum: 'bor = there is / are (oshxonada katta stol bor); ikki xonali kvartira (two-room flat); ijarada yashayman (I rent).',
    body: ['**There is / are**: place + *-da* + *bor*: *Oshxonada katta stol bor*.', '**Your home**: *Kvartirada yashayman*; *ikki xonali kvartira*.', '**Renting**: *Ijarada yashayman*, *Ijara haqi qancha?*'],
    ex: [['Ikki xonali kvartirada yashayman.', 'I live in a two-room flat.'], ['Oshxonada katta stol bor.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['bor'] }, { p: 'room: ___', a: ['xona'] }, { p: 'rent: ___', a: ['ijara'] }] });

const tl = topics('tl', 22,
  { cat: 'home', title: 'Sa bahay: home', can: ['Name rooms and furniture', 'Say may … sa kusina', 'Say nangungupahan ako'],
    words: [['kuwarto', 'room; bedroom'], ['kusina', 'kitchen'], ['banyo', 'bathroom'], ['sala', 'living room'], ['kama', 'bed'], ['upuan', 'chair'], ['bintana', 'window'], ['upa', 'rent']],
    sum: 'may = there is / are (may malaking mesa sa kusina); nangungupahan ako (I rent); upa = rent.',
    body: ['**There is / are**: *may*: *May malaking mesa sa kusina*, *May dalawang kuwarto*.', '**Rooms**: *kusina, sala, banyo, kuwarto*.', '**Renting**: *Nangungupahan ako*, *Magkano ang upa?*'],
    ex: [['Nangungupahan ako ng apartment na may dalawang kuwarto.', 'I rent a flat with two rooms.'], ['May malaking mesa sa kusina.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a big table: ___ malaking mesa', a: ['may', 'May'] }, { p: 'rent: ___', a: ['upa'] }, { p: 'kitchen: ___', a: ['kusina'] }] });

export const EXT_TOPICS_9 = { te, hy, eu, ne, ta, ka, mr, az, uz, tl };
