// C2 for Sundanese (unit 11): humble versus honouring lemes forms (mios / angkat, neda / tuang, rorompok / bumi), the
// particles téh, mah, atuh and da, paribasa, and switching between lemes and loma. Authored for LanguageForge (original
// examples and texts); pending native-speaker review.
import { V } from './_make.js';

const su = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: humble and honouring forms, particles and paribasa', goal: 'Choose the humble form for yourself and the honouring form for others, shade meaning with particles, use paribasa, and move between lemes and loma.', can: ['Use humble lemes for yourself and honouring lemes for others: Abdi badé mios / Bapa badé angkat; neda / tuang; rorompok / bumi', 'Shade meaning with téh, mah, atuh and da', 'Use paribasa such as Cikaracak ninggang batu, laun-laun jadi legok'] },
  ],
  vocab: [
    V('mios', 'to go (humble, about yourself)', 'v', 'academic', 11, { reg: 'formal' }), V('neda', 'to eat (humble, about yourself)', 'v', 'academic', 11, { reg: 'formal' }),
    V('rorompok', 'my (humble) home', 'n', 'academic', 11, { reg: 'formal' }), V('nguping', 'to hear (lemes)', 'v', 'academic', 11, { reg: 'formal' }),
    V('sumping', 'to come; to arrive (lemes)', 'v', 'academic', 11, { reg: 'formal' }), V('mah', 'as for … (contrastive particle)', 'adv', 'idiom', 11),
    V('atuh', 'then; come on (softening, urging particle)', 'adv', 'idiom', 11, { reg: 'informal' }), V('ceuk béja', 'rumour has it; so they say', 'phrase', 'academic', 11),
    V('numutkeun', 'according to', 'prep', 'academic', 11, { reg: 'formal' }), V('kahiji', 'firstly', 'adv', 'academic', 11),
    V('kadua', 'secondly', 'adv', 'academic', 11), V('sanaos kitu', 'nevertheless; even so', 'phrase', 'academic', 11, { reg: 'formal' }),
    V('hasilna', 'as a result', 'adv', 'academic', 11), V('sumber', 'source', 'n', 'academic', 11),
    V('cikaracak ninggang batu, laun-laun jadi legok', 'persistence pays off (lit. water dripping on a stone slowly makes a hollow)', 'phrase', 'idiom', 11),
    V('ulah cul dogdog tinggal igel', 'don’t abandon what is yours for something new (lit. don’t drop the drum and leave the dance)', 'phrase', 'idiom', 11),
  ],
  grammar: [
    { id: 'su-c2-undak-usuk', u: 11, level: 'C2', title: 'Humble and honouring lemes', summary: 'Polite Sundanese (basa lemes) has two sets of respectful words: a humble set for yourself (Abdi badé mios = I will go; neda = eat; rorompok = my home) and an honouring set for the person you respect (Bapa badé angkat = Father will go; tuang = eat; bumi = your home). Among friends, basa loma (indit, dahar, imah) is used.',
      body: ['**Three forms**: *indit* (go, loma) → *mios* (lemes, about yourself) → *angkat* (lemes, about others); *dahar* (eat, loma) → *neda* (about yourself) → *tuang* (about others); *imah* (house, loma) → *rorompok* (my humble home) → *bumi* (your home).',
        '**Never honour yourself**: say *Abdi badé mios* and *Abdi badé neda heula*, not *Abdi badé angkat* or *Abdi badé tuang*.',
        '**Loma among equals**: friends say *Rék indit ka mana?* (where are you off to?), but to an elder *Badé angkat ka mana?* Parents usually speak loma to their children: *Geus dahar?* (have you eaten?).'],
      examples: [['Abdi badé mios ka pasar.', 'I am going to the market.'], ['Bapa badé angkat ka kantor.', 'Father is going to the office.'], ['Mangga tuang heula, Bu.', 'Please eat first, madam.']],
      drills: [{ p: 'Humble “I will go”: Abdi badé ___ ka pasar', a: ['mios'] }, { p: 'Honouring “Father will go”: Bapa badé ___', a: ['angkat'] }, { p: 'Honouring “please eat”: Mangga ___ heula', a: ['tuang'] }, { p: 'Humble “I will eat first”: Abdi badé ___ heula', a: ['neda'] }],
      mistakes: [{ wrong: 'Abdi badé tuang heula.', right: 'Abdi badé neda heula.', why: 'tuang honours the person who eats; about yourself use the humble neda.' }] },
    { id: 'su-c2-particles', u: 11, level: 'C2', title: 'Particles and paribasa: téh, mah, atuh, da', summary: 'Sundanese shades sentences with particles: téh marks the topic (Bandung téh tiis = Bandung is cool, you know), mah sets up a contrast (Abdi mah teu terang = as for me, I don’t know), atuh urges or softens (Hayu atuh! = come on, then!), da gives a reason the listener should accept (Da hujan = well, it was raining). Paribasa (proverbs) carry advice.',
      body: ['**téh** marks what you are talking about: *Bandung téh tiis* (Bandung is cool, you know). **mah** contrasts: *Abdi mah teu terang* (as for me, I don’t know).',
        '**atuh** urges or softens: *Hayu atuh!* (come on, then!), *Mangga atuh* (go ahead, then). **da** gives a reason: *Da hujan, abdi teu tiasa sumping* (well, it was raining, so I couldn’t come).',
        '**Paribasa**: *Cikaracak ninggang batu, laun-laun jadi legok* (water dripping on a stone slowly makes a hollow: persistence pays), *Ulah cul dogdog tinggal igel* (don’t drop the drum and leave the dance: don’t abandon what is yours for something new). **Rumour**: *Ceuk béja, …* (rumour has it that …).'],
      examples: [['Abdi mah teu terang.', 'As for me, I don’t know.'], ['Da hujan, abdi teu tiasa sumping.', 'Well, it was raining, so I couldn’t come.'], ['Cikaracak ninggang batu, laun-laun jadi legok.', 'Persistence pays off (lit. water dripping on a stone slowly makes a hollow).']],
      drills: [{ p: 'Contrast, “as for me, I don’t know”: Abdi ___ teu terang', a: ['mah'] }, { p: 'Urging, “come on, then!”: Hayu ___!', a: ['atuh'] }, { p: 'Proverb: Cikaracak ninggang batu, laun-laun jadi ___', a: ['legok'] }],
      mistakes: [{ wrong: 'Ulah cul igel tinggal dogdog', right: 'Ulah cul dogdog tinggal igel', why: 'Paribasa are fixed: you drop the drum (dogdog) and leave the dance (igel).' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'Ceuk béja, pasar lami', lines: [
      ['A', 'Ceuk béja, pasar lami badé dibongkar, diganti ku mall.', 'Rumour has it the old market is going to be pulled down and replaced by a mall.'],
      ['B', 'Saha nu nyarios? Abdi mah teu acan nguping.', 'Who said so? I haven’t heard anything.'],
      ['A', 'Pa RT nu nyarios. Da anjeunna nembé ti kacamatan.', 'Pak RT said so. He has just come back from the district office, you see.'],
      ['B', 'Duh, karunya para padagang. Kumaha atuh nasibna?', 'Oh dear, the poor traders. What will become of them, then?'],
      ['A', 'Urang tanyakeun dina rapat RW. Cikaracak ninggang batu, laun-laun jadi legok.', 'Let’s ask at the neighbourhood meeting. If we keep at it, we’ll get somewhere.'],
      ['B', 'Mangga atuh. Ulah cul dogdog tinggal igel: pasar téh bagian tina budaya urang.', 'Go ahead, then. Let’s not abandon what is ours for something new: the market is part of our culture.']],
      qs: [{ q: 'What is the rumour?', a: ['the old market will be pulled down and replaced by a mall'] }, { q: 'Who is the source?', a: ['Pak RT, back from the district office'] }, { q: 'Whom does B feel sorry for?', a: ['the traders'] }, { q: 'Why does B quote “Ulah cul dogdog tinggal igel”?', a: ['the market is part of their culture and should not be abandoned for something new'] }] },
  ],
  scenarios: [
    { title: 'Wawancara damel', level: 'C2', setting: 'A job interview at a company in Bandung, conducted in polite Sundanese (basa lemes).', goal: 'Present yourself in humble lemes, explain a career move, answer a difficult question and take your leave.',
      turns: [
        { bot: ['Wilujeng sumping. Mangga, wanohkeun heula salira.', 'Welcome. Please introduce yourself first.'], kw: [['nami abdi', 'abdi', 'damel']], model: ['Hatur nuhun. Nami abdi Asep, ti Garut. Abdi parantos damel lima taun di widang pamasaran.', 'Thank you. My name is Asep, from Garut. I have worked for five years in marketing.'] },
        { bot: ['Naha hoyong ngalih ti padamelan anu lami?', 'Why do you want to leave your old job?'], kw: [['kusabab', 'hoyong', 'diajar']], model: ['Kusabab abdi hoyong diajar hal anu énggal sareng ngembangkeun kamampuh.', 'Because I want to learn new things and develop my abilities.'] },
        { bot: ['Upami aya pasualan sareng pingpinan, kumaha?', 'If there were a problem with your manager, what would you do?'], kw: [['nyarios', 'sopan', 'babarengan']], model: ['Abdi badé nyarios kalayan sopan sareng milarian jalan kaluarna babarengan.', 'I would speak politely and look for a way out together.'] },
        { bot: ['Hatur nuhun. Engké ku kami dikabaran.', 'Thank you. We will let you know.'], kw: [['hatur nuhun', 'mugia']], model: ['Sami-sami, hatur nuhun. Mugia lancar sadayana.', 'You’re welcome, and thank you. May everything go smoothly.'] },
      ] },
  ],
  texts: [
    { title: 'Basa lemes di jaman digital', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Ayeuna seueur barudak Sunda anu langkung resep nyarios basa Indonésia tibatan basa Sunda.', 'Nowadays many Sundanese children prefer to speak Indonesian rather than Sundanese.'],
        ['Ceuk aranjeunna, basa lemes téh hésé: kedah émut mana kecap kanggo diri sorangan, mana kanggo batur.', 'They say polite Sundanese is hard: you have to remember which words are for yourself and which are for others.'],
        ['Kahiji, éta leres. Kadua, basa lemes sanés ngan ukur kecap; di jerona aya ajén ngajénan ka sasama.', 'Firstly, that is true. Secondly, polite Sundanese is not just words; it carries the value of respecting others.'],
        ['Ulah cul dogdog tinggal igel. Urang tiasa ngagunakeun téknologi, tapi ulah nepi ka mopohokeun basa indung.', 'Let us not drop the drum and leave the dance. We can use technology, but not to the point of forgetting our mother tongue.'],
        ['Cikaracak ninggang batu, laun-laun jadi legok: unggal dinten hiji kecap lemes, lami-lami janten kabiasaan.', 'Dripping water slowly hollows the stone: one polite word a day, and in time it becomes a habit.']],
      qs: [{ q: 'What language do many Sundanese children prefer?', a: ['Indonesian'] }, { q: 'Why do they find basa lemes hard?', a: ['they must remember which words are for themselves and which for others'] }, { q: 'What value does basa lemes carry, according to the writer?', a: ['respect for others'] }, { q: 'What small step does the writer suggest?', a: ['one polite word a day'] }] },
    { title: 'Surat ti Ema', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Unggal Saptu, Asep nampi surat ti emana di lembur. Seratanana alit-alit, tapi rapih pisan.', 'Every Saturday Asep received a letter from his mother in the village. Her handwriting was small but very neat.'],
        ['Eusina sok sami: hujan, sawah, hayam nu keur ngendog, sareng patarosan, “Asep, geus dahar?”', 'The contents were always the same: the rain, the rice fields, the hen that was laying, and the question “Asep, have you eaten?”'],
        ['Asep sok seuri maca éta. Da anjeunna tos sawawa, tos gaduh padamelan di Jakarta.', 'Asep always smiled when he read it. After all, he was a grown man with a job in Jakarta.'],
        ['Hiji minggu suratna teu sumping. Asep langsung mudik. Di lawang panto, emana seuri: “Tah, kitu atuh. Mun hayang balik mah, teu kudu nungguan surat.”', 'One week the letter didn’t come. Asep went home at once. At the door his mother smiled: “There you are. If you want to come home, you don’t need to wait for a letter.”']],
      qs: [{ q: 'What did Asep receive every Saturday?', a: ['a letter from his mother in the village'] }, { q: 'What question did every letter ask?', a: ['have you eaten'] }, { q: 'Why does the mother speak loma (geus dahar, hayang balik)?', a: ['parents usually speak loma to their children'] }, { q: 'What did the missing letter make Asep do?', a: ['go home to the village'] }] },
  ],
  writing: [
    { id: 'su-c2-artikel', level: 'C2', prompt: 'Write a short column in polite Sundanese (150–200 words): should Sundanese be taught every day at school?', sub: 'Report a view with numutkeun, structure the argument with kahiji / kadua, use sanaos kitu and hasilna, quote a paribasa, and end with a clear position.', use: ['numutkeun', 'kahiji', 'kadua', 'sanaos kitu'],
      model: ['Ayeuna di sakola, pelajaran basa Sunda ngan ukur sajam saminggu. Numutkeun sababaraha guru, éta henteu cekap pikeun ngajaga basa indung. Kahiji, barudak ayeuna jarang nguping basa Sunda di bumi; seueur sepuh anu langkung milih basa Indonésia. Kadua, basa Sunda sanés ngan ukur alat komunikasi, tapi ogé wadah budaya: pupuh, dongéng, sareng tatakrama. Sanaos kitu, pelajaran unggal dinten henteu kedah matak bosen. Guru tiasa ngagunakeun lagu, kaulinan, sareng carita ti sepuh. Hasilna, barudak bakal resep sareng teu isin nyarios basa Sunda. Cikaracak ninggang batu, laun-laun jadi legok: upami unggal dinten diajar sakedik, basa Sunda moal leungit.',
        'At school these days, Sundanese lessons are only an hour a week. According to some teachers, that is not enough to preserve the mother tongue. Firstly, children today rarely hear Sundanese at home; many parents prefer Indonesian. Secondly, Sundanese is not just a means of communication but also a vessel of culture: pupuh verse, folk tales and etiquette. Nevertheless, daily lessons need not be boring. Teachers can use songs, games and stories from the elders. As a result, children will enjoy speaking Sundanese and will not be shy about it. Dripping water slowly hollows the stone: if a little is learned every day, Sundanese will not be lost.'] },
    { id: 'su-c2-registers', level: 'C2', prompt: 'Write the same invitation twice (about 80 words each): in lemes to the respected neighbourhood elders, then in loma to a friend.', sub: 'A neighbourhood meeting (rapat RW) on Sunday 7 December at 8 p.m. at the village hall, about the old market. Version 1 is lemes (ngulem, sumping, perkawis, hasilna); version 2 is loma, with ceuk béja and atuh. Keep the facts identical.', use: ['hasilna', 'ceuk béja', 'atuh'],
      model: ['1) Ka para sepuh anu dihormat. Ku ieu kami ngulem Bapa sareng Ibu kanggo sumping kana rapat RW dinten Minggu, 7 Désémber, tabuh dalapan wengi, di balé désa. Anu badé dibahas nyaéta perkawis pasar lami. Hasilna badé diwartoskeun ka sadaya warga. Hatur nuhun kana perhatosanana. Pa RW  2) Euy, Minggu peuting jam dalapan aya rapat RW di balé désa. Ceuk béja, pasar lami rék dibongkar. Hayu atuh urang datang, ulah ngan ukur ngaromong di warung. Da lamun urang cicing, moal aya nu ngadéngé.',
        '1) To the respected elders. We hereby invite you to attend the neighbourhood meeting on Sunday 7 December at eight in the evening, at the village hall. The matter to be discussed is the old market. The outcome will be announced to all residents. Thank you for your attention. The Neighbourhood Head  2) Hey, there’s a neighbourhood meeting at the village hall on Sunday night at eight. Rumour has it the old market is going to be pulled down. Come on, let’s go, instead of just talking about it at the stall. If we keep quiet, nobody will hear us.'] },
  ],
};

export const EXT_C2_SU = { su };
