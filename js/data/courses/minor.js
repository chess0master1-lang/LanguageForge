// Starter (Italian, Portuguese) and script-tier courses (Syriac, Greek, Hebrew, Russian, Japanese, Korean).
import { makeCourse, V } from './_make.js';

const scriptUnits = (title) => [
  { n: 1, level: 'A1', title: 'Writing system', goal: `Recognise and write every letter of the ${title}.`, can: ['Name each letter', 'Give its sound', 'Trace it from memory'] },
  { n: 2, level: 'A1', title: 'First words', goal: 'Read and recall a small set of high-value words.', can: ['Read the words aloud', 'Recall them from English'] },
];

export const it = makeCourse({
  id: 'it', catalogId: 'it', name: 'Italian', variety: 'Standard Italian', script: 'latin', dir: 'ltr', bcp47: 'it', tts: ['it-IT', 'it'], sr: 'it-IT', hue: 4, emblem: 'è',
  review: 'Starter content; awaiting native-speaker review.', sources: [{ title: 'Treccani — Vocabolario della lingua italiana (treccani.it)', use: 'Lexical reference' }],
  articles: ['il', 'lo', 'la', "l'", 'i', 'gli', 'le', 'un', 'uno', 'una'], persons: ['io', 'tu', 'lui / lei', 'noi', 'voi', 'loro'],
  units: [{ n: 1, level: 'A1', title: 'Essentials', goal: 'Greetings and courtesy.', can: ['Greet', 'Thank'] }, { n: 2, level: 'A1', title: 'Everyday words', goal: 'Food, family, places.', can: ['Name common things'] }],
  vocab: [
    V('ciao', 'hi; bye (informal)', 'interj', 'essentials', 1), V('buongiorno', 'good morning; hello', 'interj', 'essentials', 1), V('grazie', 'thank you', 'interj', 'essentials', 1),
    V('per favore', 'please', 'phrase', 'essentials', 1), V('prego', "you're welcome; please go ahead", 'interj', 'essentials', 1), V('scusi', 'excuse me (formal)', 'interj', 'essentials', 1),
    V('sì', 'yes', 'adv', 'essentials', 1), V('no', 'no', 'adv', 'essentials', 1), V('mi chiamo', 'my name is', 'phrase', 'essentials', 1),
    V('la famiglia', 'family', 'n', 'family', 2, { gen: 'f' }), V('la madre', 'mother', 'n', 'family', 2, { gen: 'f' }), V('il padre', 'father', 'n', 'family', 2, { gen: 'm' }),
    V('il fratello', 'brother', 'n', 'family', 2, { gen: 'm' }), V('la sorella', 'sister', 'n', 'family', 2, { gen: 'f' }), V("l'acqua", 'water', 'n', 'food', 2, { gen: 'f' }),
    V('il pane', 'bread', 'n', 'food', 2, { gen: 'm' }), V('il burro', 'butter', 'n', 'food', 2, { gen: 'm', note: 'False friend: Spanish burro = donkey.' }), V("l'aceto", 'vinegar', 'n', 'food', 2, { gen: 'm', note: 'Spanish aceite = oil.' }),
    V('la cena', 'dinner', 'n', 'food', 2, { gen: 'f' }), V('caldo', 'hot', 'adj', 'essentials', 2, { note: 'Spanish caldo = broth.' }), V('largo', 'wide', 'adj', 'essentials', 2, { note: 'Spanish largo = long.' }),
    V('guardare', 'to look at; to watch', 'v', 'essentials', 2, { note: 'Spanish guardar = to keep.' }), V('la casa', 'house; home', 'n', 'home', 2, { gen: 'f' }), V('la città', 'city', 'n', 'travel', 2, { gen: 'f' }),
    V('il topo', 'mouse', 'n', 'nature', 2, { gen: 'm', note: 'Spanish topo = mole.' }), V('salire', 'to go up; to climb', 'v', 'travel', 2, { note: 'Spanish salir = to go out.' }), V('uscire', 'to go out', 'v', 'travel', 2),
  ],
  grammar: [{ id: 'articles', u: 2, title: 'Definite articles', summary: 'il / lo / l’ / la (sg) · i / gli / le (pl).', body: ['**il** before most masculine nouns; **lo** before s+consonant, z, gn, ps, x, y; **l’** before vowels; **la** feminine.', 'Plurals: il → **i**, lo/l’ (m) → **gli**, la/l’ (f) → **le**.'], examples: [['il libro, lo studente, l’amico', 'the book, the student, the friend']], drills: [{ p: '___ studente', a: ['lo'] }, { p: '___ libro', a: ['il'] }, { p: '___ amici', a: ['gli'] }] }],
  dialogues: [], texts: [], sounds: [], scenarios: [],
});

