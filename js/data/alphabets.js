// What each language adds to its writing-system module (js/data/scripts.js → scriptOf).
// ALPHABETS: languages whose alphabet differs from the script's basic table (Ukrainian is not written with the Russian
// alphabet, nor Urdu with the Arabic one). MORE: signs added after the basic letters: vowel signs, tone marks, final forms,
// letter pairs. Format: 'glyph|name|value|IPA|note', one per line; the name may be left out (it is then the value).
// Reference facts of each orthography, compiled with model assistance and awaiting native-speaker review.

const cyr = (name, intro, letters) => ({ name, intro, letters });
const COMMON = 'А a a,Б b b,В v v,Г g ɡ,Д d d,Е e ɛ,Ж zh ʒ,З z z,И i i,Й y j,К k k,Л l l,М m m,Н n n,О o o,П p p,Р r r,С s s,Т t t,У u u,Ф f f,Х kh x,Ц ts ts,Ч ch tʃ,Ш sh ʃ,Щ shch ʃtʃ,Ъ (hard_sign) —,Ы y ɨ,Ь (soft_sign) ʲ,Э e e,Ю yu ju,Я ya ja,Ё yo jo';
/** Letters in alphabetical order; a letter written alone takes the common value, 'Г h ɦ' gives the language's own. */
const list = s => {
  const base = Object.fromEntries(COMMON.split(',').map(x => [x[0], x]));
  return s.split(',').map(x => x.trim()).map(x => { const [U, t, ipa] = (x.length === 1 ? base[x] : x).split(' '); return `${U}${U.toLowerCase()}|${U}|${t.replaceAll('_', ' ')}|${ipa === '—' ? '' : ipa || ''}`; }).join('\n');
};

