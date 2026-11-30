// C2 for Tamil (unit 11): hearsay with the clitic -ஆம் and formal reporting, reading classical Tamil (Thirukkural,
// Puṟanāṉūṟu), proverbs, a pattimandram debate and the two registers. Vocabulary and drill answers carry
// transliteration like the rest of the course. The Thirukkural couplets are classical public-domain text with original
// LanguageForge translations; everything else is original text, pending native-speaker review.
import { V } from './_make.js';

const ta = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: hearsay, the classics and the two registers', goal: 'Pass on what others say, quote and explain classical Tamil, and move between formal written and spoken Tamil with ease.', can: ['Mark hearsay with -ஆம் (மழை வருமாம்) and report formally (… என்று தெரிவிக்கப்பட்டது, அறிக்கையின்படி)', 'Read and quote the Thirukkural and Sangam lines: யாதும் ஊரே யாவரும் கேளிர்', 'Use proverbs such as கற்றது கைமண் அளவு and argue in a pattimandram'] },
  ],
  vocab: [
    V('சொல்லப்படுகிறது', 'it is said (that)', 'phrase', 'academic', 11, { tr: 'collappaṭukiṟatu', reg: 'formal' }), V('தெரிவிக்கப்பட்டது', 'it was announced (that)', 'phrase', 'academic', 11, { tr: 'terivikkappaṭṭatu', reg: 'formal' }),
    V('அறிக்கையின்படி', 'according to the report', 'phrase', 'academic', 11, { tr: 'aṟikkaiyiṉpaṭi', reg: 'formal' }), V('ஒருபுறம்', 'on the one hand', 'adv', 'academic', 11, { tr: 'orupuṟam' }),
    V('மறுபுறம்', 'on the other hand', 'adv', 'academic', 11, { tr: 'maṟupuṟam' }), V('இருப்பினும்', 'nevertheless; however', 'adv', 'academic', 11, { tr: 'iruppiṉum', reg: 'formal' }),
    V('அதன் விளைவாக', 'as a result', 'phrase', 'academic', 11, { tr: 'ataṉ viḷaivāka', reg: 'formal' }), V('வதந்தி', 'rumour', 'n', 'academic', 11, { tr: 'vatanti' }),
    V('பழமொழி', 'proverb', 'n', 'academic', 11, { tr: 'paḻamoḻi' }), V('பட்டிமன்றம்', 'pattimandram (a Tamil public debate)', 'n', 'academic', 11, { tr: 'paṭṭimaṉṟam' }),
    V('ஆழம் தெரியாமல் காலை விடாதே', 'look before you leap (lit. don’t put your foot in without knowing the depth)', 'phrase', 'idiom', 11, { tr: 'āḻam teriyāmal kālai viṭātē' }),
    V('அகத்தின் அழகு முகத்தில் தெரியும்', 'the face reflects the heart (lit. the beauty within shows on the face)', 'phrase', 'idiom', 11, { tr: 'akattiṉ aḻaku mukattil teriyum' }),
    V('கற்றது கைமண் அளவு, கல்லாதது உலகளவு', 'what we know is a handful of sand; what we don’t know is the size of the world', 'phrase', 'idiom', 11, { tr: 'kaṟṟatu kaimaṇ aḷavu, kallātatu ulakaḷavu' }),
    V('யாதும் ஊரே யாவரும் கேளிர்', 'every town is our town, everyone our kin (Puṟanāṉūṟu 192)', 'phrase', 'idiom', 11, { tr: 'yātum ūrē yāvarum kēḷir' }),
    V('ஊர் கூடித் தேர் இழுத்தல்', 'pulling together (lit. the whole town gathering to pull the temple chariot)', 'phrase', 'idiom', 11, { tr: 'ūr kūṭit tēr iḻuttal' }),
  ],
  grammar: [
    { id: 'ta-c2-hearsay', u: 11, level: 'C2', title: 'Hearsay with -ஆம் and formal reporting', summary: 'Spoken Tamil marks something you only heard with the clitic -ஆம்: மழை வருமாம் (they say it will rain), அவர் டாக்டராம் (he’s a doctor, apparently). News and formal writing use … என்று சொல்லப்படுகிறது (it is said that …), … என்று தெரிவிக்கப்பட்டது (it was announced that …) and …படி (according to).',
      body: ['**-ஆம்** attaches to a finite verb or a noun predicate to pass on what you heard: *மழை வருமாம்* (rain is coming, they say), *அவர் டாக்டராம்* (he’s a doctor, apparently), *நாளை கடை திறக்காதாம்* (the shop won’t open tomorrow, they say).',
        '**Irony**: *அவர் பெரிய அறிஞராம்!* (he’s a great scholar, if you please!).',
        '**Formal reporting** avoids -ஆம்: *… என்று சொல்லப்படுகிறது* (it is said that …), *… என்று தெரிவிக்கப்பட்டது* (it was announced that …), *அறிக்கையின்படி* (according to the report).'],
      examples: [['நாளை மழை வருமாம்.', 'They say it will rain tomorrow.'], ['அவர் பெரிய அறிஞராம்!', 'He’s a great scholar, if you please!'], ['அறிக்கையின்படி, நகரில் தண்ணீர்த் தட்டுப்பாடு அதிகரித்துள்ளது.', 'According to the report, the water shortage in the city has increased.']],
      drills: [{ p: 'Hearsay, “they say it will rain”: நாளை மழை ___', a: ['வருமாம்', 'varumām', 'varumam'] }, { p: '“According to the report”: அறிக்கையின்___', a: ['படி', 'paṭi', 'padi'] }, { p: 'Formal, “it was announced”: … என்று ___', a: ['தெரிவிக்கப்பட்டது', 'terivikkappaṭṭatu'] }],
      mistakes: [{ wrong: 'நான் நாளை வருவேனாம். (about your own plan)', right: 'நான் நாளை வருவேன்.', why: '-ஆம் passes on what others say; about your own plan it sounds as if you are quoting someone talking about you.' }] },
    { id: 'ta-c2-classical', u: 11, level: 'C2', title: 'Reading classical Tamil: the Thirukkural and Sangam lines', summary: 'Every Tamil schoolchild learns couplets from the Thirukkural, and Sangam lines such as யாதும் ஊரே யாவரும் கேளிர் (every town is our town, everyone our kin) are quoted in speeches. Classical Tamil is compressed: a kural has seven words, case endings drop, and the emphatic -ஏ marks the focus.',
      body: ['**The kural** is a couplet of seven words (four and three): *அகர முதல எழுத்தெல்லாம் ஆதி / பகவன் முதற்றே உலகு* (as A is first of all letters, so the primal God is first of the world).',
        '**Emphatic -ஏ** marks the focus: *யாதும் ஊரே யாவரும் கேளிர்* (every place is our town; all people are our kin; Puṟanāṉūṟu 192).',
        '**Old words**: *கேளிர்* (kin), *யாதும்* (every, whatever), *யாவரும்* (everyone), *உலகு* (world; modern *உலகம்*), *கற்க* (one should learn).',
        '**Quoting**: quote the line exactly, then explain it in modern Tamil: *வள்ளுவர் சொன்னது போல …* (as Valluvar said …).'],
      examples: [['அகர முதல எழுத்தெல்லாம் ஆதி பகவன் முதற்றே உலகு.', 'As A is the first of all letters, so the primal God is first of the world. (Thirukkural 1)'], ['யாதும் ஊரே யாவரும் கேளிர்.', 'Every town is our town, everyone is our kin. (Puṟanāṉūṟu 192)'], ['கற்றது கைமண் அளவு, கல்லாதது உலகளவு.', 'What we have learned is a handful of sand; what we have not learned is the size of the world.']],
      drills: [{ p: 'Puṟanāṉūṟu: யாதும் ஊரே யாவரும் ___', a: ['கேளிர்', 'kēḷir', 'kelir'] }, { p: 'Kural 1: … ஆதி பகவன் முதற்றே ___', a: ['உலகு', 'ulaku'] }, { p: 'Modern Tamil for உலகு: ___', a: ['உலகம்', 'ulakam'] }],
      mistakes: [{ wrong: 'யாதும் ஊர் யாவரும் கேளிர்', right: 'யாதும் ஊரே யாவரும் கேளிர்', why: 'Quotations are exact: the emphatic -ஏ carries the meaning “every town is our town”.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'ஆபீஸ் வதந்தி', lines: [
      ['A', 'கேள்விப்பட்டியா? நம்ம ஆபீஸ் அடுத்த மாசம் வேளச்சேரிக்கு மாறுதாம்.', 'Did you hear? Our office is moving to Velachery next month, apparently.'],
      ['B', 'யார் சொன்னாங்க? இது வெறும் வதந்தியா இருக்கும்.', 'Who said so? It’s probably just a rumour.'],
      ['A', 'மேனேஜரே சொன்னாராம். ஆனா யாருக்கும் சொல்லாதே.', 'The manager himself said so, apparently. But don’t tell anyone.'],
      ['B', 'சரி. ஆனா எனக்கு வேளச்சேரிக்கு ரெண்டு மணி நேரம் ஆகும். ஆழம் தெரியாம காலை விடக்கூடாது.', 'OK. But it takes me two hours to get to Velachery. I won’t jump in without knowing how deep it is.'],
      ['A', 'அதனால்தான் நாளைக்கு மீட்டிங்ல கேக்கலாம்னு நினைக்கிறேன்.', 'That’s why I think we should ask at the meeting tomorrow.'],
      ['B', 'நல்ல யோசனை. ஊர் கூடித் தேர் இழுப்போம்: எல்லாரும் சேர்ந்து கேட்டா பதில் கிடைக்கும்.', 'Good idea. Let’s pull together: if everyone asks together, we’ll get an answer.']],
      qs: [{ q: 'What is the rumour?', a: ['the office is moving to Velachery next month'] }, { q: 'Who is the source?', a: ['the manager himself, apparently'] }, { q: 'Why is B worried?', a: ['it would take two hours to get there'] }, { q: 'What do they decide?', a: ['to ask together at tomorrow’s meeting'] }] },
  ],
  scenarios: [
    { title: 'பட்டிமன்றம்: தொழில்நுட்பம் வரமா சாபமா?', level: 'C2', setting: 'A pattimandram (a Tamil public debate) on the topic “Technology: boon or curse?”. The judge questions you. Answer in formal Tamil.', goal: 'Weigh both sides, answer a claim, give a verdict and close with a proverb.',
      turns: [
        { bot: ['தொழில்நுட்பம் வரமா சாபமா? உங்கள் கருத்தைச் சொல்லுங்கள்.', 'Is technology a boon or a curse? Give us your view.'], kw: [['ஒருபுறம்', 'மறுபுறம்', 'தொழில்நுட்பம்']], model: ['ஒருபுறம், தொழில்நுட்பம் மருத்துவத்தையும் கல்வியையும் எல்லோருக்கும் கொண்டு சேர்த்துள்ளது. மறுபுறம், அது நம்மைத் தனிமைப்படுத்துகிறது.', 'On the one hand, technology has brought medicine and education to everyone. On the other hand, it isolates us.'] },
        { bot: ['ஆனால் இளைஞர்கள் கைபேசியிலேயே வாழ்கிறார்களாம்!', 'But they say young people live on their phones!'], kw: [['இருப்பினும்', 'இளைஞர்கள்', 'கற்கிறார்கள்']], model: ['சிலர் அப்படி இருக்கலாம். இருப்பினும், பல இளைஞர்கள் இணையம் மூலம் புதிய திறன்களைக் கற்கிறார்கள்.', 'Some may be like that. Nevertheless, many young people learn new skills through the internet.'] },
        { bot: ['அப்படியானால் உங்கள் தீர்ப்பு என்ன?', 'Then what is your verdict?'], kw: [['கருவி', 'பயன்படுத்தும்', 'வரமாகவோ']], model: ['தொழில்நுட்பம் ஒரு கருவி மட்டுமே. அதைப் பயன்படுத்தும் விதமே அதை வரமாகவோ சாபமாகவோ ஆக்குகிறது.', 'Technology is only a tool. It is the way we use it that makes it a boon or a curse.'] },
        { bot: ['அருமை! இறுதியாக ஏதாவது சொல்ல விரும்புகிறீர்களா?', 'Excellent! Would you like to add anything in closing?'], kw: [['கற்றது கைமண் அளவு', 'நன்றி', 'வணக்கம்']], model: ['கற்றது கைமண் அளவு, கல்லாதது உலகளவு. எனவே கற்றுக்கொண்டே இருப்போம். நன்றி, வணக்கம்.', 'What we have learned is a handful of sand; what we have not is the size of the world. So let us keep learning. Thank you.'] },
      ] },
  ],
  texts: [
    { title: 'பேச்சுத் தமிழா, எழுத்துத் தமிழா?', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['தமிழ் பேசும் ஒருவர் ஒரே நாளில் இரண்டு மொழிகளைப் பயன்படுத்துகிறார் என்று சொன்னால் மிகையாகாது.', 'It is no exaggeration to say that a Tamil speaker uses two languages in a single day.'],
        ['காலையில் செய்தித்தாளில் "அவர் வருகிறார்" என்று படிக்கிறோம்; அலுவலகத்தில் "அவரு வர்றாரு" என்று பேசுகிறோம்.', 'In the morning we read “avar varukiṟār” in the newspaper; at the office we say “avaru varrāru”.'],
        ['ஒருபுறம், எழுத்துத் தமிழ் நம் இலக்கியத்தையும் இலக்கணத்தையும் காக்கிறது. மறுபுறம், பேச்சுத் தமிழில்தான் நம் உணர்வுகள் உயிர்பெறுகின்றன.', 'On the one hand, written Tamil preserves our literature and grammar. On the other hand, it is in spoken Tamil that our feelings come alive.'],
        ['சிலர் பேச்சுத் தமிழ் "கொச்சை" என்று சொல்கிறார்களாம். இருப்பினும், திரைப்படங்களும் பாடல்களும் அதையே பயன்படுத்துகின்றன.', 'Some people say, apparently, that spoken Tamil is “vulgar”. Nevertheless, films and songs use it.'],
        ['இரண்டும் ஒரே மரத்தின் இரு கிளைகள். ஒன்றை வெட்டினால் மரமே வாடும்.', 'The two are branches of the same tree. Cut one, and the whole tree withers.']],
      qs: [{ q: 'Why does the writer say Tamil speakers use two languages a day?', a: ['they read formal written Tamil and speak colloquial Tamil'] }, { q: 'What does written Tamil preserve?', a: ['literature and grammar'] }, { q: 'Where do feelings come alive, according to the writer?', a: ['in spoken Tamil'] }, { q: 'What image ends the column?', a: ['two branches of one tree'] }] },
    { title: 'திருக்குறள்: நான்கு குறள்கள்', level: 'C2', kind: 'Couplets (Thiruvalluvar, classical)', source: 'Thiruvalluvar, Thirukkural, couplets 1, 100, 391 and 423 (classical; public domain); translation by LanguageForge', license: 'Public domain text; original translation',
      paras: [['அகர முதல எழுத்தெல்லாம் ஆதி / பகவன் முதற்றே உலகு.', 'As the letter A is first of all letters, / so the primal God is first of the world. (1)'],
        ['இனிய உளவாக இன்னாத கூறல் / கனியிருப்பக் காய்கவர்ந் தற்று.', 'To speak harsh words when kind ones are at hand / is like picking unripe fruit when ripe fruit is there. (100)'],
        ['கற்க கசடறக் கற்பவை கற்றபின் / நிற்க அதற்குத் தக.', 'Learn thoroughly what should be learned, / and once you have learned it, live by it. (391)'],
        ['எப்பொருள் யார்யார்வாய்க் கேட்பினும் அப்பொருள் / மெய்ப்பொருள் காண்பது அறிவு.', 'Whatever you hear, from whoever’s mouth, / wisdom is seeing the truth in it. (423)']],
      qs: [{ q: 'What does Kural 1 compare God to?', a: ['the letter A, first of all letters'] }, { q: 'What is harsh speech like, in Kural 100?', a: ['picking unripe fruit when ripe fruit is there'] }, { q: 'What should one do after learning, according to Kural 391?', a: ['live by it'] }, { q: 'What is wisdom, according to Kural 423?', a: ['seeing the truth in whatever you hear, whoever says it'] }] },
  ],
  writing: [
    { id: 'ta-c2-katturai', level: 'C2', prompt: 'Write a short column in formal written Tamil (150–200 words): should schools teach in Tamil or in English?', sub: 'Weigh both sides (ஒருபுறம் / மறுபுறம்), use அதன் விளைவாக and இருப்பினும், quote a kural or proverb, and end with a clear position.', use: ['ஒருபுறம்', 'மறுபுறம்', 'இருப்பினும்', 'அதன் விளைவாக'],
      model: ['இன்று பல பெற்றோர் தங்கள் குழந்தைகளை ஆங்கில வழிப் பள்ளிகளில் சேர்க்கவே விரும்புகிறார்கள். ஆங்கிலம் தெரிந்தால்தான் நல்ல வேலை கிடைக்கும் என்று அவர்கள் நம்புகிறார்கள். ஒருபுறம், இந்தக் கவலை புரிந்துகொள்ளக்கூடியதே: உயர்கல்வியிலும் தொழில்நுட்பத்திலும் ஆங்கிலம் பெரிதும் பயன்படுகிறது. மறுபுறம், தாய்மொழியில் புரிந்துகொள்ளாத பாடத்தை வேறு மொழியில் புரிந்துகொள்வது இன்னும் கடினம். அதன் விளைவாக, பல மாணவர்கள் பொருள் புரியாமல் மனப்பாடம் செய்கிறார்கள். இருப்பினும், ஆங்கிலத்தைக் கைவிடுவது தீர்வல்ல. தொடக்க வகுப்புகளில் தமிழில் கற்பித்து, ஆங்கிலத்தை ஒரு பாடமாக நன்றாகக் கற்பிக்கலாம். வள்ளுவர் சொன்னது போல, "கற்க கசடறக் கற்பவை". எந்த மொழியில் கற்றாலும், புரிந்து கற்பதே முக்கியம்.',
        'Today many parents prefer to enrol their children in English-medium schools. They believe that only with English can one get a good job. On the one hand, this worry is understandable: English is widely used in higher education and technology. On the other hand, a subject not understood in the mother tongue is even harder to understand in another language. As a result, many students memorise without understanding the meaning. Nevertheless, abandoning English is not the solution. We could teach the primary classes in Tamil and teach English well as a subject. As Valluvar said, “Learn thoroughly what should be learned.” Whatever the language, what matters is learning with understanding.'] },
    { id: 'ta-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice in written Tamil, then a message in spoken Tamil to a friend.', sub: 'The library is closed on Saturday 6 December for maintenance and reopens on Monday 8 December; books can be returned in the box at the entrance. Version 1 is formal written Tamil (அறிவிப்பு, … தெரிவிக்கப்படுகிறது, அதன் விளைவாக); version 2 is spoken Tamil with -ஆம். Keep the facts identical.', use: ['அதன் விளைவாக', 'வதந்தி'],
      model: ['1) அறிவிப்பு: பராமரிப்புப் பணிகள் காரணமாக, நூலகம் டிசம்பர் 6, சனிக்கிழமை அன்று மூடப்பட்டிருக்கும் என்று தெரிவிக்கப்படுகிறது. அதன் விளைவாக, அன்று புத்தகங்களைத் திருப்பித் தர விரும்புவோர் நுழைவாயிலில் உள்ள பெட்டியில் இடலாம். நூலகம் டிசம்பர் 8, திங்கட்கிழமை மீண்டும் திறக்கப்படும். ஏற்படும் சிரமத்திற்கு வருந்துகிறோம். நூலகர்  2) டேய், கேள்விப்பட்டியா? சனிக்கிழமை லைப்ரரி மூடியிருக்குமாம், ஏதோ ரிப்பேர் வேலையாம். இது வதந்தி இல்ல, நோட்டீஸே போட்டிருக்காங்க. புக்கைத் திருப்பிக் குடுக்கணும்னா வாசல்ல இருக்கிற பெட்டியில போட்டுடு. திங்கக்கிழமை திறந்துடுவாங்க.',
        '1) Notice: Owing to maintenance work, the library will be closed on Saturday 6 December. As a result, those wishing to return books that day may place them in the box at the entrance. The library will reopen on Monday 8 December. We regret any inconvenience. The Librarian  2) Hey, did you hear? Apparently the library’s closed on Saturday, some repair work or other. It’s not a rumour, they’ve even put up a notice. If you need to return a book, just drop it in the box at the entrance. They’ll open again on Monday.'] },
  ],
};

export const EXT_C2_TA = { ta };
