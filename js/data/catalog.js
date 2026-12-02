// Language & variety catalogue. Identifiers are ISO 639-3 codes (SIL registration authority).
// Many varieties share one ISO code (e.g. all Coptic dialects are `cop`); where that is the
// case the `variety` field distinguishes them. Glottolog codes are intentionally NOT filled in
// by hand — they are imported from Glottolog's published data (js/data/glotto.js).
//
// tier — honesty about what exists in this app (enforced by tests/app.test.mjs):
//   structured : full course — ≥5 units, ≥5 grammar topics, ≥45 entries, ≥2 texts/dialogues
//   starter    : core course — writing system (where needed), core vocabulary, grammar, practice & placement
//   corpus     : sentence course built from Tatoeba's human-translated sentences (CC BY 2.0 FR)
//   catalog    : listed so you can plan and track it; lessons appear only once reliable material exists
import { PACKS, packByCode, FLORES_PACKS } from './pack-index.js';
import { GLOTTO } from './glotto.js';

export const TIERS = {
  structured: { label: 'Full course', short: 'Full course', desc: 'Multi-unit curriculum with grammar, dialogues, graded texts, pronunciation, conversation scenarios, unlimited practice and an adaptive placement test. Authored in-app; pending native-speaker / specialist review.' },
  starter: { label: 'Core course', short: 'Core course', desc: 'Writing system (where needed), core vocabulary and grammar, unlimited practice and an adaptive placement test. Being expanded toward a full course.' },
  corpus: { label: 'Sentence course', short: 'Sentence course', desc: 'Built from Tatoeba’s human-translated sentences (CC BY 2.0 FR): graded sentence bands from A1 upward, native-speaker audio where recorded, unlimited practice, a placement test, and authentic Wikipedia reading with dictionary lookup for advanced levels. No authored grammar lessons yet.' },
  catalog: { label: 'Awaiting resources', short: 'Awaiting resources', desc: 'You can add it, take the self-assessment, plan your timeline and track it. Lessons appear only once reliable, licensed material is integrated — nothing is invented to pad the list.' },
};

export const KINDS = { living: 'Living', classical: 'Classical', historical: 'Historical', liturgical: 'Liturgical', endangered: 'Endangered', dialect: 'Regional variety', constructed: 'Constructed' };

const L = (id, name, iso, family, region, script, kind, x = {}) => ({ id, name, iso, family, region, script, kind, tier: 'catalog', ...x });