export const ALPHABETS = {
  uk: cyr('Ukrainian alphabet', '33 letters. і, ї, є and ґ are the letters Russian does not have; г is a breathy h, and и is a short sound near the i in “bit”. The apostrophe (’) keeps a consonant hard before я, ю, є, ї.',
    list('А,Б,В v ʋ,Г h ɦ,Ґ g ɡ,Д,Е e ɛ,Є ye jɛ,Ж,З,И y ɪ,І i i,Ї yi ji,Й y j,К,Л,М,Н,О o ɔ,П,Р,С,Т,У,Ф,Х,Ц,Ч,Ш,Щ,Ь,Ю,Я')),
  be: cyr('Belarusian alphabet', '32 letters. і is the only letter for i, ў is a short w, and г is a soft, breathy g. Spelling follows pronunciation closely.',
    list('А,Б,В,Г h ɣ,Д,Е ye jɛ,Ё,Ж,З,І i i,Й,К,Л,М,Н,О o ɔ,П,Р,С,Т,У,Ў w w,Ф,Х,Ц,Ч,Ш,Ы,Ь,Э e ɛ,Ю,Я')),
  bg: cyr('Bulgarian alphabet', '30 letters. ъ is a full vowel, like the u in “but”, and щ is read sht. ь is written only before о (ьо).',
    list('А,Б,В,Г,Д,Е,Ж,З,И,Й,К,Л,М,Н,О o ɔ,П,Р,С,Т,У,Ф,Х h x,Ц,Ч,Ш,Щ sht ʃt,Ъ a ɤ,Ь,Ю,Я')),
  mk: cyr('Macedonian alphabet', '31 letters, one for each sound. ѓ and ќ are soft g and k, ѕ is dz, and ј, љ, њ, џ are shared with Serbian.',
    list('А,Б,В,Г,Д,Ѓ gj ɟ,Е,Ж,З,Ѕ dz dz,И,Ј j j,К,Л,Љ lj l,М,Н,Њ nj ɲ,О o ɔ,П,Р,С,Т,Ќ kj c,У,Ф,Х h x,Ц,Ч,Џ dzh dʒ,Ш')),
  kk: cyr('Kazakh alphabet (Cyrillic)', '42 letters. Nine write Kazakh sounds that Russian lacks: ә ғ қ ң ө ұ ү һ і. ё, ц, ч, щ, ъ, ь, э and ф come mainly in loanwords. A Latin alphabet is planned but not yet in general use.',
    list('А a ɑ,Ә ä æ,Б,В,Г,Ғ gh ʁ,Д,Е e jɪ,Ё,Ж zh ʒ,З,И i ɪj,Й,К,Қ q q,Л,М,Н,Ң ng ŋ,О,Ө ö ɵ,П,Р,С,Т,У u_/_w w,Ұ ū ʊ,Ү ü ʏ,Ф,Х,Һ h h,Ц,Ч,Ш,Щ,Ъ,Ы y ə,І i ɪ,Ь,Э,Ю,Я')),
  ky: cyr('Kyrgyz alphabet', '36 letters: the Russian set plus ң, ө and ү. Double vowels (аа, оо, өө) are long. в, ё, ф, ц, щ, ъ and ь come mainly in loanwords; ж is read j.',
    list('А a ɑ,Б,В,Г,Д,Е e e,Ё,Ж j dʒ,З,И i i,Й,К,Л,М,Н,Ң ng ŋ,О,Ө ö ø,П,Р,С,Т,У,Ү ü y,Ф,Х,Ц,Ч,Ш,Щ,Ъ,Ы y ɯ,Ь,Э,Ю,Я')),
  mn: cyr('Mongolian alphabet (Cyrillic)', '35 letters: the Russian set plus ө and ү. Double vowels (аа, өө) are long. к, п, ф and щ come mainly in loanwords; the old vertical script is also taught in schools.',
    list('А,Б,В v w,Г,Д,Е ye jɵ,Ё yo jɔ,Ж j tʃ,З z ts,И i i,Й,К,Л l ɮ,М,Н,О o ɔ,Ө ö ɵ,П,Р,С,Т,У u ʊ,Ү ü u,Ф,Х,Ц ts tsʰ,Ч ch tʃʰ,Ш,Щ,Ъ,Ы y iː,Ь,Э e e,Ю,Я')),
  tg: cyr('Tajik alphabet', '35 letters. ғ, ӣ, қ, ӯ, ҳ and ҷ are the Tajik additions; ӣ is a stressed i at the end of a word. ъ marks a short break.',
    list('А,Б,В,Г,Ғ gh ʁ,Д,Е ye je,Ё,Ж,З,И i i,Ӣ ī i,Й,К,Қ q q,Л,М,Н,О o ɔ,П,Р,С,Т,У,Ӯ ū ɵ,Ф,Х,Ҳ h h,Ч,Ҷ j dʒ,Ш,Ъ ʾ ʔ,Э,Ю,Я')),
  tt: cyr('Tatar alphabet', '39 letters: the Russian set plus ә, җ, ң, ө, ү and һ.',
    list('А a ɑ,Ә ä æ,Б,В v w,Г,Д,Е e ĕ,Ё,Ж,Җ j ʑ,З,И i i,Й,К,Л,М,Н,Ң ng ŋ,О o ŏ,Ө ö ɵ,П,Р,С,Т,У,Ү ü y,Ф,Х,Һ h h,Ц,Ч ch ɕ,Ш,Щ,Ъ,Ы y ɤ̆,Ь,Э,Ю,Я')),
  ba: cyr('Bashkir alphabet', '42 letters: the Russian set plus ғ, ҙ, ҡ, ң, ө, ҫ, ү, һ and ә. ҙ is the th of “this” and ҫ the th of “thin”.',
    list('А a ɑ,Б,В v w,Г,Ғ gh ʁ,Д,Ҙ dh ð,Е e ĕ,Ё,Ж,З,И i i,Й,К,Ҡ q q,Л,М,Н,Ң ng ŋ,О o ŏ,Ө ö ɵ,П,Р,С,Ҫ th θ,Т,У,Ү ü y,Ф,Х,Һ h h,Ц,Ч,Ш,Щ,Ъ,Ы y ɤ̆,Ь,Э,Ә ä æ,Ю,Я')),
  fa: {
    name: 'Persian alphabet', intro: '32 letters, written right to left. پ چ ژ گ are the four letters Arabic does not have. Several Arabic letters share one Persian sound: ث س ص are all s, ذ ز ض ظ are all z. Short vowels (a, e, o) are normally not written.',
    letters: `ا|alef|ā / a|ɒː\nآ|alef madde|ā|ɒː|At the start of a word.\nب|be|b|b\nپ|pe|p|p\nت|te|t|t\nث|se|s|s\nج|jim|j|dʒ\nچ|che|ch|tʃ\nح|he-ye jimi|h|h\nخ|khe|kh|x\nد|dāl|d|d\nذ|zāl|z|z\nر|re|r|ɾ\nز|ze|z|z\nژ|zhe|zh|ʒ\nس|sin|s|s\nش|shin|sh|ʃ\nص|sād|s|s\nض|zād|z|z\nط|tā|t|t\nظ|zā|z|z\nع|eyn|ʿ|ʔ\nغ|gheyn|gh|ɣ ~ ɢ\nف|fe|f|f\nق|ghāf|gh / q|ɢ ~ ɣ\nک|kāf|k|k\nگ|gāf|g|ɡ\nل|lām|l|l\nم|mim|m|m\nن|nun|n|n\nو|vāv|v / u / o|v, uː, o\nئ|hamze on ye|ʾ|ʔ\nه|he|h / e|h|At the end of a word it is often the vowel e.\nی|ye|y / i|j, iː`,
  },
  ur: {
    name: 'Urdu alphabet', intro: 'Written right to left, usually in the sloping Nastaliq style. ٹ ڈ ڑ are made with the tongue curled back; ھ after a consonant adds a puff of breath (بھ bh). ں only nasalises the vowel before it. Short vowels are normally not written.',
    letters: `ا|alif|ā / a|aː\nآ|alif madd|ā|aː|At the start of a word.\nب|be|b|b\nپ|pe|p|p\nت|te|t|t̪\nٹ|ṭe|ṭ|ʈ\nث|se|s|s\nج|jīm|j|dʒ\nچ|che|ch|tʃ\nح|baṛī he|h|h\nخ|khe|kh|x\nد|dāl|d|d̪\nڈ|ḍāl|ḍ|ɖ\nذ|zāl|z|z\nر|re|r|r\nڑ|ṛe|ṛ|ɽ\nز|ze|z|z\nژ|zhe|zh|ʒ\nس|sīn|s|s\nش|shīn|sh|ʃ\nص|svād|s|s\nض|zvād|z|z\nط|toe|t|t̪\nظ|zoe|z|z\nع|ain|ʿ|\nغ|ghain|gh|ɣ\nف|fe|f|f\nق|qāf|q|q\nک|kāf|k|k\nگ|gāf|g|ɡ\nل|lām|l|l\nم|mīm|m|m\nن|nūn|n|n\nں|nūn ghunna|ṁ|◌̃|Nasalises the vowel before it.\nو|vāo|v / ū / o|ʋ, uː, oː\nئ|hamza on ye|ʾ||Between two vowels.\nہ|choṭī he|h|h\nھ|do chashmī he|(breath)|ʰ|After a consonant: بھ bh, کھ kh.\nء|hamza|ʾ|\nی|choṭī ye|y / ī|j, iː\nے|baṛī ye|e / ai|eː, ɛː`,
  },
  ckb: {
    name: 'Central Kurdish (Sorani) alphabet', intro: 'Written right to left. Unlike Arabic, almost every vowel is written: ا ە ۆ ێ وو ی. A small v marks ڕ (rolled r), ڵ (dark l), ۆ and ێ.',
    letters: `ئ|hemze|ʾ|ʔ|Carries a vowel at the start of a word.\nا|elif|a|aː\nب|be|b|b\nپ|pe|p|p\nت|te|t|t\nج|jim|j|dʒ\nچ|chim|ch|tʃ\nح|ḥe|ḥ|ħ\nخ|khe|kh|x\nد|dal|d|d\nر|re|r|ɾ\nڕ|rolled re|rr|r\nز|ze|z|z\nژ|zhe|zh|ʒ\nس|sin|s|s\nش|shin|sh|ʃ\nع|ʿeyn|ʿ|ʕ\nغ|gheyn|gh|ɣ\nف|fe|f|f\nڤ|ve|v|v\nق|qaf|q|q\nک|kaf|k|k\nگ|gaf|g|ɡ\nل|lam|l|l\nڵ|dark lam|ll|ɫ\nم|mim|m|m\nن|nun|n|n\nه|he|h|h\nە|short e|e|ɛ ~ æ\nو|waw|w / u|w, ʊ\nۆ|o|o|oː\nوو|long u|û|uː\nی|ye|y / î|j, iː\nێ|long e|ê|eː`,
  },
  ps: {
    name: 'Pashto alphabet', intro: 'Written right to left. The small ring in ټ ډ ړ ڼ marks sounds made with the tongue curled back; څ is ts and ځ is dz. ښ and ږ differ by region (kh/g in the north-east, sh/zh-like in the south). There are several forms of ye.',
    letters: `ا|alef|ā / a|ɑ\nآ|alef mad|ā|ɑ\nب|be|b|b\nپ|pe|p|p\nت|te|t|t̪\nټ|ṭe|ṭ|ʈ\nث|se|s|s\nج|jim|j|dʒ\nچ|che|ch|tʃ\nح|he|h|h\nخ|khe|kh|x\nڅ|tse|ts|ts\nځ|dzim|dz|dz\nد|dāl|d|d̪\nډ|ḍāl|ḍ|ɖ\nذ|zāl|z|z\nر|re|r|r\nړ|ṛe|ṛ|ɽ\nز|ze|z|z\nژ|zhe|zh|ʒ\nږ|ẓ̌e|ẓ̌ / g|ʐ ~ ɡ\nس|sin|s|s\nش|shin|sh|ʃ\nښ|ṣ̌in|ṣ̌ / kh|ʂ ~ x\nص|swād|s|s\nض|zwād|z|z\nط|twe|t|t̪\nظ|zwe|z|z\nع|ayn|ʿ|\nغ|ghayn|gh|ɣ\nف|fe|f|f\nق|qāf|q|q\nک|kāf|k|k\nګ|gāf|g|ɡ\nل|lām|l|l\nم|mim|m|m\nن|nun|n|n\nڼ|ṇun|ṇ|ɳ\nو|wāw|w / u / o|w, u, o\nه|he|h / a|h|At the end of a word often a or ə.\nي|ye|y / i|j, i\nې|long ye|e|e\nی|ye (ay)|ay / y|ai\nۍ|ye with a tail|əy|əi|Ends feminine nouns.\nئ|verbal ye|əy|əi|Ends verb forms for “you”.`,
  },
  sd: {
    name: 'Sindhi alphabet', intro: 'Written right to left with 52 letters, the dots marking sounds Arabic does not have. ٻ ڄ ڏ ڳ are implosive: the air is drawn in. ڪ is k and ک is kh with breath.',
    letters: `ا|alif|ā / a|aː\nآ|alif madd|ā|aː\nب|be|b|b\nٻ|ɓe|ɓ|ɓ|Air drawn in.\nڀ|bhe|bh|bʱ\nت|te|t|t̪\nٿ|the|th|t̪ʰ\nٽ|ṭe|ṭ|ʈ\nٺ|ṭhe|ṭh|ʈʰ\nث|se|s|s\nپ|pe|p|p\nج|jīm|j|dʒ\nڄ|ʄe|ʄ|ʄ|Air drawn in.\nجھ|jhe|jh|dʒʱ\nڃ|ñe|ñ|ɲ\nچ|che|ch|tʃ\nڇ|chhe|chh|tʃʰ\nح|he|h|h\nخ|khe|kh|x\nد|dāl|d|d̪\nڌ|dhāl|dh|d̪ʱ\nڏ|ɗāl|ɗ|ɗ|Air drawn in.\nڊ|ḍāl|ḍ|ɖ\nڍ|ḍhāl|ḍh|ɖʱ\nذ|zāl|z|z\nر|re|r|r\nڙ|ṛe|ṛ|ɽ\nز|ze|z|z\nس|sīn|s|s\nش|shīn|sh|ʃ\nص|suād|s|s\nض|zuād|z|z\nط|toe|t|t̪\nظ|zoe|z|z\nع|ain|ʿ|\nغ|ghain|gh|ɣ\nف|fe|f|f\nڦ|phe|ph|pʰ\nق|qāf|q|q ~ k\nڪ|kāf|k|k\nک|khe (breath)|kh|kʰ\nگ|gāf|g|ɡ\nڳ|ɠe|ɠ|ɠ|Air drawn in.\nگھ|ghe (breath)|gh|ɡʱ\nڱ|ṅe|ṅ|ŋ\nل|lām|l|l\nم|mīm|m|m\nن|nūn|n|n\nڻ|ṇūn|ṇ|ɳ\nو|vāo|v / ū / o|ʋ, uː, oː\nه|he|h|h\nء|hamza|ʾ|\nئ|hamza on ye|ʾ|\nي|ye|y / ī / e|j, iː, eː`,
  },
  ug: {
    name: 'Uyghur alphabet', intro: '32 letters, written right to left. All eight vowels are written; at the start of a word or syllable a vowel sits on ئ.',
    letters: `ئا|a|a|ɑ\nئە|e|e / ä|ɛ ~ æ\nب|be|b|b\nپ|pe|p|p\nت|te|t|t\nج|je|j|dʒ\nچ|che|ch|tʃ\nخ|khe|kh / x|χ\nد|de|d|d\nر|re|r|r\nز|ze|z|z\nژ|zhe|zh|ʒ\nس|se|s|s\nش|she|sh|ʃ\nغ|ghe|gh|ʁ\nف|fe|f|f\nق|qe|q|q\nك|ke|k|k\nگ|ge|g|ɡ\nڭ|nge|ng|ŋ\nل|le|l|l\nم|me|m|m\nن|ne|n|n\nھ|he|h|h\nئو|o|o|o\nئۇ|u|u|u\nئۆ|ö|ö|ø\nئۈ|ü|ü|y\nۋ|we|w|w ~ v\nئې|ë|ë|e\nئى|i|i|i ~ ɨ\nي|ye|y|j`,
  },
  yi: {
    name: 'Yiddish alphabet', intro: 'Hebrew letters, written right to left, but with the vowels spelled out: אַ a, אָ o, ע e, ײ ey. Five letters have a special form at the end of a word. Words of Hebrew origin keep their Hebrew spelling.',
    letters: `א|shtumer alef|(silent)||Before a vowel at the start of a word.\nאַ|pasekh alef|a|a\nאָ|komets alef|o|ɔ\nב|beys|b|b\nבֿ|veys|v|v\nג|giml|g|ɡ\nד|daled|d|d\nה|hey|h|h\nו|vov|u|ʊ\nוּ|melupm vov|u|ʊ\nװ|tsvey vovn|v|v\nױ|vov yud|oy|ɔj\nז|zayen|z|z\nח|khes|kh|χ\nט|tes|t|t\nי|yud|y / i|j, ɪ\nיִ|khirek yud|i|i\nײ|tsvey yudn|ey|ɛj\nײַ|pasekh tsvey yudn|ay|aj\nכּ|kof|k|k\nכ|khof|kh|χ\nך|lange khof|kh|χ|At the end of a word.\nל|lamed|l|l\nמ|mem|m|m\nם|shlos mem|m|m|At the end of a word.\nנ|nun|n|n\nן|lange nun|n|n|At the end of a word.\nס|samekh|s|s\nע|ayin|e|ɛ\nפּ|pey|p|p\nפֿ|fey|f|f\nף|lange fey|f|f|At the end of a word.\nצ|tsadek|ts|ts\nץ|lange tsadek|ts|ts|At the end of a word.\nק|kuf|k|k\nר|reysh|r|r ~ ʀ\nש|shin|sh|ʃ\nשׂ|sin|s|s\nתּ|tov|t|t\nת|sov|s|s`,
  },
};
ALPHABETS.pnb = { ...ALPHABETS.ur, name: 'Punjabi alphabet (Shahmukhi)', intro: ALPHABETS.ur.intro.replace('Written right to left', 'Shahmukhi is the Urdu alphabet used for Punjabi in Pakistan. It is written right to left') };

