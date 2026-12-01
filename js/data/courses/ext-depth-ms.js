import { V } from './_make.js';

// Malay B2 → C1 depth: reported speech (bahawa, sama ada), connectors, argument structure, hedging (kononnya) and polite
// disagreement, with a C1 opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_MS = {
  ms: {
    units: [
      { n: 23, level: 'B2', title: 'Dia berkata bahawa…: reported speech', goal: 'Report statements and questions.', can: ['Use bahawa after berkata, menjelaskan', 'Report yes/no questions with sama ada'] },
      { n: 24, level: 'B2', title: 'Walaupun, supaya, oleh itu: connectors', goal: 'Link ideas: concession, purpose and result.', can: ['Use walaupun … tetap', 'Use supaya / agar for purpose and sehingga for result', 'Use oleh itu and tambahan pula'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use di satu pihak … di pihak yang lain', 'Use pada pendapat saya, kesimpulannya'] },
      { n: 26, level: 'C1', title: 'Mungkin, nampaknya, kononnya: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use mungkin, barangkali, nampaknya', 'Use dikatakan and kononnya'] },
      { n: 27, level: 'C1', title: 'Memang … tetapi: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with memang … tetapi', 'Disagree with saya kurang bersetuju'] },
    ],
    vocab: [
      V('berkata', 'to say', 'v', 'essentials', 23), V('bahawa', 'that (conjunction)', 'conj', 'grammar', 23), V('sama ada', 'whether', 'conj', 'grammar', 23), V('berita', 'news', 'n', 'academic', 23),
      V('supaya', 'so that (purpose)', 'conj', 'academic', 24),
      V('di satu pihak', 'on the one hand', 'phrase', 'academic', 25), V('di pihak yang lain', 'on the other hand', 'phrase', 'academic', 25), V('pada pendapat saya', 'in my opinion', 'phrase', 'academic', 25), V('kesimpulannya', 'in conclusion', 'phrase', 'academic', 25),
      V('barangkali', 'perhaps; probably', 'adv', 'academic', 26), V('nampaknya', 'it seems', 'adv', 'academic', 26), V('kononnya', 'supposedly; reportedly', 'adv', 'academic', 26), V('dikatakan', 'is said', 'v', 'academic', 26),
      V('bersetuju', 'to agree', 'v', 'academic', 27), V('bantahan', 'objection', 'n', 'academic', 27),
    ],
    grammar: [
      { id: 'ms-depth-reported', u: 23, level: 'B2', title: 'Reported speech: bahawa, sama ada', summary: 'Dia berkata bahawa dia akan datang esok (he said he would come tomorrow); Dia bertanya sama ada saya boleh berbahasa Melayu (she asked whether I can speak Malay).',
        body: ['**bahawa** introduces statements in careful speech and writing: *Dia berkata bahawa …*; in casual speech it is often dropped.', '**No tense shift**: time words (*esok, semalam*) carry the time.', '**Yes/no questions** take *sama ada*; question words stay: *Saya tidak tahu di mana dia tinggal*.'],
        examples: [['Dia berkata bahawa dia akan datang esok.', 'He said that he would come tomorrow.'], ['Dia bertanya sama ada saya boleh berbahasa Melayu.', 'She asked whether I can speak Malay.'], ['Saya tidak tahu di mana dia tinggal.', 'I don’t know where she lives.']],
        drills: [{ p: 'He said that…: Dia berkata ___ …', a: ['bahawa'] }, { p: 'whether: ___ ada', a: ['sama'] }],
        mistakes: [{ wrong: 'Dia bertanya bahawa saya boleh berbahasa Melayu.', right: 'Dia bertanya sama ada saya boleh berbahasa Melayu.', why: 'Reported yes/no questions use sama ada, not bahawa.' }] },
      { id: 'ms-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and result', summary: 'Walaupun hujan, kami tetap keluar (although it rained, we still went out); supaya (so that); oleh itu (therefore).',
        body: ['**Although**: *walaupun / meskipun …, tetap …*.', '**Purpose vs result**: *supaya / agar* states an aim (*Saya bertolak awal supaya tidak lewat*); *sehingga* reports a result.', '**Linking**: *oleh itu* (therefore), *tambahan pula* (moreover), *sebaliknya* (on the contrary).'],
        examples: [['Walaupun hujan, kami tetap keluar.', 'Although it was raining, we still went out.'], ['Saya bertolak awal supaya tidak lewat.', 'I set off early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['walaupun', 'meskipun'] }, { p: 'so that (purpose): ___', a: ['supaya', 'agar'] }] },
      { id: 'ms-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Pertama, kedua; di satu pihak … di pihak yang lain; pada pendapat saya; oleh itu; kesimpulannya.',
        body: ['**Ordering**: *pertama, kedua, tambahan pula, akhir sekali* (finally).', '**Balancing**: *di satu pihak …, di pihak yang lain …*.', '**Positioning**: *pada pendapat saya* (in my opinion), *contohnya*, *oleh itu* (therefore), *kesimpulannya* (in conclusion).'],
        examples: [['Di satu pihak, bandar besar menawarkan pekerjaan; di pihak yang lain, kos sara hidupnya tinggi.', 'On the one hand the big city offers jobs; on the other, the cost of living is high.'], ['Pada pendapat saya, pendidikan paling penting.', 'In my opinion, education matters most.']],
        drills: [{ p: 'in my opinion: pada ___ saya', a: ['pendapat'] }, { p: 'in conclusion: ___', a: ['kesimpulannya'] }] },
      { id: 'ms-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'Mungkin / barangkali (perhaps), nampaknya (it seems), dikatakan (it is said), kononnya (supposedly).',
        body: ['**Probability**: *pasti* (surely), *mungkin / barangkali* (perhaps, probably), *kemungkinan besar* (most likely).', '**Seeming**: *nampaknya*, *seolah-olah* (as if).', '**Hearsay**: *dikatakan* (it is said), *kononnya* (supposedly, often with some doubt).'],
        examples: [['Nampaknya mesyuarat itu akan ditangguhkan.', 'It seems the meeting will be postponed.'], ['Masjid ini dikatakan berusia seribu tahun.', 'This mosque is said to be a thousand years old.']],
        drills: [{ p: 'it seems: ___', a: ['nampaknya'] }, { p: 'supposedly: ___', a: ['kononnya'] }] },
      { id: 'ms-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Memang mahal, tetapi berbaloi (it’s expensive, true, but worth it); Saya kurang bersetuju (I don’t quite agree).',
        body: ['**Concede, then counter**: *Memang …, tetapi …*, *Ada benarnya, namun …* (there is truth in that, but …).', '**Disagree politely**: *Saya kurang bersetuju*, *Saya melihatnya dari sudut lain* (I see it from another angle).', '**Steer the discussion**: *Mari kita kembali kepada isu pokok* (let’s return to the main issue).'],
        examples: [['Memang mahal, tetapi berbaloi.', 'It’s expensive, true, but it’s worth it.'], ['Saya kurang bersetuju dengan pendapat itu.', 'I don’t quite agree with that opinion.']],
        drills: [{ p: 'to agree: ___', a: ['bersetuju', 'setuju'] }, { p: 'true, indeed: ___', a: ['memang'] }] },
    ],
    texts: [
      { title: 'Pembelajaran dalam talian: satu pendapat', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Di satu pihak, pembelajaran dalam talian membuka peluang kepada murid di luar bandar; di pihak yang lain, bukan semua rumah mempunyai internet yang baik.', 'On the one hand, online learning opens opportunities for rural pupils; on the other, not every home has good internet.'], ['Walaupun banyak perkara boleh dipelajari daripada video, peranan guru tetap tidak dapat diganti.', 'Although much can be learned from videos, the teacher’s role cannot be replaced.'], ['Oleh itu, pada pendapat saya, cara terbaik ialah menggabungkan kedua-duanya.', 'Therefore, in my opinion, the best way is to combine the two.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine the two', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
