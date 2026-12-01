import { depthBlock } from './_depth.js';

// Telugu B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TE = depthBlock('te', 21, {
  conn: { label: '-నా, ఉన్నప్పటికీ, -టానికి', can: ['Use the concessive -nā and unnappaṭikī', 'Use -ṭāniki for purpose', 'Use andukē and paigā'],
    words: [['ఉన్నప్పటికీ', 'despite; although there is', 'conj', 'unnappaṭikī'], ['అందుకే', 'that is why', 'adv', 'andukē'], ['పైగా', 'moreover; on top of that', 'adv', 'paigā']],
    summary: 'వర్షం పడుతున్నా మేము నడకకు వెళ్ళాం (even though it was raining, we went for a walk); వర్షం ఉన్నప్పటికీ మ్యాచ్ జరిగింది (despite the rain the match took place).',
    body: ['**Even though**: verb + *-నా* (*పడుతున్నా*); **despite**: *… ఉన్నప్పటికీ*.', '**Purpose**: verbal noun + *-టానికి*: *ఆలస్యం కాకుండా ఉండటానికి నేను త్వరగా లేస్తాను*.', '**Linking**: *అందుకే* (that is why), *కాబట్టి* (therefore), *పైగా* (moreover).'],
    ex: [['వర్షం పడుతున్నా మేము నడకకు వెళ్ళాం.', 'varṣaṁ paḍutunnā mēmu naḍakaku veḷḷām. — Even though it was raining, we went for a walk.'], ['వర్షం ఉన్నప్పటికీ మ్యాచ్ జరిగింది.', 'varṣaṁ unnappaṭikī myāc jarigindi. — Despite the rain, the match took place.'], ['ఆలస్యం కాకుండా ఉండటానికి నేను త్వరగా లేస్తాను.', 'ālasyaṁ kākuṇḍā uṇḍaṭāniki nēnu tvaragā lēstānu. — I get up early so as not to be late.']],
    drills: [['that is why: ___', ['అందుకే', 'andukē', 'anduke']], ['moreover: ___', ['పైగా', 'paigā', 'paiga']]] },
  arg: { can: ['Use oka vaipu … marō vaipu', 'Use nā abhiprāyaṁlō, kluptaṅgā'],
    words: [['ఒక వైపు', 'on the one hand', 'phrase', 'oka vaipu'], ['మరో వైపు', 'on the other hand', 'phrase', 'marō vaipu'], ['నా అభిప్రాయంలో', 'in my opinion', 'phrase', 'nā abhiprāyaṁlō'], ['క్లుప్తంగా', 'in short', 'adv', 'kluptaṅgā']],
    summary: 'మొదటిది, రెండవది; ఒక వైపు … మరో వైపు; నా అభిప్రాయంలో; కాబట్టి; క్లుప్తంగా.',
    body: ['**Ordering**: *మొదటిది, రెండవది, పైగా, చివరగా* (finally).', '**Balancing**: *ఒక వైపు …, మరో వైపు …*.', '**Positioning**: *నా అభిప్రాయంలో* (in my opinion), *ఉదాహరణకు*, *కాబట్టి* (therefore), *క్లుప్తంగా* (in short).'],
    ex: [['ఒక వైపు పెద్ద నగరంలో పని దొరుకుతుంది, మరో వైపు అక్కడ జీవితం ఖరీదైనది.', 'oka vaipu pedda nagaraṁlō pani dorukutundi, marō vaipu akkaḍa jīvitaṁ kharīdainadi. — On the one hand you find work in the big city; on the other, life there is expensive.'], ['నా అభిప్రాయంలో విద్యే అన్నిటికంటే ముఖ్యం.', 'nā abhiprāyaṁlō vidyē anniṭikaṇṭē mukhyaṁ. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___ వైపు', ['మరో', 'marō', 'maro']], ['in short: ___', ['క్లుప్తంగా', 'kluptaṅgā', 'kluptanga']]] },
  hedge: { label: 'బహుశా, అనిపిస్తోంది, అంటారు', can: ['Use bahuśā', 'Use … anipistōndi and … ani aṇṭāru'],
    words: [['బహుశా', 'perhaps; probably', 'adv', 'bahuśā'], ['అనిపిస్తోంది', 'it seems', 'v', 'anipistōndi'], ['అని అంటారు', 'they say that', 'phrase', 'ani aṇṭāru']],
    summary: 'బహుశా (perhaps); … అనిపిస్తోంది (it seems …); … అని అంటారు (they say that …).',
    body: ['**Probability**: *తప్పకుండా* (surely), *బహుశా* (perhaps, probably).', '**Seeming**: *… అని అనిపిస్తోంది*.', '**Hearsay and distance**: *… అని అంటారు* (they say), *… అని భావిస్తున్నారు* (it is thought).'],
    ex: [['సమావేశం వాయిదా పడుతుందని అనిపిస్తోంది.', 'samāvēśaṁ vāyidā paḍutundani anipistōndi. — It seems the meeting will be postponed.'], ['ఈ గుడి వెయ్యేళ్ళ నాటిదని అంటారు.', 'ī guḍi veyyēḷḷa nāṭidani aṇṭāru. — They say this temple is a thousand years old.']],
    drills: [['perhaps: ___', ['బహుశా', 'bahuśā', 'bahusha']], ['it seems: ___', ['అనిపిస్తోంది', 'anipistōndi', 'anipistondi']]] },
  dis: { label: 'నిజమే … కానీ', can: ['Concede with … nijamē, kānī', 'Disagree with pūrtigā ēkībhavincanu'],
    words: [['ఏకీభవించు', 'to agree', 'v', 'ēkībhavincu'], ['అభ్యంతరం', 'objection', 'n', 'abhyantaraṁ']],
    summary: 'ఖరీదు ఎక్కువే అన్నది నిజమే, కానీ విలువైనది (it’s true it’s expensive, but it’s worth it); నేను మీతో పూర్తిగా ఏకీభవించను (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *… అన్నది నిజమే, కానీ …*, *మీరు చెప్పింది సరే, అయినా …*.', '**Disagree politely**: *నేను పూర్తిగా ఏకీభవించను*, *నేను దీన్ని కొంచెం వేరుగా చూస్తాను*.', '**Steer the discussion**: *అసలు విషయానికి వద్దాం* (let’s come to the main point).'],
    ex: [['ఖరీదు ఎక్కువే అన్నది నిజమే, కానీ విలువైనది.', 'kharīdu ekkuvē annadi nijamē, kānī viluvainadi. — It’s true it’s expensive, but it’s worth it.'], ['నేను మీతో పూర్తిగా ఏకీభవించను.', 'nēnu mītō pūrtigā ēkībhavincanu. — I don’t entirely agree with you.']],
    drills: [['true: ___', ['నిజమే', 'nijamē', 'nijame']], ['objection: ___', ['అభ్యంతరం', 'abhyantaraṁ', 'abhyantaram']]] },
  text: { title: 'ఆన్‌లైన్ చదువు: ఒక అభిప్రాయం', paras: [
    ['ఒక వైపు ఆన్‌లైన్ చదువు గ్రామీణ విద్యార్థులకు చదువుకునే అవకాశం ఇచ్చింది, మరో వైపు ప్రతి ఇంట్లో మంచి ఇంటర్నెట్ లేదు.', 'oka vaipu ānlain caduvu grāmīṇa vidyārthulaku caduvukunē avakāśaṁ iccindi, marō vaipu prati iṇṭlō manci iṇṭarneṭ lēdu. — On the one hand, online study gave rural students a chance to learn; on the other, not every home has good internet.'],
    ['వీడియోల నుండి చాలా నేర్చుకోగలిగినా, ఉపాధ్యాయుడి స్థానాన్ని ఎవరూ భర్తీ చేయలేరు.', 'vīḍiyōla nuṇḍi cālā nērcukōgaliginā, upādhyāyuḍi sthānānni evarū bhartī cēyalēru. — Even though much can be learned from videos, no one can fill the teacher’s place.'],
    ['కాబట్టి నా అభిప్రాయంలో రెండింటినీ కలపడమే ఉత్తమం.', 'kābaṭṭi nā abhiprāyaṁlō reṇḍiṇṭinī kalapaḍamē uttamaṁ. — So, in my opinion, combining both is best.']] },
});
