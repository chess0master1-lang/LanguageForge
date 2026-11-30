// C2 for Marathi (unit 11): hearsay with म्हणे and formal reporting (…नुसार, असे समजते), the particles -च, -ही, ना and
// अहो, proverbs (म्हणी), and switching register. Vocabulary and drill answers carry transliteration like the rest of
// the course. Authored for LanguageForge (original examples and texts); pending native-speaker review.
import { V } from './_make.js';

const mr = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: hearsay, particles and proverbs', goal: 'Report what others say, set the tone with particles, use proverbs naturally, and move between everyday and formal Marathi.', can: ['Mark hearsay with म्हणे and report formally with …नुसार and असे समजते', 'Set the tone with -च, -ही, ना and अहो', 'Use proverbs such as अति तेथे माती and आपला तो बाब्या, दुसऱ्याचं ते कार्टं'] },
  ],
  vocab: [
    V('म्हणे', 'reportedly; so they say (hearsay particle)', 'adv', 'academic', 11, { tr: 'mhaṇe' }), V('नुसार', 'according to (suffix: अहवालानुसार)', 'prep', 'academic', 11, { tr: 'nusār', reg: 'formal' }),
    V('असे समजते', 'it is understood that (news style)', 'phrase', 'academic', 11, { tr: 'ase samajte', reg: 'formal' }), V('एकीकडे', 'on the one hand', 'adv', 'academic', 11, { tr: 'ekīkaḍe' }),
    V('दुसरीकडे', 'on the other hand', 'adv', 'academic', 11, { tr: 'dusrīkaḍe' }), V('तरीही', 'even so; nevertheless', 'adv', 'academic', 11, { tr: 'tarīhī' }),
    V('उलट', 'on the contrary', 'adv', 'academic', 11, { tr: 'ulaṭ' }), V('बहुधा', 'probably', 'adv', 'academic', 11, { tr: 'bahudhā', reg: 'formal' }),
    V('अफवा', 'rumour', 'n', 'academic', 11, { tr: 'aphvā', gen: 'f' }), V('स्रोत', 'source', 'n', 'academic', 11, { tr: 'srot', gen: 'm' }),
    V('अति तेथे माती', 'too much of anything spoils it (lit. where there is excess, there is dust)', 'phrase', 'idiom', 11, { tr: 'ati tethe mātī' }),
    V('आपला तो बाब्या, दुसऱ्याचं ते कार्टं', 'one rule for us, another for them (lit. ours is a darling, someone else’s is a brat)', 'phrase', 'idiom', 11, { tr: 'āplā to bābyā, dusṟyāchã te kārṭã' }),
    V('नाचता येईना अंगण वाकडे', 'a bad workman blames his tools (lit. can’t dance, so the courtyard is crooked)', 'phrase', 'idiom', 11, { tr: 'nāchtā yeīnā aṅgaṇ vākḍe' }),
    V('गाढवाला गुळाची चव काय', 'pearls before swine (lit. what does a donkey know of the taste of jaggery)', 'phrase', 'idiom', 11, { tr: 'gāḍhvālā guḷāchī chav kāy' }),
    V('पालथ्या घड्यावर पाणी', 'all effort wasted (lit. water poured on an upturned pot)', 'phrase', 'idiom', 11, { tr: 'pālthyā ghaḍyāvar pāṇī' }),
  ],
  grammar: [
    { id: 'mr-c2-mhane', u: 11, level: 'C2', title: 'Hearsay: म्हणे and formal reporting', summary: 'Marathi marks something you only heard with म्हणे: तो उद्या येणार आहे म्हणे (he’s supposedly coming tomorrow). With a note of irony it signals doubt: तो म्हणे खूप हुशार आहे! News and formal writing report with …नुसार (according to) and … असे समजते (it is understood that …).',
      body: ['**म्हणे** at the end of a statement (or after its first word) turns it into hearsay: *तो उद्या येणार आहे म्हणे* (he’s supposedly coming tomorrow), *पाणी कपात आहे म्हणे* (there’s a water cut, apparently).',
        '**Irony**: *तो म्हणे खूप हुशार आहे!* (he’s supposedly very clever, if you please!).',
        '**Formal reporting** avoids म्हणे: *अहवालानुसार …* (according to the report …), *… असे सांगण्यात आले* (it was stated that …), *मंत्री राजीनामा देणार असल्याचे समजते* (it is understood that the minister is going to resign).'],
      examples: [['तो उद्या येणार आहे म्हणे.', 'He’s supposedly coming tomorrow.'], ['अहवालानुसार शहरातील पाणीसाठा कमी झाला आहे.', 'According to the report, the city’s water stock has fallen.'], ['मंत्री राजीनामा देणार असल्याचे समजते.', 'It is understood that the minister is going to resign.']],
      drills: [{ p: 'Hearsay, “he’s supposedly coming tomorrow”: तो उद्या येणार आहे ___', a: ['म्हणे', 'mhaṇe', 'mhane'] }, { p: '“According to the report”: अहवाला___', a: ['नुसार', 'nusār', 'nusar'] }, { p: 'News style, “it is understood that”: … असे ___', a: ['समजते', 'samajte'] }],
      mistakes: [{ wrong: 'मी उद्या येणार आहे म्हणे. (about your own plan)', right: 'मी उद्या येणार आहे.', why: 'म्हणे marks something you heard from others; about your own plan it sounds as if you are quoting someone talking about you.' }] },
    { id: 'mr-c2-particles', u: 11, level: 'C2', title: 'Tone: -च, -ही, ना and अहो', summary: 'Spoken Marathi shades meaning with small particles: -च (only, exactly, it was … who), -ही (also, even), ना (softening tag: won’t you?), and अहो (a respectful “excuse me” or “listen”).',
      body: ['**-च** restricts or emphasises: *मीच केलं* (I’m the one who did it), *आजच* (this very day), *तसंच* (just like that).',
        '**-ही** includes: *मीही येईन* (I’ll come too), *कधीही* (any time), *काहीही* (anything at all).',
        '**ना** softens a request or asks for agreement: *ये ना!* (do come!), *तू येशील ना?* (you’ll come, won’t you?).',
        '**अहो** calls for attention respectfully: *अहो, ऐकलंत का?* (excuse me, did you hear?). Among friends *अगं* (to a woman) and *अरे* (to a man) are the informal counterparts.'],
      examples: [['हे काम मीच केलं.', 'I’m the one who did this work.'], ['तू उद्या येशील ना?', 'You’ll come tomorrow, won’t you?'], ['अहो, ऐकलंत का? पाणी आलं!', 'Hey, did you hear? The water’s come on!']],
      drills: [{ p: '“I’m the one who did it”: मी___ केलं', a: ['च', 'cha', 'ch'] }, { p: '“I’ll come too”: मी___ येईन', a: ['ही', 'hī', 'hi'] }, { p: '“You’ll come, won’t you?”: तू येशील ___?', a: ['ना', 'nā', 'na'] }],
      mistakes: [{ wrong: 'मीच पण येईन. (meaning “I’ll come too”)', right: 'मीही येईन.', why: '-च means “only / it was … who”; for “too” use -ही.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'पाणी कपात', lines: [
      ['A', 'अहो, ऐकलंत का? उद्यापासून आठवडाभर पाणी कपात आहे म्हणे.', 'Hey, did you hear? There’s supposedly a water cut for a week from tomorrow.'],
      ['B', 'कोणी सांगितलं? सोसायटीच्या ग्रुपवर तर काहीच आलं नाही.', 'Who said so? Nothing at all has come on the society group.'],
      ['A', 'सेक्रेटरींच्या बायकोनं सांगितलं. पण त्या स्वतः मात्र टाकी भरून ठेवताहेत!', 'The secretary’s wife said so. But she’s filling up her own tank!'],
      ['B', 'आपला तो बाब्या, दुसऱ्याचं ते कार्टं! आपल्याला सांगायचं नाही, स्वतः मात्र तयारी.', 'One rule for them, another for us! They don’t tell us, but they get ready themselves.'],
      ['A', 'जाऊ दे. आपणही आजच बादल्या भरून ठेवू. त्यांना सांगून काही फायदा नाही, पालथ्या घड्यावर पाणी.', 'Never mind. Let’s fill buckets today too. There’s no point telling them; it would be water on an upturned pot.'],
      ['B', 'हो, आणि उद्या सकाळी सोसायटीच्या मीटिंगमध्ये मीच विचारेन.', 'Yes, and tomorrow morning at the society meeting I’ll ask, myself.']],
      qs: [{ q: 'What is the rumour?', a: ['a week-long water cut from tomorrow'] }, { q: 'Who is the source?', a: ['the secretary’s wife'] }, { q: 'Why is B annoyed?', a: ['the secretary’s family is preparing but not telling others'] }, { q: 'What will B do tomorrow?', a: ['ask at the society meeting'] }] },
  ],
  scenarios: [
    { title: 'जनसुनावणी: रस्ता की झाडं?', level: 'C2', setting: 'A public consultation in Pune about widening a road, which would mean cutting down old trees.', goal: 'Weigh both sides, challenge a claim, propose an alternative and close politely.',
      turns: [
        { bot: ['रस्ता रुंद केला तर वाहतूक कोंडी कमी होईल. तुमचं मत काय?', 'If the road is widened, the traffic jams will ease. What is your view?'], kw: [['एकीकडे', 'दुसरीकडे', 'झाडं', 'कोंडी']], model: ['एकीकडे, वाहतूक कोंडी ही खरी समस्या आहे. दुसरीकडे, ही झाडं पन्नास वर्षांहून जुनी आहेत.', 'On the one hand, traffic congestion is a real problem. On the other hand, these trees are more than fifty years old.'] },
        { bot: ['पण नवी झाडं लावली जातील म्हणे.', 'But supposedly new trees will be planted.'], kw: [['उलट', 'नुसार', 'रोपं']], model: ['उलट, गेल्या वर्षीच्या अहवालानुसार लावलेल्या रोपांपैकी निम्मी रोपं जगलीच नाहीत.', 'On the contrary, according to last year’s report, half the saplings that were planted did not survive.'] },
        { bot: ['मग तुमचा पर्याय काय?', 'Then what is your alternative?'], kw: [['प्रस्ताव', 'बस', 'सायकल', 'त्यामुळे']], model: ['माझा प्रस्ताव असा आहे की रस्ता रुंद करण्याऐवजी बसची संख्या वाढवावी आणि सायकल मार्ग करावा. त्यामुळे झाडंही वाचतील.', 'My proposal is that instead of widening the road, the number of buses should be increased and a cycle lane built. That way the trees will be saved too.'] },
        { bot: ['तुमचा मुद्दा नोंदवून घेतला आहे. धन्यवाद.', 'Your point has been noted. Thank you.'], kw: [['धन्यवाद', 'आशा', 'निर्णय']], model: ['धन्यवाद. निर्णय घेताना नागरिकांचं मत लक्षात घेतलं जाईल अशी आशा आहे.', 'Thank you. I hope citizens’ views will be taken into account when the decision is made.'] },
      ] },
  ],
  texts: [
    { title: 'अति तेथे माती', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['आजकाल पहिलीतल्या मुलालाही शिकवणी लावली जाते. शाळा, मग क्लास, मग पुन्हा अभ्यास.', 'These days even a first-grader is sent to tuition. School, then classes, then more study.'],
        ['पालक म्हणतात, स्पर्धा खूप आहे; मागे पडलो तर संपलो. पण अति तेथे माती: थकलेलं मूल काहीच नीट शिकत नाही.', 'Parents say competition is fierce; fall behind and you’re finished. But too much of anything spoils it: a tired child learns nothing properly.'],
        ['एकीकडे, चांगले गुण आवश्यक आहेत, हे खरं. दुसरीकडे, खेळ, मित्र आणि कंटाळा हेही मुलाच्या वाढीसाठी तितकेच महत्त्वाचे आहेत.', 'On the one hand, it is true that good marks are necessary. On the other hand, play, friends and even boredom are just as important for a child’s growth.'],
        ['तरीही आपण मुलाला खेळू दिलं, तर शेजारी म्हणतात, “तुमचा मुलगा अभ्यासच करत नाही म्हणे!”', 'Yet if we let our child play, the neighbours say, “Your son doesn’t study at all, we hear!”'],
        ['आपला तो बाब्या, दुसऱ्याचं ते कार्टं, हेच खरं. पण आपल्या मुलाचं बालपण दुसऱ्यांच्या बोलण्यासाठी पणाला लावायचं का?', 'Ours is a darling and others’ a brat: that’s how it is. But should we stake our child’s childhood on what other people say?']],
      qs: [{ q: 'How young are children when tuition starts?', a: ['even in the first grade'] }, { q: 'Why do parents push so hard?', a: ['competition is fierce'] }, { q: 'What does the writer say children need besides marks?', a: ['play, friends and even boredom'] }, { q: 'What question does the writer end with?', a: ['should we stake our child’s childhood on what others say'] }] },
    { title: 'आजीचं पत्र', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['आजीला मोबाईल कधीच आवडला नाही. ती अजूनही दर महिन्याला मला पोस्टानं पत्र पाठवते.', 'Grandmother never liked mobile phones. She still sends me a letter by post every month.'],
        ['पत्रात फारसं काही नसतं: पावसाची बातमी, शेजारच्या गाईला वासरू झालं, आणि नेहमीचा प्रश्न, “जेवतोस ना नीट?”', 'There isn’t much in the letters: news of the rain, the neighbour’s cow has had a calf, and the usual question: “You are eating properly, aren’t you?”'],
        ['मी तिला अनेकदा सांगितलं, व्हिडिओ कॉल कर. पण तिला सांगणं म्हणजे पालथ्या घड्यावर पाणी.', 'I’ve told her many times to make video calls. But telling her is like pouring water on an upturned pot.'],
        ['गेल्या आठवड्यात पत्र आलं नाही. मी घाबरून गावी फोन केला. आजीनंच उचलला: “पोस्टमन आजारी आहे म्हणे. म्हणून म्हटलं, आजच फोन करावा.”', 'Last week no letter came. I phoned the village in a panic. Grandmother herself picked up: “The postman is ill, apparently. So I thought I’d phone today.”']],
      qs: [{ q: 'How does Grandmother keep in touch?', a: ['she sends a letter by post every month'] }, { q: 'What is the usual question in her letters?', a: ['are you eating properly'] }, { q: 'Why did no letter come last week?', a: ['the postman was ill'] }, { q: 'What did Grandmother do instead?', a: ['she phoned', 'she picked up and talked on the phone'] }] },
  ],
  writing: [
    { id: 'mr-c2-lekh', level: 'C2', prompt: 'Write a short column (150–200 words): should children under ten have their own mobile phones?', sub: 'Weigh both sides (एकीकडे / दुसरीकडे), report a view (… च्या मते or …नुसार), quote a proverb, use तरीही, and end with a clear position.', use: ['एकीकडे', 'दुसरीकडे', 'तरीही', 'अति तेथे माती'],
      model: ['आजकाल अनेक लहान मुलांच्या हातात मोबाईल दिसतो. पालक म्हणतात, मुलं त्यावर शिकतात आणि आपल्यालाही थोडी शांतता मिळते. एकीकडे, हे खरं आहे की मोबाईलवर चांगले शैक्षणिक व्हिडिओ आणि खेळ आहेत. संकटाच्या वेळी पालकांशी संपर्कही होऊ शकतो. दुसरीकडे, डॉक्टरांच्या मते जास्त वेळ स्क्रीनसमोर बसल्यानं डोळे, झोप आणि एकाग्रता यांवर परिणाम होतो. अनेक मुलं बाहेर खेळायला जातच नाहीत. अति तेथे माती, ही म्हण इथे अगदी लागू पडते. तरीही, मोबाईलवर पूर्ण बंदी घालणं हा उपाय नाही. माझ्या मते, दहा वर्षांखालच्या मुलांना स्वतःचा मोबाईल देऊ नये; पण घरातला मोबाईल ठराविक वेळेसाठी, पालकांसोबत वापरायला हरकत नाही. शेवटी मुलांना मोबाईल नव्हे, तर आपला वेळ हवा असतो.',
        'These days a mobile phone is seen in the hands of many small children. Parents say children learn on it, and they themselves get a little peace. On the one hand, it is true that there are good educational videos and games on phones. In an emergency, children can also reach their parents. On the other hand, according to doctors, sitting too long in front of a screen affects eyes, sleep and concentration. Many children no longer go out to play at all. The proverb “too much of anything spoils it” fits perfectly here. Even so, a complete ban on phones is not the answer. In my view, children under ten should not be given a phone of their own; but there is no harm in using the family phone for a fixed time, together with parents. In the end, what children want is not a phone but our time.'] },
    { id: 'mr-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the housing society, then a message to a friend.', sub: 'The water tank will be cleaned on Tuesday 9 December from 10 a.m. to 6 p.m.; the supply will be off; members should store water the day before. Version 1 is formal (सूचना, … कळविण्यात येते की, …नुसार, सहकार्य करावे); version 2 is informal, with म्हणे and a particle. Keep the facts identical.', use: ['नुसार', 'म्हणे', 'तरीही'],
      model: ['1) सूचना: सर्व सभासदांना कळविण्यात येते की, नियोजनानुसार मंगळवार, दि. ९ डिसेंबर रोजी सकाळी १० ते सायंकाळी ६ या वेळेत पाण्याच्या टाकीची स्वच्छता करण्यात येणार आहे. त्यामुळे या काळात पाणीपुरवठा बंद राहील. सर्व सभासदांनी आदल्या दिवशी पाणी भरून ठेवावे व सहकार्य करावे. सचिव, गृहनिर्माण संस्था  2) अगं, ऐकलंस का? मंगळवारी सकाळी दहा ते संध्याकाळी सहा पाणी नाही म्हणे, टाकी साफ करणार आहेत. तरीही काळजी करू नकोस, सोमवारी रात्रीच बादल्या भरून ठेव. आणि हो, त्या दिवशी चहा माझ्याकडेच!',
        '1) Notice: All members are hereby informed that, as scheduled, the water tank will be cleaned on Tuesday 9 December between 10 a.m. and 6 p.m. Consequently the water supply will remain off during this period. All members are requested to store water the day before and to cooperate. Secretary, Housing Society  2) Hey, did you hear? Apparently there’s no water on Tuesday from ten in the morning to six in the evening; they’re cleaning the tank. Still, don’t worry: just fill your buckets on Monday night. And yes, tea at my place that day!'] },
  ],
};

export const EXT_C2_Z = { mr };
