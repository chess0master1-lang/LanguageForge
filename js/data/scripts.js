// Writing-system modules. Contextual forms (Arabic, Syriac) are produced by the browser's
// shaping engine using ZERO WIDTH JOINER, so they are always typographically genuine.
// Values: g = glyph (upper/lower or base), n = name, t = transliteration, ipa = approx. IPA.

import { HAN, HAN_SOURCE } from './han.js';
import { ALPHABETS, MORE, MORE_FOR } from './alphabets.js';

const ZWJ = '‍';
export function joiningForms(ch, joinsLeft = true) {
  return {
    isolated: ch,
    initial: joinsLeft ? ch + ZWJ : null,
    medial: joinsLeft ? ZWJ + ch + ZWJ : null,
    final: ZWJ + ch,
  };
}

const row = (g, n, t, ipa, x = {}) => ({ g, n, t, ipa, ...x });
// Compact form: 'glyph value|glyph value|…' (the value may contain spaces).
const abc = str => str.split('|').map(x => { const i = x.indexOf(' '); const g = x.slice(0, i), t = x.slice(i + 1); return row(g, t, t, ''); });

export const SCRIPTS = {
  han: {
    id: 'han', name: 'Chinese characters (Hanzi)', dir: 'ltr',
    intro: 'Chinese is written with characters, not an alphabet: each character is one syllable and usually one unit of meaning, and the sound is written separately in pinyin (romanisation with tone marks: ā á ǎ à; no mark = neutral tone). Most characters contain a component called the radical, under which dictionaries index them. This module teaches the 60 characters that occur most often in this course’s sentences, each with its customary Mandarin reading, its first dictionary sense and its radical. Type the pinyin with tone marks or tone numbers (wǒ or wo3); toneless pinyin is accepted while you learn. Source: ' + HAN_SOURCE + '.',
    letters: HAN.map(h => row(h.g, h.n, h.t, '', { note: h.note })),
    extras: [],
  },
  arabic: {
    id: 'arabic', name: 'Arabic script', dir: 'rtl', cursive: true,
    intro: 'An abjad written right-to-left. 28 letters; most connect to the following letter and change shape by position. Short vowels are optional marks (ḥarakāt), usually omitted outside the Qurʾān, children’s books and dictionaries.',
    letters: [
      row('ا', 'alif', 'ā / ʾ', 'aː, ʔ', { nonJoin: true }), row('ب', 'bāʾ', 'b', 'b'), row('ت', 'tāʾ', 't', 't'),
      row('ث', 'thāʾ', 'th', 'θ', { note: 'Egyptian: usually t or s.' }), row('ج', 'jīm', 'j', 'dʒ', { note: 'Cairene Egyptian: g [ɡ].' }),
      row('ح', 'ḥāʾ', 'ḥ', 'ħ'), row('خ', 'khāʾ', 'kh', 'x'), row('د', 'dāl', 'd', 'd', { nonJoin: true }),
      row('ذ', 'dhāl', 'dh', 'ð', { nonJoin: true, note: 'Egyptian: usually d or z.' }), row('ر', 'rāʾ', 'r', 'r', { nonJoin: true }),
      row('ز', 'zāy', 'z', 'z', { nonJoin: true }), row('س', 'sīn', 's', 's'), row('ش', 'shīn', 'sh', 'ʃ'),
      row('ص', 'ṣād', 'ṣ', 'sˤ'), row('ض', 'ḍād', 'ḍ', 'dˤ'), row('ط', 'ṭāʾ', 'ṭ', 'tˤ'), row('ظ', 'ẓāʾ', 'ẓ', 'ðˤ'),
      row('ع', 'ʿayn', 'ʿ', 'ʕ'), row('غ', 'ghayn', 'gh', 'ɣ'), row('ف', 'fāʾ', 'f', 'f'),
      row('ق', 'qāf', 'q', 'q', { note: 'Cairene Egyptian & urban Levantine: glottal stop ʔ.' }), row('ك', 'kāf', 'k', 'k'),
      row('ل', 'lām', 'l', 'l'), row('م', 'mīm', 'm', 'm'), row('ن', 'nūn', 'n', 'n'), row('ه', 'hāʾ', 'h', 'h'),
      row('و', 'wāw', 'w / ū', 'w, uː', { nonJoin: true }), row('ي', 'yāʾ', 'y / ī', 'j, iː'),
    ],
    extras: [row('ء', 'hamza', 'ʾ', 'ʔ'), row('ة', 'tāʾ marbūṭa', '-a / -at', 'a, at'), row('ى', 'alif maqṣūra', 'ā', 'aː'),
      row('َ', 'fatḥa', 'a', 'a'), row('ِ', 'kasra', 'i', 'i'), row('ُ', 'ḍamma', 'u', 'u'), row('ْ', 'sukūn', '(no vowel)', ''), row('ّ', 'shadda', '(doubling)', 'ː')],
  },
  coptic: {
    id: 'coptic', name: 'Coptic alphabet', dir: 'ltr',
    intro: 'Greek-derived alphabet plus letters borrowed from Demotic for Egyptian sounds. Bohairic has 7 Demotic letters (incl. ϧ); Sahidic uses 6. Values below are Greco-Bohairic (the reformed pronunciation taught in most Coptic churches today); reconstructed values differ — see the Pronunciation Lab.',
    letters: [
      row('Ⲁⲁ', 'alpha', 'a', 'a'), row('Ⲃⲃ', 'vida', 'b / v', 'v ~ b', { note: 'Reconstructed early value nearer [b]/[β].' }), row('Ⲅⲅ', 'gamma', 'g', 'ɡ'),
      row('Ⲇⲇ', 'dalda', 'd', 'd'), row('Ⲉⲉ', 'ei', 'e', 'e'), row('Ⲋⲋ', 'sou', '(numeral 6)', '—'), row('Ⲍⲍ', 'zita', 'z', 'z'),
      row('Ⲏⲏ', 'ita', 'ē', 'iː', { note: 'Greco-Bohairic [iː]; reconstructed [eː].' }), row('Ⲑⲑ', 'thita', 'th', 'θ', { note: 'Bohairic: aspirated tʰ in reconstruction.' }),
      row('Ⲓⲓ', 'iauda', 'i', 'i'), row('Ⲕⲕ', 'kappa', 'k', 'k'), row('Ⲗⲗ', 'laula', 'l', 'l'), row('Ⲙⲙ', 'mi', 'm', 'm'),
      row('Ⲛⲛ', 'ni', 'n', 'n'), row('Ⲝⲝ', 'exi', 'ks', 'ks'), row('Ⲟⲟ', 'o', 'o', 'o'), row('Ⲡⲡ', 'pi', 'p', 'p'),
      row('Ⲣⲣ', 'ro', 'r', 'r'), row('Ⲥⲥ', 'sima', 's', 's'), row('Ⲧⲧ', 'tav', 't', 't'), row('Ⲩⲩ', 'epsilon', 'u / y', 'i, u, v'),
      row('Ⲫⲫ', 'phi', 'ph', 'f', { note: 'Bohairic: aspirated pʰ in reconstruction.' }), row('Ⲭⲭ', 'khi', 'kh', 'x ~ k', { note: 'Bohairic: aspirated kʰ in reconstruction.' }),
      row('Ⲯⲯ', 'epsi', 'ps', 'ps'), row('Ⲱⲱ', 'ō', 'ō', 'oː'),
      row('Ϣϣ', 'shai', 'sh', 'ʃ', { demotic: true }), row('Ϥϥ', 'fai', 'f', 'f', { demotic: true }),
      row('Ϧϧ', 'khai', 'kh', 'x', { demotic: true, note: 'Bohairic (and Akhmimic ⳉ); Sahidic writes ϩ.' }), row('Ϩϩ', 'hori', 'h', 'h', { demotic: true }),
      row('Ϫϫ', 'janja', 'j', 'dʒ', { demotic: true, note: 'Greco-Bohairic [dʒ]; reconstructed as a palatal stop.' }),
      row('Ϭϭ', 'chima', 'ch', 'tʃ', { demotic: true, note: 'Greco-Bohairic [tʃ]; reconstructions differ by dialect.' }),
      row('Ϯϯ', 'ti', 'ti', 'ti', { demotic: true }),
    ],
    extras: [row('ⲁ̀', 'jinkim (Bohairic)', 'syllable mark', ''), row('ⲛ̄', 'supralinear stroke (Sahidic)', 'syllabic consonant', '')],
  },
  syriac: {
    id: 'syriac', name: 'Syriac alphabet', dir: 'rtl', cursive: true,
    intro: '22 letters, right-to-left, cursive. Three main styles: ʾEsṭrangēlā (classical), Serṭā (West Syriac) and Madnḥāyā (East Syriac). Fonts here display the system default style.',
    letters: [
      row('ܐ', 'ʾālap', 'ʾ', 'ʔ', { nonJoin: true }), row('ܒ', 'bēt', 'b / v', 'b, v'), row('ܓ', 'gāmal', 'g / gh', 'ɡ, ɣ'),
      row('ܕ', 'dālat', 'd / dh', 'd, ð', { nonJoin: true }), row('ܗ', 'hē', 'h', 'h', { nonJoin: true }), row('ܘ', 'waw', 'w', 'w', { nonJoin: true }),
      row('ܙ', 'zayn', 'z', 'z', { nonJoin: true }), row('ܚ', 'ḥēt', 'ḥ', 'ħ'), row('ܛ', 'ṭēt', 'ṭ', 'tˤ'), row('ܝ', 'yōd', 'y', 'j'),
      row('ܟ', 'kāp', 'k / kh', 'k, x'), row('ܠ', 'lāmad', 'l', 'l'), row('ܡ', 'mīm', 'm', 'm'), row('ܢ', 'nūn', 'n', 'n'),
      row('ܣ', 'semkat', 's', 's'), row('ܥ', 'ʿē', 'ʿ', 'ʕ'), row('ܦ', 'pē', 'p / f', 'p, f'), row('ܨ', 'ṣādē', 'ṣ', 'sˤ', { nonJoin: true }),
      row('ܩ', 'qōp', 'q', 'q'), row('ܪ', 'rēš', 'r', 'r', { nonJoin: true }), row('ܫ', 'šīn', 'š', 'ʃ'), row('ܬ', 'taw', 't / th', 't, θ', { nonJoin: true }),
    ],
    extras: [],
  },
  greek: {
    id: 'greek', name: 'Greek alphabet', dir: 'ltr',
    intro: '24 letters. Values shown are the conventional Erasmian-style reading used for Ancient/Koine Greek in most textbooks; Modern Greek values differ (β = v, η/ι/υ = i, etc.).',
    letters: [
      row('Αα', 'alpha', 'a', 'a'), row('Ββ', 'beta', 'b', 'b'), row('Γγ', 'gamma', 'g', 'ɡ'), row('Δδ', 'delta', 'd', 'd'),
      row('Εε', 'epsilon', 'e', 'e'), row('Ζζ', 'zeta', 'z (zd)', 'zd'), row('Ηη', 'eta', 'ē', 'ɛː'), row('Θθ', 'theta', 'th', 'tʰ'),
      row('Ιι', 'iota', 'i', 'i'), row('Κκ', 'kappa', 'k', 'k'), row('Λλ', 'lambda', 'l', 'l'), row('Μμ', 'mu', 'm', 'm'),
      row('Νν', 'nu', 'n', 'n'), row('Ξξ', 'xi', 'x', 'ks'), row('Οο', 'omicron', 'o', 'o'), row('Ππ', 'pi', 'p', 'p'),
      row('Ρρ', 'rho', 'r', 'r'), row('Σσς', 'sigma', 's', 's', { note: 'ς is used word-finally.' }), row('Ττ', 'tau', 't', 't'),
      row('Υυ', 'upsilon', 'y / u', 'y'), row('Φφ', 'phi', 'ph', 'pʰ'), row('Χχ', 'chi', 'ch', 'kʰ'), row('Ψψ', 'psi', 'ps', 'ps'), row('Ωω', 'omega', 'ō', 'ɔː'),
    ],
    extras: [],
  },
  hebrew: {
    id: 'hebrew', name: 'Hebrew alphabet', dir: 'rtl',
    intro: '22 consonant letters, right-to-left, five with final forms. Vowels are written with niqqud points in biblical and learner texts.',
    letters: [
      row('א', 'alef', 'ʾ', 'ʔ'), row('ב', 'bet', 'b / v', 'b, v'), row('ג', 'gimel', 'g', 'ɡ'), row('ד', 'dalet', 'd', 'd'),
      row('ה', 'he', 'h', 'h'), row('ו', 'vav', 'w / v', 'w, v'), row('ז', 'zayin', 'z', 'z'), row('ח', 'ḥet', 'ḥ', 'ħ, χ'),
      row('ט', 'ṭet', 'ṭ', 'tˤ, t'), row('י', 'yod', 'y', 'j'), row('כ', 'kaf', 'k / kh', 'k, χ', { final: 'ך' }), row('ל', 'lamed', 'l', 'l'),
      row('מ', 'mem', 'm', 'm', { final: 'ם' }), row('נ', 'nun', 'n', 'n', { final: 'ן' }), row('ס', 'samekh', 's', 's'),
      row('ע', 'ʿayin', 'ʿ', 'ʕ, ʔ'), row('פ', 'pe', 'p / f', 'p, f', { final: 'ף' }), row('צ', 'tsadi', 'ṣ / ts', 'sˤ, ts', { final: 'ץ' }),
      row('ק', 'qof', 'q', 'q, k'), row('ר', 'resh', 'r', 'r, ʁ'), row('ש', 'shin / sin', 'š / ś', 'ʃ, s'), row('ת', 'tav', 't', 't'),
    ],
    extras: [],
  },
  cyrillic: {
    id: 'cyrillic', name: 'Cyrillic (Russian)', dir: 'ltr',
    intro: '33 letters in the Russian alphabet. Several look like Latin letters but sound different (В = v, Н = n, Р = r, С = s, У = u, Х = kh).',
    letters: 'А а a a|Б б b b|В в v v|Г г g ɡ|Д д d d|Е е ye je|Ё ё yo jo|Ж ж zh ʐ|З з z z|И и i i|Й й y j|К к k k|Л л l l|М м m m|Н н n n|О о o o|П п p p|Р р r r|С с s s|Т т t t|У у u u|Ф ф f f|Х х kh x|Ц ц ts ts|Ч ч ch tɕ|Ш ш sh ʂ|Щ щ shch ɕː|Ъ ъ (hard_sign) —|Ы ы y ɨ|Ь ь (soft_sign) ʲ|Э э e e|Ю ю yu ju|Я я ya ja'
      .split('|').map(s => { const [U, l, t, ipa] = s.split(' '); return row(U + l, U, t.replace('_', ' '), ipa); }),
    extras: [],
  },
  hangul: {
    id: 'hangul', name: 'Hangul', dir: 'ltr',
    intro: 'A featural alphabet created in the 15th century. Letters (jamo) are grouped into syllable blocks: 한 = ㅎ + ㅏ + ㄴ.',
    letters: 'ㄱ g/k|ㄴ n|ㄷ d/t|ㄹ r/l|ㅁ m|ㅂ b/p|ㅅ s|ㅇ (silent)/ng|ㅈ j|ㅊ ch|ㅋ k|ㅌ t|ㅍ p|ㅎ h|ㅏ a|ㅑ ya|ㅓ eo|ㅕ yeo|ㅗ o|ㅛ yo|ㅜ u|ㅠ yu|ㅡ eu|ㅣ i'
      .split('|').map(s => { const [g, t] = s.split(' '); return row(g, t, t, ''); }),
    extras: [],
  },
  japanese: {
    id: 'japanese', name: 'Hiragana and katakana', dir: 'ltr',
    intro: 'Japanese mixes kanji, hiragana and katakana. This module covers hiragana and then katakana, the script of loanwords, with the marks that change a sound (か ka, が ga). Romanisation is Hepburn. Kanji are met in the words.',
    letters: 'あ a|い i|う u|え e|お o|か ka|き ki|く ku|け ke|こ ko|さ sa|し shi|す su|せ se|そ so|た ta|ち chi|つ tsu|て te|と to|な na|に ni|ぬ nu|ね ne|の no|は ha|ひ hi|ふ fu|へ he|ほ ho|ま ma|み mi|む mu|め me|も mo|や ya|ゆ yu|よ yo|ら ra|り ri|る ru|れ re|ろ ro|わ wa|を wo|ん n'
      .split('|').map(s => { const [g, t] = s.split(' '); return row(g, t, t, ''); }),
    extras: [],
  },
  devanagari: {
    id: 'devanagari', name: 'Devanagari', dir: 'ltr',
    intro: 'An abugida: each consonant carries an inherent vowel “a”, changed with vowel signs. Used for Hindi, Marathi, Nepali and Sanskrit. IAST transliteration.',
    letters: 'अ a|आ ā|इ i|ई ī|उ u|ऊ ū|ऋ ṛ|ए e|ऐ ai|ओ o|औ au|क ka|ख kha|ग ga|घ gha|ङ ṅa|च ca|छ cha|ज ja|झ jha|ञ ña|ट ṭa|ठ ṭha|ड ḍa|ढ ḍha|ण ṇa|त ta|थ tha|द da|ध dha|न na|प pa|फ pha|ब ba|भ bha|म ma|य ya|र ra|ल la|व va|श śa|ष ṣa|स sa|ह ha'
      .split('|').map(s => { const [g, t] = s.split(' '); return row(g, t, t, ''); }),
    signs: 'ा ि ी ु ू ृ े ै ो ौ ं ः ँ ्'.split(' '),
    extras: [],
  },
  georgian: {
    id: 'georgian', name: 'Georgian alphabet (Mkhedruli)', dir: 'ltr',
    intro: '33 letters, no capitals, written as pronounced. Ejectives are marked with an apostrophe: კ k’, პ p’, ტ t’, წ ts’, ჭ ch’, ყ q’.',
    letters: abc('ა a|ბ b|გ g|დ d|ე e|ვ v|ზ z|თ t|ი i|კ k\'|ლ l|მ m|ნ n|ო o|პ p\'|ჟ zh|რ r|ს s|ტ t\'|უ u|ფ p|ქ k|ღ gh|ყ q\'|შ sh|ჩ ch|ც ts|ძ dz|წ ts\'|ჭ ch\'|ხ kh|ჯ j|ჰ h'),
    signs: ''.split(' ').filter(Boolean),
    extras: [],
  },
  armenian: {
    id: 'armenian', name: 'Armenian alphabet', dir: 'ltr',
    intro: '38 letters (Mesrop Mashtots, 405 AD), shown as capital + small letter. Values are Eastern Armenian; Western Armenian swaps several voiced and voiceless stops. ու = u, և = yev.',
    letters: abc('Աա a|Բբ b|Գգ g|Դդ d|Եե e / ye|Զզ z|Էէ e|Ըը ə|Թթ tʰ|Ժժ zh|Իի i|Լլ l|Խխ kh|Ծծ ts|Կկ k|Հհ h|Ձձ dz|Ղղ gh|Ճճ ch|Մմ m|Յյ y|Նն n|Շշ sh|Ոո o / vo|Չչ chʰ|Պպ p|Ջջ j|Ռռ ṙ|Սս s|Վվ v|Տտ t|Րր r|Ցց tsʰ|Ււ w|Փփ pʰ|Քք kʰ|Օօ o|Ֆֆ f'),
    signs: ''.split(' ').filter(Boolean),
    extras: [],
  },
  thai: {
    id: 'thai', name: 'Thai script', dir: 'ltr',
    intro: '44 consonants in three tone classes (mid, high, low); vowels are signs written before, after, above or below the consonant, and four tone marks sit above it. ฃ and ฅ are obsolete. Values are initial sounds.',
    letters: abc('ก k|ข kh|ฃ kh|ค kh|ฅ kh|ฆ kh|ง ng|จ ch|ฉ ch|ช ch|ซ s|ฌ ch|ญ y|ฎ d|ฏ t|ฐ th|ฑ th|ฒ th|ณ n|ด d|ต t|ถ th|ท th|ธ th|น n|บ b|ป p|ผ ph|ฝ f|พ ph|ฟ f|ภ ph|ม m|ย y|ร r|ล l|ว w|ศ s|ษ s|ส s|ห h|ฬ l|อ ʔ / o|ฮ h'),
    signs: 'ะ ั า ำ ิ ี ึ ื ุ ู เ แ โ ใ ไ ็ ่ ้ ๊ ๋ ์ ๆ'.split(' ').filter(Boolean),
    extras: [],
  },
  bengali: {
    id: 'bengali', name: 'Bengali–Assamese script', dir: 'ltr',
    intro: 'An abugida: each consonant carries an inherent vowel (ô in Bengali), changed with vowel signs; ্ removes it and joins consonants into conjuncts.',
    letters: abc('অ ô|আ a|ই i|ঈ ī|উ u|ঊ ū|ঋ ri|এ e|ঐ oi|ও o|ঔ ou|ক kô|খ khô|গ gô|ঘ ghô|ঙ ṅô|চ cô|ছ chô|জ jô|ঝ jhô|ঞ ñô|ট ṭô|ঠ ṭhô|ড ḍô|ঢ ḍhô|ণ ṇô|ত tô|থ thô|দ dô|ধ dhô|ন nô|প pô|ফ phô|ব bô|ভ bhô|ম mô|য jô|র rô|ল lô|শ śô|ষ ṣô|স sô|হ hô|ড় ṛô|ঢ় ṛhô|য় yô|ৎ t'),
    signs: 'া ি ী ু ূ ৃ ে ৈ ো ৌ ্ ং ঃ ঁ'.split(' ').filter(Boolean),
    extras: [],
  },
  gurmukhi: {
    id: 'gurmukhi', name: 'Gurmukhi', dir: 'ltr',
    intro: 'The script of Punjabi in India: 35 traditional letters starting with the vowel bearers ੳ ਅ ੲ. Tone in Punjabi is often written with ਘ ਝ ਢ ਧ ਭ and ਹ.',
    letters: abc('ੳ u-bearer|ਅ a|ੲ i-bearer|ਸ sa|ਹ ha|ਕ ka|ਖ kha|ਗ ga|ਘ gha|ਙ ṅa|ਚ ca|ਛ cha|ਜ ja|ਝ jha|ਞ ña|ਟ ṭa|ਠ ṭha|ਡ ḍa|ਢ ḍha|ਣ ṇa|ਤ ta|ਥ tha|ਦ da|ਧ dha|ਨ na|ਪ pa|ਫ pha|ਬ ba|ਭ bha|ਮ ma|ਯ ya|ਰ ra|ਲ la|ਵ va|ੜ ṛa|ਆ ā|ਇ i|ਈ ī|ਉ u|ਊ ū|ਏ e|ਐ ai|ਓ o|ਔ au'),
    signs: 'ਾ ਿ ੀ ੁ ੂ ੇ ੈ ੋ ੌ ੰ ਂ ੱ ਼ ੍'.split(' ').filter(Boolean),
    extras: [],
  },
  gujarati: {
    id: 'gujarati', name: 'Gujarati script', dir: 'ltr',
    intro: 'An abugida related to Devanagari but without the top line. Each consonant carries an inherent “a”, changed with vowel signs.',
    letters: abc('અ a|આ ā|ઇ i|ઈ ī|ઉ u|ઊ ū|ઋ r̥|એ e|ઐ ai|ઓ o|ઔ au|ક ka|ખ kha|ગ ga|ઘ gha|ઙ ṅa|ચ ca|છ cha|જ ja|ઝ jha|ઞ ña|ટ ṭa|ઠ ṭha|ડ ḍa|ઢ ḍha|ણ ṇa|ત ta|થ tha|દ da|ધ dha|ન na|પ pa|ફ pha|બ ba|ભ bha|મ ma|ય ya|ર ra|લ la|વ va|શ śa|ષ ṣa|સ sa|હ ha|ળ ḷa'),
    signs: 'ા િ ી ુ ૂ ૃ ે ૈ ો ૌ ં ઃ ઁ ્'.split(' ').filter(Boolean),
    extras: [],
  },
  tamil: {
    id: 'tamil', name: 'Tamil script', dir: 'ltr',
    intro: '12 vowels, 18 consonants and the āytam ஃ, plus Grantha letters (ஜ ஷ ஸ ஹ) for loanwords. ் (puḷḷi) removes the inherent vowel.',
    letters: abc('அ a|ஆ ā|இ i|ஈ ī|உ u|ஊ ū|எ e|ஏ ē|ஐ ai|ஒ o|ஓ ō|ஔ au|ஃ ḵ|க ka|ங ṅa|ச ca|ஞ ña|ட ṭa|ண ṇa|த ta|ந na|ப pa|ம ma|ய ya|ர ra|ல la|வ va|ழ ḻa|ள ḷa|ற ṟa|ன ṉa|ஜ ja|ஷ ṣa|ஸ sa|ஹ ha'),
    signs: 'ா ி ீ ு ூ ெ ே ை ொ ோ ௌ ்'.split(' ').filter(Boolean),
    extras: [],
  },
  telugu: {
    id: 'telugu', name: 'Telugu script', dir: 'ltr',
    intro: 'A rounded abugida. Each consonant carries an inherent “a”; vowel signs change it and ్ removes it.',
    letters: abc('అ a|ఆ ā|ఇ i|ఈ ī|ఉ u|ఊ ū|ఋ r̥|ఎ e|ఏ ē|ఐ ai|ఒ o|ఓ ō|ఔ au|క ka|ఖ kha|గ ga|ఘ gha|ఙ ṅa|చ ca|ఛ cha|జ ja|ఝ jha|ఞ ña|ట ṭa|ఠ ṭha|డ ḍa|ఢ ḍha|ణ ṇa|త ta|థ tha|ద da|ధ dha|న na|ప pa|ఫ pha|బ ba|భ bha|మ ma|య ya|ర ra|ల la|వ va|శ śa|ష ṣa|స sa|హ ha|ళ ḷa|ఱ ṟa'),
    signs: 'ా ి ీ ు ూ ృ ె ే ై ొ ో ౌ ం ః ్'.split(' ').filter(Boolean),
    extras: [],
  },
  kannada: {
    id: 'kannada', name: 'Kannada script', dir: 'ltr',
    intro: 'Closely related to Telugu script. Each consonant carries an inherent “a”; vowel signs change it and ್ removes it.',
    letters: abc('ಅ a|ಆ ā|ಇ i|ಈ ī|ಉ u|ಊ ū|ಋ r̥|ಎ e|ಏ ē|ಐ ai|ಒ o|ಓ ō|ಔ au|ಕ ka|ಖ kha|ಗ ga|ಘ gha|ಙ ṅa|ಚ ca|ಛ cha|ಜ ja|ಝ jha|ಞ ña|ಟ ṭa|ಠ ṭha|ಡ ḍa|ಢ ḍha|ಣ ṇa|ತ ta|ಥ tha|ದ da|ಧ dha|ನ na|ಪ pa|ಫ pha|ಬ ba|ಭ bha|ಮ ma|ಯ ya|ರ ra|ಲ la|ವ va|ಶ śa|ಷ ṣa|ಸ sa|ಹ ha|ಳ ḷa'),
    signs: 'ಾ ಿ ೀ ು ೂ ೃ ೆ ೇ ೈ ೊ ೋ ೌ ಂ ಃ ್'.split(' ').filter(Boolean),
    extras: [],
  },
  malayalam: {
    id: 'malayalam', name: 'Malayalam script', dir: 'ltr',
    intro: 'An abugida with many conjuncts. ് (candrakkala) removes the inherent vowel; chillu letters (ൻ ർ ൽ ൾ ൺ) are consonants with no vowel.',
    letters: abc('അ a|ആ ā|ഇ i|ഈ ī|ഉ u|ഊ ū|ഋ r̥|എ e|ഏ ē|ഐ ai|ഒ o|ഓ ō|ഔ au|ക ka|ഖ kha|ഗ ga|ഘ gha|ങ ṅa|ച ca|ഛ cha|ജ ja|ഝ jha|ഞ ña|ട ṭa|ഠ ṭha|ഡ ḍa|ഢ ḍha|ണ ṇa|ത ta|ഥ tha|ദ da|ധ dha|ന na|പ pa|ഫ pha|ബ ba|ഭ bha|മ ma|യ ya|ര ra|ല la|വ va|ശ śa|ഷ ṣa|സ sa|ഹ ha|ള ḷa|ഴ ḻa|റ ṟa'),
    signs: 'ാ ി ീ ു ൂ ൃ െ േ ൈ ൊ ോ ൌ ം ഃ ് ൻ ർ ൽ ൾ ൺ'.split(' ').filter(Boolean),
    extras: [],
  },
  sinhala: {
    id: 'sinhala', name: 'Sinhala script', dir: 'ltr',
    intro: 'A rounded abugida. The core letters write native words; aspirated letters (ඛ ඝ ඡ ඨ ඪ ථ ධ ඵ භ ශ ෂ) appear mainly in Sanskrit and Pali loans. ් (hal kirīma) removes the vowel.',
    letters: abc('අ a|ආ ā|ඇ æ|ඈ ǣ|ඉ i|ඊ ī|උ u|ඌ ū|එ e|ඒ ē|ඔ o|ඕ ō|ක ka|ග ga|ඟ ňga|ච ca|ජ ja|ට ṭa|ඩ ḍa|ණ ṇa|ත ta|ද da|න na|ප pa|බ ba|ම ma|ය ya|ර ra|ල la|ව va|ස sa|හ ha|ළ ḷa|ෆ fa|ඛ kha|ඝ gha|ඡ cha|ඨ ṭha|ඪ ḍha|ථ tha|ධ dha|ඵ pha|භ bha|ශ śa|ෂ ṣa'),
    signs: 'ා ැ ෑ ි ී ු ූ ෙ ේ ෛ ො ෝ ෞ ං ඃ ්'.split(' ').filter(Boolean),
    extras: [],
  },
  khmer: {
    id: 'khmer', name: 'Khmer script', dir: 'ltr',
    intro: '33 consonants in two series: first-series letters carry an inherent “a”, second-series letters an inherent “o”, and the series changes how every following vowel sign is read.',
    letters: abc('ក ka|ខ kha|គ ko|ឃ kho|ង ngo|ច ca|ឆ cha|ជ co|ឈ cho|ញ nho|ដ da|ឋ tha|ឌ do|ឍ tho|ណ na|ត ta|ថ tha|ទ to|ធ tho|ន no|ប ba|ផ pha|ព po|ភ pho|ម mo|យ yo|រ ro|ល lo|វ vo|ស sa|ហ ha|ឡ la|អ ʔa'),
    signs: 'ា ិ ី ឹ ឺ ុ ូ ួ ើ ឿ ៀ េ ែ ៃ ោ ៅ ំ ះ ់ ៉ ៊ ្'.split(' ').filter(Boolean),
    extras: [],
  },
  myanmar: {
    id: 'myanmar', name: 'Myanmar (Burmese) script', dir: 'ltr',
    intro: '33 consonants with an inherent “a”; vowels and tones are written with signs around the consonant, and medials (ျ ြ ွ ှ) add y, r, w or breathiness.',
    letters: abc('က ka|ခ kha|ဂ ga|ဃ gha|င nga|စ sa|ဆ hsa|ဇ za|ဈ zha|ည nya|ဋ ta|ဌ hta|ဍ da|ဎ dha|ဏ na|တ ta|ထ hta|ဒ da|ဓ dha|န na|ပ pa|ဖ hpa|ဗ ba|ဘ ba|မ ma|ယ ya|ရ ya / ra|လ la|ဝ wa|သ tha|ဟ ha|ဠ la|အ a'),
    signs: 'ာ ါ ိ ီ ု ူ ေ ဲ ံ ့ း ် ျ ြ ွ ှ'.split(' ').filter(Boolean),
    extras: [],
  },
  ethiopic: {
    id: 'ethiopic', name: 'Ethiopic (Ge’ez) syllabary', dir: 'ltr',
    intro: 'Each sign is a consonant plus vowel. This module covers the 33 base (first-order) signs and the seven orders of ለ: lä, lu, li, la, le, lə, lo; every consonant changes shape the same way.',
    letters: abc('ሀ hä|ለ lä|ሐ ḥä|መ mä|ሠ śä|ረ rä|ሰ sä|ሸ šä|ቀ qä|በ bä|ተ tä|ቸ čä|ኀ ḫä|ነ nä|ኘ ñä|አ ʾä|ከ kä|ኸ xä|ወ wä|ዐ ʿä|ዘ zä|ዠ žä|የ yä|ደ dä|ጀ ǧä|ገ gä|ጠ ṭä|ጨ č̣ä|ጰ p̣ä|ጸ ṣä|ፀ ṣ́ä|ፈ fä|ፐ pä|ሉ lu|ሊ li|ላ la|ሌ le|ል lə|ሎ lo'),
    signs: ''.split(' ').filter(Boolean),
    extras: [],
  },
  odia: {
    id: 'odia', name: 'Odia script', dir: 'ltr',
    intro: 'A rounded abugida with a curved top stroke. Each consonant carries an inherent “a” (pronounced close to “ɔ”); vowel signs change it and ୍ removes it. ଯ is read “ja”, ୟ “ya”.',
    letters: abc('ଅ a|ଆ ā|ଇ i|ଈ ī|ଉ u|ଊ ū|ଋ r̥|ଏ e|ଐ ai|ଓ o|ଔ au|କ ka|ଖ kha|ଗ ga|ଘ gha|ଙ ṅa|ଚ ca|ଛ cha|ଜ ja|ଝ jha|ଞ ña|ଟ ṭa|ଠ ṭha|ଡ ḍa|ଢ ḍha|ଣ ṇa|ତ ta|ଥ tha|ଦ da|ଧ dha|ନ na|ପ pa|ଫ pha|ବ ba|ଭ bha|ମ ma|ଯ ja|ୟ ya|ର ra|ଲ la|ଳ ḷa|ୱ wa|ଶ śa|ଷ ṣa|ସ sa|ହ ha'),
    signs: 'ା ି ୀ ୁ ୂ ୃ େ ୈ ୋ ୌ ଂ ଃ ଁ ୍'.split(' ').filter(Boolean),
    extras: [],
  },
  assamese: {
    id: 'assamese', name: 'Assamese script', dir: 'ltr',
    intro: 'The Bengali–Assamese script with two Assamese letters: ৰ (r) and ৱ (w). Values show Assamese pronunciation: চ/ছ = s, জ/ঝ/য = z, শ/ষ/স = x (as in Scottish loch).',
    letters: abc('অ o|আ a|ই i|ঈ i|উ u|ঊ u|ঋ ri|এ e|ঐ oi|ও ü|ঔ ou|ক ko|খ kho|গ go|ঘ gho|ঙ ngo|চ so|ছ so|জ zo|ঝ zo|ঞ nyo|ট to|ঠ tho|ড do|ঢ dho|ণ no|ত to|থ tho|দ do|ধ dho|ন no|প po|ফ pho|ব bo|ভ bho|ম mo|য zo|ৰ ro|ল lo|ৱ wo|শ xo|ষ xo|স xo|হ ho|ড় ro|ঢ় rho|য় yo|ৎ t'),
    signs: 'া ি ী ু ূ ৃ ে ৈ ো ৌ ্ ং ঃ ঁ'.split(' ').filter(Boolean),
    extras: [],
  },
  tifinagh: {
    id: 'tifinagh', name: 'Tifinagh (IRCAM)', dir: 'ltr',
    intro: 'Neo-Tifinagh as standardised by IRCAM in Morocco for Standard Moroccan Tamazight: 33 letters written left to right, one letter for each sound, with no capital letters. The small mark ⵯ after ⴳ or ⴽ marks a rounded (labialised) consonant. Values follow the IRCAM Latin transcription.',
    letters: abc('ⴰ a|ⴱ b|ⴳ g|ⴳⵯ gʷ|ⴷ d|ⴹ ḍ|ⴻ e|ⴼ f|ⴽ k|ⴽⵯ kʷ|ⵀ h|ⵃ ḥ|ⵄ ɛ|ⵅ x|ⵇ q|ⵉ i|ⵊ j|ⵍ l|ⵎ m|ⵏ n|ⵓ u|ⵔ r|ⵕ ṛ|ⵖ ɣ|ⵙ s|ⵚ ṣ|ⵛ c (š)|ⵜ t|ⵟ ṭ|ⵡ w|ⵢ y|ⵣ z|ⵥ ẓ'),
    signs: ['ⵯ'],
    extras: [],
  },
  lao: {
    id: 'lao', name: 'Lao script', dir: 'ltr',
    intro: '27 consonants in three tone classes (high, mid, low), close cousins of the Thai letters. Vowels are signs written around the consonant, and tone marks sit above it. Values are initial sounds.',
    letters: abc('ກ k|ຂ kh|ຄ kh|ງ ng|ຈ ch|ສ s|ຊ x|ຍ ny|ດ d|ຕ t|ຖ th|ທ th|ນ n|ບ b|ປ p|ຜ ph|ຝ f|ພ ph|ຟ f|ມ m|ຢ y|ຣ r|ລ l|ວ v|ຫ h|ອ ʔ / o|ຮ h'),
    signs: 'ະ ັ າ ຳ ິ ີ ຶ ື ຸ ູ ົ ຼ ຽ ເ ແ ໂ ໃ ໄ ່ ້ ໊ ໋ ໍ'.split(' ').filter(Boolean),
    extras: [],
  },
  latin: { id: 'latin', name: 'Latin alphabet', dir: 'ltr', intro: 'Latin-script languages: the script module focuses on language-specific letters and diacritics.', letters: [], extras: [] },
};

