import { depthBlock } from './_depth.js';

// Pashto B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_PS = depthBlock('ps', 21, {
  conn: { label: 'که څه هم، سره سره، چې', can: ['Use ka tsa ham and … sara sara', 'Use che + subjunctive for purpose', 'Use no, kho, sarbera par de'],
    words: [ ['سره سره', 'despite (da … sara sara)', 'postp', 'sara sara'],],
    summary: 'که څه هم باران ورېده، موږ چکر ته لاړو (although it was raining, we went for a walk); د باران سره سره لوبه وشوه (despite the rain the match took place).',
    body: ['**Although**: *که څه هم …*; **despite**: *د … سره سره*.', '**Purpose**: *چې* + subjunctive: *چې ناوخته نه شم* (so that I’m not late).', '**Linking**: *نو* (so), *خو* (but), *سربېره پر دې* (moreover).'],
    ex: [['که څه هم باران ورېده، موږ چکر ته لاړو.', 'ka tsa ham bārān wredə, muẓ chakar ta lāṛu. — Although it was raining, we went for a walk.'], ['د باران سره سره لوبه وشوه.', 'da bārān sara sara loba wəshwa. — Despite the rain, the match took place.'], ['زه وختي پاڅېږم چې ناوخته نه شم.', 'za wakhti pātsezhəm che nāwakhta na shəm. — I get up early so that I’m not late.']],
    drills: [['although: که څه ___', ['هم', 'ham']], ['but: ___', ['خو', 'kho']]] },
  arg: { can: ['Use la yawe khwā … la bəle khwā', 'Use zmā pə and, pə lanḍa toga'],
    words: [['له یوې خوا', 'on the one hand', 'phrase', 'la yawe khwā'], ['له بلې خوا', 'on the other hand', 'phrase', 'la bəle khwā'], ['زما په اند', 'in my opinion', 'phrase', 'zmā pə and']],
    summary: 'لومړی، دویم؛ له یوې خوا … له بلې خوا؛ زما په اند؛ نو؛ په لنډه توګه.',
    body: ['**Ordering**: *لومړی، دویم، سربېره پر دې، په پای کې* (finally).', '**Balancing**: *له یوې خوا …، له بلې خوا …*.', '**Positioning**: *زما په اند* (in my opinion), *د بېلګې په توګه*, *نو* (so), *په لنډه توګه* (in short).'],
    ex: [['له یوې خوا لوی ښار کار ورکوي، له بلې خوا هلته ژوند ګران دی.', 'la yawe khwā loy xār kār warkawi, la bəle khwā halta zhwand grān day. — On the one hand the big city gives work; on the other, life there is expensive.'], ['زما په اند زده کړه تر ټولو مهمه ده.', 'zmā pə and zda kṛa tər ṭolo muhima da. — In my opinion, education matters most.']],
    drills: [['on the other hand: له ___ خوا', ['بلې', 'bəle', 'bale']], ['in my opinion: زما په ___', ['اند', 'and']]] },
  hedge: { label: 'ښايي، داسې ښکاري، وايي', can: ['Use xāyi (perhaps)', 'Use dāse xkāri and wāyi'],
    words: [['ښايي', 'perhaps; may', 'adv', 'xāyi'], ['داسې ښکاري', 'it seems', 'phrase', 'dāse xkāri'], ['وايي', 'they say', 'v', 'wāyi']],
    summary: 'ښايي (perhaps); داسې ښکاري چې … (it seems that …); وايي چې … (they say that …).',
    body: ['**Probability**: *حتماً* (certainly), *ښايي* (perhaps).', '**Seeming**: *داسې ښکاري چې …*.', '**Hearsay**: *وايي چې …* (they say that).'],
    ex: [['داسې ښکاري چې غونډه به وځنډول شي.', 'dāse xkāri che ghwanḍa ba wədzanḍawəl shi. — It seems the meeting will be postponed.'], ['وايي چې دا جومات زر کلن دی.', 'wāyi che dā jumāt zar kalan day. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['ښايي', 'xāyi', 'shāyi']], ['they say: ___', ['وايي', 'wāyi', 'wayi']]] },
  dis: { label: 'ریښتیا ده … خو', can: ['Concede with rixtyā da che … kho', 'Disagree with bəshpəṛ muwāfiq na yəm'],
    words: [['موافق', 'in agreement', 'adj', 'muwāfiq']],
    summary: 'ریښتیا ده چې ګران دی، خو ارزي (it’s true it’s expensive, but it’s worth it); زه له تاسو سره بشپړ موافق نه یم (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ریښتیا ده چې …، خو …*.', '**Disagree politely**: *زه بشپړ موافق نه یم*, *زه دا یو څه بل ډول وینم*.', '**Steer the discussion**: *راځئ اصلي موضوع ته ورګرځو* (let’s return to the main topic).'],
    ex: [['ریښتیا ده چې ګران دی، خو ارزي.', 'rixtyā da che grān day, kho arzi. — It’s true it’s expensive, but it’s worth it.'], ['زه له تاسو سره بشپړ موافق نه یم.', 'za la tāso sara bəshpəṛ muwāfiq na yəm. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['موافق', 'muwāfiq', 'muwafiq']], ['true: ___ ده', ['ریښتیا', 'rixtyā', 'rishtya']]] },
  text: { title: 'آنلاین زده کړه: یو نظر', paras: [
    ['له یوې خوا آنلاین زده کړې د کلیو زده کوونکو ته د زده کړې فرصت ورکړ، له بلې خوا په هر کور کې ښه انټرنېټ نشته.', 'la yawe khwā ānlāyn zda kṛe da kalyo zda kawunko ta da zda kṛe fursat warkaṛ, la bəle khwā pə har kor ke xə inṭarneṭ nəshta. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['که څه هم له ویډیوګانو ډېر څه زده کېدای شي، خو هېڅ شی د ښوونکي ځای نه شي نیولای.', 'ka tsa ham la viḍiyogāno ḍer tsa zda kedāy shi, kho hets shay da xowunki dzāy na shi niwəlāy. — Although much can be learned from videos, nothing can take the teacher’s place.'],
    ['نو زما په اند غوره دا ده چې دواړه یو ځای کړو.', 'no zmā pə and ghwara dā da che dwāṛa yaw dzāy kṛu. — So, in my opinion, the best is to combine both.']] },
});