export const CATALOG = [
  // ——— Arabic ———
  L('arb', 'Modern Standard Arabic', 'arb', 'Afro-Asiatic › Semitic', 'Middle East & North Africa', 'arabic', 'living', { tier: 'structured', course: 'arb', endonym: 'العربية الفصحى', group: 'Arabic' }),
  L('arb-classical', 'Classical Arabic', 'arb', 'Afro-Asiatic › Semitic', 'Middle East & North Africa', 'arabic', 'classical', { endonym: 'العربية الكلاسيكية', group: 'Arabic', note: 'No separate ISO code; shares `arb` with MSA.' }),
  L('arb-quranic', 'Quranic Arabic', 'arb', 'Afro-Asiatic › Semitic', 'Middle East & North Africa', 'arabic', 'liturgical', { group: 'Arabic', note: 'Requires tajwīd and recitation-tradition sources before lessons are offered.' }),
  L('arz', 'Egyptian Arabic', 'arz', 'Afro-Asiatic › Semitic', 'Egypt', 'arabic', 'dialect', { tier: 'structured', course: 'arz', endonym: 'مصري', group: 'Arabic', note: 'Cairene variety. A dedicated path, not MSA with Egyptian words added.' }),
  L('aec', "Sa'idi Arabic", 'aec', 'Afro-Asiatic › Semitic', 'Upper Egypt', 'arabic', 'dialect', { group: 'Arabic' }),
  L('apc', 'Levantine Arabic', 'apc', 'Afro-Asiatic › Semitic', 'Levant', 'arabic', 'dialect', { tier: 'structured', course: 'apc', endonym: 'شامي', group: 'Arabic', note: 'ISO merged South Levantine (ajp) into apc in 2023. Content follows a general urban Levantine (Damascus/Beirut-leaning) norm.' }),
  L('apc-lb', 'Lebanese Arabic', 'apc', 'Afro-Asiatic › Semitic', 'Lebanon', 'arabic', 'dialect', { group: 'Arabic', parent: 'apc' }),
  L('apc-sy', 'Syrian Arabic', 'apc', 'Afro-Asiatic › Semitic', 'Syria', 'arabic', 'dialect', { group: 'Arabic', parent: 'apc' }),
  L('apc-ps', 'Palestinian Arabic', 'apc', 'Afro-Asiatic › Semitic', 'Palestine', 'arabic', 'dialect', { group: 'Arabic', parent: 'apc' }),
  L('apc-jo', 'Jordanian Arabic', 'apc', 'Afro-Asiatic › Semitic', 'Jordan', 'arabic', 'dialect', { group: 'Arabic', parent: 'apc' }),
  L('acm', 'Iraqi (Mesopotamian) Arabic', 'acm', 'Afro-Asiatic › Semitic', 'Iraq', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'acm', endonym: 'عراقي', note: 'Baghdadi variety (Muslim gilit). Starts at A1; written units currently reach B1.' }),
  L('afb', 'Gulf Arabic', 'afb', 'Afro-Asiatic › Semitic', 'Arabian Gulf', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'afb', endonym: 'خليجي', note: 'Kuwaiti-leaning, with Emirati and Saudi alternatives noted. Written units currently reach B1; Tatoeba sentences continue after them.' }),
  L('ars', 'Najdi Arabic (Saudi)', 'ars', 'Afro-Asiatic › Semitic', 'Saudi Arabia', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'ars', endonym: 'نجدي', note: 'Urban Najdi (Riyadh). Written units cover A1–A2 essentials.' }),
  L('acw', 'Hijazi Arabic (Saudi)', 'acw', 'Afro-Asiatic › Semitic', 'Saudi Arabia', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'acw', endonym: 'حجازي', note: 'Urban Hijazi (Jeddah, Mecca, Medina). Written units cover A1–A2 essentials.' }),
  L('ary', 'Moroccan Darija', 'ary', 'Afro-Asiatic › Semitic', 'Morocco', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'ary', endonym: 'الدارجة', note: 'Urban central variety (Casablanca–Rabat). Written units currently reach B1; Tatoeba sentences continue after them.' }),
  L('aeb', 'Tunisian Arabic', 'aeb', 'Afro-Asiatic › Semitic', 'Tunisia', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'aeb', endonym: 'تونسي', note: 'Tunis variety. Written units currently reach B1.' }),
  L('arq', 'Algerian Arabic', 'arq', 'Afro-Asiatic › Semitic', 'Algeria', 'arabic', 'dialect', { group: 'Arabic' }),
  L('apd', 'Sudanese Arabic', 'apd', 'Afro-Asiatic › Semitic', 'Sudan', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'apd', endonym: 'سوداني', note: 'Khartoum variety. Written units cover A1–A2 essentials.' }),
  L('ayn', "Sanaani Arabic (Yemeni)", 'ayn', 'Afro-Asiatic › Semitic', 'Yemen', 'arabic', 'dialect', { group: 'Arabic' }),
  L('acq', "Ta'izzi-Adeni Arabic (Yemeni)", 'acq', 'Afro-Asiatic › Semitic', 'Yemen', 'arabic', 'dialect', { group: 'Arabic' }),
  L('ayl', 'Libyan Arabic', 'ayl', 'Afro-Asiatic › Semitic', 'Libya', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'ayl', endonym: 'ليبي' }),
  L('ajp', 'South Levantine Arabic', 'ajp', 'Afro-Asiatic › Semitic', 'Palestine, Jordan', 'arabic', 'dialect', { group: 'Arabic', tier: 'structured', course: 'ajp', endonym: 'فلسطيني / أردني' }),

  // ——— Coptic ——— (single ISO code `cop`)
  L('cop-boh', 'Bohairic Coptic', 'cop', 'Afro-Asiatic › Egyptian', 'Egypt (Delta)', 'coptic', 'liturgical', { tier: 'structured', course: 'cop-boh', endonym: 'ϯⲙⲉⲧⲣⲉⲙⲛ̀ⲭⲏⲙⲓ', group: 'Coptic', note: 'Liturgical language of the Coptic Orthodox Church. Pronunciation shown in both Greco-Bohairic and reconstructed values.' }),
  L('cop-sah', 'Sahidic Coptic', 'cop', 'Afro-Asiatic › Egyptian', 'Egypt (Upper)', 'coptic', 'classical', { tier: 'structured', course: 'cop-sah', group: 'Coptic', note: 'Classical literary dialect (Nag Hammadi, Shenoute, Sahidic New Testament). Pronunciation is reconstructed.' }),
  L('cop-akh', 'Akhmimic Coptic', 'cop', 'Afro-Asiatic › Egyptian', 'Egypt (Upper)', 'coptic', 'historical', { group: 'Coptic' }),
  L('cop-fay', 'Fayyumic Coptic', 'cop', 'Afro-Asiatic › Egyptian', 'Egypt (Fayyum)', 'coptic', 'historical', { group: 'Coptic' }),
  L('cop-lyc', 'Lycopolitan Coptic', 'cop', 'Afro-Asiatic › Egyptian', 'Egypt (Middle)', 'coptic', 'historical', { group: 'Coptic', note: 'Also called Subakhmimic.' }),
  L('cop-lit', 'Coptic liturgical reading', 'cop', 'Afro-Asiatic › Egyptian', 'Coptic Church', 'coptic', 'liturgical', { group: 'Coptic', note: 'Covered inside the Bohairic course (Liturgy unit, Pronunciation traditions panel).', alias: 'cop-boh' }),

  // ——— Aramaic ———
  L('syc', 'Classical Syriac', 'syc', 'Afro-Asiatic › Semitic › Aramaic', 'Upper Mesopotamia', 'syriac', 'liturgical', { tier: 'starter', course: 'syc', endonym: 'ܠܫܢܐ ܣܘܪܝܝܐ', group: 'Aramaic' }),
  L('arc', 'Imperial (Official) Aramaic', 'arc', 'Afro-Asiatic › Semitic › Aramaic', 'Ancient Near East', 'hebrew', 'historical', { group: 'Aramaic' }),
  L('arc-bib', 'Biblical Aramaic', 'arc', 'Afro-Asiatic › Semitic › Aramaic', 'Ancient Near East', 'hebrew', 'historical', { group: 'Aramaic', note: 'Daniel and Ezra; shares `arc` in ISO 639-3.' }),
  L('aii', 'Assyrian Neo-Aramaic', 'aii', 'Afro-Asiatic › Semitic › Aramaic', 'Iraq, Iran, Syria, diaspora', 'syriac', 'endangered', { group: 'Aramaic' }),
  L('cld', 'Chaldean Neo-Aramaic', 'cld', 'Afro-Asiatic › Semitic › Aramaic', 'Iraq, diaspora', 'syriac', 'endangered', { group: 'Aramaic' }),
  L('tru', 'Turoyo', 'tru', 'Afro-Asiatic › Semitic › Aramaic', 'Tur Abdin (Turkey), diaspora', 'syriac', 'endangered', { group: 'Aramaic' }),
  L('amw', 'Western Neo-Aramaic', 'amw', 'Afro-Asiatic › Semitic › Aramaic', 'Maaloula region (Syria)', 'syriac', 'endangered', { group: 'Aramaic' }),
  L('sam', 'Samaritan Aramaic', 'sam', 'Afro-Asiatic › Semitic › Aramaic', 'Levant', 'samaritan', 'liturgical', { group: 'Aramaic' }),
  L('myz', 'Classical Mandaic', 'myz', 'Afro-Asiatic › Semitic › Aramaic', 'Iraq, Iran', 'mandaic', 'liturgical', { group: 'Aramaic' }),

  // ——— Ancient & classical ———
  L('egy', 'Ancient Egyptian (Middle Egyptian)', 'egy', 'Afro-Asiatic › Egyptian', 'Egypt', 'hieroglyphs', 'historical', { note: 'Hieroglyphic sign list module planned; Gardiner sign list must be sourced, not improvised.' }),
  L('grc', 'Ancient Greek (Attic)', 'grc', 'Indo-European › Hellenic', 'Mediterranean', 'greek', 'classical', { tier: 'starter', course: 'grc' }),
  L('grc-koine', 'Koine Greek', 'grc', 'Indo-European › Hellenic', 'Eastern Mediterranean', 'greek', 'classical', { note: 'Uses the Greek script module.', alias: 'grc' }),
  L('hbo', 'Biblical Hebrew', 'hbo', 'Afro-Asiatic › Semitic', 'Levant', 'hebrew', 'classical', { tier: 'starter', course: 'hbo' }),
  L('lat', 'Latin', 'lat', 'Indo-European › Italic', 'Europe', 'latin', 'classical', { tier: 'structured', course: 'lat' }),
  L('lat-eccl', 'Ecclesiastical Latin', 'lat', 'Indo-European › Italic', 'Catholic Church', 'latin', 'liturgical'),
  L('san', 'Sanskrit', 'san', 'Indo-European › Indo-Aryan', 'South Asia', 'devanagari', 'classical', { tier: 'structured', course: 'san', endonym: 'संस्कृतम्' }),
  L('ang', 'Old English', 'ang', 'Indo-European › Germanic', 'England', 'latin', 'historical'),
  L('akk', 'Akkadian', 'akk', 'Afro-Asiatic › Semitic', 'Mesopotamia', 'cuneiform', 'historical'),
  L('sux', 'Sumerian', 'sux', 'Isolate', 'Mesopotamia', 'cuneiform', 'historical'),
  L('gez', "Ge'ez", 'gez', 'Afro-Asiatic › Semitic', 'Ethiopia, Eritrea', 'ethiopic', 'liturgical'),
  L('chu', 'Old Church Slavonic', 'chu', 'Indo-European › Slavic', 'Eastern Europe', 'cyrillic', 'liturgical', { note: 'Studied through Church Slavonic of the Elizabeth Bible (1751) — the later liturgical recension, not the 9th–11th-century Old Church Slavonic canon.' }),
  L('got', 'Gothic', 'got', 'Indo-European › Germanic', 'Europe', 'gothic', 'historical'),
  L('non', 'Old Norse', 'non', 'Indo-European › Germanic', 'Scandinavia', 'latin', 'historical'),
  L('pli', 'Pali', 'pli', 'Indo-European › Indo-Aryan', 'South & Southeast Asia', 'latin', 'liturgical'),
  L('lzh', 'Classical Chinese', 'lzh', 'Sino-Tibetan', 'China', 'han', 'classical'),
  L('xcl', 'Classical Armenian', 'xcl', 'Indo-European › Armenian', 'Armenia', 'armenian', 'liturgical'),
  L('peo', 'Old Persian', 'peo', 'Indo-European › Iranian', 'Iran', 'cuneiform', 'historical'),
  L('uga', 'Ugaritic', 'uga', 'Afro-Asiatic › Semitic', 'Levant', 'cuneiform', 'historical'),
  L('phn', 'Phoenician', 'phn', 'Afro-Asiatic › Semitic', 'Levant', 'phoenician', 'historical'),
  L('hit', 'Hittite', 'hit', 'Indo-European › Anatolian', 'Anatolia', 'cuneiform', 'historical'),

  // ——— Modern languages ———
  L('es', 'Spanish', 'spa', 'Indo-European › Romance', 'Spain, the Americas', 'latin', 'living', { tier: 'structured', course: 'es', endonym: 'español' }),
  L('fr', 'French', 'fra', 'Indo-European › Romance', 'France, Canada, Africa', 'latin', 'living', { tier: 'structured', course: 'fr', endonym: 'français' }),
  L('ht', 'Haitian Creole', 'hat', 'Creole › French-based', 'Haiti', 'latin', 'living', { endonym: 'Kreyòl ayisyen' , tier: 'structured', course: 'ht' }),
  L('pcm', 'Nigerian Pidgin', 'pcm', 'Creole › English-based', 'Nigeria', 'latin', 'living', { tier: 'structured', course: 'pcm', endonym: 'Naijá' }),
  L('pap', 'Papiamento', 'pap', 'Creole › Iberian-based', 'Curaçao, Aruba, Bonaire', 'latin', 'living', { tier: 'structured', course: 'pap', endonym: 'Papiamentu' }),
  L('jam', 'Jamaican Patois', 'jam', 'Creole › English-based', 'Jamaica', 'latin', 'living', { tier: 'structured', course: 'jam', endonym: 'Patwa' }),
  L('mfe', 'Mauritian Creole', 'mfe', 'Creole › French-based', 'Mauritius', 'latin', 'living', { tier: 'structured', course: 'mfe', endonym: 'Kreol Morisien' }),
  L('gcf', 'Antillean Creole', 'gcf', 'Creole › French-based', 'Guadeloupe, Martinique', 'latin', 'living', { tier: 'structured', course: 'gcf', endonym: 'Kréyòl' }),
  L('kri', 'Krio', 'kri', 'Creole › English-based', 'Sierra Leone', 'latin', 'living', { tier: 'structured', course: 'kri', endonym: 'Krio' }),
  L('kea', 'Cape Verdean Creole', 'kea', 'Creole › Portuguese-based', 'Cape Verde', 'latin', 'living', { tier: 'structured', course: 'kea', endonym: 'Kabuverdianu' }),
  L('it', 'Italian', 'ita', 'Indo-European › Romance', 'Italy', 'latin', 'living', { tier: 'structured', course: 'it', endonym: 'italiano' }),
  L('pt', 'Portuguese', 'por', 'Indo-European › Romance', 'Brazil, Portugal, Africa', 'latin', 'living', { tier: 'structured', course: 'pt', endonym: 'português' }),
  L('gl', 'Galician', 'glg', 'Indo-European › Romance', 'Galicia (Spain)', 'latin', 'living', { endonym: 'galego' , tier: 'structured', course: 'gl' }),
  L('en', 'English', 'eng', 'Indo-European › Germanic', 'Worldwide', 'latin', 'living', { endonym: 'English', tier: 'structured', course: 'en', note: 'C1–C2 only: the app’s interface is English, so beginners cannot use it to learn English. Register, hedging, rhetoric, precision and editing for advanced learners.' }),
  L('de', 'German', 'deu', 'Indo-European › Germanic', 'Central Europe', 'latin', 'living', { tier: 'structured', course: 'de', endonym: 'Deutsch' }),
  L('lb', 'Luxembourgish', 'ltz', 'Indo-European › Germanic', 'Luxembourg', 'latin', 'living', { endonym: 'Lëtzebuergesch' , tier: 'structured', course: 'lb' }),
  L('nl', 'Dutch', 'nld', 'Indo-European › Germanic', 'Netherlands, Belgium', 'latin', 'living', { tier: 'structured', course: 'nl', endonym: 'Nederlands' }),
  L('fy', 'West Frisian', 'fry', 'Indo-European › Germanic', 'Fryslân (Netherlands)', 'latin', 'living', { endonym: 'Frysk' , tier: 'structured', course: 'fy' }),
  L('nds', 'Low German', 'nds', 'Indo-European › Germanic', 'Northern Germany, eastern Netherlands', 'latin', 'living', { endonym: 'Plattdüütsch' , tier: 'structured', course: 'nds' }),
  L('af', 'Afrikaans', 'afr', 'Indo-European › Germanic', 'South Africa, Namibia', 'latin', 'living', { endonym: 'Afrikaans' , tier: 'structured', course: 'af' }),
  L('sv', 'Swedish', 'swe', 'Indo-European › Germanic', 'Sweden', 'latin', 'living', { tier: 'structured', course: 'sv' }),
  L('nb', 'Norwegian (Bokmål)', 'nob', 'Indo-European › Germanic', 'Norway', 'latin', 'living', { tier: 'structured', course: 'nb' }),
  L('da', 'Danish', 'dan', 'Indo-European › Germanic', 'Denmark', 'latin', 'living', { tier: 'structured', course: 'da' }),
  L('is', 'Icelandic', 'isl', 'Indo-European › Germanic', 'Iceland', 'latin', 'living', { tier: 'structured', course: 'is' }),
  L('yi', 'Yiddish', 'ydd', 'Indo-European › Germanic', 'Diaspora', 'hebrew', 'endangered', { tier: 'structured', course: 'yi' }),
  L('ro', 'Romanian', 'ron', 'Indo-European › Romance', 'Romania, Moldova', 'latin', 'living', { tier: 'structured', course: 'ro' }),
  L('ca', 'Catalan', 'cat', 'Indo-European › Romance', 'Catalonia, Valencia, Andorra', 'latin', 'living', { tier: 'structured', course: 'ca' }),
  L('lad', 'Ladino (Judaeo-Spanish)', 'lad', 'Indo-European › Romance', 'Diaspora', 'latin', 'endangered'),
  L('ru', 'Russian', 'rus', 'Indo-European › Slavic', 'Russia, Eurasia', 'cyrillic', 'living', { tier: 'structured', course: 'ru' }),
  L('uk', 'Ukrainian', 'ukr', 'Indo-European › Slavic', 'Ukraine', 'cyrillic', 'living', { tier: 'structured', course: 'uk' }),
  L('be', 'Belarusian', 'bel', 'Indo-European › Slavic', 'Belarus', 'cyrillic', 'living', { endonym: 'беларуская' , tier: 'structured', course: 'be' }),
  L('pl', 'Polish', 'pol', 'Indo-European › Slavic', 'Poland', 'latin', 'living', { tier: 'structured', course: 'pl', endonym: 'polski' }),
  L('cs', 'Czech', 'ces', 'Indo-European › Slavic', 'Czechia', 'latin', 'living', { tier: 'structured', course: 'cs' }),
  L('sk', 'Slovak', 'slk', 'Indo-European › Slavic', 'Slovakia', 'latin', 'living', { endonym: 'slovenčina' , tier: 'structured', course: 'sk' }),
  L('sl', 'Slovenian', 'slv', 'Indo-European › Slavic', 'Slovenia', 'latin', 'living', { endonym: 'slovenščina' , tier: 'structured', course: 'sl' }),
  L('bg', 'Bulgarian', 'bul', 'Indo-European › Slavic', 'Bulgaria', 'cyrillic', 'living', { tier: 'structured', course: 'bg' }),
  L('mk', 'Macedonian', 'mkd', 'Indo-European › Slavic', 'North Macedonia', 'cyrillic', 'living', { endonym: 'македонски' , tier: 'structured', course: 'mk' }),
  L('sr', 'Serbian', 'srp', 'Indo-European › Slavic', 'Serbia', 'cyrillic', 'living', { tier: 'structured', course: 'sr' }),
  L('hr', 'Croatian', 'hrv', 'Indo-European › Slavic', 'Croatia', 'latin', 'living', { tier: 'structured', course: 'hr' }),
  L('el', 'Greek (Modern)', 'ell', 'Indo-European › Hellenic', 'Greece, Cyprus', 'greek', 'living', { tier: 'structured', course: 'el', endonym: 'Ελληνικά' }),
  L('hy', 'Armenian', 'hye', 'Indo-European › Armenian', 'Armenia', 'armenian', 'living', { tier: 'structured', course: 'hy' }),
  L('fa', 'Persian (Farsi)', 'pes', 'Indo-European › Iranian', 'Iran', 'arabic', 'living', { tier: 'structured', course: 'fa' }),
  L('tg', 'Tajik', 'tgk', 'Indo-European › Iranian', 'Tajikistan', 'cyrillic', 'living', { endonym: 'тоҷикӣ' , tier: 'structured', course: 'tg' }),
  L('ckb', 'Central Kurdish (Sorani)', 'ckb', 'Indo-European › Iranian', 'Iraq, Iran', 'arabic', 'living', { tier: 'structured', course: 'ckb' }),
  L('kmr', 'Northern Kurdish (Kurmanji)', 'kmr', 'Indo-European › Iranian', 'Turkey, Syria, Iraq', 'latin', 'living', { tier: 'structured', course: 'kmr' }),
  L('ps', 'Pashto', 'pbt', 'Indo-European › Iranian', 'Afghanistan, Pakistan', 'arabic', 'living', { tier: 'structured', course: 'ps' }),
  L('hi', 'Hindi', 'hin', 'Indo-European › Indo-Aryan', 'India', 'devanagari', 'living', { tier: 'structured', course: 'hi' }),
  L('ur', 'Urdu', 'urd', 'Indo-European › Indo-Aryan', 'Pakistan, India', 'arabic', 'living', { tier: 'structured', course: 'ur' }),
  L('bn', 'Bengali', 'ben', 'Indo-European › Indo-Aryan', 'Bangladesh, India', 'bengali', 'living', { tier: 'structured', course: 'bn' }),
  L('pa', 'Punjabi', 'pan', 'Indo-European › Indo-Aryan', 'India, Pakistan', 'gurmukhi', 'living', { tier: 'structured', course: 'pa' }),
  L('gu', 'Gujarati', 'guj', 'Indo-European › Indo-Aryan', 'Gujarat (India), diaspora', 'gujarati', 'living', { endonym: 'ગુજરાતી' , tier: 'structured', course: 'gu' }),
  L('or', 'Odia', 'ori', 'Indo-European › Indo-Aryan', 'Odisha (India)', 'odia', 'living', { endonym: 'ଓଡ଼ିଆ' , tier: 'structured', course: 'or' }),
  L('as', 'Assamese', 'asm', 'Indo-European › Indo-Aryan', 'Assam (India)', 'assamese', 'living', { endonym: 'অসমীয়া' , tier: 'structured', course: 'as' }),
  L('bho', 'Bhojpuri', 'bho', 'Indo-European › Indo-Aryan', 'Bihar, Uttar Pradesh (India); Nepal', 'devanagari', 'living', { endonym: 'भोजपुरी' , tier: 'structured', course: 'bho' }),
  L('mai', 'Maithili', 'mai', 'Indo-European › Indo-Aryan', 'Bihar (India); Nepal', 'devanagari', 'living', { tier: 'structured', course: 'mai', endonym: 'मैथिली' }),
  L('mr', 'Marathi', 'mar', 'Indo-European › Indo-Aryan', 'India', 'devanagari', 'living', { tier: 'structured', course: 'mr' }),
  L('ne', 'Nepali', 'npi', 'Indo-European › Indo-Aryan', 'Nepal', 'devanagari', 'living', { tier: 'structured', course: 'ne' }),
  L('si', 'Sinhala', 'sin', 'Indo-European › Indo-Aryan', 'Sri Lanka', 'sinhala', 'living', { tier: 'structured', course: 'si' }),
  L('ta', 'Tamil', 'tam', 'Dravidian', 'India, Sri Lanka', 'tamil', 'living', { tier: 'structured', course: 'ta' }),
  L('te', 'Telugu', 'tel', 'Dravidian', 'India', 'telugu', 'living', { tier: 'structured', course: 'te' }),
  L('kn', 'Kannada', 'kan', 'Dravidian', 'India', 'kannada', 'living', { tier: 'structured', course: 'kn' }),
  L('ml', 'Malayalam', 'mal', 'Dravidian', 'India', 'malayalam', 'living', { tier: 'structured', course: 'ml' }),
  L('he', 'Hebrew (Modern)', 'heb', 'Afro-Asiatic › Semitic', 'Israel', 'hebrew', 'living', { tier: 'structured', course: 'he' }),
  L('am', 'Amharic', 'amh', 'Afro-Asiatic › Semitic', 'Ethiopia', 'ethiopic', 'living', { tier: 'structured', course: 'am' }),
  L('om', 'Oromo', 'orm', 'Afro-Asiatic › Cushitic', 'Ethiopia, Kenya', 'latin', 'living', { tier: 'structured', course: 'om', endonym: 'Afaan Oromoo' }),
  L('ti', 'Tigrinya', 'tir', 'Afro-Asiatic › Semitic', 'Eritrea, Ethiopia', 'ethiopic', 'living', { tier: 'structured', course: 'ti', endonym: 'ትግርኛ' }),
  L('mt', 'Maltese', 'mlt', 'Afro-Asiatic › Semitic', 'Malta', 'latin', 'living', { tier: 'structured', course: 'mt' }),
  L('so', 'Somali', 'som', 'Afro-Asiatic › Cushitic', 'Horn of Africa', 'latin', 'living', { tier: 'structured', course: 'so' }),
  L('ha', 'Hausa', 'hau', 'Afro-Asiatic › Chadic', 'West Africa', 'latin', 'living', { tier: 'structured', course: 'ha' }),
  L('kab', 'Kabyle', 'kab', 'Afro-Asiatic › Berber', 'Algeria', 'latin', 'living', { tier: 'structured', course: 'kab', endonym: 'Taqbaylit' }),
  L('tzm', 'Central Atlas Tamazight', 'tzm', 'Afro-Asiatic › Berber', 'Morocco', 'tifinagh', 'living'),
  L('tr', 'Turkish', 'tur', 'Turkic', 'Türkiye', 'latin', 'living', { tier: 'structured', course: 'tr', endonym: 'Türkçe' }),
  L('az', 'Azerbaijani', 'azj', 'Turkic', 'Azerbaijan', 'latin', 'living', { tier: 'structured', course: 'az' }),
  L('kk', 'Kazakh', 'kaz', 'Turkic', 'Kazakhstan', 'cyrillic', 'living', { tier: 'structured', course: 'kk' }),
  L('ky', 'Kyrgyz', 'kir', 'Turkic', 'Kyrgyzstan', 'cyrillic', 'living', { endonym: 'кыргызча' , tier: 'structured', course: 'ky' }),
  L('tt', 'Tatar', 'tat', 'Turkic', 'Tatarstan (Russia)', 'cyrillic', 'living', { endonym: 'татар теле' , tier: 'structured', course: 'tt' }),
  L('ba', 'Bashkir', 'bak', 'Turkic', 'Bashkortostan (Russia)', 'cyrillic', 'living', { endonym: 'башҡорт теле' , tier: 'structured', course: 'ba' }),
  L('tk', 'Turkmen', 'tuk', 'Turkic', 'Turkmenistan', 'latin', 'living', { endonym: 'türkmen dili' , tier: 'structured', course: 'tk' }),
  L('ug', 'Uyghur', 'uig', 'Turkic', 'Xinjiang (China), Central Asia', 'arabic', 'living', { endonym: 'ئۇيغۇرچە' , tier: 'structured', course: 'ug' }),
  L('uz', 'Uzbek', 'uzn', 'Turkic', 'Uzbekistan', 'latin', 'living', { tier: 'structured', course: 'uz' }),
  L('fi', 'Finnish', 'fin', 'Uralic', 'Finland', 'latin', 'living', { tier: 'structured', course: 'fi' }),
  L('et', 'Estonian', 'est', 'Uralic', 'Estonia', 'latin', 'living', { tier: 'structured', course: 'et' }),
  L('hu', 'Hungarian', 'hun', 'Uralic', 'Hungary', 'latin', 'living', { tier: 'structured', course: 'hu' }),
  L('ka', 'Georgian', 'kat', 'Kartvelian', 'Georgia', 'georgian', 'living', { tier: 'structured', course: 'ka' }),
  L('eu', 'Basque', 'eus', 'Isolate', 'Basque Country', 'latin', 'living', { tier: 'structured', course: 'eu' }),
  L('cy', 'Welsh', 'cym', 'Indo-European › Celtic', 'Wales', 'latin', 'living', { tier: 'structured', course: 'cy' }),
  L('ga', 'Irish', 'gle', 'Indo-European › Celtic', 'Ireland', 'latin', 'living', { tier: 'structured', course: 'ga' }),
  L('gd', 'Scottish Gaelic', 'gla', 'Indo-European › Celtic', 'Scotland', 'latin', 'endangered', { tier: 'structured', course: 'gd', endonym: 'Gàidhlig' }),
  L('br', 'Breton', 'bre', 'Indo-European › Celtic', 'Brittany', 'latin', 'endangered', { tier: 'structured', course: 'br', endonym: 'Brezhoneg' }),
  L('oc', 'Occitan', 'oci', 'Indo-European › Romance', 'Southern France', 'latin', 'endangered', { tier: 'structured', course: 'oc', endonym: 'Occitan' }),
  L('lt', 'Lithuanian', 'lit', 'Indo-European › Baltic', 'Lithuania', 'latin', 'living', { tier: 'structured', course: 'lt' }),
  L('lv', 'Latvian', 'lav', 'Indo-European › Baltic', 'Latvia', 'latin', 'living', { tier: 'structured', course: 'lv' }),
  L('sq', 'Albanian', 'sqi', 'Indo-European › Albanian', 'Albania, Kosovo', 'latin', 'living', { tier: 'structured', course: 'sq' }),
  L('zh', 'Mandarin Chinese', 'cmn', 'Sino-Tibetan', 'China, Taiwan, Singapore', 'han', 'living', { tier: 'structured', course: 'zh', endonym: '中文' }),
  L('yue', 'Cantonese', 'yue', 'Sino-Tibetan', 'Guangdong, Hong Kong, Macau', 'han', 'living', { tier: 'structured', course: 'yue' }),
  L('nan', 'Hokkien (Southern Min)', 'nan', 'Sino-Tibetan', 'Fujian, Taiwan, SE Asia', 'han', 'living', { tier: 'structured', course: 'nan', endonym: '台語' }),
  L('bo', 'Tibetan', 'bod', 'Sino-Tibetan', 'Tibet', 'tibetan', 'living'),
  L('hmn', 'Hmong', 'mww', 'Hmong-Mien', 'Laos, Vietnam, Thailand, China, United States', 'latin', 'living', { tier: 'structured', course: 'hmn', endonym: 'Hmoob' }),
  L('my', 'Burmese', 'mya', 'Sino-Tibetan', 'Myanmar', 'myanmar', 'living', { tier: 'structured', course: 'my' }),
  L('ja', 'Japanese', 'jpn', 'Japonic', 'Japan', 'japanese', 'living', { tier: 'structured', course: 'ja' }),
  L('ko', 'Korean', 'kor', 'Koreanic', 'Korea', 'hangul', 'living', { tier: 'structured', course: 'ko' }),
  L('vi', 'Vietnamese', 'vie', 'Austroasiatic', 'Vietnam', 'latin', 'living', { tier: 'structured', course: 'vi' }),
  L('km', 'Khmer', 'khm', 'Austroasiatic', 'Cambodia', 'khmer', 'living', { tier: 'structured', course: 'km' }),
  L('th', 'Thai', 'tha', 'Kra-Dai', 'Thailand', 'thai', 'living', { tier: 'structured', course: 'th' }),
  L('lo', 'Lao', 'lao', 'Kra-Dai', 'Laos', 'lao', 'living', { tier: 'structured', course: 'lo' }),
  L('id', 'Indonesian', 'ind', 'Austronesian', 'Indonesia', 'latin', 'living', { tier: 'structured', course: 'id' }),
  L('jv', 'Javanese', 'jav', 'Austronesian › Malayo-Polynesian', 'Java (Indonesia)', 'latin', 'living', { endonym: 'basa Jawa' , tier: 'structured', course: 'jv' }),
  L('su', 'Sundanese', 'sun', 'Austronesian › Malayo-Polynesian', 'West Java (Indonesia)', 'latin', 'living', { endonym: 'basa Sunda' , tier: 'structured', course: 'su' }),
  L('ms', 'Malay', 'zsm', 'Austronesian', 'Malaysia, Brunei', 'latin', 'living', { tier: 'structured', course: 'ms' }),
  L('min', 'Minangkabau', 'min', 'Austronesian › Malayic', 'West Sumatra (Indonesia)', 'latin', 'living', { tier: 'structured', course: 'min', endonym: 'Baso Minang' }),
  L('tl', 'Tagalog', 'tgl', 'Austronesian', 'Philippines', 'latin', 'living', { tier: 'structured', course: 'tl' }),
  L('ceb', 'Cebuano', 'ceb', 'Austronesian › Philippine', 'Visayas, Mindanao (Philippines)', 'latin', 'living', { endonym: 'Sinugbuanong Binisaya' , tier: 'structured', course: 'ceb' }),
  L('ilo', 'Ilocano', 'ilo', 'Austronesian › Philippine', 'Northern Luzon (Philippines)', 'latin', 'living', { tier: 'structured', course: 'ilo', endonym: 'Ilokano' }),
  L('hil', 'Hiligaynon', 'hil', 'Austronesian › Philippine', 'Western Visayas (Philippines)', 'latin', 'living', { tier: 'structured', course: 'hil', endonym: 'Ilonggo' }),
  L('tet', 'Tetum', 'tet', 'Austronesian', 'Timor-Leste', 'latin', 'living', { tier: 'structured', course: 'tet', endonym: 'Tetun' }),
  L('tpi', 'Tok Pisin', 'tpi', 'Creole › English-based', 'Papua New Guinea', 'latin', 'living', { endonym: 'Tok Pisin' , tier: 'structured', course: 'tpi' }),
  L('haw', 'Hawaiian', 'haw', 'Austronesian', 'Hawaiʻi', 'latin', 'endangered', { tier: 'structured', course: 'haw', endonym: 'ʻŌlelo Hawaiʻi' }),
  L('mi', 'Māori', 'mri', 'Austronesian', 'Aotearoa New Zealand', 'latin', 'living', { tier: 'structured', course: 'mi', endonym: 'Te reo Māori' }),
  L('sm', 'Samoan', 'smo', 'Austronesian', 'Samoa, American Samoa', 'latin', 'living', { tier: 'structured', course: 'sm', endonym: 'Gagana Sāmoa' }),
  L('fj', 'Fijian', 'fij', 'Austronesian', 'Fiji', 'latin', 'living', { tier: 'structured', course: 'fj', endonym: 'Na Vosa Vakaviti' }),
  L('to', 'Tongan', 'ton', 'Austronesian', 'Tonga', 'latin', 'living', { tier: 'structured', course: 'to', endonym: 'Lea faka-Tonga' }),
  L('mg', 'Malagasy', 'plt', 'Austronesian', 'Madagascar', 'latin', 'living', { tier: 'structured', course: 'mg' }),
  L('mn', 'Mongolian', 'khk', 'Mongolic', 'Mongolia', 'cyrillic', 'living', { tier: 'structured', course: 'mn' }),
  L('sw', 'Swahili', 'swh', 'Niger-Congo › Bantu', 'East Africa', 'latin', 'living', { tier: 'structured', course: 'sw' }),
  L('yo', 'Yoruba', 'yor', 'Niger-Congo', 'Nigeria, Benin', 'latin', 'living', { tier: 'structured', course: 'yo' }),
  L('ig', 'Igbo', 'ibo', 'Niger-Congo', 'Nigeria', 'latin', 'living', { tier: 'structured', course: 'ig' }),
  L('zu', 'Zulu', 'zul', 'Niger-Congo › Bantu', 'South Africa', 'latin', 'living', { tier: 'structured', course: 'zu' }),
  L('xh', 'Xhosa', 'xho', 'Niger-Congo › Bantu', 'South Africa', 'latin', 'living', { tier: 'structured', course: 'xh' }),
  L('sn', 'Shona', 'sna', 'Niger-Congo › Bantu', 'Zimbabwe', 'latin', 'living', { endonym: 'chiShona' , tier: 'structured', course: 'sn' }),
  L('ny', 'Chichewa', 'nya', 'Niger-Congo › Bantu', 'Malawi, Zambia, Mozambique', 'latin', 'living', { endonym: 'Chichewa' , tier: 'structured', course: 'ny' }),
  L('wo', 'Wolof', 'wol', 'Niger-Congo', 'Senegal, Gambia', 'latin', 'living', { tier: 'structured', course: 'wo', endonym: 'Wolof' }),
  L('ln', 'Lingala', 'lin', 'Niger-Congo › Bantu', 'DR Congo, Republic of the Congo', 'latin', 'living', { tier: 'structured', course: 'ln', endonym: 'Lingála' }),
  L('tw', 'Twi (Akan)', 'twi', 'Niger-Congo › Kwa', 'Ghana', 'latin', 'living', { tier: 'structured', course: 'tw', endonym: 'Twi' }),
  L('tn', 'Setswana', 'tsn', 'Niger-Congo › Bantu', 'Botswana, South Africa', 'latin', 'living', { tier: 'structured', course: 'tn', endonym: 'Setswana' }),
  L('st', 'Sesotho', 'sot', 'Niger-Congo › Bantu', 'Lesotho, South Africa', 'latin', 'living', { tier: 'structured', course: 'st', endonym: 'Sesotho' }),
  L('nso', 'Sepedi (Northern Sotho)', 'nso', 'Niger-Congo › Bantu', 'South Africa', 'latin', 'living', { tier: 'structured', course: 'nso', endonym: 'Sepedi' }),
  L('ss', 'siSwati', 'ssw', 'Niger-Congo › Bantu', 'Eswatini, South Africa', 'latin', 'living', { tier: 'structured', course: 'ss', endonym: 'siSwati' }),
  L('rw', 'Kinyarwanda', 'kin', 'Niger-Congo › Bantu', 'Rwanda', 'latin', 'living', { tier: 'structured', course: 'rw', endonym: 'Ikinyarwanda' }),
  L('rn', 'Kirundi', 'run', 'Niger-Congo › Bantu', 'Burundi', 'latin', 'living', { tier: 'structured', course: 'rn', endonym: 'Ikirundi' }),
  L('lg', 'Luganda', 'lug', 'Niger-Congo › Bantu', 'Uganda', 'latin', 'living', { tier: 'structured', course: 'lg', endonym: 'Oluganda' }),
  L('qu', 'Quechua (Southern)', 'quz', 'Quechuan', 'Andes', 'latin', 'living', { tier: 'structured', course: 'qu' }),
  L('gn', 'Guarani (Paraguayan)', 'gug', 'Tupian', 'Paraguay', 'latin', 'living', { tier: 'structured', course: 'gn', endonym: 'Avañe’ẽ' }),
  L('nv', 'Navajo', 'nav', 'Na-Dene', 'Southwestern United States', 'latin', 'endangered', { tier: 'structured', course: 'nv', endonym: 'Diné bizaad', note: 'Written units cover A1–A2 phrases and vocabulary; Tatoeba sentences continue after them.' }),
  L('chr', 'Cherokee', 'chr', 'Iroquoian', 'United States', 'cherokee', 'endangered'),
  L('iu', 'Inuktitut', 'iku', 'Eskimo-Aleut', 'Canadian Arctic', 'syllabics', 'living'),
  L('kl', 'Greenlandic', 'kal', 'Eskimo-Aleut', 'Greenland', 'latin', 'living'),
  L('nah', 'Nahuatl (Central)', 'nhn', 'Uto-Aztecan', 'Mexico', 'latin', 'living', { tier: 'structured', course: 'nah', endonym: 'Nahuatlahtolli' }),
  L('yua', 'Yucatec Maya', 'yua', 'Mayan', 'Mexico', 'latin', 'living'),
  L('ase', 'American Sign Language', 'ase', 'Sign language', 'United States, Canada', 'sign', 'living', { note: 'Needs licensed video; text-only lessons would be misleading.' }),
  L('eo', 'Esperanto', 'epo', 'Constructed', 'International', 'latin', 'living', { tier: 'structured', course: 'eo' }),
  // ——— Languages added 2026-11-30 with FLORES-200 reading courses only (no authored lessons yet) ———
  L('ace', 'Acehnese', 'ace', 'Austronesian › Malayo-Polynesian', 'Aceh (Indonesia)', 'latin', 'living'),
  L('ay', 'Aymara', 'ayr', 'Aymaran', 'Bolivia, Peru, Chile', 'latin', 'living'),
  L('azb', 'South Azerbaijani', 'azb', 'Turkic', 'Iran', 'arabic', 'living'),
  L('bm', 'Bambara', 'bam', 'Niger-Congo › Mande', 'Mali', 'latin', 'living', { tier: 'structured', course: 'bm', endonym: 'Bamanankan' }),
  L('ban', 'Balinese', 'ban', 'Austronesian › Malayo-Polynesian', 'Bali (Indonesia)', 'latin', 'living'),
  L('bem', 'Bemba', 'bem', 'Niger-Congo › Bantu', 'Zambia', 'latin', 'living'),
  L('bug', 'Buginese', 'bug', 'Austronesian › Malayo-Polynesian', 'South Sulawesi (Indonesia)', 'latin', 'living'),
  L('cjk', 'Chokwe', 'cjk', 'Niger-Congo › Bantu', 'Angola, DR Congo', 'latin', 'living'),
  L('dik', 'Dinka (Southwestern)', 'dik', 'Nilo-Saharan › Nilotic', 'South Sudan', 'latin', 'living'),
  L('dyu', 'Dyula', 'dyu', 'Niger-Congo › Mande', 'Côte d’Ivoire, Burkina Faso', 'latin', 'living'),
  L('dz', 'Dzongkha', 'dzo', 'Sino-Tibetan', 'Bhutan', 'tibetan', 'living'),
  L('ee', 'Ewe', 'ewe', 'Niger-Congo › Gbe', 'Ghana, Togo', 'latin', 'living'),
  L('fon', 'Fon', 'fon', 'Niger-Congo › Gbe', 'Benin', 'latin', 'living'),
  L('fur', 'Friulian', 'fur', 'Indo-European › Romance', 'Friuli (Italy)', 'latin', 'living', { tier: 'structured', course: 'fur', endonym: 'Furlan' }),
  L('hne', 'Chhattisgarhi', 'hne', 'Indo-European › Indo-Aryan', 'Chhattisgarh (India)', 'devanagari', 'living'),
  L('kac', 'Kachin (Jingpho)', 'kac', 'Sino-Tibetan', 'Kachin State (Myanmar)', 'latin', 'living'),
  L('kam', 'Kamba', 'kam', 'Niger-Congo › Bantu', 'Kenya', 'latin', 'living'),
  L('kbp', 'Kabiyè', 'kbp', 'Niger-Congo › Gur', 'Togo', 'latin', 'living'),
  L('ki', 'Kikuyu', 'kik', 'Niger-Congo › Bantu', 'Kenya', 'latin', 'living'),
  L('kmb', 'Kimbundu', 'kmb', 'Niger-Congo › Bantu', 'Angola', 'latin', 'living'),
  L('kg', 'Kikongo', 'kon', 'Niger-Congo › Bantu', 'DR Congo, Angola, Republic of the Congo', 'latin', 'living'),
  L('lmo', 'Lombard', 'lmo', 'Indo-European › Romance', 'Lombardy (Italy), Ticino (Switzerland)', 'latin', 'living'),
  L('lua', 'Tshiluba (Luba-Kasai)', 'lua', 'Niger-Congo › Bantu', 'DR Congo', 'latin', 'living'),
  L('luo', 'Dholuo', 'luo', 'Nilo-Saharan › Nilotic', 'Kenya, Tanzania', 'latin', 'living'),
  L('lus', 'Mizo', 'lus', 'Sino-Tibetan', 'Mizoram (India)', 'latin', 'living'),
  L('mag', 'Magahi', 'mag', 'Indo-European › Indo-Aryan', 'Bihar (India)', 'devanagari', 'living'),
  L('mni', 'Meitei (Manipuri)', 'mni', 'Sino-Tibetan', 'Manipur (India)', 'bengali', 'living', { note: 'FLORES text is in Bengali script; Meitei Mayek is also official.' }),
  L('mos', 'Mooré (Mossi)', 'mos', 'Niger-Congo › Gur', 'Burkina Faso', 'latin', 'living'),
  L('sg', 'Sango', 'sag', 'Creole › Ngbandi-based', 'Central African Republic', 'latin', 'living'),
  L('scn', 'Sicilian', 'scn', 'Indo-European › Romance', 'Sicily (Italy)', 'latin', 'living', { tier: 'structured', course: 'scn', endonym: 'Sicilianu' }),
  L('shn', 'Shan', 'shn', 'Kra-Dai › Tai', 'Shan State (Myanmar)', 'myanmar', 'living'),
  L('sd', 'Sindhi', 'snd', 'Indo-European › Indo-Aryan', 'Sindh (Pakistan), India', 'arabic', 'living', { tier: 'structured', course: 'sd', endonym: 'سنڌي' }),
  L('sc', 'Sardinian', 'srd', 'Indo-European › Romance', 'Sardinia (Italy)', 'latin', 'living', { tier: 'structured', course: 'sc', endonym: 'Sardu' }),
  L('taq', 'Tamasheq', 'taq', 'Afro-Asiatic › Berber', 'Mali, Niger', 'latin', 'living'),
  L('ts', 'Xitsonga', 'tso', 'Niger-Congo › Bantu', 'South Africa, Mozambique', 'latin', 'living', { tier: 'structured', course: 'ts', endonym: 'Xitsonga' }),
];