export const pt = makeCourse({
  id: 'pt', catalogId: 'pt', name: 'Portuguese', variety: 'Brazilian Portuguese — European differences labelled', script: 'latin', dir: 'ltr', bcp47: 'pt', tts: ['pt-BR', 'pt-PT', 'pt'], sr: 'pt-BR', hue: 140, emblem: 'ã',
  review: 'Starter content; awaiting native-speaker review.', sources: [{ title: 'Academia Brasileira de Letras — VOLP', use: 'Spelling reference' }],
  articles: ['o', 'a', 'os', 'as', 'um', 'uma'], persons: ['eu', 'você / tu', 'ele / ela', 'nós', 'vocês', 'eles / elas'],
  units: [{ n: 1, level: 'A1', title: 'Essentials', goal: 'Greetings and courtesy.', can: ['Greet', 'Thank'] }, { n: 2, level: 'A1', title: 'Everyday words', goal: 'Food, family, places.', can: ['Name common things'] }],
  vocab: [
    V('olá', 'hello', 'interj', 'essentials', 1), V('oi', 'hi (Brazil)', 'interj', 'essentials', 1, { reg: 'informal' }), V('obrigado', 'thank you (said by a man)', 'interj', 'essentials', 1, { forms: ['obrigada'], note: 'A woman says obrigada.' }),
    V('por favor', 'please', 'phrase', 'essentials', 1), V('de nada', "you're welcome", 'phrase', 'essentials', 1), V('desculpa', 'sorry; excuse me', 'interj', 'essentials', 1),
    V('sim', 'yes', 'adv', 'essentials', 1), V('não', 'no; not', 'adv', 'essentials', 1), V('meu nome é', 'my name is', 'phrase', 'essentials', 1),
    V('a família', 'family', 'n', 'family', 2, { gen: 'f' }), V('a mãe', 'mother', 'n', 'family', 2, { gen: 'f' }), V('o pai', 'father', 'n', 'family', 2, { gen: 'm' }),
    V('a água', 'water', 'n', 'food', 2, { gen: 'f' }), V('o pão', 'bread', 'n', 'food', 2, { gen: 'm' }), V('o polvo', 'octopus', 'n', 'food', 2, { gen: 'm', note: 'Spanish polvo = dust.' }),
    V('esquisito', 'strange; weird', 'adj', 'essentials', 2, { note: 'Spanish exquisito = delicious.' }), V('a oficina', 'workshop; garage', 'n', 'work', 2, { gen: 'f', note: 'Spanish oficina = office.' }),
    V('o rato', 'mouse; rat', 'n', 'nature', 2, { gen: 'm', note: 'Spanish rato = a while.' }), V('a salsa', 'parsley', 'n', 'food', 2, { gen: 'f', note: 'Spanish salsa = sauce.' }),
    V('largo', 'wide', 'adj', 'essentials', 2, { note: 'Spanish largo = long.' }), V('a casa', 'house; home', 'n', 'home', 2, { gen: 'f' }), V('a cidade', 'city', 'n', 'travel', 2, { gen: 'f' }),
    V('o ônibus', 'bus (Brazil)', 'n', 'travel', 2, { gen: 'm', dial: { Portugal: 'o autocarro' } }), V('o trem', 'train (Brazil)', 'n', 'travel', 2, { gen: 'm', dial: { Portugal: 'o comboio' } }),
    V('o apelido', 'nickname (Brazil); surname (Portugal)', 'n', 'family', 2, { gen: 'm', note: 'Spanish apellido = surname.' }),
  ],
  grammar: [{ id: 'contractions', u: 2, title: 'Preposition + article contractions', summary: 'em + o = no, de + a = da…', body: ['Prepositions fuse with articles: **em + o = no**, **em + a = na**, **de + o = do**, **de + a = da**, **a + a = à**.'], examples: [['Moro no Brasil.', 'I live in Brazil.'], ['Sou da Bahia.', "I'm from Bahia."]], compare: { es: 'Spanish only contracts a+el = al and de+el = del.' }, drills: [{ p: 'em + o = ___', a: ['no'] }, { p: 'de + a = ___', a: ['da'] }] }],
  dialogues: [], texts: [], sounds: [], scenarios: [],
});