/** Vowel signs shown on one consonant: signs('क', 'ा kā,ि ki') */
const signs = (c, s) => s.split(',').map(x => { const [m, t] = x.split(' '); return `${c}${m}||${t}`; }).join('\n');
// The northern and the southern scripts each list their vowel signs in one fixed order.
const north = (c, m) => m.split(' ').map((x, i) => `${c}${x}||${['kā', 'ki', 'kī', 'ku', 'kū', 'kr̥', 'ke', 'kai', 'ko', 'kau', 'kaṃ', 'kaḥ', 'kam̐', 'k'][i]}`).join('\n');
const south = (c, m) => m.split(' ').map((x, i) => `${c}${x}||${['kā', 'ki', 'kī', 'ku', 'kū', 'kr̥', 'ke', 'kē', 'kai', 'ko', 'kō', 'kau', 'kaṃ', 'kaḥ', 'k'][i]}`).join('\n');
const ARABIC_VOWELS = 'بَ|ba (fatḥa)|ba\nبِ|bi (kasra)|bi\nبُ|bu (ḍamma)|bu\nبْ|b (sukūn)|b||No vowel follows.\nبّ|bb (shadda)|bb||The consonant is doubled.\nبً|ban (tanwīn)|ban||The ending -an.';
const ARABIC_HAMZA = 'أ|alif with hamza above|ʾa / ʾu|ʔ\nإ|alif with hamza below|ʾi|ʔ\nآ|alif madda|ʾā|ʔaː\nؤ|hamza on wāw|ʾ|ʔ\nئ|hamza on yāʾ|ʾ|ʔ\nء|hamza|ʾ|ʔ\nة|tāʾ marbūṭa|a / at|a, at|Ends most feminine nouns.\nى|alif maqṣūra|ā|aː|Only at the end of a word.';
const HEBREW_FINAL = 'ך|final kaf|kh|χ|At the end of a word.\nם|final mem|m|m|At the end of a word.\nן|final nun|n|n|At the end of a word.\nף|final pe|f|f|At the end of a word.\nץ|final tsadi|ts|ts|At the end of a word.\nבּ|bet with a dot|b|b\nכּ|kaf with a dot|k|k\nפּ|pe with a dot|p|p\nשׁ|shin|sh|ʃ\nשׂ|sin|s|s';
const HEBREW_VOWELS = 'מַ|patach|ma|a\nמָ|qamats|ma|a|Sometimes o.\nמֶ|segol|me|e\nמֵ|tsere|me|e\nמִ|hiriq|mi|i\nמֹ|holam|mo|o\nמוֹ|holam with vav|mo|o\nמֻ|qubuts|mu|u\nמוּ|shuruk|mu|u\nמְ|shva|m / me||Silent or a very short e.';

