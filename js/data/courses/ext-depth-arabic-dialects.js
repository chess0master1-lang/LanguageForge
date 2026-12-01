import { depthBlock } from './_depth.js';

// Iraqi, Moroccan and Tunisian Arabic B2 → C1 depth: reported speech, hedging and hearsay, and polite disagreement.
// (Connectors and argument already have their own C1 units in these courses.) Original examples authored for
// LanguageForge; awaiting native-speaker review.
const rep = (title, summary, body, ex, drills) => ({ key: 'reported', level: 'B2', title, goal: 'Report what people said and asked.', can: ['Report statements', 'Report yes/no questions'], summary, body, ex, drills });

export const EXT_DEPTH_ARABIC_DIALECTS = {
  ...depthBlock('acm', 21, {
    pre: [rep('گال راح يجي: reported speech', 'گال راح يجي باچر (he said he’d come tomorrow); سألتني إذا أحچي عراقي (she asked me whether I speak Iraqi).',
      ['**Statements**: *گال* + the words, usually with no “that” and no tense change: *گال راح يجي باچر*.', '**Yes/no questions**: *إذا*: *سألتني إذا أحچي عراقي*.', '**Question words stay**: *ما أدري وين ساكن*.'],
      [['گال راح يجي باچر.', 'gāl rāḥ yiji bāčir. — He said he would come tomorrow.'], ['سألتني إذا أحچي عراقي.', 'siʾlatni iḏā aḥči ʿirāqi. — She asked me whether I speak Iraqi.'], ['ما أدري وين ساكن.', 'mā adri wēn sākin. — I don’t know where he lives.']],
      [['whether: ___', ['إذا', 'iḏā', 'itha', 'iza']]])],
    hedge: { label: 'يمكن، يبين، يگولون', can: ['Use yimkin and ybayyin', 'Report hearsay with ygūlūn'],
      words: [['يبين', 'it seems', 'v', 'ybayyin'], ['يگولون', 'they say', 'v', 'ygūlūn']],
      summary: 'يمكن (maybe); يبين … (it seems …); يگولون … (they say …).',
      body: ['**Probability**: *أكيد* (sure), *يمكن* (maybe).', '**Seeming**: *يبين …*.', '**Hearsay**: *يگولون …* (they say).'],
      ex: [['يبين الاجتماع راح يتأجل.', 'ybayyin il-ijtimāʿ rāḥ yitʾajjal. — It seems the meeting will be postponed.'], ['يگولون هذا الجامع عمره ألف سنة.', 'ygūlūn hāḏa l-jāmiʿ ʿumra alf sana. — They say this mosque is a thousand years old.']],
      drills: [['maybe: ___', ['يمكن', 'yimkin']], ['they say: ___', ['يگولون', 'ygūlūn', 'ygulun']]] },
    dis: { label: 'صحيح … بس', can: ['Concede with ṣaḥīḥ … bass', 'Disagree with mū muttafiq wiyyāk tamāman'],
      words: [['متفق', 'in agreement', 'adj', 'muttafiq']],
      summary: 'صحيح غالي، بس يستاهل (true, it’s expensive, but it’s worth it); آني مو متفق وياك تماماً (I don’t entirely agree with you).',
      body: ['**Concede, then counter**: *صحيح …، بس …*.', '**Disagree politely**: *آني مو متفق وياك تماماً*.', '**Steer the discussion**: *خلي نرجع للموضوع* (let’s get back to the subject).'],
      ex: [['صحيح غالي، بس يستاهل.', 'ṣaḥīḥ ġāli, bass yistāhil. — True, it’s expensive, but it’s worth it.'], ['آني مو متفق وياك تماماً.', 'āni mū muttafiq wiyyāk tamāman. — I don’t entirely agree with you.']],
      drills: [['but: ___', ['بس', 'bass', 'bas']], ['true: ___', ['صحيح', 'ṣaḥīḥ', 'sahih']]] },
  }),
  ...depthBlock('ary', 21, {
    pre: [rep('قال بلي: reported speech', 'قال ليا بلي غادي يجي غدا (he told me he’d come tomorrow); سولاتني واش كنهضر الدارجة (she asked me whether I speak Darija).',
      ['**Statements**: *قال (ليا) بلي …*: *بلي* means “that”; the tense stays.', '**Yes/no questions**: *واش*: *سولاتني واش كنهضر الدارجة*.', '**Question words stay**: *ما عرفتش فين ساكن*.'],
      [['قال ليا بلي غادي يجي غدا.', 'gāl liya belli ġādi yji ġedda. — He told me he would come tomorrow.'], ['سولاتني واش كنهضر الدارجة.', 'sewlatni wāš kanhḍer d-dārija. — She asked me whether I speak Darija.'], ['ما عرفتش فين ساكن.', 'ma ʿreftš fīn sāken. — I don’t know where he lives.']],
      [['that: قال ليا ___', ['بلي', 'belli']], ['whether: ___', ['واش', 'wāš', 'wach', 'wash']]])],
    hedge: { label: 'يمكن، باين، كيقولو', can: ['Use ymken and bāyn', 'Report hearsay with kayqūlu'],
      words: [['باين', 'it seems; apparently', 'adj', 'bāyn'], ['كيقولو', 'they say', 'v', 'kayqūlu']],
      summary: 'يمكن (maybe); باين بلي … (it seems that …); كيقولو … (they say …).',
      body: ['**Probability**: *أكيد* (sure), *يمكن* (maybe).', '**Seeming**: *باين بلي …*.', '**Hearsay**: *كيقولو …* (they say).'],
      ex: [['باين بلي الاجتماع غادي يتأجل.', 'bāyn belli l-ijtimāʿ ġādi ytʾajjel. — It seems the meeting will be postponed.'], ['كيقولو هاد الجامع عندو ألف عام.', 'kayqūlu hād j-jāmeʿ ʿendu alf ʿām. — They say this mosque is a thousand years old.']],
      drills: [['it seems: ___ بلي', ['باين', 'bāyn', 'bayn']], ['they say: ___', ['كيقولو', 'kayqūlu', 'kayqulu']]] },
    dis: { label: 'صحيح … ولكن', can: ['Concede with ṣḥīḥ … walākin', 'Disagree with ma mtteffeqš mʿāk bezzāf'],
      words: [['متفق', 'in agreement', 'adj', 'mtteffeq']],
      summary: 'صحيح غالي، ولكن كيستاهل (true, it’s expensive, but it’s worth it); ما متفقش معاك بزاف (I don’t really agree with you).',
      body: ['**Concede, then counter**: *صحيح …، ولكن …*.', '**Disagree politely**: *ما متفقش معاك بزاف*.', '**Steer the discussion**: *نرجعو للموضوع* (let’s get back to the subject).'],
      ex: [['صحيح غالي، ولكن كيستاهل.', 'ṣḥīḥ ġāli, walākin kaystāhel. — True, it’s expensive, but it’s worth it.'], ['ما متفقش معاك بزاف.', 'ma mtteffeqš mʿāk bezzāf. — I don’t really agree with you.']],
      drills: [['but: ___', ['ولكن', 'walākin', 'walakin']], ['true: ___', ['صحيح', 'ṣḥīḥ', 'sahih']]] },
  }),
  ...depthBlock('aeb', 21, {
    pre: [rep('قالي باش يجي: reported speech', 'قالي باش يجي غدوة (he told me he’d come tomorrow); سألتني كان نحكي تونسي (she asked me whether I speak Tunisian).',
      ['**Statements**: *قال (لي) …* with the words as spoken; *باش* marks the future.', '**Yes/no questions**: *كان* (if, whether): *سألتني كان نحكي تونسي*.', '**Question words stay**: *ما نعرفش وين يسكن*.'],
      [['قالي باش يجي غدوة.', 'qalli bāš yji ġudwa. — He told me he would come tomorrow.'], ['سألتني كان نحكي تونسي.', 'saʾlitni kān naḥki tūnsi. — She asked me whether I speak Tunisian.'], ['ما نعرفش وين يسكن.', 'ma naʿrafš wīn yuskun. — I don’t know where he lives.']],
      [['whether: ___', ['كان', 'kān', 'kan']]])],
    hedge: { label: 'يمكن، يظهرلي، يقولو', can: ['Use ymkin and yḍharli', 'Report hearsay with yqūlu'],
      words: [['يظهرلي', 'it seems to me', 'v', 'yḍharli'], ['يقولو', 'they say', 'v', 'yqūlu']],
      summary: 'يمكن (maybe); يظهرلي … (it seems to me …); يقولو … (they say …).',
      body: ['**Probability**: *أكيد* (sure), *يمكن* (maybe).', '**Seeming**: *يظهرلي …*.', '**Hearsay**: *يقولو …* (they say).'],
      ex: [['يظهرلي الاجتماع باش يتأجل.', 'yḍharli l-ijtimāʿ bāš yitʾajjil. — It seems to me the meeting will be postponed.'], ['يقولو الجامع هذا عمرو ألف عام.', 'yqūlu j-jāmiʿ hāḏa ʿumru alf ʿām. — They say this mosque is a thousand years old.']],
      drills: [['it seems to me: ___', ['يظهرلي', 'yḍharli', 'ydharli']], ['they say: ___', ['يقولو', 'yqūlu', 'yqulu']]] },
    dis: { label: 'صحيح … أما', can: ['Concede with ṣḥīḥ … amma', 'Disagree with mūš mitteffiq mʿāk barša'],
      words: [['متفق', 'in agreement', 'adj', 'mitteffiq']],
      summary: 'صحيح غالي، أما يستاهل (true, it’s expensive, but it’s worth it); موش متفق معاك برشا (I don’t really agree with you).',
      body: ['**Concede, then counter**: *صحيح …، أما …*.', '**Disagree politely**: *موش متفق معاك برشا*.', '**Steer the discussion**: *نرجعو للموضوع* (let’s get back to the subject).'],
      ex: [['صحيح غالي، أما يستاهل.', 'ṣḥīḥ ġāli, amma yistāhil. — True, it’s expensive, but it’s worth it.'], ['موش متفق معاك برشا.', 'mūš mitteffiq mʿāk barša. — I don’t really agree with you.']],
      drills: [['but: ___', ['أما', 'amma']], ['very, a lot: ___', ['برشا', 'barša', 'barsha']]] },
  }),
};
