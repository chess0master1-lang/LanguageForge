// Writing-system modules. Contextual forms (Arabic, Syriac) are produced by the browser's
// shaping engine using ZERO WIDTH JOINER, so they are always typographically genuine.
// Values: g = glyph (upper/lower or base), n = name, t = transliteration, ipa = approx. IPA.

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

export const SCRIPTS = {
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
    id: 'japanese', name: 'Hiragana', dir: 'ltr',
    intro: 'Japanese mixes kanji, hiragana and katakana. This module covers the 46 basic hiragana (Hepburn romanisation). Katakana and kanji modules require stroke data (e.g. KanjiVG, CC BY-SA 3.0) — not yet integrated.',
    letters: 'あ a|い i|う u|え e|お o|か ka|き ki|く ku|け ke|こ ko|さ sa|し shi|す su|せ se|そ so|た ta|ち chi|つ tsu|て te|と to|な na|に ni|ぬ nu|ね ne|の no|は ha|ひ hi|ふ fu|へ he|ほ ho|ま ma|み mi|む mu|め me|も mo|や ya|ゆ yu|よ yo|ら ra|り ri|る ru|れ re|ろ ro|わ wa|を wo|ん n'
      .split('|').map(s => { const [g, t] = s.split(' '); return row(g, t, t, ''); }),
    extras: [],
  },
  devanagari: {
    id: 'devanagari', name: 'Devanagari', dir: 'ltr',
    intro: 'An abugida: each consonant carries an inherent vowel “a”, changed with vowel signs. Used for Hindi, Marathi, Nepali and Sanskrit. IAST transliteration.',
    letters: 'अ a|आ ā|इ i|ई ī|उ u|ऊ ū|ऋ ṛ|ए e|ऐ ai|ओ o|औ au|क ka|ख kha|ग ga|घ gha|ङ ṅa|च ca|छ cha|ज ja|झ jha|ञ ña|ट ṭa|ठ ṭha|ड ḍa|ढ ḍha|ण ṇa|त ta|थ tha|द da|ध dha|न na|प pa|फ pha|ब ba|भ bha|म ma|य ya|र ra|ल la|व va|श śa|ष ṣa|स sa|ह ha'
      .split('|').map(s => { const [g, t] = s.split(' '); return row(g, t, t, ''); }),
    extras: [],
  },
  latin: { id: 'latin', name: 'Latin alphabet', dir: 'ltr', intro: 'Latin-script languages: the script module focuses on language-specific letters and diacritics.', letters: [], extras: [] },
};

/** Lowercase/base glyph for drills (Coptic & Greek pairs → lowercase). */
export function drillGlyph(letter) {
  const chars = [...letter.g];
  return chars.length >= 2 ? chars[1] : chars[0];
}
