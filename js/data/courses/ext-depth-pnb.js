import { depthBlock } from './_depth.js';

// Western Punjabi (Shahmukhi) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_PNB = depthBlock('pnb', 14, {
  conn: { label: 'بھاویں، دے باوجود، تاں جو', can: ['Use bhāveṅ … fer vī and de bāvajūd', 'Use tāṅ jo for purpose', 'Use es laī, par, es toṅ ilāvā'],
    words: [['بھاویں', 'although; even if', 'conj', 'bhāveṅ'], ['دے باوجود', 'despite', 'postp', 'de bāvajūd'], ['تاں جو', 'so that', 'conj', 'tāṅ jo'], ['ایس توں علاوہ', 'besides this', 'phrase', 'es toṅ ilāvā']],
    summary: 'بھاویں مینہ پے رہیا سی، فیر وی اسیں سیر کرن گئے (although it was raining, we still went for a walk); مینہ دے باوجود میچ ہویا (despite the rain the match took place).',
    body: ['**Although**: *بھاویں …، فیر وی …*; **despite**: noun + *دے باوجود*.', '**Purpose**: *تاں جو* + subjunctive: *تاں جو دیر نہ ہووے*.', '**Linking**: *ایس لئی* (so), *پر* (but), *ایس توں علاوہ* (besides).'],
    ex: [['بھاویں مینہ پے رہیا سی، فیر وی اسیں سیر کرن گئے۔', 'bhāveṅ mīṅh pe rihā sī, fer vī asīṅ sair karan gae. — Although it was raining, we still went for a walk.'], ['مینہ دے باوجود میچ ہویا۔', 'mīṅh de bāvajūd maich hoyā. — Despite the rain, the match took place.'], ['میں جلدی اٹھدا ہاں تاں جو دیر نہ ہووے۔', 'maiṅ jaldī uṭhdā hāṅ tāṅ jo der na hove. — I get up early so that I’m not late.']],
    drills: [['although: ___', ['بھاویں', 'bhāveṅ', 'bhaven']], ['but: ___', ['پر', 'par']]] },
  arg: { can: ['Use ikk pāse … dūje pāse', 'Use merī rāe vich, mukhtasar'],
    words: [['اک پاسے', 'on the one hand', 'phrase', 'ikk pāse'], ['دوجے پاسے', 'on the other hand', 'phrase', 'dūje pāse'], ['میری رائے وچ', 'in my opinion', 'phrase', 'merī rāe vich']],
    summary: 'پہلی گل، دوجی گل؛ اک پاسے … دوجے پاسے؛ میری رائے وچ؛ ایس لئی؛ مختصر.',
    body: ['**Ordering**: *پہلی گل، دوجی گل، ایس توں علاوہ، اخیر تے* (finally).', '**Balancing**: *اک پاسے …، دوجے پاسے …*.', '**Positioning**: *میری رائے وچ* (in my opinion), *مثال دے طور تے*, *ایس لئی* (so), *مختصر* (in short).'],
    ex: [['اک پاسے وڈے شہر وچ کم اے، دوجے پاسے اوتھے رہنا مہنگا اے۔', 'ikk pāse vaḍḍe shahr vich kamm e, dūje pāse othe rahṇā mahiṅgā e. — On the one hand the big city has work; on the other, living there is expensive.'], ['میری رائے وچ تعلیم سب توں ضروری اے۔', 'merī rāe vich tālīm sab toṅ zarūrī e. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___ پاسے', ['دوجے', 'dūje', 'duje']], ['in my opinion: میری رائے ___', ['وچ', 'vich']]] },
  hedge: { label: 'شاید، لگدا اے، آکھیا جاندا اے', can: ['Use shāyad and lagdā e', 'Use ākhiā jāndā e'],
    words: [['شاید', 'perhaps', 'adv', 'shāyad'], ['لگدا اے', 'it seems', 'phrase', 'lagdā e']],
    summary: 'شاید (perhaps); لگدا اے … (it seems …); آکھیا جاندا اے کہ … (it is said that …).',
    body: ['**Probability**: *ضرور* (surely), *شاید* (perhaps).', '**Seeming**: *لگدا اے …*.', '**Hearsay**: *آکھیا جاندا اے کہ …*, *لوک آکھدے نیں* (people say).'],
    ex: [['لگدا اے میٹنگ اگے پے جاوے گی۔', 'lagdā e mīṭing agge pe jāve gī. — It seems the meeting will be postponed.'], ['آکھیا جاندا اے کہ ایہہ مسیت ہزار سال پرانی اے۔', 'ākhiā jāndā e ke ih masīt hazār sāl purānī e. — It is said that this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['شاید', 'shāyad', 'shayad']], ['it seems: ___ اے', ['لگدا', 'lagdā', 'lagda']]] },
  dis: { label: 'ایہہ سچ اے … پر', can: ['Concede with ih sach e ke … par', 'Disagree with pūrī tarāṅ muttafiq nahīṅ'],
    words: [['متفق', 'in agreement', 'adj', 'muttafiq']],
    summary: 'ایہہ سچ اے کہ مہنگا اے، پر فیدہ ہووے گا (it’s true it’s expensive, but it will pay off); میں تہاڈے نال پوری طرح متفق نہیں (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ایہہ سچ اے کہ …، پر …*.', '**Disagree politely**: *میں پوری طرح متفق نہیں*, *میں ایہنوں تھوڑا وکھرا ویکھدا ہاں*.', '**Steer the discussion**: *اصل گل ول مڑیئے* (let’s get back to the real point).'],
    ex: [['ایہہ سچ اے کہ مہنگا اے، پر فیدہ ہووے گا۔', 'ih sach e ke mahiṅgā e, par faidā hove gā. — It’s true it’s expensive, but it will pay off.'], ['میں تہاڈے نال پوری طرح متفق نہیں۔', 'maiṅ tuhāḍe nāl pūrī tarāṅ muttafiq nahīṅ. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['متفق', 'muttafiq']], ['true: ___', ['سچ', 'sach']]] },
  text: { title: 'آن لائن پڑھائی: اک رائے', paras: [
    ['اک پاسے آن لائن پڑھائی نے پنڈاں دے بالاں نوں پڑھن دا موقع دتا، دوجے پاسے ہر گھر وچ چنگا انٹرنیٹ نہیں۔', 'ikk pāse ān lāin paṛhāī ne piṇḍāṅ de bālāṅ nūṅ paṛhan dā mauqā dittā, dūje pāse har ghar vich chaṅgā inṭarneṭ nahīṅ. — On the one hand, online learning gave village children a chance to study; on the other, not every home has good internet.'],
    ['بھاویں ویڈیو توں بہت کجھ سکھیا جا سکدا اے، فیر وی استاد دی تھاں کوئی نہیں لے سکدا۔', 'bhāveṅ vīḍīo toṅ bahut kujh sikhiā jā sakdā e, fer vī ustād dī thāṅ koī nahīṅ le sakdā. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['ایس لئی میری رائے وچ دوواں نوں رلا کے چلنا سب توں چنگا اے۔', 'es laī merī rāe vich dovāṅ nūṅ ralā ke chalṇā sab toṅ chaṅgā e. — So, in my opinion, combining both is best.']] },
});
