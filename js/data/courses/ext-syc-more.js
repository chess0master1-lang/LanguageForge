// Classical Syriac units 4–11: nominal sentences, the particle d-, prepositions, the perfect, the imperfect, the
// participle as present tense, ʾīt / layt, and possessive suffixes; with a reading unit from Genesis and John.
// Authored for LanguageForge; pending specialist review. Examples are well-known Peshitta verses (public domain);
// spellings follow the unvocalised Peshitta and should be verified against a printed edition.
// Transliteration: East Syriac vowels (ā, e, ē, i, ī, o, ō, u, ū); West Syriac pronounces ā as o (šlāmā → šlomo).
import { V } from './_make.js';

const syc = {
  units: [
    { n: 4, level: 'A2', title: 'Nominal sentences: “God is love”', goal: 'Read and build sentences without a verb, using an enclitic pronoun as “is / am”.', can: ['Use hū / hī / -nā as a copula', 'Read ʾalāhā ḥubbā hū', 'Read ʾenā ʾnā nuhreh d-ʿālmā'] },
    { n: 5, level: 'A2', title: 'The particle d-: of, who, that', goal: 'Use d- for possession, relative clauses and “that”.', can: ['Say meltā d-ʾalāhā (the word of God)', 'Read ʾabūn d-ba-šmayyā', 'Tell the proclitics b-, d-, w-, l- apart'] },
    { n: 6, level: 'A2', title: 'Prepositions and their suffixes', goal: 'Read b-, l-, men, ʿam, ʿal, lwāt with pronoun endings.', can: ['Read bēh, leh, lan, lkon', 'Use men, ʿam, ʿal, lwāt, qdām, bāṭar', 'Read “in him was life”'] },
    { n: 7, level: 'B1', title: 'The perfect: ktab, ktabt, ketbet', goal: 'Recognise and form the past (perfect) tense.', can: ['Conjugate ktab in the perfect', 'Recognise silent final letters (ܘ, ܝ)', 'Read “God created the heavens and the earth”'] },
    { n: 8, level: 'B1', title: 'The imperfect: nektub', goal: 'Recognise the imperfect, used for the future and wishes.', can: ['Use the prefixes n-, t-, ʾ-', 'Read netqaddaš šmāk, tētē malkūtāk', 'Know that Syriac 3rd person uses n-, not y-'] },
    { n: 9, level: 'B1', title: 'Participles as present tense', goal: 'Use the active participle with enclitic pronouns for the present.', can: ['Form kāteb, kātbā, kātbīn', 'Read ʾāmar ʾnā lkon (I say to you)', 'Add hwā for the past continuous'] },
    { n: 10, level: 'B2', title: 'ʾīt and layt: there is, there is not', goal: 'Express existence, having and “to be” with ʾīt.', can: ['Use ʾīt and layt', 'Say “I have” with ʾīt l-', 'Read ʾītaw(hy) hwā meltā'] },
    { n: 11, level: 'B2', title: 'Possessive suffixes and reading John 1', goal: 'Read nouns with possessive endings and a full passage.', can: ['Use -(y), -āk, -ek, -eh, -āh, -an, -kon, -hon', 'Read šmāk, malkūtāk, ṣebyānāk', 'Read John 1:1–5 with help'] },
  ],
  vocab: [
    // 4 — nominal sentences
    V('ܥܠܡܐ', 'world; age', 'n', 'nature', 4, { tr: 'ʿālmā' }),
    V('ܚܝܐ', 'life (plural form)', 'n', 'religion', 4, { tr: 'ḥayyē' }), V('ܢܦܫܐ', 'soul; self; life', 'n', 'religion', 4, { tr: 'napšā' }),
    V('ܪܘܚܐ', 'spirit; wind', 'n', 'religion', 4, { tr: 'rūḥā' }), V('ܫܪܪܐ', 'truth', 'n', 'religion', 4, { tr: 'šrārā' }),
    V('ܐܘܪܚܐ', 'way; road', 'n', 'travel', 4, { tr: 'ʾūrḥā' }), V('ܪܥܝܐ', 'shepherd', 'n', 'work', 4, { tr: 'rāʿyā' }),
    V('ܓܒܪܐ', 'man', 'n', 'family', 4, { tr: 'gabrā' }), V('ܐܢܬܬܐ', 'woman; wife', 'n', 'family', 4, { tr: 'ʾanttā' }),
    // 5 — d-
    V('ܕ', 'of; who; which; that (proclitic d-)', 'part', 'grammar', 5, { tr: 'd-' }), V('ܒ', 'in; with; by (proclitic b-)', 'prep', 'grammar', 5, { tr: 'b-' }),
    V('ܠ', 'to; for; (marks the object) (proclitic l-)', 'prep', 'grammar', 5, { tr: 'l-' }), V('ܘ', 'and (proclitic w-)', 'conj', 'grammar', 5, { tr: 'w-' }),
    V('ܥܡܐ', 'people; nation', 'n', 'history', 5, { tr: 'ʿammā' }), V('ܡܕܝܢܬܐ', 'city', 'n', 'travel', 5, { tr: 'mdīntā' }),
    V('ܛܘܪܐ', 'mountain', 'n', 'nature', 5, { tr: 'ṭūrā' }), V('ܝܡܐ', 'sea', 'n', 'nature', 5, { tr: 'yammā' }), V('ܩܠܐ', 'voice; sound', 'n', 'essentials', 5, { tr: 'qālā' }),
    // 6 — prepositions
    V('ܡܢ', 'from; than', 'prep', 'grammar', 6, { tr: 'men' }), V('ܥܡ', 'with', 'prep', 'grammar', 6, { tr: 'ʿam' }), V('ܥܠ', 'on; about; against', 'prep', 'grammar', 6, { tr: 'ʿal' }),
    V('ܠܘܬ', 'towards; with (someone)', 'prep', 'grammar', 6, { tr: 'lwāt' }), V('ܩܕܡ', 'before; in front of', 'prep', 'grammar', 6, { tr: 'qdām' }), V('ܒܬܪ', 'after; behind', 'prep', 'grammar', 6, { tr: 'bāṭar' }),
    V('ܒܗ', 'in him; in it', 'phrase', 'grammar', 6, { tr: 'bēh' }), V('ܠܗ', 'to him; for him', 'phrase', 'grammar', 6, { tr: 'leh' }), V('ܠܢ', 'to us; for us', 'phrase', 'grammar', 6, { tr: 'lan' }),
    V('ܠܟܘܢ', 'to you (pl)', 'phrase', 'grammar', 6, { tr: 'lkon' }),
    // 7 — perfect
    V('ܒܪܐ', 'he created', 'v', 'religion', 7, { tr: 'brā', id: 'bra-created', note: 'Same spelling as ܒܪܐ brā “son”; context decides.' }), V('ܥܒܕ', 'he did; he made', 'v', 'essentials', 7, { tr: 'ʿbad' }),
    V('ܝܗܒ', 'he gave', 'v', 'essentials', 7, { tr: 'yhab' }), V('ܐܬܐ', 'he came', 'v', 'travel', 7, { tr: 'ʾetā' }), V('ܚܙܐ', 'he saw', 'v', 'essentials', 7, { tr: 'ḥzā' }),
    V('ܩܡ', 'he rose; he stood up', 'v', 'essentials', 7, { tr: 'qām' }), V('ܢܦܩ', 'he went out', 'v', 'travel', 7, { tr: 'npaq' }), V('ܗܘܐ', 'he was; it happened', 'v', 'grammar', 7, { tr: 'hwā' }),
    V('ܟܬܒܬ', 'I wrote / you (m) wrote / she wrote (spelling)', 'v', 'grammar', 7, { tr: 'ketbet / ktabt / ketbat', note: 'Unvocalised ܟܬܒܬ can be read three ways; context and vowel points decide.' }),
    V('ܟܬܒܘ', 'they wrote (m)', 'v', 'grammar', 7, { tr: 'ktab(w)', note: 'The final ܘ is written but not pronounced.' }),
    // 8 — imperfect
    V('ܢܟܬܘܒ', 'he will write; let him write', 'v', 'grammar', 8, { tr: 'nektub' }), V('ܬܟܬܘܒ', 'you (m) / she will write', 'v', 'grammar', 8, { tr: 'tektub' }),
    V('ܐܟܬܘܒ', 'I will write', 'v', 'grammar', 8, { tr: 'ʾektub' }), V('ܢܟܬܒܘܢ', 'they (m) will write', 'v', 'grammar', 8, { tr: 'nektbūn' }),
    V('ܢܗܘܐ', 'he / it will be; let it be', 'v', 'grammar', 8, { tr: 'nehwē' }), V('ܬܐܬܐ', 'she / it will come; let it come', 'v', 'grammar', 8, { tr: 'tētē' }),
    V('ܨܒܝܢܐ', 'will; wish', 'n', 'religion', 8, { tr: 'ṣebyānā' }),
    // 9 — participles
    V('ܟܬܒ', 'writing (m sg participle: kāteb)', 'v', 'grammar', 9, { tr: 'kāteb', id: 'kateb-ptc' }), V('ܟܬܒܐ', 'writing (f sg participle: kātbā)', 'v', 'grammar', 9, { tr: 'kātbā', id: 'katba-ptc' }),
    V('ܟܬܒܝܢ', 'writing (m pl participle: kātbīn)', 'v', 'grammar', 9, { tr: 'kātbīn' }), V('ܐܡܪ ܐܢܐ', 'I say (lit. saying I)', 'phrase', 'grammar', 9, { tr: 'ʾāmar ʾnā' }),
    V('ܝܕܥ', 'knowing (participle: yādaʿ)', 'v', 'grammar', 9, { tr: 'yādaʿ' }), V('ܫܡܥ ܐܢܐ', 'I hear', 'phrase', 'grammar', 9, { tr: 'šāmaʿ ʾnā' }),
    // 10 — ʾīt / layt
    V('ܐܝܬ', 'there is; there are', 'part', 'grammar', 10, { tr: 'ʾīt' }), V('ܠܝܬ', 'there is not', 'part', 'grammar', 10, { tr: 'layt' }),
    V('ܐܝܬܘܗܝ', 'he is (ʾīt + suffix)', 'part', 'grammar', 10, { tr: 'ʾītaw(hy)' }), V('ܐܝܬ ܠܝ', 'I have (lit. there is to me)', 'phrase', 'grammar', 10, { tr: 'ʾīt l(y)' }),
    V('ܠܝܬ ܠܝ', 'I do not have', 'phrase', 'grammar', 10, { tr: 'layt l(y)' }), V('ܟܠ', 'all; every', 'adj', 'essentials', 10, { tr: 'kul' }),
    // 11 — possessive suffixes & reading
    V('ܫܡܟ', 'your (m sg) name', 'n', 'grammar', 11, { tr: 'šmāk' }), V('ܫܡܗ', 'his name', 'n', 'grammar', 11, { tr: 'šmeh' }),
    V('ܡܠܟܘܬܟ', 'your (m sg) kingdom', 'n', 'grammar', 11, { tr: 'malkūtāk' }), V('ܐܒܘܢ', 'our father', 'n', 'grammar', 11, { tr: 'ʾabūn' }),
    V('ܒܪܫܝܬ', 'in the beginning', 'phrase', 'religion', 11, { tr: 'b-rēšīt' }), V('ܚܫܘܟܐ', 'darkness', 'n', 'nature', 11, { tr: 'ḥeššōkā' }),
    V('ܒܢܝܢܫܐ', 'human beings; people', 'n', 'family', 11, { tr: 'bnaynāšā' }), V('ܡܛܠ', 'because; on account of', 'conj', 'grammar', 11, { tr: 'meṭṭul' }),
    V('ܓܝܪ', 'for (postpositive)', 'conj', 'grammar', 11, { tr: 'gēr' }), V('ܐܦ', 'also; even', 'adv', 'grammar', 11, { tr: 'ʾāp' }),
  ],
  grammar: [
    { id: 'nominal-syc', u: 4, level: 'A2', title: 'Nominal sentences with an enclitic pronoun', summary: 'Syriac has no verb “to be” in the present: a pronoun after the predicate acts as the copula (ʾalāhā ḥubbā hū — God is love).',
      body: ['A present-tense sentence can be built from two nouns with an **enclitic pronoun** as “is / am / are”: *ʾalāhā ḥubbā hū* — God (is) love.', 'For “I am” use **-nā** (written ܐܢܐ): *ʾenā ʾnā nuhreh d-ʿālmā* — I am the light of the world (lit. I I-am …). Other enclitics: *-(ʾ)at* you (m), *hū* he, *hī* she, *-nan* we, *-(ʾ)nūn* they.', 'In the past, **hwā** (was) is added: *meltā hwā* — it was the Word.'],
      examples: [['ܐܠܗܐ ܚܘܒܐ ܗܘ', 'ʾalāhā ḥubbā hū — God is love. (from 1 John 4:8)'], ['ܐܢܐ ܐܢܐ ܢܘܗܪܗ ܕܥܠܡܐ', 'ʾenā ʾnā nuhreh d-ʿālmā — I am the light of the world. (John 8:12)'], ['ܐܢܐ ܐܢܐ ܪܥܝܐ ܛܒܐ', 'ʾenā ʾnā rāʿyā ṭābā — I am the good shepherd. (John 10:11)']],
      compare: { MSA: 'Arabic also omits the present copula: allāhu maḥabba.', hbo: 'Biblical Hebrew likewise uses nominal sentences, sometimes with a pronoun (hûʾ).' },
      drills: [{ p: 'God is love: ʾalāhā ḥubbā ___', a: ['hū', 'hu', 'ܗܘ'] }, { p: 'I am the good shepherd: ʾenā ___ rāʿyā ṭābā', a: ['ʾnā', 'na', 'ܐܢܐ'] }] },
    { id: 'd-particle', u: 5, level: 'A2', title: 'The particle d- (ܕ): of, who, that', summary: 'One proclitic letter ܕ does the work of “of” (genitive), “who/which” (relative) and “that” (complement).',
      body: ['**Genitive**: *meltā d-ʾalāhā* — the word of God. Often with an anticipating suffix: *malkūteh d-ʾalāhā* — the kingdom of God (lit. his-kingdom of God).', '**Relative**: *ʾabūn d-ba-šmayyā* — our Father who (is) in heaven.', '**Complement**: *ʾemar d-…* — he said that …', 'Like b- (in), l- (to), w- (and), d- is written joined to the next word: ܕܒܫܡܝܐ = d-ba-šmayyā.'],
      examples: [['ܐܒܘܢ ܕܒܫܡܝܐ', 'ʾabūn d-ba-šmayyā — Our Father who art in heaven. (Matthew 6:9)'], ['ܡܠܟܘܬܐ ܕܫܡܝܐ', 'malkūtā da-šmayyā — the kingdom of heaven.']],
      drills: [{ p: 'Which letter means “of / who / that”? ___', a: ['ܕ', 'd', 'd-'] }, { p: 'Which letter means “and”? ___', a: ['ܘ', 'w', 'w-'] }] },
    { id: 'prepositions-syc', u: 6, level: 'A2', title: 'Prepositions with pronoun suffixes', summary: 'b- and l- take endings: bēh (in him), leh (to him), lan (to us), lkon (to you pl); men, ʿam, ʿal, lwāt likewise.',
      body: ['Suffixes on prepositions: **-(y)** me, **-āk** you (m), **-ek** you (f), **-eh** him, **-āh** her, **-an** us, **-kon** you (pl m), **-hon** them (m).', 'So *bēh* (in him), *leh* (to him), *lan* (to us), *lkon* (to you all), *ʿammeh* (with him), *menneh* (from him), *ʿlaw(hy)* (on him), *lwāteh* (to him).', '**l-** also marks a definite direct object: *aḥḥeb ʾalāhā l-ʿālmā* — God loved the world.'],
      examples: [['ܒܗ ܚܝܐ ܗܘܐ', 'bēh ḥayyē hwā — In him was life. (John 1:4)'], ['ܗܒ ܠܢ ܠܚܡܐ ܕܣܘܢܩܢܢ ܝܘܡܢܐ', 'hab lan laḥmā d-sūnqānan yawmānā — Give us today the bread we need. (Matthew 6:11)']],
      drills: [{ p: 'in him: ___', a: ['bēh', 'beh', 'ܒܗ'] }, { p: 'to us: ___', a: ['lan', 'ܠܢ'] }] },
    { id: 'perfect-syc', u: 7, level: 'B1', title: 'The perfect (past) tense', summary: 'ktab (he wrote), ketbat (she wrote), ktabt (you m wrote), ketbet (I wrote), ktab(w) (they wrote), ktabn (we wrote).',
      body: ['Perfect of *ktab*: 3 m **ktab**, 3 f **ketbat**, 2 m **ktabt**, 2 f **ktabt(y)**, 1 **ketbet**; plural 3 m **ktab(w)**, 3 f **ktab(y)**, 2 m **ktabton**, 2 f **ktabtēn**, 1 **ktabn**.', 'Several forms share one unvocalised spelling (ܟܬܒܬ = ketbat, ktabt or ketbet); the context and vowel points tell them apart.', 'Letters in brackets are written but silent: ܟܬܒܘ ktab(w) “they wrote”.'],
      examples: [['ܒܪܫܝܬ ܒܪܐ ܐܠܗܐ ܝܬ ܫܡܝܐ ܘܝܬ ܐܪܥܐ', 'b-rēšīt brā ʾalāhā yāt šmayyā w-yāt ʾarʿā — In the beginning God created the heavens and the earth. (Genesis 1:1)'], ['ܘܐܡܪ ܐܠܗܐ ܢܗܘܐ ܢܘܗܪܐ ܘܗܘܐ ܢܘܗܪܐ', 'w-ʾemar ʾalāhā nehwē nuhrā w-hwā nuhrā — And God said, Let there be light, and there was light. (Genesis 1:3)']],
      drills: [{ p: 'he wrote (Syriac script): ___', a: ['ܟܬܒ', 'ktab'] }, { p: 'they (m) wrote (Syriac script): ___', a: ['ܟܬܒܘ', 'ktabw', 'ktab'] }] },
    { id: 'imperfect-syc', u: 8, level: 'B1', title: 'The imperfect: future and wishes', summary: 'nektub (he will write), tektub (you m / she will write), ʾektub (I will write); the 3rd person prefix is n-, not y-.',
      body: ['The imperfect adds prefixes (and some endings): **n-** he / we, **t-** you / she, **ʾ-** I; plurals add **-ūn** (m) and **-ān** (f): *nektbūn* (they m will write).', 'Unlike Hebrew and Arabic (y-), Syriac marks the 3rd person with **n-**: *nehwē* (he will be), *nektub*.', 'The imperfect expresses the future and wishes: *netqaddaš šmāk* — may your name be hallowed; *tētē malkūtāk* — may your kingdom come; *nehwē ṣebyānāk* — may your will be done.'],
      examples: [['ܢܬܩܕܫ ܫܡܟ ܬܐܬܐ ܡܠܟܘܬܟ', 'netqaddaš šmāk tētē malkūtāk — Hallowed be your name, your kingdom come. (Matthew 6:9–10)'], ['ܢܗܘܐ ܨܒܝܢܟ', 'nehwē ṣebyānāk — Your will be done. (Matthew 6:10)']],
      compare: { MSA: 'Arabic: yaktubu (y-).', hbo: 'Hebrew: yiktōb (y-).' },
      drills: [{ p: 'He will write: ___ektub (prefix)', a: ['n', 'ܢ'] }, { p: 'I will write: ___ektub (prefix)', a: ['ʾ', 'ܐ'] }] },
    { id: 'participle-syc', u: 9, level: 'B1', title: 'The participle as present tense', summary: 'The active participle (kāteb, kātbā, kātbīn) with an enclitic pronoun is the usual present: kāteb-nā (I write, m).',
      body: ['Active participle of *ktab*: **kāteb** (m sg), **kātbā** (f sg), **kātbīn** (m pl), **kātbān** (f pl). It agrees with the subject like an adjective.', 'Add an enclitic pronoun for the present: *kātebnā* (I write, m), *kātbānā* (I write, f), *ʾāmar ʾnā lkon* (I say to you).', 'Add **hwā** for an ongoing past: *kāteb hwā* — he was writing / used to write.'],
      examples: [['ܐܡܪ ܐܢܐ ܠܟܘܢ', 'ʾāmar ʾnā lkon — I say to you. (frequent in the Gospels)'], ['ܘܗܘ ܢܘܗܪܐ ܒܚܫܘܟܐ ܡܢܗܪ', 'w-hū nuhrā b-ḥeššōkā mnahhar — And the light shines in the darkness. (John 1:5)']],
      drills: [{ p: 'writing (m sg participle): ___', a: ['kāteb', 'kateb', 'ܟܬܒ'] }, { p: 'I say to you: ___ ʾnā lkon', a: ['ʾāmar', 'amar', 'ܐܡܪ'] }] },
    { id: 'it-layt', u: 10, level: 'B2', title: 'ʾīt and layt', summary: 'ʾīt = there is; layt = there is not; ʾīt l- = to have; ʾītaw(hy) (he is) works as an emphatic copula.',
      body: ['**ʾīt** states existence: *ʾīt …* (there is …); **layt** denies it: *layt …* (there is no …).', 'Possession uses ʾīt / layt + **l-**: *ʾīt l(y)* (I have), *layt l(y)* (I don’t have).', 'With pronoun suffixes ʾīt becomes a copula: *ʾītaw(hy)* (he is), *ʾītayhōn* (they are). John 1:1 uses it with hwā: *ʾītaw(hy) hwā* (he was).'],
      examples: [['ܒܪܫܝܬ ܐܝܬܘܗܝ ܗܘܐ ܡܠܬܐ', 'b-rēšīt ʾītaw(hy) hwā meltā — In the beginning was the Word. (John 1:1)'], ['ܘܚܝܐ ܐܝܬܝܗܘܢ ܢܘܗܪܐ ܕܒܢܝܢܫܐ', 'w-ḥayyē ʾītayhōn nuhrā da-bnaynāšā — and the life is the light of humankind. (John 1:4)']],
      drills: [{ p: 'There is not: ___', a: ['layt', 'ܠܝܬ'] }, { p: 'There is: ___', a: ['ʾīt', 'it', 'ܐܝܬ'] }] },
    { id: 'possessive-syc', u: 11, level: 'B2', title: 'Possessive suffixes on nouns', summary: 'šmā (name): šm(y) my name, šmāk your (m), šmek your (f), šmeh his, šmāh her, šman our, šmkon your (pl), šmhon their.',
      body: ['Singular nouns drop the final -ā and add: **-(y)** my, **-āk** your (m), **-ek** your (f), **-eh** his, **-āh** her, **-an** our, **-kon** your (pl m), **-hon** their (m).', 'From the Lord’s Prayer: *šmāk* (your name), *malkūtāk* (your kingdom), *ṣebyānāk* (your will), *ʾabūn* (our Father, from ʾabbā with an irregular stem).', 'Plural nouns take a ܝ before the suffix: *ḥawbayn* (our debts, from ḥawbā).'],
      examples: [['ܘܫܒܘܩ ܠܢ ܚܘܒܝܢ', 'w-šbōq lan ḥawbayn — and forgive us our debts. (Matthew 6:12, opening)'], ['ܢܬܩܕܫ ܫܡܟ', 'netqaddaš šmāk — hallowed be your name.']],
      drills: [{ p: 'your (m) name: ___', a: ['šmāk', 'shmak', 'smak', 'ܫܡܟ'] }, { p: 'his name: ___', a: ['šmeh', 'shmeh', 'smeh', 'ܫܡܗ'] }] },
  ],
  texts: [
    { title: 'Genesis 1:1–3 (Peshitta)', level: 'B1', kind: 'Scripture', source: 'Peshitta, Genesis 1:1–3', license: 'Public domain (ancient text). Pending verification against a printed Peshitta.',
      paras: [['ܒܪܫܝܬ ܒܪܐ ܐܠܗܐ ܝܬ ܫܡܝܐ ܘܝܬ ܐܪܥܐ', 'b-rēšīt brā ʾalāhā yāt šmayyā w-yāt ʾarʿā — In the beginning God created the heavens and the earth.'], ['ܘܐܪܥܐ ܗܘܬ ܬܘܗ ܘܒܘܗ ܘܚܫܘܟܐ ܥܠ ܐܦܝ ܬܗܘܡܐ', 'w-ʾarʿā hwāt tōh w-bōh w-ḥeššōkā ʿal ʾappay thōmā — The earth was formless and empty, and darkness was over the face of the deep,'], ['ܘܪܘܚܗ ܕܐܠܗܐ ܡܪܚܦܐ ܗܘܬ ܥܠ ܐܦܝ ܡܝܐ', 'w-rūḥeh d-ʾalāhā mraḥḥpā hwāt ʿal ʾappay mayyā — and the Spirit of God was hovering over the face of the waters.'], ['ܘܐܡܪ ܐܠܗܐ ܢܗܘܐ ܢܘܗܪܐ ܘܗܘܐ ܢܘܗܪܐ', 'w-ʾemar ʾalāhā nehwē nuhrā w-hwā nuhrā — And God said, Let there be light, and there was light.']],
      qs: [{ q: 'What did God create in the beginning?', a: ['the heavens and the earth', 'heavens and earth', 'heaven and earth'] }, { q: 'Which word means “darkness”?', a: ['ܚܫܘܟܐ', 'ḥeššōkā', 'heshokha', 'hessoka'] }, { q: 'ܢܗܘܐ ܢܘܗܪܐ = ?', a: ['let there be light', 'let light be'] }] },
    { title: 'John 1:1–5 (Peshitta)', level: 'B2', kind: 'Scripture', source: 'Peshitta, John 1:1–5', license: 'Public domain (ancient text). Pending verification against a printed Peshitta.',
      paras: [['ܒܪܫܝܬ ܐܝܬܘܗܝ ܗܘܐ ܡܠܬܐ ܘܗܘ ܡܠܬܐ ܐܝܬܘܗܝ ܗܘܐ ܠܘܬ ܐܠܗܐ ܘܐܠܗܐ ܐܝܬܘܗܝ ܗܘܐ ܗܘ ܡܠܬܐ', 'b-rēšīt ʾītaw(hy) hwā meltā w-hū meltā ʾītaw(hy) hwā lwāt ʾalāhā w-ʾalāhā ʾītaw(hy) hwā hū meltā — In the beginning was the Word, and the Word was with God, and the Word was God.'], ['ܗܢܐ ܐܝܬܘܗܝ ܗܘܐ ܒܪܫܝܬ ܠܘܬ ܐܠܗܐ', 'hānā ʾītaw(hy) hwā b-rēšīt lwāt ʾalāhā — He was in the beginning with God.'], ['ܟܠ ܒܐܝܕܗ ܗܘܐ ܘܒܠܥܕܘܗܝ ܐܦܠܐ ܚܕܐ ܗܘܬ ܡܕܡ ܕܗܘܐ', 'kul b-ʾīdeh hwā w-belʿādaw(hy) ʾāplā ḥdā hwāt meddem d-hwā — All things came to be through him, and without him not one thing came to be that has come to be.'], ['ܒܗ ܚܝܐ ܗܘܐ ܘܚܝܐ ܐܝܬܝܗܘܢ ܢܘܗܪܐ ܕܒܢܝܢܫܐ', 'bēh ḥayyē hwā w-ḥayyē ʾītayhōn nuhrā da-bnaynāšā — In him was life, and the life is the light of humankind.'], ['ܘܗܘ ܢܘܗܪܐ ܒܚܫܘܟܐ ܡܢܗܪ ܘܚܫܘܟܐ ܠܐ ܐܕܪܟܗ', 'w-hū nuhrā b-ḥeššōkā mnahhar w-ḥeššōkā lā ʾadrkeh — And the light shines in the darkness, and the darkness did not overcome it.']],
      qs: [{ q: 'ܡܠܬܐ = ?', a: ['the word', 'word', 'the Word'] }, { q: 'Where does the light shine?', a: ['in the darkness', 'darkness', 'in darkness'] }, { q: 'Which word means “life”?', a: ['ܚܝܐ', 'ḥayyē', 'hayye', 'hayyē'] }] },
  ],
};

export const EXT_SYC_MORE = { syc };