export const syc = makeCourse({
  id: 'syc', catalogId: 'syc', name: 'Classical Syriac', variety: 'Classical Syriac (Edessan Aramaic)', script: 'syriac', dir: 'rtl', bcp47: 'syc', tts: [], sr: null, hue: 200, emblem: 'ܐ', framework: 'textual', translit: true,
  review: 'Script module + small word list; pending specialist review. Transliteration shows West Syriac (ā → o) differences in notes.',
  ttsNote: 'No speech engine supports Syriac; no reference audio or scoring.',
  sources: [{ title: 'J. Payne Smith — A Compendious Syriac Dictionary (1903)', use: 'Lexicon (public domain)' }, { title: 'T. Muraoka — Classical Syriac: A Basic Grammar (2nd ed., 2005)', use: 'Grammar reference' }, { title: 'SEDRA (sedra.bethmardutho.org)', use: 'Lexical database — candidate for integration' }],
  units: scriptUnits('Syriac alphabet'),
  vocab: [
    V('ܫܠܡܐ', 'peace; greeting', 'n', 'religion', 2, { tr: 'šlāmā', note: 'West Syriac: šlomo.' }), V('ܐܠܗܐ', 'God', 'n', 'religion', 2, { tr: 'ʾalāhā', note: 'West Syriac: ʾaloho.' }),
    V('ܡܪܝܐ', 'Lord', 'n', 'religion', 2, { tr: 'māryā' }), V('ܡܠܟܐ', 'king', 'n', 'history', 2, { tr: 'malkā' }), V('ܒܝܬܐ', 'house', 'n', 'home', 2, { tr: 'baytā' }),
    V('ܡܝܐ', 'water', 'n', 'nature', 2, { tr: 'mayyā' }), V('ܐܒܐ', 'father', 'n', 'family', 2, { tr: 'ʾabbā' }), V('ܐܡܐ', 'mother', 'n', 'family', 2, { tr: 'ʾemmā' }),
    V('ܒܪܐ', 'son', 'n', 'family', 2, { tr: 'brā' }), V('ܠܚܡܐ', 'bread', 'n', 'food', 2, { tr: 'laḥmā' }), V('ܫܡܝܐ', 'heaven', 'n', 'nature', 2, { tr: 'šmayyā' }),
    V('ܐܪܥܐ', 'earth', 'n', 'nature', 2, { tr: 'ʾarʿā' }), V('ܝܘܡܐ', 'day', 'n', 'time', 2, { tr: 'yawmā' }), V('ܟܬܒܐ', 'book', 'n', 'school', 2, { tr: 'ktābā' }),
    V('ܡܠܬܐ', 'word', 'n', 'religion', 2, { tr: 'meltā' }), V('ܢܘܗܪܐ', 'light', 'n', 'nature', 2, { tr: 'nuhrā' }), V('ܫܡܐ', 'name', 'n', 'essentials', 2, { tr: 'šmā' }),
  ],
  grammar: [{ id: 'emphatic', u: 2, title: 'The emphatic state (-ā)', summary: 'Most nouns appear with final -ā (ܐ), originally a definite article.', body: ['Classical Syriac nouns are cited in the **emphatic state** ending in -ā: ܡܠܟܐ malkā “(the) king”. By the classical period it no longer reliably marks definiteness.'], examples: [['ܡܠܟܐ', 'malkā — king']], drills: [{ p: 'Transliterate ܡܠܟܐ', a: ['malkā', 'malka'] }] }],
  dialogues: [], texts: [], sounds: [], scenarios: [],
});

export const grc = makeCourse({
  id: 'grc', catalogId: 'grc', name: 'Ancient Greek', variety: 'Attic & Koine', script: 'greek', dir: 'ltr', bcp47: 'grc', tts: [], sr: null, hue: 210, emblem: 'Ω', framework: 'textual', translit: true,
  review: 'Script module + small word list; pending specialist review.', ttsNote: 'Modern Greek voices exist but do not represent ancient pronunciation, so none is used.',
  sources: [{ title: 'Liddell, Scott & Jones — A Greek–English Lexicon (via Perseus, CC BY-SA)', use: 'Lexicon' }],
  units: scriptUnits('Greek alphabet'),
  vocab: [
    V('λόγος', 'word; reason', 'n', 'philosophy', 2, { tr: 'logos' }), V('θεός', 'god', 'n', 'religion', 2, { tr: 'theos' }), V('ἄνθρωπος', 'human being', 'n', 'family', 2, { tr: 'anthrōpos' }),
    V('ἀγαθός', 'good', 'adj', 'philosophy', 2, { tr: 'agathos' }), V('καί', 'and', 'conj', 'essentials', 2, { tr: 'kai' }), V('ἐν', 'in', 'prep', 'essentials', 2, { tr: 'en' }),
    V('φῶς', 'light', 'n', 'nature', 2, { tr: 'phōs' }), V('ζωή', 'life', 'n', 'philosophy', 2, { tr: 'zōē' }), V('ἀλήθεια', 'truth', 'n', 'philosophy', 2, { tr: 'alētheia' }),
    V('ψυχή', 'soul', 'n', 'philosophy', 2, { tr: 'psychē' }), V('ἡμέρα', 'day', 'n', 'time', 2, { tr: 'hēmera' }), V('ὕδωρ', 'water', 'n', 'nature', 2, { tr: 'hydōr' }), V('οἶκος', 'house', 'n', 'home', 2, { tr: 'oikos' }),
  ],
  grammar: [], dialogues: [],
  texts: [{ title: 'John 1:1 (Koine)', level: 'A2', kind: 'Scripture', source: 'Greek New Testament', license: 'Public domain (ancient text)', paras: [['Ἐν ἀρχῇ ἦν ὁ λόγος,', 'In the beginning was the Word,'], ['καὶ ὁ λόγος ἦν πρὸς τὸν θεόν,', 'and the Word was with God,'], ['καὶ θεὸς ἦν ὁ λόγος.', 'and the Word was God.']], qs: [{ q: 'ὁ λόγος = ?', a: ['the word', 'word'] }] }],
  sounds: [], scenarios: [],
});