export const byId = Object.fromEntries(CATALOG.map(l => [l.id, l]));
// (pack languages are appended below)

export function facets() {
  const uniq = k => [...new Set(CATALOG.map(l => (k === 'family' ? l.family.split(' › ')[0] : l[k])))].sort();
  return { family: uniq('family'), script: uniq('script'), kind: Object.keys(KINDS), tier: Object.keys(TIERS) };
}

export function searchCatalog({ q = '', family = '', script = '', kind = '', tier = '' } = {}) {
  const needle = q.trim().toLowerCase();
  const order = { structured: 0, starter: 1, corpus: 2, catalog: 3 };
  return CATALOG.filter(l =>
    (!needle || [l.name, l.endonym, l.iso, l.region, l.family, l.group].some(v => v && String(v).toLowerCase().includes(needle))) &&
    (!family || l.family.startsWith(family)) &&
    (!script || l.script === script) &&
    (!kind || l.kind === kind) &&
    (!tier || l.tier === tier)
  ).sort((a, b) => order[a.tier] - order[b.tier] || a.name.localeCompare(b.name));
}

// ——— Attach Tatoeba sentence packs and list every pack language ———
const PACK_ALIAS = { ydd: 'yid', azj: 'aze', uzn: 'uzb', lav: 'lvs', khk: 'mon', quz: 'que', gug: 'grn', arb: 'ara', plt: 'mlg', pbt: 'pus', iku: 'ike', nhn: 'nah' };
const usedPacks = new Set();
const PACK_BY_ID = { 'cop-boh': 'cop_boh', 'cop-sah': 'cop_sah', chu: 'bib_chu' }; // Coptic SCRIPTORIUM / scripture packs
// Additional scripture packs (verse-aligned with the CC0 BSB English) that extend a language's course.
export const EXTRA_PACKS = { hbo: ['bib_hbo'], grc: ['bib_grc'], syc: ['bib_syc'], lat: ['bib_lat'], got: ['bib_got'] };
for (const [id, code] of Object.entries(PACK_BY_ID)) { const l = CATALOG.find(x => x.id === id); if (l && packByCode[code]) { l.pack = code; usedPacks.add(code); if (l.tier === 'catalog') { l.tier = 'corpus'; l.course = l.id; } } }
for (const codes of Object.values(EXTRA_PACKS)) codes.forEach(c => usedPacks.add(c));
for (const l of CATALOG) {
  const code = PACK_ALIAS[l.iso] || l.iso;
  if (l.pack || l.alias || l.parent || usedPacks.has(code) || !packByCode[code]) continue;
  l.pack = code; usedPacks.add(code);
  if (l.tier === 'catalog') { l.tier = 'corpus'; l.course = l.id; }
}
const TYPE_KIND = { L: 'living', E: 'historical', H: 'historical', A: 'historical', C: 'constructed' };
for (const p of PACKS) {
  if (usedPacks.has(p.code)) continue;
  const id = byId[p.code] ? `tt-${p.code}` : p.code;
  const entry = L(id, p.name, p.code, p.type === 'C' ? 'Constructed' : 'Not yet classified here', 'See Glottolog / Ethnologue', p.script, TYPE_KIND[p.type] || 'living', { tier: 'corpus', pack: p.code, course: id, auto: true });
  CATALOG.push(entry); byId[id] = entry; usedPacks.add(p.code);
}
// FLORES-200 reading packs (CC BY-SA 4.0): they extend a language that already has a course or a Tatoeba pack,
// and become the course itself for a catalogue language that had nothing to study yet. Runs after the loop above
// so languages that exist only through a Tatoeba pack are attached too.
for (const p of FLORES_PACKS) {
  const l = CATALOG.find(x => x.id === p.id);
  if (!l) continue;
  usedPacks.add(p.code);
  if (l.pack || l.course) (EXTRA_PACKS[l.id] ||= []).push(p.code);
  else { l.pack = p.code; l.tier = 'corpus'; l.course = l.id; }
}
// Written A1–C1 courses (30 November) for languages that entered the catalogue through a sentence pack:
// the pack's sentence units still follow the written units, but the entry is now a full course.
for (const id of ['nno', 'bos', 'ina', 'ido', 'sco', 'ast', 'war', 'tok', 'ile', 'vec', 'pnb', 'fao', 'crh', 'hyw', 'lfn', 'ber', 'shi', 'zgh', 'gos', 'sat']) if (byId[id]) { byId[id].tier = 'structured'; byId[id].course = id; }

