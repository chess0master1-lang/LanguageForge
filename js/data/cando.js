// Can-do self-assessment statements. The idea follows the CEFR self-assessment grid (Council of
// Europe); the wording here is LanguageForge's own. Self-assessment is quick and works for EVERY
// language, but it is self-report — the adaptive placement test (where a course exists) measures.

export const CANDO = {
  listening: [
    'I can understand very slow, clear speech about myself, my family and my immediate surroundings.',
    'I can follow short, clear messages and everyday phrases about shopping, work and my local area.',
    'I can follow the main points of clear standard speech on familiar topics, and of slow, clear broadcasts.',
    'I can follow extended speech, lectures, most TV news and films in the standard language.',
    'I can follow extended speech even when it isn’t clearly structured, and watch films without much effort.',
    'I have no difficulty understanding any spoken language, even fast native speech, once I’m used to the accent.',
  ],
  reading: [
    'I can read familiar names, words and very simple sentences such as signs and notices.',
    'I can read short, simple texts and find specific information in menus, timetables and short messages.',
    'I can understand everyday or work texts and descriptions of events, feelings and wishes.',
    'I can read articles and reports on current issues and contemporary prose.',
    'I can understand long, complex factual and literary texts and notice differences of style.',
    'I can read virtually anything with ease, including abstract, technical or linguistically complex texts.',
  ],
  speaking: [
    'I can use simple phrases about where I live and people I know, if the other person speaks slowly and helps.',
    'I can handle short social exchanges and describe my background and routine in simple terms.',
    'I can cope with most travel situations and join unprepared conversations on familiar topics, giving reasons and opinions.',
    'I can talk fluently and spontaneously with native speakers and give clear, detailed descriptions on many subjects.',
    'I can express myself fluently without obviously searching for words, socially and professionally.',
    'I can take part effortlessly in any conversation and convey fine shades of meaning precisely.',
  ],
  writing: [
    'I can write a short postcard or fill in a form with personal details.',
    'I can write short, simple notes and a very simple personal message.',
    'I can write simple connected text on familiar topics and letters describing experiences.',
    'I can write clear, detailed text on many subjects, such as an essay arguing for or against a view.',
    'I can write well-structured, detailed text on complex subjects, adapting my style to the reader.',
    'I can write smooth, complex texts, reports and summaries in an appropriate style.',
  ],
};

export const CANDO_SCRIPT = [
  'I recognise some of the letters.',
  'I can read every letter, slowly.',
  'I can read whole words at a normal pace.',
  'I can read connected text comfortably (without vowel marks where they are usually omitted).',
  'I can write fluently by hand and read ordinary handwriting.',
  'I can read any style, including calligraphy or manuscript hands.',
];

export const CANDO_TEXTUAL = {
  reading: [
    'I can read the script and recognise very common words.',
    'I can read short, simple sentences with a glossary.',
    'I can read simple narrative passages with a dictionary and grammar.',
    'I can read standard texts (e.g. a Gospel) with only occasional dictionary use.',
    'I can read complex, poetic or liturgical texts and discuss variant readings.',
    'I can read manuscripts and specialist literature independently.',
  ],
  grammar: [
    'I know the articles and personal pronouns.',
    'I know the basic verb tenses and sentence types.',
    'I can parse most nouns and verbs I meet.',
    'I can analyse the syntax of complex sentences.',
    'I recognise rare forms and dialectal variation.',
    'I can describe the grammar at a scholarly level.',
  ],
  writing: [
    'I can copy words accurately.',
    'I can translate simple phrases into the language.',
    'I can translate short sentences in both directions.',
    'I can translate standard passages accurately.',
    'I can compose original prose or verse in the language.',
    'I can produce text indistinguishable from a skilled historical writer.',
  ],
};

/** Skills to self-assess for a language (catalogue entry + optional course). */
export function candoSkills(cat, course) {
  const textual = course?.framework === 'textual' || ['classical', 'historical', 'liturgical'].includes(cat?.kind) && !['arb'].includes(cat?.id);
  const base = textual ? Object.entries(CANDO_TEXTUAL) : Object.entries(CANDO);
  const nonLatin = (course?.script || cat?.script) && (course?.script || cat?.script) !== 'latin';
  return [...base, ...(nonLatin ? [['script', CANDO_SCRIPT]] : [])];
}