export const hbo = makeCourse({
  id: 'hbo', catalogId: 'hbo', name: 'Biblical Hebrew', variety: 'Tiberian vocalisation', script: 'hebrew', dir: 'rtl', bcp47: 'hbo', tts: [], sr: null, hue: 45, emblem: 'א', framework: 'textual', translit: true,
  review: 'Script module + small word list; pending specialist review.', ttsNote: 'Modern Hebrew voices do not represent Tiberian pronunciation, so none is used.',
  sources: [{ title: 'Brown–Driver–Briggs Hebrew Lexicon (1906, public domain)', use: 'Lexicon' }],
  units: scriptUnits('Hebrew alphabet'),
  vocab: [
    V('אֱלֹהִים', 'God', 'n', 'religion', 2, { tr: 'ʾĕlōhîm' }), V('אֶרֶץ', 'earth; land', 'n', 'nature', 2, { tr: 'ʾereṣ' }), V('שָׁמַיִם', 'heavens', 'n', 'nature', 2, { tr: 'šāmayim' }),
    V('יוֹם', 'day', 'n', 'time', 2, { tr: 'yôm' }), V('לַיְלָה', 'night', 'n', 'time', 2, { tr: 'laylâ' }), V('אוֹר', 'light', 'n', 'nature', 2, { tr: 'ʾôr' }),
    V('מַיִם', 'water', 'n', 'nature', 2, { tr: 'mayim' }), V('אִישׁ', 'man', 'n', 'family', 2, { tr: 'ʾîš' }), V('אִשָּׁה', 'woman', 'n', 'family', 2, { tr: 'ʾiššâ' }),
    V('בַּיִת', 'house', 'n', 'home', 2, { tr: 'bayit' }), V('דָּבָר', 'word; thing', 'n', 'religion', 2, { tr: 'dābār' }), V('מֶלֶךְ', 'king', 'n', 'history', 2, { tr: 'melek' }), V('שָׁלוֹם', 'peace', 'n', 'religion', 2, { tr: 'šālôm' }),
  ],
  grammar: [], dialogues: [],
  texts: [{ title: 'Genesis 1:1', level: 'A2', kind: 'Scripture', source: 'Hebrew Bible (Leningrad Codex tradition)', license: 'Public domain (ancient text)', paras: [['בְּרֵאשִׁית בָּרָא אֱלֹהִים אֵת הַשָּׁמַיִם וְאֵת הָאָרֶץ׃', 'In the beginning God created the heavens and the earth.']], qs: [{ q: 'Which word means “God”?', a: ['אֱלֹהִים', 'אלהים'] }] }],
  sounds: [], scenarios: [],
});