// ——— Sub-varieties studied through a closely related course (clearly labelled “via …”) ———
const VIA = {
  'arb-classical': ['arb', 'Studied through the Modern Standard Arabic course (shared grammar and script); Classical-specific texts are not yet integrated.'],
  'arb-quranic': ['arb', 'Studied through the Modern Standard Arabic course; tajwīd and Qurʾānic vocabulary are not yet integrated.'],
  'apc-lb': ['apc', 'Studied through the general Levantine course; Lebanese-specific forms are noted where known.'],
  'apc-sy': ['apc', 'Studied through the general Levantine course (Damascus-leaning).'],
  'apc-ps': ['apc', 'Studied through the general Levantine course; Palestinian differences are noted where known.'],
  'apc-jo': ['apc', 'Studied through the general Levantine course; Jordanian differences are noted where known.'],
  aec: ['arz', 'Studied through the Cairene Egyptian course; Saʿīdi differences (e.g. ج as [ɟ]/[d͡ʒ], ق as [g]) are not covered.'],
  'cop-akh': ['cop-sah', 'Studied through the Sahidic course (closest literary dialect); Akhmimic orthography differs.'],
  'cop-fay': ['cop-sah', 'Studied through the Sahidic course; Fayyumic lambdacism (l for r) is not covered.'],
  'cop-lyc': ['cop-sah', 'Studied through the Sahidic course; Lycopolitan differences are not covered.'],
  'cop-lit': ['cop-boh', 'Liturgical reading is part of the Bohairic course.'],
  'grc-koine': ['grc', 'Studied through the Ancient Greek course (Koine texts included).'],
  'lat-eccl': ['lat', 'Studied through the Latin sentence course; ecclesiastical pronunciation is not covered.'],
};
for (const [id, [target, note]] of Object.entries(VIA)) {
  const l = byId[id], t = byId[target] || CATALOG.find(x => x.course === target);
  if (!l || !t || t.tier === 'catalog') continue;
  l.course = t.course || t.id; l.via = t.name; l.tier = t.tier; l.note = note; delete l.alias;
}

// ——— Glottolog identifiers, families and countries (Glottolog, CC BY 4.0) ———
let regionNames = null;
try { regionNames = new Intl.DisplayNames(['en'], { type: 'region' }); } catch { /* older engines */ }
for (const l of CATALOG) {
  const g = GLOTTO[l.iso];
  if (!g) continue;
  l.glottocode = g[0];
  if (l.auto) {
    if (l.kind !== 'constructed') l.family = g[1];
    if (g[2].length) l.region = g[2].map(c => { try { return regionNames?.of(c) || c; } catch { return c; } }).join(', ');
  }
}