/** Lowercase/base glyph for drills (Coptic & Greek pairs → lowercase). */
// Letters that never join to the one after them (Arabic script)
const NON_JOINING = new Set('اآأإٱدذرزوؤةىءڈڑژڕۆەډړږڌڏڊڍڙۋۇے');
const rows = (text, extra) => text.split('\n').map(line => {
  const [g, n, t, ipa = '', note = ''] = line.split('|');
  return row(g, n || t, t, ipa, { ...(note && { note }), ...(NON_JOINING.has(g) && { nonJoin: true }), ...([...g].length > 1 && !/^(\p{Lu}\p{Ll})$/u.test(g) && { combo: true }), ...extra });
});
const built = new Map();
/**
 * The writing-system module of one course: the language's own alphabet when it differs from the script's basic table, then
 * vowel signs, final forms and the like. Each letter carries `k`, the key its review card is stored under: a letter of the
 * basic table keeps its old position there, so cards made before 7 December 2026 still belong to the same letter.
 */
export function scriptOf(course) {
  const base = SCRIPTS[course?.script];
  if (!base?.letters.length) return base;
  const key = `${course.script}:${course.id}`;
  if (!built.has(key)) {
    const own = base.id === 'arabic' || base.id === 'cyrillic' || base.id === 'hebrew' ? ALPHABETS[course.id] : null;
    const at = new Map(base.letters.map((l, i) => [l.g, i]));
    const more = [own ? '' : MORE[base.id], MORE_FOR[course.id]].filter(Boolean).flatMap(t => rows(t));
    const seen = new Set(), letters = [];
    for (const l of [...(own ? rows(own.letters) : base.letters), ...more]) {
      if (seen.has(l.g)) continue;
      seen.add(l.g); letters.push({ ...l, k: at.has(l.g) ? at.get(l.g) : l.g });
    }
    built.set(key, { ...base, ...(own && { name: own.name, intro: own.intro }), letters });
  }
  return built.get(key);
}
/** Where the review card of a letter is stored, and back from a stored reference to the letter's place (-1: no longer taught). */
export const letterRef = (course, i) => `${course.script}:${scriptOf(course).letters[i].k}`;
export const letterIndex = (course, ref) => { const k = ref.slice(ref.indexOf(':') + 1); return (scriptOf(course)?.letters || []).findIndex(l => String(l.k) === k); };

export function drillGlyph(letter) {
  const chars = [...letter.g];
  // Only true case pairs (Αα, Ⲁⲁ, Աա) are split; a base letter with a combining mark (য়, ড়) stays whole.
  return chars.length === 2 && chars[0] !== chars[1] && chars[0].toLowerCase() === chars[1] ? chars[1] : letter.g;
}
