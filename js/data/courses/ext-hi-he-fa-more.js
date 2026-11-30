// Hindi units 12–14, Hebrew units 12–14 and Persian units 12–14: core grammar the courses did not yet teach.
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const hi = {
  units: [
    { n: 12, level: 'A1', title: 'Agreement & the oblique case', goal: 'Make nouns and adjectives agree, and change them before postpositions.', can: ['Use अच्छा / अच्छी / अच्छे', 'Make plurals: लड़का → लड़के, लड़की → लड़कियाँ', 'Use the oblique before में, से, को: लड़के को, लड़कों को'] },
    { n: 13, level: 'A2', title: 'मुझे …: likes, needs and feelings', goal: 'Say what you like, need and feel with the dative subject.', can: ['Say मुझे पसंद है, मुझे चाहिए', 'Say मुझे भूख लगी है, मुझे पता है', 'Use मुझे … आता है for skills'] },
    { n: 14, level: 'A2', title: 'Commands & comparisons', goal: 'Give polite commands and compare things.', can: ['Use करो (तुम) and कीजिए / करें (आप)', 'Use से ज़्यादा / से कम', 'Use सबसे for “the most”'] },
  ],
  vocab: [
    V('अच्छा', 'good (m sg)', 'adj', 'essentials', 12, { tr: 'acchā', forms: ['अच्छी', 'अच्छे'] }), V('बड़ा', 'big (m sg)', 'adj', 'essentials', 12, { tr: 'baṛā', forms: ['बड़ी', 'बड़े'] }),
    V('लड़का', 'boy', 'n', 'family', 12, { tr: 'laṛkā', gen: 'm', forms: ['लड़के', 'लड़कों'] }), V('लड़की', 'girl', 'n', 'family', 12, { tr: 'laṛkī', gen: 'f', forms: ['लड़कियाँ', 'लड़कियों'] }),
    V('कमरा', 'room', 'n', 'home', 12, { tr: 'kamrā', gen: 'm', forms: ['कमरे'] }), V('किताबें', 'books', 'n', 'school', 12, { tr: 'kitābeṁ', gen: 'f' }),
    V('पसंद', 'liking (मुझे … पसंद है = I like …)', 'n', 'emotions', 13, { tr: 'pasand' }), V('भूख', 'hunger', 'n', 'food', 13, { tr: 'bhūkh', gen: 'f' }),
    V('प्यास', 'thirst', 'n', 'food', 13, { tr: 'pyās', gen: 'f' }), V('पता', 'knowledge (मुझे पता है = I know)', 'n', 'essentials', 13, { tr: 'patā' }),
    V('आना', 'to come; (मुझे … आता है) to know how to', 'v', 'essentials', 13, { tr: 'ānā' }), V('डर', 'fear', 'n', 'emotions', 13, { tr: 'ḍar' }),
    V('कीजिए', 'please do (आप)', 'phrase', 'grammar', 14, { tr: 'kījie' }), V('बैठिए', 'please sit (आप)', 'phrase', 'grammar', 14, { tr: 'baiṭhie' }), V('रुको', 'stop; wait (तुम)', 'phrase', 'grammar', 14, { tr: 'ruko' }),
    V('से ज़्यादा', 'more than', 'phrase', 'grammar', 14, { tr: 'se zyādā' }), V('से कम', 'less than', 'phrase', 'grammar', 14, { tr: 'se kam' }), V('सबसे', 'the most', 'adv', 'grammar', 14, { tr: 'sabse' }),
  ],
  grammar: [
    { id: 'hi-agreement-oblique', u: 12, level: 'A1', title: 'Agreement and the oblique case', summary: 'Adjectives in -ā agree: अच्छा लड़का, अच्छी लड़की, अच्छे लड़के. Before a postposition nouns take the oblique: लड़के को, लड़कों को, लड़कियों से.',
      body: ['**Adjectives** ending in -ā change: **-ā** (m sg), **-e** (m pl and m oblique), **-ī** (f): *अच्छा लड़का, अच्छे लड़के, अच्छी लड़की*. Others never change: *सुंदर* (beautiful), *लाल* (red).', '**Plurals**: masculine -ā → -e (*लड़का → लड़के, कमरा → कमरे*); other masculines stay the same (*घर*). Feminine -ī → -iyā̃ (*लड़की → लड़कियाँ*); others add -eṁ (*किताब → किताबें*).', '**Oblique case** before postpositions (*में, पर, से, को, का*): masculine -ā becomes -e (*कमरे में* — in the room), and all plurals end in **-oṁ** (*लड़कों को, किताबों में*).'],
      examples: [['बड़े कमरे में दो लड़कियाँ हैं।', 'baṛe kamre meṁ do laṛkiyā̃ haiṁ. — There are two girls in the big room.'], ['मैंने लड़कों को किताबें दीं।', 'maiṁne laṛkoṁ ko kitābeṁ dīṁ. — I gave the boys books.']],
      mistakes: [{ wrong: 'कमरा में', right: 'कमरे में', why: 'Before a postposition, masculine -ā nouns take the oblique -e.' }, { wrong: 'अच्छा लड़की', right: 'अच्छी लड़की', why: 'The adjective agrees with the feminine noun.' }],
      drills: [{ p: 'a good girl: ___ लड़की', a: ['अच्छी', 'acchī', 'achchhi', 'acchi'] }, { p: 'in the room: ___ में', a: ['कमरे', 'kamre'] }, { p: 'to the boys: ___ को', a: ['लड़कों', 'laṛkoṁ', 'larkon'] }] },
    { id: 'hi-dative-subject', u: 13, level: 'A2', title: 'The dative subject: मुझे …', summary: 'Likes, needs, feelings and knowledge use मुझे / तुम्हें / उसे … + verb agreeing with the thing: मुझे चाय पसंद है, मुझे भूख लगी है, मुझे हिंदी आती है.',
      body: ['Many experiences are expressed with the person in the **dative** (*मुझे, तुम्हें, आपको, उसे, हमें*) and the verb agreeing with the thing experienced.', '**Liking**: *मुझे चाय पसंद है* (I like tea). **Needing**: *मुझे पानी चाहिए* (I need water). **Hunger, thirst, fear**: *मुझे भूख लगी है, मुझे प्यास लगी है, मुझे डर लगता है*.', '**Knowing**: *मुझे पता है* (I know [a fact]); **skills**: *मुझे हिंदी आती है* (I know Hindi) — आना agrees with हिंदी (feminine).'],
      examples: [['मुझे भारतीय खाना बहुत पसंद है।', 'mujhe bhāratīya khānā bahut pasand hai. — I really like Indian food.'], ['क्या आपको तैरना आता है?', 'kyā āpko tairnā ātā hai? — Do you know how to swim?']],
      mistakes: [{ wrong: 'मैं चाय पसंद है', right: 'मुझे चाय पसंद है', why: 'The person who likes is in the dative: मुझे.' }],
      drills: [{ p: 'I like tea: ___ चाय पसंद है', a: ['मुझे', 'mujhe'] }, { p: 'I am hungry: मुझे ___ लगी है', a: ['भूख', 'bhūkh', 'bhukh'] }, { p: 'I know (a fact): मुझे ___ है', a: ['पता', 'patā', 'pata'] }] },
    { id: 'hi-imperative-comparison', u: 14, level: 'A2', title: 'The imperative and comparisons', summary: 'तुम: stem + -o (करो, बैठो); आप: stem + -ie (कीजिए, बैठिए) or + -eṁ (करें); comparisons: X Y से बड़ा है; सबसे बड़ा.',
      body: ['**Imperative**: with *तू* the bare stem (*कर*), with *तुम* add **-o** (*करो, बैठो, रुको*), with *आप* add **-ie** (*बैठिए, आइए*) or **-eṁ** (*करें*). Irregular polite forms: *कीजिए* (do), *दीजिए* (give), *लीजिए* (take), *पीजिए* (drink).', 'Negative: *मत* with तुम (*मत जाओ*), *न* with आप (*न जाएँ*).', '**Comparison**: *X Y से + adjective*: *दिल्ली मुंबई से बड़ी है* (Delhi is bigger than Mumbai). Add *ज़्यादा / कम* (more / less): *यह उससे ज़्यादा महँगा है*. **Superlative**: *सबसे*: *सबसे अच्छा*.'],
      examples: [['बैठिए, चाय लीजिए।', 'baiṭhie, cāy lījie. — Please sit down, have some tea.'], ['यह शहर का सबसे पुराना मंदिर है।', 'yah śahar kā sabse purānā mandir hai. — This is the oldest temple in the city.']],
      drills: [{ p: 'Please sit (आप): ___', a: ['बैठिए', 'baiṭhie', 'baithiye'] }, { p: 'Wait! (तुम): ___', a: ['रुको', 'ruko'] }, { p: 'the best: ___ अच्छा', a: ['सबसे', 'sabse'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Lunch?', lines: [['A', 'तुम्हें भूख लगी है?', 'tumheṁ bhūkh lagī hai? — Are you hungry?'], ['B', 'हाँ, बहुत! मुझे कुछ मसालेदार खाना चाहिए।', 'hā̃, bahut! mujhe kuch masāledār khānā cāhie. — Yes, very! I need something spicy.'], ['A', 'मुझे एक अच्छा ढाबा पता है। चलो!', 'mujhe ek acchā ḍhābā patā hai. calo! — I know a good dhaba. Let’s go!']],
      qs: [{ q: 'Is B hungry?', a: ['yes', 'very'] }, { q: 'What kind of food does B want?', a: ['spicy', 'something spicy', 'spicy food'] }] },
  ],
};

const he = {
  units: [
    { n: 12, level: 'A1', title: 'Mine, yours: של and suffixes', goal: 'Say whose something is.', can: ['Use שלי, שלך, שלו, שלה, שלנו', 'Put של after the noun: הבית שלי', 'Recognise suffixes: אמי, ביתו'] },
    { n: 13, level: 'A2', title: 'Commands', goal: 'Give instructions and requests.', can: ['Use the imperative: בוא, תן, שב', 'Use the future as a polite command: תבוא, תשב', 'Use אל + future for “don’t”'] },
    { n: 14, level: 'A2', title: 'Comparisons', goal: 'Compare and say “the most”.', can: ['Use יותר … מ- and פחות … מ-', 'Use הכי for “the most”', 'Use כמו for “like / as”'] },
  ],
  vocab: [
    V('שלי', 'my; mine', 'pron', 'grammar', 12, { tr: 'sheli' }), V('שלך', 'your; yours (m / f)', 'pron', 'grammar', 12, { tr: 'shelkha / shelakh' }), V('שלו', 'his', 'pron', 'grammar', 12, { tr: 'shelo' }),
    V('שלה', 'her; hers', 'pron', 'grammar', 12, { tr: 'shela' }), V('שלנו', 'our; ours', 'pron', 'grammar', 12, { tr: 'shelanu' }), V('שלהם', 'their (m)', 'pron', 'grammar', 12, { tr: 'shelahem' }),
    V('מכונית', 'car', 'n', 'travel', 12, { tr: 'mekhonit', gen: 'f' }),
    V('בוא', 'come! (m sg)', 'phrase', 'grammar', 13, { tr: 'bo' }), V('תן', 'give! (m sg)', 'phrase', 'grammar', 13, { tr: 'ten' }), V('שב', 'sit! (m sg)', 'phrase', 'grammar', 13, { tr: 'shev' }),
    V('אל תדאג', 'don’t worry (m sg)', 'phrase', 'emotions', 13, { tr: 'al tid’ag' }), V('רגע', 'moment; just a moment', 'n', 'time', 13, { tr: 'rega' }),
    V('יותר', 'more', 'adv', 'grammar', 14, { tr: 'yoter' }), V('פחות', 'less', 'adv', 'grammar', 14, { tr: 'pakhot' }), V('הכי', 'the most', 'adv', 'grammar', 14, { tr: 'haki' }),
    V('כמו', 'like; as', 'prep', 'grammar', 14, { tr: 'kmo' }),
  ],
  grammar: [
    { id: 'he-shel', u: 12, level: 'A1', title: 'Possession with של and suffixes', summary: 'Everyday Hebrew: noun (with ה-) + של + suffix: הבית שלי (my house). Formal Hebrew attaches suffixes to the noun: ביתי.',
      body: ['**של** (of) takes suffixes: *שלי sheli, שלך shelkha (m) / shelakh (f), שלו shelo, שלה shela, שלנו shelanu, שלכם shelakhem, שלהם shelahem*.', 'Put it **after** a definite noun: *הבית שלי* (my house), *המכונית שלה* (her car), *החברים שלנו* (our friends).', 'In formal and literary Hebrew the suffix attaches to the noun: *ביתי* (my house), *אמי* (my mother); family words often use suffixes even in speech: *אבא שלי* or *אבי*.'],
      examples: [['המכונית שלי ישנה, אבל המכונית של אחי חדשה.', 'ha-mekhonit sheli yeshana, aval ha-mekhonit shel akhi khadasha. — My car is old, but my brother’s car is new.'], ['זה החבר שלה.', 'ze ha-khaver shela. — That’s her boyfriend.']],
      mistakes: [{ wrong: 'שלי בית', right: 'הבית שלי', why: 'של comes after the noun, and the noun takes ה-.' }],
      drills: [{ p: 'my house: הבית ___', a: ['שלי', 'sheli'] }, { p: 'our friends: החברים ___', a: ['שלנו', 'shelanu'] }, { p: 'her car: המכונית ___', a: ['שלה', 'shela'] }] },
    { id: 'he-imperative', u: 13, level: 'A2', title: 'The imperative and polite commands', summary: 'Imperative: בוא (come), תן (give), שב (sit); in speech the future is often used instead: תבוא, תשב; “don’t” = אל + future: אל תדאג.',
      body: ['The **imperative** is formed from the future without the prefix: *תכתוב → כתוב* (write!), *תשב → שב* (sit!), *תבוא → בוא* (come!), *תיתן → תן* (give!). Feminine adds -i: *בואי, שבי*; plural -u: *בואו, שבו*.', 'In everyday speech the **future** itself is used as a softer command: *תבוא מחר* (come tomorrow), *תשב רגע* (sit for a moment).', 'Negative commands always use **אל + future**: *אל תדאג* (don’t worry), *אל תשכח* (don’t forget).'],
      examples: [['בוא, שב רגע. אל תדאג, יהיה בסדר.', 'bo, shev rega. al tid’ag, yihye be-seder. — Come, sit for a moment. Don’t worry, it will be fine.'], ['תביא לי בבקשה את המלח.', 'tavi li bevakasha et ha-melakh. — Please bring me the salt.']],
      mistakes: [{ wrong: 'לא תדאג', right: 'אל תדאג', why: 'Negative commands use אל, not לא.' }],
      drills: [{ p: 'Come! (m sg): ___', a: ['בוא', 'bo'] }, { p: 'Don’t worry (m sg): ___ תדאג', a: ['אל', 'al'] }, { p: 'Sit! (f sg): ___', a: ['שבי', 'shvi'] }] },
    { id: 'he-comparison', u: 14, level: 'A2', title: 'Comparisons', summary: 'יותר … מ- (more … than), פחות … מ- (less … than), הכי (the most), כמו (like, as).',
      body: ['**More / less**: *יותר* or *פחות* + adjective + **מ-** (than): *תל אביב יותר יקרה מחיפה* (Tel Aviv is more expensive than Haifa).', '**Superlative**: **הכי** + adjective: *הכי טוב* (the best), *העיר הכי יפה* (the most beautiful city). Formal style uses *ביותר* after the adjective: *היפה ביותר*.', '**Equal**: *כמו*: *הוא גבוה כמו אבא שלו* (he is as tall as his father).'],
      examples: [['המסעדה הזאת יותר טובה וגם יותר זולה.', 'ha-mis’ada ha-zot yoter tova ve-gam yoter zola. — This restaurant is better and also cheaper.'], ['זה הספר הכי מעניין שקראתי השנה.', 'ze ha-sefer haki me’anyen she-karati ha-shana. — This is the most interesting book I’ve read this year.']],
      drills: [{ p: 'more expensive than: ___ יקר מ-', a: ['יותר', 'yoter'] }, { p: 'the best: ___ טוב', a: ['הכי', 'haki'] }, { p: 'as tall as his father: גבוה ___ אבא שלו', a: ['כמו', 'kmo'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose car?', lines: [['A', 'זאת המכונית שלך?', 'zot ha-mekhonit shelkha? — Is this your car?'], ['B', 'לא, זאת המכונית של אחותי. המכונית שלי במוסך.', 'lo, zot ha-mekhonit shel akhoti. ha-mekhonit sheli ba-musakh. — No, it’s my sister’s car. Mine is at the garage.']],
      qs: [{ q: 'Whose car is it?', a: ['b’s sister’s', 'his sister’s', 'her sister’s', 'the sister’s', 'sister'] }, { q: 'Where is B’s car?', a: ['at the garage', 'garage', 'in the garage'] }] },
  ],
};

const fa = {
  units: [
    { n: 12, level: 'A1', title: 'Plurals & negation', goal: 'Make plurals and say “not”.', can: ['Use -hā for most plurals and -ān for people', 'Negate verbs with na- / ne-', 'Use nist for “is not”'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions and polite requests.', can: ['Form be- + present stem: boro, benevis', 'Use befarmāyid and lotfan', 'Use na- for “don’t”'] },
    { n: 14, level: 'A2', title: 'Comparatives & superlatives', goal: 'Compare with -tar and -tarin.', can: ['Say bozorgtar az', 'Say bozorgtarin shahr', 'Use behtar and bishtar'] },
  ],
  vocab: [
    V('کتاب‌ها', 'books', 'n', 'school', 12, { tr: 'ketāb-hā' }), V('دانشجویان', 'students (formal plural)', 'n', 'school', 12, { tr: 'dāneshjuyān' }),
    V('نیست', 'is not', 'v', 'grammar', 12, { tr: 'nist' }), V('نمی‌دانم', 'I don’t know', 'phrase', 'essentials', 12, { tr: 'nemidānam' }),
    V('برو', 'go! (sg)', 'phrase', 'grammar', 13, { tr: 'boro' }), V('بنویس', 'write! (sg)', 'phrase', 'grammar', 13, { tr: 'benevis' }),
    V('لطفاً', 'please', 'adv', 'essentials', 13, { tr: 'lotfan' }), V('نگران نباش', 'don’t worry (sg)', 'phrase', 'emotions', 13, { tr: 'negarān nabāsh' }),
    V('بزرگ‌تر', 'bigger', 'adj', 'grammar', 14, { tr: 'bozorgtar' }), V('بزرگ‌ترین', 'biggest', 'adj', 'grammar', 14, { tr: 'bozorgtarin' }), V('بهتر', 'better', 'adj', 'grammar', 14, { tr: 'behtar' }),
    V('بیشتر', 'more', 'adv', 'grammar', 14, { tr: 'bishtar' }), V('از', 'from; than', 'prep', 'grammar', 14, { tr: 'az' }),
  ],
  grammar: [
    { id: 'fa-plural-negation', u: 12, level: 'A1', title: 'Plurals and negation', summary: 'Plural -hā (ketāb-hā) for almost everything, -ān for people in formal style (dāneshjuyān); negate verbs with na- (ne- before mi-): nemidānam; “is not” = nist.',
      body: ['**Plural**: add **-hā** (written ها, usually with a half-space): *ketāb → ketāb-hā, xāne → xāne-hā*. People and some nouns take **-ān** in formal style: *dāneshju → dāneshjuyān, mard → mardān*. After a number the noun stays singular: *se ketāb*.', '**Negation**: prefix **na-** to the verb: *raftam → naraftam* (I didn’t go). Before *mi-* it becomes **ne-**: *midānam → nemidānam* (I don’t know).', '**“Is not”**: *nist*: *in gerān nist* (this isn’t expensive).'],
      examples: [['کتاب‌ها روی میز نیستند.', 'ketāb-hā ru-ye miz nistand. — The books aren’t on the table.'], ['دیروز سر کار نرفتم.', 'diruz sar-e kār naraftam. — I didn’t go to work yesterday.']],
      mistakes: [{ wrong: 'سه کتاب‌ها', right: 'سه کتاب', why: 'After a number the noun stays singular.' }, { wrong: 'نامی‌دانم', right: 'نمی‌دانم', why: 'Before mi- the negative prefix is ne-.' }],
      drills: [{ p: 'books: ketāb-___', a: ['hā', 'ha', 'ها'] }, { p: 'I don’t know: ___', a: ['nemidānam', 'nemidanam', 'نمی‌دانم'] }, { p: 'It isn’t expensive: gerān ___', a: ['nist', 'نیست'] }] },
    { id: 'fa-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'be- + present stem: boro (go!), benevis (write!), boxor (eat!); plural / polite adds -id: beravid; negative na-: naro. Polite: befarmāyid, lotfan.',
      body: ['Imperative = **be-** + present stem: *raftan (ro) → boro*, *neveshtan (nevis) → benevis*, *xordan (xor) → boxor*. Before a stem with *o* the prefix is often **bo-**.', 'Plural and polite add **-id**: *beravid, benevisid*. Compound verbs drop be-: *kār kon!* (work!), *sabr konid* (please wait).', '**Negative**: **na-** (ne-) instead of be-: *naro* (don’t go), *negarān nabāsh* (don’t worry).', 'Politeness: *lotfan* (please), *befarmāyid* (please go ahead / sit / help yourself) — essential in taarof.'],
      examples: [['لطفاً بنشینید. بفرمایید چای.', 'lotfan beneshinid. befarmāyid chāy. — Please sit down. Please have some tea.'], ['نگران نباش، همه چیز درست می‌شود.', 'negarān nabāsh, hame chiz dorost mishavad. — Don’t worry, everything will be fine.']],
      drills: [{ p: 'Go! (sg): ___', a: ['boro', 'برو'] }, { p: 'Please sit down (pl / polite): ___', a: ['beneshinid', 'بنشینید'] }, { p: 'Don’t go! (sg): ___', a: ['naro', 'نرو'] }] },
    { id: 'fa-comparison', u: 14, level: 'A2', title: 'Comparatives and superlatives', summary: '-tar + az = more … than (bozorgtar az); -tarin before the noun = the most (bozorgtarin shahr); irregular behtar (better), bishtar (more).',
      body: ['**Comparative**: adjective + **-tar**, with **az** (than): *Tehrān az Shirāz bozorgtar ast* (Tehran is bigger than Shiraz).', '**Superlative**: adjective + **-tarin**, placed **before** the noun without ezafe: *bozorgtarin shahr* (the biggest city), *behtarin dust* (best friend).', 'Irregular: *xub → behtar → behtarin* (good, better, best); *ziyād → bishtar → bishtarin* (much, more, most).'],
      examples: [['تهران بزرگ‌ترین شهر ایران است.', 'Tehrān bozorgtarin shahr-e Irān ast. — Tehran is the biggest city in Iran.'], ['این رستوران از آن یکی بهتر است.', 'in restorān az ān yeki behtar ast. — This restaurant is better than that one.']],
      mistakes: [{ wrong: 'شهر بزرگ‌ترین', right: 'بزرگ‌ترین شهر', why: 'The superlative goes before the noun, without ezafe.' }],
      drills: [{ p: 'bigger than: ___ az', a: ['bozorgtar', 'بزرگ‌تر', 'بزرگتر'] }, { p: 'the biggest city: ___ shahr', a: ['bozorgtarin', 'بزرگ‌ترین', 'بزرگترین'] }, { p: 'better: ___', a: ['behtar', 'بهتر'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'A guest', lines: [['A', 'سلام! بفرمایید تو.', 'salām! befarmāyid tu. — Hello! Please come in.'], ['B', 'ممنون. ببخشید که دیر کردم.', 'mamnun. bebaxshid ke dir kardam. — Thank you. Sorry I’m late.'], ['A', 'خواهش می‌کنم. بنشینید، چای می‌آورم.', 'xāhesh mikonam. beneshinid, chāy miyāvaram. — Not at all. Sit down, I’ll bring tea.']],
      qs: [{ q: 'What does B apologise for?', a: ['being late', 'for being late', 'late'] }, { q: 'What will A bring?', a: ['tea', 'chāy'] }] },
  ],
};

export const EXT_HI_HE_FA_MORE = { hi, he, fa };
