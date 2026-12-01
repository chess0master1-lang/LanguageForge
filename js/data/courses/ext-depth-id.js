import { V } from './_make.js';

// Indonesian B2 → C1 depth: reported speech, ke-an / pe-an nominalisation, connectors, argument structure, hedging
// with ter- and tampaknya, and emphasis particles, with a C1 opinion text. Authored for LanguageForge (original
// examples); awaiting native-speaker review.
export const EXT_DEPTH_ID = {
  id: {
    units: [
      { n: 24, level: 'B2', title: 'Dia bilang bahwa…: reported speech', goal: 'Report what people said and asked.', can: ['Use bahwa after mengatakan, menjelaskan', 'Report questions with apakah and question words'] },
      { n: 25, level: 'B2', title: 'ke-an and pe-an: making nouns', goal: 'Build abstract nouns from verbs and adjectives.', can: ['Use ke-an: kebersihan, kemerdekaan', 'Use pe-an / per-an: pembangunan, perjalanan'] },
      { n: 26, level: 'B2', title: 'meskipun, sehingga, agar: connectors', goal: 'Link ideas: concession, result and purpose.', can: ['Use meskipun / walaupun', 'Use sehingga for results and agar / supaya for purpose', 'Use padahal and bahkan'] },
      { n: 27, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use di satu sisi … di sisi lain', 'Use menurut saya, kesimpulannya'] },
      { n: 28, level: 'C1', title: 'tampaknya, diperkirakan, ter-: hedging', goal: 'Express degrees of certainty and avoid overclaiming.', can: ['Use tampaknya, kemungkinan besar', 'Use diperkirakan and dapat dikatakan', 'Use ter- for states and ability'] },
      { n: 29, level: 'C1', title: '-lah, pun, justru: emphasis', goal: 'Shift emphasis with particles and focus words.', can: ['Use -lah and -kah', 'Use pun for “even, also”', 'Use justru and malah for contrast'] },
    ],
    vocab: [
      V('mengatakan', 'to say (formal)', 'v', 'essentials', 24), V('menjelaskan', 'to explain', 'v', 'academic', 24), V('bahwa', 'that (conjunction)', 'conj', 'grammar', 24), V('apakah', 'whether (question word)', 'conj', 'grammar', 24), V('berita', 'news', 'n', 'academic', 24),
      V('kebersihan', 'cleanliness', 'n', 'academic', 25), V('kemerdekaan', 'independence', 'n', 'politics', 25), V('pendidikan', 'education', 'n', 'school', 25), V('perjalanan', 'journey', 'n', 'travel', 25),
      V('walaupun', 'although', 'conj', 'academic', 26), V('sehingga', 'so that (result); with the result that', 'conj', 'academic', 26), V('agar', 'so that (purpose)', 'conj', 'academic', 26), V('padahal', 'whereas; even though in fact', 'conj', 'academic', 26), V('bahkan', 'even; in fact', 'adv', 'academic', 26),
      V('di satu sisi', 'on the one hand', 'phrase', 'academic', 27), V('di sisi lain', 'on the other hand', 'phrase', 'academic', 27), V('kesimpulannya', 'in conclusion', 'phrase', 'academic', 27), V('alasan', 'reason', 'n', 'academic', 27), V('contohnya', 'for example', 'phrase', 'academic', 27),
      V('tampaknya', 'it seems; apparently', 'adv', 'academic', 28), V('kemungkinan besar', 'most likely', 'phrase', 'academic', 28), V('diperkirakan', 'it is estimated', 'v', 'academic', 28), V('terlihat', 'visible; appears', 'v', 'academic', 28),
      V('justru', 'precisely; on the contrary', 'adv', 'academic', 29), V('malah', 'instead; on the contrary', 'adv', 'academic', 29), V('pun', 'also; even', 'part', 'grammar', 29),
    ],
    grammar: [
      { id: 'id-depth-reported', u: 24, level: 'B2', title: 'Reported speech with bahwa', summary: 'Dia mengatakan bahwa dia akan datang besok (he said he would come tomorrow); Dia bertanya apakah saya bisa membantu (she asked whether I could help).',
        body: ['**bahwa** introduces reported statements in careful speech and writing: *Dia mengatakan bahwa …*; in casual speech it is often dropped: *Dia bilang dia capek*.', '**Tense** is not marked on the verb, so nothing shifts: time words do the work (*besok, kemarin*).', '**Questions**: *apakah* for yes/no (*Dia bertanya apakah …*), and question words stay: *Saya tidak tahu di mana dia tinggal*.'],
        examples: [['Dia mengatakan bahwa dia akan datang besok.', 'He said that he would come tomorrow.'], ['Ibu bertanya apakah saya sudah makan.', 'Mother asked whether I had eaten.'], ['Saya tidak tahu di mana dia tinggal.', 'I don’t know where she lives.']],
        drills: [{ p: 'He said that…: Dia mengatakan ___ …', a: ['bahwa'] }, { p: 'whether (question): ___', a: ['apakah'] }],
        mistakes: [{ wrong: 'Dia bertanya bahwa saya sudah makan.', right: 'Dia bertanya apakah saya sudah makan.', why: 'Reported yes/no questions use apakah, not bahwa.' }] },
      { id: 'id-depth-nominal', u: 25, level: 'B2', title: 'Abstract nouns: ke-an, pe-an, per-an', summary: 'bersih → kebersihan (cleanliness); bangun → pembangunan (development); jalan → perjalanan (journey).',
        body: ['**ke-an** makes abstract nouns from adjectives and some verbs: *bersih → kebersihan*, *merdeka → kemerdekaan*, *sehat → kesehatan*.', '**pe-an** names the process of a me- verb: *membangun → pembangunan*, *mendidik → pendidikan*.', '**per-an** often goes with ber- verbs: *berjalan → perjalanan*, *berubah → perubahan*. Formal Indonesian relies heavily on these nouns.'],
        examples: [['Pembangunan jalan baru akan selesai tahun depan.', 'Construction of the new road will be finished next year.'], ['Kebersihan kota adalah tanggung jawab kita bersama.', 'Keeping the city clean is our shared responsibility.']],
        drills: [{ p: 'bersih → (noun) ___', a: ['kebersihan'] }, { p: 'membangun → (noun) ___', a: ['pembangunan'] }, { p: 'berubah → (noun) ___', a: ['perubahan'] }] },
      { id: 'id-depth-connectors', u: 26, level: 'B2', title: 'Concession, result and purpose', summary: 'Meskipun hujan, kami tetap pergi (although it rained, we still went); sehingga (with the result that); agar / supaya (so that).',
        body: ['**Although**: *meskipun / walaupun …, tetap …*: *Meskipun hujan, kami tetap pergi*.', '**Result vs purpose**: *sehingga* reports a result (*Jalan macet sehingga saya terlambat*); *agar / supaya* states an aim (*Saya berangkat pagi agar tidak terlambat*).', '**padahal** contrasts with a fact (“even though in fact”); **bahkan** adds a stronger point (“even”).'],
        examples: [['Meskipun hujan, kami tetap pergi.', 'Although it was raining, we still went.'], ['Jalan macet sehingga saya terlambat.', 'The road was jammed, so I was late.'], ['Dia bilang sibuk, padahal dia di rumah saja.', 'He said he was busy, even though he was just at home.']],
        drills: [{ p: 'although: ___', a: ['meskipun', 'walaupun'] }, { p: 'so that (purpose): ___', a: ['agar', 'supaya'] }, { p: 'with the result that: ___', a: ['sehingga'] }],
        mistakes: [{ wrong: 'Saya berangkat pagi sehingga tidak terlambat.', right: 'Saya berangkat pagi agar tidak terlambat.', why: 'For a purpose (an aim), use agar or supaya; sehingga reports a result.' }] },
      { id: 'id-depth-argument', u: 27, level: 'C1', title: 'Structuring an argument', summary: 'Pertama, kedua; di satu sisi … di sisi lain; menurut saya; contohnya; kesimpulannya.',
        body: ['**Ordering**: *pertama, kedua, selain itu* (besides), *terakhir* (finally).', '**Balancing**: *di satu sisi …, di sisi lain …*.', '**Positioning**: *menurut saya* (in my view), *contohnya* (for example), *oleh karena itu* (therefore), *kesimpulannya* (in conclusion).'],
        examples: [['Di satu sisi kota besar menawarkan pekerjaan, di sisi lain biaya hidupnya tinggi.', 'On the one hand a big city offers jobs; on the other, the cost of living is high.'], ['Menurut saya, pendidikan adalah kunci pembangunan.', 'In my view, education is the key to development.']],
        drills: [{ p: 'on the other hand: di sisi ___', a: ['lain'] }, { p: 'in conclusion: ___', a: ['kesimpulannya'] }] },
      { id: 'id-depth-hedging', u: 28, level: 'C1', title: 'Hedging: tampaknya, diperkirakan, ter-', summary: 'Tampaknya dia sedang sibuk (it seems she is busy); Jumlah pengunjung diperkirakan naik (visitor numbers are estimated to rise); terlihat lelah (looks tired).',
        body: ['**Seeming**: *tampaknya, sepertinya, kelihatannya* (it seems).', '**Formal distance**: *diperkirakan* (it is estimated), *dapat dikatakan bahwa* (it can be said that), *kemungkinan besar* (most likely).', '**ter-** marks a state or an unintended or possible action: *terlihat* (looks, is visible), *terlambat* (late), *tidak terbaca* (unreadable).'],
        examples: [['Tampaknya rapat akan ditunda.', 'It seems the meeting will be postponed.'], ['Jumlah wisatawan diperkirakan naik sepuluh persen.', 'The number of tourists is estimated to rise by ten per cent.']],
        drills: [{ p: 'it seems: ___', a: ['tampaknya', 'sepertinya', 'kelihatannya'] }, { p: 'it is estimated: ___', a: ['diperkirakan'] }] },
      { id: 'id-depth-emphasis', u: 29, level: 'C1', title: 'Emphasis: -lah, -kah, pun, justru, malah', summary: 'Dialah yang datang (he’s the one who came); Saya pun setuju (I agree too); Justru itu masalahnya (that’s exactly the problem).',
        body: ['**-lah** stresses the word it is attached to and softens commands: *Dialah yang datang*, *Duduklah*.', '**-kah** marks a formal question focus: *Benarkah?* (is it true?); **pun** means “also, even”: *Saya pun setuju*, *sedikit pun tidak* (not even a little).', '**justru** (precisely, on the contrary) and **malah** (instead, contrary to expectation): *Dia tidak marah, malah tertawa* (he wasn’t angry; he laughed instead).'],
        examples: [['Justru itu yang saya maksud.', 'That’s exactly what I mean.'], ['Dia tidak marah, malah tertawa.', 'He wasn’t angry; he laughed instead.']],
        drills: [{ p: 'I agree too: Saya ___ setuju', a: ['pun'] }, { p: 'he laughed instead: ___ tertawa', a: ['malah', 'justru'] }] },
    ],
    texts: [
      { title: 'Belajar daring: sebuah pendapat', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Di satu sisi, belajar daring membuka akses pendidikan bagi siswa di daerah terpencil; di sisi lain, tidak semua rumah memiliki internet yang baik.', 'On the one hand, online learning opens access to education for students in remote areas; on the other, not every home has good internet.'], ['Meskipun banyak hal dapat dipelajari dari video, peran guru tetap tidak tergantikan.', 'Although much can be learned from videos, the teacher’s role remains irreplaceable.'], ['Menurut saya, cara terbaik adalah menggabungkan keduanya.', 'In my view, the best way is to combine the two.']],
        qs: [{ q: 'What does the writer think is the best way?', a: ['combine the two', 'combining both', 'a mix', 'both'] }] },
    ],
  },
};