export const ru = makeCourse({
  id: 'ru', catalogId: 'ru', name: 'Russian', variety: 'Standard Russian', script: 'cyrillic', dir: 'ltr', bcp47: 'ru', tts: ['ru-RU', 'ru'], sr: 'ru-RU', hue: 0, emblem: 'Ж', translit: true,
  review: 'Script module + small word list; pending native-speaker review.', sources: [{ title: 'Ожегов & Шведова — Толковый словарь русского языка', use: 'Lexical reference' }],
  units: scriptUnits('Cyrillic alphabet'),
  vocab: [
    V('привет', 'hi', 'interj', 'essentials', 2, { tr: 'privet', reg: 'informal' }), V('здравствуйте', 'hello (formal)', 'interj', 'essentials', 2, { tr: 'zdravstvuyte', reg: 'formal' }),
    V('спасибо', 'thank you', 'interj', 'essentials', 2, { tr: 'spasibo' }), V('пожалуйста', 'please; you’re welcome', 'interj', 'essentials', 2, { tr: 'pozhaluysta' }),
    V('да', 'yes', 'adv', 'essentials', 2, { tr: 'da' }), V('нет', 'no', 'adv', 'essentials', 2, { tr: 'net' }), V('дом', 'house; home', 'n', 'home', 2, { tr: 'dom' }),
    V('вода', 'water', 'n', 'food', 2, { tr: 'voda' }), V('хлеб', 'bread', 'n', 'food', 2, { tr: 'khleb' }), V('книга', 'book', 'n', 'school', 2, { tr: 'kniga' }),
    V('друг', 'friend', 'n', 'family', 2, { tr: 'drug' }), V('город', 'city', 'n', 'travel', 2, { tr: 'gorod' }), V('хорошо', 'well; good; OK', 'adv', 'essentials', 2, { tr: 'khorosho' }),
  ],
  grammar: [], dialogues: [], texts: [], sounds: [], scenarios: [],
});

export const ja = makeCourse({
  id: 'ja', catalogId: 'ja', name: 'Japanese', variety: 'Standard (Tokyo) Japanese — hiragana module', script: 'japanese', dir: 'ltr', bcp47: 'ja', tts: ['ja-JP', 'ja'], sr: 'ja-JP', hue: 350, emblem: 'あ', translit: true,
  review: 'Hiragana module + small word list; pending native-speaker review.', sources: [{ title: 'JMdict (EDRDG, CC BY-SA 4.0)', use: 'Lexical reference — candidate for integration' }],
  units: scriptUnits('hiragana syllabary'),
  vocab: [
    V('こんにちは', 'hello', 'interj', 'essentials', 2, { tr: 'konnichiwa' }), V('ありがとう', 'thank you', 'interj', 'essentials', 2, { tr: 'arigatō' }),
    V('ねこ', 'cat', 'n', 'nature', 2, { tr: 'neko' }), V('いぬ', 'dog', 'n', 'nature', 2, { tr: 'inu' }), V('みず', 'water', 'n', 'food', 2, { tr: 'mizu' }),
    V('さかな', 'fish', 'n', 'food', 2, { tr: 'sakana' }), V('やま', 'mountain', 'n', 'nature', 2, { tr: 'yama' }), V('かわ', 'river', 'n', 'nature', 2, { tr: 'kawa' }),
    V('ほん', 'book', 'n', 'school', 2, { tr: 'hon' }), V('ひと', 'person', 'n', 'family', 2, { tr: 'hito' }), V('ともだち', 'friend', 'n', 'family', 2, { tr: 'tomodachi' }),
  ],
  grammar: [], dialogues: [], texts: [], sounds: [], scenarios: [],
});

export const ko = makeCourse({
  id: 'ko', catalogId: 'ko', name: 'Korean', variety: 'Standard (Seoul) Korean — Hangul module', script: 'hangul', dir: 'ltr', bcp47: 'ko', tts: ['ko-KR', 'ko'], sr: 'ko-KR', hue: 330, emblem: '한', translit: true,
  review: 'Hangul module + small word list; pending native-speaker review.', sources: [{ title: 'National Institute of Korean Language — 표준국어대사전', use: 'Lexical reference' }],
  units: scriptUnits('Hangul alphabet'),
  vocab: [
    V('안녕하세요', 'hello (polite)', 'interj', 'essentials', 2, { tr: 'annyeonghaseyo' }), V('감사합니다', 'thank you (formal)', 'interj', 'essentials', 2, { tr: 'gamsahamnida' }),
    V('네', 'yes', 'adv', 'essentials', 2, { tr: 'ne' }), V('아니요', 'no', 'adv', 'essentials', 2, { tr: 'aniyo' }), V('물', 'water', 'n', 'food', 2, { tr: 'mul' }),
    V('집', 'house; home', 'n', 'home', 2, { tr: 'jip' }), V('사람', 'person', 'n', 'family', 2, { tr: 'saram' }), V('친구', 'friend', 'n', 'family', 2, { tr: 'chingu' }),
    V('책', 'book', 'n', 'school', 2, { tr: 'chaek' }), V('학교', 'school', 'n', 'school', 2, { tr: 'hakgyo' }), V('밥', 'cooked rice; meal', 'n', 'food', 2, { tr: 'bap' }),
  ],
  grammar: [], dialogues: [], texts: [], sounds: [], scenarios: [],
});