/** By script; a language listed in ALPHABETS gets only what MORE_FOR gives it. */
export const MORE = {
  arabic: `${ARABIC_HAMZA}\n${ARABIC_VOWELS}`,
  hebrew: `${HEBREW_FINAL}\n${HEBREW_VOWELS}`,
  devanagari: `${north('क', 'ा ि ी ु ू ृ े ै ो ौ ं ः ँ ्')}\nक्ष||kṣa\nत्र||tra\nज्ञ||jña / gya\nश्र||śra`,
  bengali: 'কা||ka\nকি||ki\nকী||kī\nকু||ku\nকূ||kū\nকৃ||kri\nকে||ke\nকৈ||koi\nকো||ko\nকৌ||kou\nকং||kông\nকাঁ||kã||The small moon makes the vowel nasal.\nক্||k||No vowel follows.\nক্ষ||khô / kkhô',
  assamese: 'কা||ka\nকি||ki\nকী|ki (long sign)|ki\nকু||ku\nকূ|ku (long sign)|ku\nকৃ||kri\nকে||ke\nকৈ||koi\nকো||kü\nকৌ||kou\nকং||kong\nকাঁ||kã||The small moon makes the vowel nasal.\nক্||k||No vowel follows.\nক্ষ||khyo',
  gurmukhi: 'ਕਾ||kā\nਕਿ||ki\nਕੀ||kī\nਕੁ||ku\nਕੂ||kū\nਕੇ||ke\nਕੈ||kai\nਕੋ||ko\nਕੌ||kau\nਕੰ||kaṃ||Nasal sound after the vowel.\nਕਾਂ||kāṃ||Nasal vowel.\nਪੱਕਾ||pakkā||ੱ doubles the next consonant.\nਸ਼||śa\nਖ਼||ḵha\nਗ਼||ġa\nਜ਼||za\nਫ਼||fa\nਲ਼||ḷa',
  gujarati: `${north('ક', 'ા િ ી ુ ૂ ૃ ે ૈ ો ૌ ં ઃ ઁ ્')}\nક્ષ||kṣa\nજ્ઞ||jña / gna`,
  odia: `${north('କ', 'ା ି ୀ ୁ ୂ ୃ େ ୈ ୋ ୌ ଂ ଃ ଁ ୍')}\nଡ଼||ṛa\nଢ଼||ṛha\nକ୍ଷ||kṣa / khya`,
  tamil: signs('க', 'ா kā,ி ki,ீ kī,ு ku,ூ kū,ெ ke,ே kē,ை kai,ொ ko,ோ kō,ௌ kau,் k'),
  telugu: south('క', 'ా ి ీ ు ూ ృ ె ే ై ొ ో ౌ ం ః ్'),
  kannada: south('ಕ', 'ಾ ಿ ೀ ು ೂ ೃ ೆ ೇ ೈ ೊ ೋ ೌ ಂ ಃ ್'),
  malayalam: `${south('ക', 'ാ ി ീ ു ൂ ൃ െ േ ൈ ൊ ോ ൗ ം ഃ ്')}\nൻ|chillu n|n\nർ|chillu r|r\nൽ|chillu l|l\nൾ|chillu ḷ|ḷ\nൺ|chillu ṇ|ṇ`,
  sinhala: `${signs('ක', 'ා kā,ැ kæ,ෑ kǣ,ි ki,ී kī,ු ku,ූ kū,ෙ ke,ේ kē,ෛ kai,ො ko,ෝ kō,ෞ kau,ං kaṁ,් k')}\nඳ||ňda\nඹ||m̌ba\nඬ||ňḍa`,
  thai: 'กะ|sara a (short)|ka|a\nกา|sara aa (long)|ka|aː\nกิ|sara i (short)|ki|i\nกี|sara ii (long)|ki|iː\nกึ|sara ue (short)|kue|ɯ\nกือ|sara uee (long)|kue|ɯː\nกุ|sara u (short)|ku|u\nกู|sara uu (long)|ku|uː\nเก|sara e (long)|ke|eː|Written before the consonant, read after it.\nแก|sara ae (long)|kae|ɛː|Written before the consonant, read after it.\nโก|sara o (long)|ko|oː|Written before the consonant, read after it.\nกอ|sara o ang (long)|ko|ɔː\nไก|sara ai mai malai|kai|aj\nใก|sara ai mai muan|kai|aj|Used in twenty common words.\nเกา|sara ao|kao|aw\nกำ|sara am|kam|am\nเกอ|sara oe (long)|koe|ɤː\nเกีย|sara ia|kia|ia\nเกือ|sara uea|kuea|ɯa\nกัว|sara ua|kua|ua\nก่า|mai ek (first tone mark)|ka||Low tone on a mid- or high-class consonant, falling on a low-class one.\nก้า|mai tho (second tone mark)|ka||Falling tone on a mid- or high-class consonant, high on a low-class one.\nก๊า|mai tri (third tone mark)|ka||High tone.\nก๋า|mai chattawa (fourth tone mark)|ka||Rising tone.\nก์|thanthakhat|(silent)||The letter under the mark is not read.',
  lao: 'ໜ|high n|n|n\nໝ|high m|m|m\nຫຼ|high l|l|l\nກະ|short a|ka|a\nກາ|long a|kā|aː\nກິ|short i|ki|i\nກີ|long i|kī|iː\nກຶ|short ư|kư|ɯ\nກື|long ư|kư̄|ɯː\nກຸ|short u|ku|u\nກູ|long u|kū|uː\nເກ|long e|kē|eː|Written before the consonant, read after it.\nແກ|long ae|kae|ɛː|Written before the consonant, read after it.\nໂກ|long o|kō|oː|Written before the consonant, read after it.\nກໍ|long open o|kǭ|ɔː\nໄກ|ai (mai mai)|kai|aj\nໃກ|ai (mai muan)|kai|aj\nເກົາ|ao|kao|aw\nກຳ|am|kam|am\nເກີ|long oe|koe|ɤː\nເກຍ|ia|kia|iːə\nກຽວ|ia before a final|kiao|iːəw\nເກືອ|ưa|kưa|ɯːə\nກົວ|ua|kua|uːə\nກ່າ|mai ek (first tone mark)|kā\nກ້າ|mai tho (second tone mark)|kā',
  khmer: 'កា||ka||After a second-series letter: kéa (គា).\nកិ||kĕ||Second series: kĭ (គិ).\nកី||kei||Second series: ki (គី).\nកឺ||kœ\nកុ||kŏ||Second series: kŭ (គុ).\nកូ||ko||Second series: ku (គូ).\nកួ||kuŏ\nកើ||kaeu||Second series: keu (គើ).\nកឿ||kœă\nកៀ||kiĕ\nកេ||ké\nកែ||kê\nកៃ||kai||Second series: key (គៃ).\nកោ||kaô||Second series: koŭ (គោ).\nកៅ||kau||Second series: kŏu (គៅ).\nកំ||kâm||Second series: kum (គំ).\nកុំ||kom||Second series: kŭm (គុំ).\nកាំ||kăm\nកះ||kăh\nស្រ||srâ||A second consonant is written small underneath.\nឥ|independent vowel ĕ|ĕ\nឧ|independent vowel ŏ|ŏ / ŭ\nឯ|independent vowel ê|ê / ae\nឱ|independent vowel aô|aô',
  myanmar: 'ကာ|ka, low tone|ka|kà\nကား|ka, high tone|ka|ká\nကိ|ki, creaky tone|ki|kḭ\nကီ|ki, low tone|ki|kì\nကီး|ki, high tone|ki|kí\nကု|ku, creaky tone|ku|kṵ\nကူ|ku, low tone|ku|kù\nကူး|ku, high tone|ku|kú\nကေ|ke, low tone|ke|kè|The sign is written before the consonant.\nကဲ|open e, high tone|ke / kai|kɛ́\nကော|open o, high tone|kaw|kɔ́\nကော်|open o, low tone|kaw|kɔ̀\nကို|ko, low tone|ko|kò\nကံ|kan, low tone|kan|kàɴ\nကန်|kan with final n|kan|kàɴ|် removes the vowel of the last letter.\nကင်|kin|kin|kɪ̀ɴ\nကျ|ya pin|kya|tɕa̰\nကြ|ya yit|kya|tɕa̰\nကွ|wa hswe|kwa|kwa̰\nမှ|ha hto|hma|m̥a̰\nဉ|small nya|nya|ɲ',
  ethiopic: 'ቡ||bu\nቢ||bi\nባ||ba\nቤ||be\nብ||bə / b\nቦ||bo\nሙ||mu\nሚ||mi\nማ||ma\nሜ||me\nም||mə / m\nሞ||mo',
  armenian: 'ու||u|u\nև||yev / ev|jev',
  hangul: 'ㅐ||ae\nㅔ||e\nㅒ||yae\nㅖ||ye\nㅘ||wa\nㅙ||wae\nㅚ||oe\nㅝ||wo\nㅞ||we\nㅟ||wi\nㅢ||ui\nㄲ||kk\nㄸ||tt\nㅃ||pp\nㅆ||ss\nㅉ||jj\n가||ga||Two letters in one block: ㄱ + ㅏ.\n고||go||A flat vowel goes underneath: ㄱ + ㅗ.\n한||han||Three letters: ㅎ + ㅏ + ㄴ.\n물||mul||Three letters: ㅁ + ㅜ + ㄹ.\n밥||bap||A final ㅂ is read p.',
  japanese: `${'が ga|ぎ gi|ぐ gu|げ ge|ご go|ざ za|じ ji|ず zu|ぜ ze|ぞ zo|だ da|ぢ ji|づ zu|で de|ど do|ば ba|び bi|ぶ bu|べ be|ぼ bo|ぱ pa|ぴ pi|ぷ pu|ぺ pe|ぽ po|きゃ kya|しゅ shu|ちょ cho|にゃ nya|りょ ryo|きって kitte|ア a|イ i|ウ u|エ e|オ o|カ ka|キ ki|ク ku|ケ ke|コ ko|サ sa|シ shi|ス su|セ se|ソ so|タ ta|チ chi|ツ tsu|テ te|ト to|ナ na|ニ ni|ヌ nu|ネ ne|ノ no|ハ ha|ヒ hi|フ fu|ヘ he|ホ ho|マ ma|ミ mi|ム mu|メ me|モ mo|ヤ ya|ユ yu|ヨ yo|ラ ra|リ ri|ル ru|レ re|ロ ro|ワ wa|ヲ wo|ン n|ガ ga|ジ ji|ド do|ブ bu|ピ pi|ティ ti|ファ fa|コーヒー kōhī'.split('|').map(x => { const [g, t] = x.split(' '); return `${g}||${t}||${{ きって: 'Small っ doubles the next consonant.', 'コーヒー': 'ー makes the vowel long (coffee).', きゃ: 'A small ゃ, ゅ or ょ joins the sound before it.' }[g] || ''}`; }).join('\n')}`,
};
/** Added for one language (after its alphabet or the script's basic letters and MORE). */
export const MORE_FOR = {
  mr: 'ळ||ḷa', hi: 'ड़||ṛa\nढ़||ṛha\nज़||za\nफ़||fa',
  afb: 'چ|che|ch|tʃ\nگ|gāf|g|ɡ', acm: 'چ|che|ch|tʃ\nگ|gāf|g|ɡ\nپ|pe|p|p',
  el: 'αι||e|e|Two letters, one sound.\nει||i|i\nοι||i|i\nου||u|u\nαυ||av / af\nευ||ev / ef\nμπ||b / mb|b\nντ||d / nd|d\nγκ||g / ng|ɡ\nγγ||ng|ŋɡ\nτσ||ts\nτζ||dz\nά|alpha with accent|a|ˈa|The accent shows the stressed syllable.',
  grc: 'ἀ|smooth breathing|a\nἁ|rough breathing|ha\nᾳ|iota subscript|āi\nαι||ai\nει||ei\nοι||oi\nου||ou\nαυ||au\nευ||eu',
};
