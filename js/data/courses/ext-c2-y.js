// C2 for Punjabi (unit 11): tone (the letters ਘ ਝ ਢ ਧ ਭ and ਹ), hearsay and doubt, idioms and proverbs, and switching
// register. Vocabulary and drill answers carry transliteration like the rest of the course; the transliteration
// follows the spelling, so the tone is described in the notes. Authored for LanguageForge (original examples and
// texts); pending native-speaker review.
import { V } from './_make.js';

const pa = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: tone, hearsay and idioms', goal: 'Hear and produce Punjabi tones, report hearsay and doubt, use idioms naturally, and move between everyday and formal Punjabi.', can: ['Pronounce the tones written with ਘ ਝ ਢ ਧ ਭ and ਹ: ਘੋੜਾ (horse) vs ਕੋੜਾ (whip)', 'Report and doubt: ਕਹਿੰਦੇ ਨੇ, ਸੁਣਿਆ ਹੈ, ਲੱਗਦਾ ਹੈ, … ਦੇ ਅਨੁਸਾਰ', 'Use idioms such as ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾਉਣਾ and ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ'] },
  ],
  vocab: [
    V('ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾਉਣਾ', 'to deceive (lit. to throw dust in the eyes)', 'phrase', 'idiom', 11, { tr: 'akkhā̃ vicc ghaṭṭā pāuṇā' }), V('ਨੱਕ ਵਿੱਚ ਦਮ ਕਰਨਾ', 'to drive someone up the wall', 'phrase', 'idiom', 11, { tr: 'nakk vicc dam karnā' }),
    V('ਆਪਣੇ ਮੂੰਹ ਮੀਆਂ ਮਿੱਠੂ ਬਣਨਾ', 'to blow one’s own trumpet', 'phrase', 'idiom', 11, { tr: 'āpṇe mū̃h mīā̃ miṭṭhū baṇnā' }), V('ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ', 'what you have at home seems worth little (lit. the hen at home is like lentils)', 'phrase', 'idiom', 11, { tr: 'ghar dī murgī dāl barābar' }),
    V('ਜਿਹੜੇ ਗੱਜਦੇ ਨੇ, ਉਹ ਵਰ੍ਹਦੇ ਨਹੀਂ', 'all talk and no action (lit. clouds that thunder don’t rain)', 'phrase', 'idiom', 11, { tr: 'jihṛe gajjde ne, uh varhde nahī̃' }),
    V('ਕਹਿੰਦੇ ਨੇ', 'they say; people say', 'phrase', 'academic', 11, { tr: 'kahinde ne', reg: 'informal' }), V('ਸੁਣਿਆ ਹੈ', 'I’ve heard (that)', 'phrase', 'academic', 11, { tr: 'suṇiā hai' }),
    V('ਲੱਗਦਾ ਹੈ', 'it seems (that)', 'phrase', 'academic', 11, { tr: 'laggdā hai' }), V('ਸ਼ਾਇਦ', 'perhaps', 'adv', 'academic', 11, { tr: 'shāid' }),
    V('ਅਨੁਸਾਰ', 'according to (after ਦੇ)', 'prep', 'academic', 11, { tr: 'anusār', reg: 'formal' }), V('ਇੱਕ ਪਾਸੇ', 'on the one hand', 'phrase', 'academic', 11, { tr: 'ikk pāse' }),
    V('ਦੂਜੇ ਪਾਸੇ', 'on the other hand', 'phrase', 'academic', 11, { tr: 'dūje pāse' }), V('ਫਿਰ ਵੀ', 'even so; nevertheless', 'phrase', 'academic', 11, { tr: 'phir vī' }),
    V('ਨਤੀਜੇ ਵਜੋਂ', 'as a result', 'phrase', 'academic', 11, { tr: 'natīje vajõ', reg: 'formal' }), V('ਅਫ਼ਵਾਹ', 'rumour', 'n', 'academic', 11, { tr: 'afvāh', gen: 'f' }),
    V('ਸਰੋਤ', 'source', 'n', 'academic', 11, { tr: 'sarot', gen: 'm' }), V('ਘੋੜਾ', 'horse (said with a low tone, like kòṛā)', 'n', 'academic', 11, { tr: 'ghoṛā', gen: 'm' }),
    V('ਕੋੜਾ', 'whip (no tone: koṛā)', 'n', 'academic', 11, { tr: 'koṛā', gen: 'm' }),
  ],
  grammar: [
    { id: 'pa-c2-tone', u: 11, level: 'C2', title: 'Tone: ਘ ਝ ਢ ਧ ਭ and ਹ', summary: 'Punjabi is a tonal language. At the start of a word, ਘ ਝ ਢ ਧ ਭ are no longer breathy: they sound like ਕ ਚ ਟ ਤ ਪ with a low tone (ਘੋੜਾ ≈ kòṛā). After a stressed vowel, ਹ and these letters give a high, falling tone instead (ਚਾਹ, ਕੱਲ੍ਹ, ਪੜ੍ਹਨਾ). The tone can change the meaning: ਘੋੜਾ (horse) vs ਕੋੜਾ (whip).',
      body: ['**Low tone**: at the start of a word, *ਘ ਝ ਢ ਧ ਭ* are said like *ਕ ਚ ਟ ਤ ਪ* with a low tone on the stressed syllable: *ਘਰ* (house) sounds like kàr, *ਘੋੜਾ* (horse) like kòṛā.',
        '**High tone**: *ਹ*, or one of these letters, after a stressed vowel gives a high, falling tone: *ਚਾਹ* (tea), *ਕੱਲ੍ਹ* (yesterday; tomorrow), *ਪੜ੍ਹਨਾ* (to read).',
        '**Meaning depends on it**: *ਘੋੜਾ* (horse) vs *ਕੋੜਾ* (whip); *ਘਰ* (house) vs *ਕਰ* (do!). The spelling keeps the old letters, so read ਘ as “k with a low tone”, not as a breathy gh.',
        '**Transliteration** in this course follows the spelling (*ghar*, *ghoṛā*), so listen to the audio or to native speakers for the tone.'],
      examples: [['ਮੇਰਾ ਘਰ ਪਿੰਡ ਵਿੱਚ ਹੈ।', 'My house is in the village. (ਘਰ ≈ kàr, low tone)'], ['ਉਸ ਦਾ ਘੋੜਾ ਬਹੁਤ ਤੇਜ਼ ਹੈ।', 'His horse is very fast. (ਘੋੜਾ ≈ kòṛā; without the tone it would be ਕੋੜਾ, a whip)'], ['ਚਾਹ ਪੀਓਗੇ?', 'Will you have some tea? (ਚਾਹ: high tone)']],
      drills: [{ p: 'Low tone at the start, “horse”: ___', a: ['ਘੋੜਾ', 'ghoṛā', 'ghora'] }, { p: 'Without the low tone it means “whip”: ___', a: ['ਕੋੜਾ', 'koṛā', 'kora'] }, { p: 'High tone at the end, “tea”: ___', a: ['ਚਾਹ', 'chāh', 'chah'] }],
      mistakes: [{ wrong: 'ਘਰ said as a breathy “ghar”', right: 'ਘਰ said as “kàr” with a low tone', why: 'Standard Punjabi lost the breathy voice of ਘ ਝ ਢ ਧ ਭ; the old letter now marks the tone.' }] },
    { id: 'pa-c2-hearsay', u: 11, level: 'C2', title: 'Hearsay, doubt and idioms', summary: 'Punjabi reports what others say with ਕਹਿੰਦੇ ਨੇ (they say) and ਸੁਣਿਆ ਹੈ (I’ve heard), softens claims with ਲੱਗਦਾ ਹੈ (it seems) and ਸ਼ਾਇਦ (perhaps), and formal writing uses … ਦੇ ਅਨੁਸਾਰ (according to). Idioms such as ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾਉਣਾ carry an argument in a few words.',
      body: ['**Hearsay**: *ਕਹਿੰਦੇ ਨੇ ਕਿ …* (they say that …) is everyday Punjabi; *ਸੁਣਿਆ ਹੈ ਕਿ …* (I’ve heard that …). Formal writing prefers *… ਦੇ ਅਨੁਸਾਰ* (according to …) and *ਦੱਸਿਆ ਜਾਂਦਾ ਹੈ ਕਿ …* (it is said that …).',
        '**Doubt**: *ਲੱਗਦਾ ਹੈ ਕਿ …* (it seems that …), *ਸ਼ਾਇਦ* (perhaps), *ਪਤਾ ਨਹੀਂ* (who knows).',
        '**Idioms**: *ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾਉਣਾ* (to deceive; lit. to throw dust in the eyes), *ਨੱਕ ਵਿੱਚ ਦਮ ਕਰਨਾ* (to drive someone up the wall), *ਆਪਣੇ ਮੂੰਹ ਮੀਆਂ ਮਿੱਠੂ ਬਣਨਾ* (to blow one’s own trumpet), *ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ* (what you have at home seems worth little).'],
      examples: [['ਕਹਿੰਦੇ ਨੇ ਕਿ ਨਵੀਂ ਸੜਕ ਅਗਲੇ ਸਾਲ ਬਣੇਗੀ।', 'They say the new road will be built next year.'], ['ਉਹ ਸਾਰਿਆਂ ਦੀਆਂ ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾ ਰਿਹਾ ਸੀ।', 'He was throwing dust in everyone’s eyes.'], ['ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ: ਸਾਨੂੰ ਆਪਣੀ ਬੋਲੀ ਦੀ ਕਦਰ ਨਹੀਂ।', 'What we have at home seems worth little: we don’t value our own language.']],
      drills: [{ p: '“They say”: ___ ਨੇ ਕਿ ਨਵੀਂ ਸੜਕ ਬਣੇਗੀ', a: ['ਕਹਿੰਦੇ', 'kahinde'] }, { p: 'To deceive: ਅੱਖਾਂ ਵਿੱਚ ___ ਪਾਉਣਾ', a: ['ਘੱਟਾ', 'ghaṭṭā', 'ghatta'] }, { p: '“It seems that …”: ___ ਹੈ ਕਿ …', a: ['ਲੱਗਦਾ', 'laggdā', 'lagda'] }],
      mistakes: [{ wrong: 'ਘਰ ਦਾ ਮੁਰਗਾ ਦਾਲ ਬਰਾਬਰ', right: 'ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ', why: 'Proverbs are fixed: the saying uses ਮੁਰਗੀ (hen), with ਦੀ agreeing with it.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ', lines: [
      ['A', 'ਸੁਣਿਆ ਹੈ ਕਿ ਤੇਰਾ ਚਾਚਾ ਕੈਨੇਡਾ ਤੋਂ ਵਾਪਸ ਆ ਰਿਹਾ ਹੈ?', 'I’ve heard your uncle is coming back from Canada?'],
      ['B', 'ਕਹਿੰਦੇ ਤਾਂ ਨੇ, ਪਰ ਉਹ ਹਰ ਸਾਲ ਇਹੀ ਕਹਿੰਦਾ ਹੈ। ਜਿਹੜੇ ਗੱਜਦੇ ਨੇ, ਉਹ ਵਰ੍ਹਦੇ ਨਹੀਂ।', 'So they say, but he says the same thing every year. All talk and no action.'],
      ['A', 'ਇਸ ਵਾਰ ਲੱਗਦਾ ਹੈ ਕਿ ਗੱਲ ਪੱਕੀ ਹੈ। ਉਸ ਨੇ ਪਿੰਡ ਵਾਲਾ ਘਰ ਠੀਕ ਕਰਵਾਉਣਾ ਸ਼ੁਰੂ ਕਰ ਦਿੱਤਾ ਹੈ।', 'This time it seems to be definite. He has started having the house in the village repaired.'],
      ['B', 'ਸ਼ਾਇਦ। ਪਰ ਉਹ ਆਪਣੇ ਮੂੰਹ ਮੀਆਂ ਮਿੱਠੂ ਵੀ ਬਹੁਤ ਬਣਦਾ ਹੈ। ਕੈਨੇਡਾ ਦੀਆਂ ਗੱਲਾਂ ਸੁਣ ਸੁਣ ਕੇ ਮੇਰੇ ਨੱਕ ਵਿੱਚ ਦਮ ਆ ਗਿਆ ਹੈ।', 'Maybe. But he also blows his own trumpet a lot. I’m sick and tired of hearing about Canada.'],
      ['A', 'ਹਾਹਾ! ਫਿਰ ਵੀ, ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ। ਪਿੰਡ ਵਿੱਚ ਰਹਿ ਕੇ ਸਾਨੂੰ ਪਿੰਡ ਦੀ ਕਦਰ ਨਹੀਂ।', 'Ha! Even so, we never value what we have at home. Living in the village, we don’t appreciate it.'],
      ['B', 'ਗੱਲ ਤਾਂ ਸੱਚ ਹੈ। ਚੱਲ, ਜਦੋਂ ਉਹ ਆਵੇਗਾ, ਉਸ ਨਾਲ ਚਾਹ ਪੀਣ ਚੱਲਾਂਗੇ।', 'That’s true. Come on, when he arrives, we’ll go and have tea with him.']],
      qs: [{ q: 'What has A heard?', a: ['B’s uncle is coming back from Canada'] }, { q: 'Why is B doubtful?', a: ['the uncle says the same every year'] }, { q: 'What makes A think it is definite this time?', a: ['he is having the village house repaired'] }, { q: 'What does B find tiring?', a: ['hearing about Canada', 'his boasting'] }] },
  ],
  scenarios: [
    { title: 'ਪੰਚਾਇਤ ਦੀ ਮੀਟਿੰਗ: ਪਾਣੀ', level: 'C2', setting: 'A village council (panchayat) meeting in Punjab about falling groundwater. The sarpanch (village head) asks for your view.', goal: 'Weigh both sides, answer a doubtful claim with evidence, propose a solution and close politely.',
      turns: [
        { bot: ['ਪਾਣੀ ਹਰ ਸਾਲ ਹੋਰ ਹੇਠਾਂ ਜਾ ਰਿਹਾ ਹੈ। ਤੁਹਾਡੀ ਕੀ ਰਾਏ ਹੈ?', 'The water table is dropping every year. What is your view?'], kw: [['ਇੱਕ ਪਾਸੇ', 'ਦੂਜੇ ਪਾਸੇ', 'ਝੋਨਾ', 'ਝੋਨੇ']], model: ['ਇੱਕ ਪਾਸੇ, ਝੋਨਾ ਸਾਡੀ ਕਮਾਈ ਦਾ ਵੱਡਾ ਸਾਧਨ ਹੈ। ਦੂਜੇ ਪਾਸੇ, ਝੋਨੇ ਨੂੰ ਬਹੁਤ ਜ਼ਿਆਦਾ ਪਾਣੀ ਚਾਹੀਦਾ ਹੈ।', 'On the one hand, paddy is a big source of our income. On the other hand, paddy needs a huge amount of water.'] },
        { bot: ['ਪਰ ਕਹਿੰਦੇ ਨੇ ਕਿ ਹੋਰ ਫ਼ਸਲਾਂ ਵਿੱਚ ਕੋਈ ਕਮਾਈ ਨਹੀਂ।', 'But they say there’s no money in other crops.'], kw: [['ਅਨੁਸਾਰ', 'ਮੱਕੀ', 'ਦਾਲਾਂ', 'ਭਾਅ']], model: ['ਇਹ ਪੂਰਾ ਸੱਚ ਨਹੀਂ। ਖੇਤੀ ਮਾਹਿਰਾਂ ਦੇ ਅਨੁਸਾਰ, ਮੱਕੀ ਅਤੇ ਦਾਲਾਂ ਵੀ ਚੰਗੀ ਕਮਾਈ ਦੇ ਸਕਦੀਆਂ ਹਨ, ਜੇ ਸਰਕਾਰ ਸਹੀ ਭਾਅ ਦੇਵੇ।', 'That’s not the whole truth. According to agricultural experts, maize and pulses can also bring a good income, if the government pays a fair price.'] },
        { bot: ['ਤਾਂ ਫਿਰ ਪਿੰਡ ਕੀ ਕਰੇ?', 'So what should the village do?'], kw: [['ਸੁਝਾਅ', 'ਤੁਪਕਾ ਸਿੰਚਾਈ', 'ਨਤੀਜੇ ਵਜੋਂ', 'ਬਚੇਗਾ']], model: ['ਮੇਰਾ ਸੁਝਾਅ ਹੈ ਕਿ ਅਸੀਂ ਕੁਝ ਖੇਤਾਂ ਵਿੱਚ ਤੁਪਕਾ ਸਿੰਚਾਈ ਸ਼ੁਰੂ ਕਰੀਏ। ਨਤੀਜੇ ਵਜੋਂ ਪਾਣੀ ਬਚੇਗਾ ਅਤੇ ਬਾਕੀ ਪਿੰਡ ਵੀ ਸਿੱਖੇਗਾ।', 'My suggestion is that we start drip irrigation in some fields. As a result water will be saved, and the rest of the village will learn too.'] },
        { bot: ['ਬਹੁਤ ਵਧੀਆ। ਅਗਲੀ ਮੀਟਿੰਗ ਵਿੱਚ ਇਸ ਉੱਤੇ ਫ਼ੈਸਲਾ ਕਰਾਂਗੇ।', 'Very good. We will decide on it at the next meeting.'], kw: [['ਧੰਨਵਾਦ', 'ਉਮੀਦ', 'ਫ਼ੈਸਲਾ']], model: ['ਧੰਨਵਾਦ, ਸਰਪੰਚ ਜੀ। ਉਮੀਦ ਹੈ ਕਿ ਫ਼ੈਸਲਾ ਸਾਰਿਆਂ ਦੇ ਭਲੇ ਵਿੱਚ ਹੋਵੇਗਾ।', 'Thank you, Sarpanch ji. I hope the decision will be for the good of all.'] },
      ] },
  ],
  texts: [
    { title: 'ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['ਕਈ ਪੰਜਾਬੀ ਘਰਾਂ ਵਿੱਚ ਅੱਜ ਬੱਚਿਆਂ ਨਾਲ ਅੰਗਰੇਜ਼ੀ ਜਾਂ ਹਿੰਦੀ ਵਿੱਚ ਗੱਲ ਕੀਤੀ ਜਾਂਦੀ ਹੈ।', 'In many Punjabi homes today, people talk to the children in English or Hindi.'],
        ['ਮਾਪੇ ਕਹਿੰਦੇ ਨੇ ਕਿ ਪੰਜਾਬੀ ਤਾਂ ਬੱਚੇ ਆਪੇ ਸਿੱਖ ਲੈਣਗੇ। ਪਰ ਲੱਗਦਾ ਹੈ ਕਿ ਅਜਿਹਾ ਹੋ ਨਹੀਂ ਰਿਹਾ: ਬਹੁਤ ਸਾਰੇ ਬੱਚੇ ਗੁਰਮੁਖੀ ਪੜ੍ਹ ਹੀ ਨਹੀਂ ਸਕਦੇ।', 'Parents say the children will pick up Punjabi on their own. But it seems this isn’t happening: many children cannot even read Gurmukhi.'],
        ['ਇੱਕ ਪਾਸੇ, ਅੰਗਰੇਜ਼ੀ ਨੌਕਰੀਆਂ ਅਤੇ ਵਿਦੇਸ਼ ਦੇ ਦਰਵਾਜ਼ੇ ਖੋਲ੍ਹਦੀ ਹੈ। ਦੂਜੇ ਪਾਸੇ, ਜਿਹੜਾ ਬੱਚਾ ਆਪਣੀ ਦਾਦੀ ਦੀਆਂ ਕਹਾਣੀਆਂ ਨਹੀਂ ਸਮਝਦਾ, ਉਹ ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਤੋਂ ਟੁੱਟ ਜਾਂਦਾ ਹੈ।', 'On the one hand, English opens the doors to jobs and to life abroad. On the other hand, a child who cannot understand their grandmother’s stories is cut off from their roots.'],
        ['ਘਰ ਦੀ ਮੁਰਗੀ ਦਾਲ ਬਰਾਬਰ: ਜਿਹੜੀ ਚੀਜ਼ ਸਾਡੇ ਕੋਲ ਹਮੇਸ਼ਾ ਹੈ, ਉਸ ਦੀ ਕਦਰ ਅਸੀਂ ਉਦੋਂ ਹੀ ਕਰਦੇ ਹਾਂ ਜਦੋਂ ਉਹ ਗੁਆਚ ਜਾਂਦੀ ਹੈ।', 'What we have at home seems worth little: we value the thing we always have only when it is lost.'],
        ['ਫਿਰ ਵੀ ਦੇਰ ਨਹੀਂ ਹੋਈ। ਹਰ ਰਾਤ ਇੱਕ ਪੰਜਾਬੀ ਕਹਾਣੀ ਕਾਫ਼ੀ ਹੈ।', 'Even so, it isn’t too late. One Punjabi story every night is enough.']],
      qs: [{ q: 'What language do many Punjabi families speak to their children?', a: ['English or Hindi'] }, { q: 'What do parents assume?', a: ['children will pick up Punjabi on their own'] }, { q: 'What is the cost of losing Punjabi, according to the writer?', a: ['children are cut off from their roots'] }, { q: 'What simple step does the writer suggest?', a: ['one Punjabi story every night'] }] },
    { title: 'ਦਾਦੀ ਦੀ ਫੁਲਕਾਰੀ', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['ਦਾਦੀ ਨੇ ਆਪਣੀ ਫੁਲਕਾਰੀ ਪੰਜਾਹ ਸਾਲ ਸੰਦੂਕ ਵਿੱਚ ਸਾਂਭ ਕੇ ਰੱਖੀ। ਕਹਿੰਦੇ ਨੇ ਉਸ ਨੇ ਇਹ ਆਪਣੇ ਵਿਆਹ ਤੋਂ ਪਹਿਲਾਂ ਆਪ ਕੱਢੀ ਸੀ।', 'Grandmother kept her phulkari carefully in a trunk for fifty years. They say she embroidered it herself before her wedding.'],
        ['ਜਦੋਂ ਮੇਰੀ ਭੈਣ ਦਾ ਵਿਆਹ ਹੋਇਆ, ਦਾਦੀ ਨੇ ਸੰਦੂਕ ਖੋਲ੍ਹਿਆ। ਕਮਰੇ ਵਿੱਚ ਪੁਰਾਣੇ ਰੇਸ਼ਮ ਦੀ ਖ਼ੁਸ਼ਬੂ ਫੈਲ ਗਈ।', 'When my sister got married, Grandmother opened the trunk. The scent of old silk filled the room.'],
        ['ਭੈਣ ਨੇ ਕਿਹਾ ਕਿ ਉਹ ਨਵਾਂ ਡਿਜ਼ਾਈਨਰ ਦੁਪੱਟਾ ਲਵੇਗੀ। ਦਾਦੀ ਨੇ ਕੁਝ ਨਹੀਂ ਕਿਹਾ, ਬੱਸ ਫੁਲਕਾਰੀ ਮੁੜ ਤਹਿ ਕਰ ਦਿੱਤੀ।', 'My sister said she would wear a new designer dupatta. Grandmother said nothing; she just folded the phulkari away again.'],
        ['ਵਿਆਹ ਵਾਲੇ ਦਿਨ ਸਵੇਰੇ ਭੈਣ ਚੁੱਪ-ਚਾਪ ਦਾਦੀ ਦੇ ਕਮਰੇ ਵਿੱਚ ਗਈ। ਜਦੋਂ ਉਹ ਬਾਹਰ ਆਈ, ਉਸ ਦੇ ਸਿਰ ਉੱਤੇ ਫੁਲਕਾਰੀ ਸੀ।', 'On the morning of the wedding, my sister quietly went into Grandmother’s room. When she came out, the phulkari was on her head.']],
      qs: [{ q: 'How long had Grandmother kept the phulkari?', a: ['fifty years'] }, { q: 'Who made it, according to family stories?', a: ['Grandmother herself, before her wedding'] }, { q: 'What did the sister first plan to wear?', a: ['a new designer dupatta'] }, { q: 'What did she wear in the end?', a: ['Grandmother’s phulkari'] }] },
  ],
  writing: [
    { id: 'pa-c2-lekh', level: 'C2', prompt: 'Write a short column (150–200 words): should young people in Punjab build their future at home instead of going abroad?', sub: 'Weigh both sides (ਇੱਕ ਪਾਸੇ / ਦੂਜੇ ਪਾਸੇ), report a claim with ਕਹਿੰਦੇ ਨੇ, use an idiom, and end with a clear position.', use: ['ਇੱਕ ਪਾਸੇ', 'ਦੂਜੇ ਪਾਸੇ', 'ਕਹਿੰਦੇ ਨੇ', 'ਫਿਰ ਵੀ'],
      model: ['ਪੰਜਾਬ ਦੇ ਹਰ ਪਿੰਡ ਵਿੱਚ ਕੋਈ ਨਾ ਕੋਈ ਘਰ ਬੰਦ ਪਿਆ ਹੈ, ਕਿਉਂਕਿ ਪਰਿਵਾਰ ਵਿਦੇਸ਼ ਚਲਾ ਗਿਆ ਹੈ। ਕਹਿੰਦੇ ਨੇ ਕਿ ਇੱਥੇ ਨੌਜਵਾਨਾਂ ਲਈ ਕੋਈ ਭਵਿੱਖ ਨਹੀਂ। ਇੱਕ ਪਾਸੇ, ਇਸ ਗੱਲ ਵਿੱਚ ਸੱਚਾਈ ਹੈ: ਨੌਕਰੀਆਂ ਘੱਟ ਹਨ ਅਤੇ ਖੇਤੀ ਹੁਣ ਪਹਿਲਾਂ ਵਰਗੀ ਲਾਭਦਾਇਕ ਨਹੀਂ ਰਹੀ। ਦੂਜੇ ਪਾਸੇ, ਵਿਦੇਸ਼ ਜਾਣ ਲਈ ਬਹੁਤ ਸਾਰੇ ਪਰਿਵਾਰ ਜ਼ਮੀਨ ਵੇਚ ਦਿੰਦੇ ਹਨ ਜਾਂ ਕਰਜ਼ਾ ਲੈਂਦੇ ਹਨ, ਅਤੇ ਕਈ ਏਜੰਟ ਉਨ੍ਹਾਂ ਦੀਆਂ ਅੱਖਾਂ ਵਿੱਚ ਘੱਟਾ ਪਾ ਕੇ ਪੈਸੇ ਲੁੱਟ ਲੈਂਦੇ ਹਨ। ਫਿਰ ਵੀ, ਮੈਂ ਕਿਸੇ ਨੂੰ ਜਾਣ ਤੋਂ ਨਹੀਂ ਰੋਕਾਂਗਾ। ਮੇਰਾ ਸੁਝਾਅ ਹੈ ਕਿ ਸਰਕਾਰ ਅਤੇ ਪਿੰਡ ਮਿਲ ਕੇ ਇੱਥੇ ਹੀ ਮੌਕੇ ਪੈਦਾ ਕਰਨ: ਛੋਟੇ ਕਾਰੋਬਾਰ, ਖੇਤੀ ਨਾਲ ਜੁੜੇ ਉਦਯੋਗ ਅਤੇ ਚੰਗੀ ਸਿੱਖਿਆ। ਘਰ ਦੀ ਮੁਰਗੀ ਨੂੰ ਦਾਲ ਬਰਾਬਰ ਨਾ ਸਮਝੀਏ; ਪੰਜਾਬ ਦੀ ਮਿੱਟੀ ਵਿੱਚ ਅਜੇ ਵੀ ਬਹੁਤ ਕੁਝ ਉੱਗ ਸਕਦਾ ਹੈ।',
        'In every village in Punjab some house stands locked, because the family has gone abroad. They say there is no future here for young people. On the one hand, there is truth in this: jobs are scarce and farming is no longer as profitable as it was. On the other hand, to go abroad many families sell land or take on debt, and some agents throw dust in their eyes and rob them of their money. Even so, I would not stop anyone from going. My suggestion is that the government and the villages together create opportunities here: small businesses, farm-related industries and good education. Let us not treat what we have at home as worth little; a great deal can still grow in Punjab’s soil.'] },
    { id: 'pa-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the village school, then a message to a friend.', sub: 'Because of rain, the annual sports day on Saturday 6 December moves to Saturday 13 December at 10 a.m.; parents are invited. Version 1 is formal (ਸੂਚਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ, ਨਤੀਜੇ ਵਜੋਂ, ਬੇਨਤੀ ਹੈ); version 2 is informal, with ਕਹਿੰਦੇ ਨੇ and ਸ਼ਾਇਦ. Keep the facts identical.', use: ['ਨਤੀਜੇ ਵਜੋਂ', 'ਕਹਿੰਦੇ ਨੇ', 'ਸ਼ਾਇਦ'],
      model: ['1) ਸੂਚਨਾ: ਸਾਰੇ ਮਾਪਿਆਂ ਨੂੰ ਸੂਚਿਤ ਕੀਤਾ ਜਾਂਦਾ ਹੈ ਕਿ ਮੀਂਹ ਕਾਰਨ ਸਕੂਲ ਦਾ ਸਾਲਾਨਾ ਖੇਡ ਦਿਵਸ ਸ਼ਨੀਵਾਰ, 6 ਦਸੰਬਰ ਨੂੰ ਨਹੀਂ ਹੋਵੇਗਾ। ਨਤੀਜੇ ਵਜੋਂ ਇਹ ਸਮਾਗਮ ਸ਼ਨੀਵਾਰ, 13 ਦਸੰਬਰ ਨੂੰ ਸਵੇਰੇ 10 ਵਜੇ ਹੋਵੇਗਾ। ਸਾਰੇ ਮਾਪਿਆਂ ਨੂੰ ਪਹੁੰਚਣ ਦੀ ਬੇਨਤੀ ਹੈ। ਪ੍ਰਿੰਸੀਪਲ  2) ਓਏ, ਸੁਣ! ਕਹਿੰਦੇ ਨੇ ਮੀਂਹ ਕਰਕੇ 6 ਦਸੰਬਰ ਵਾਲਾ ਖੇਡ ਦਿਵਸ ਰੱਦ ਹੋ ਗਿਆ। ਇਸ ਲਈ ਹੁਣ ਅਗਲੇ ਸ਼ਨੀਵਾਰ, 13 ਨੂੰ, ਸਵੇਰੇ 10 ਵਜੇ ਹੋਵੇਗਾ। ਸ਼ਾਇਦ ਤੇਰਾ ਮੁੰਡਾ ਇਸ ਵਾਰ ਦੌੜ ਜਿੱਤ ਜਾਵੇ! ਤੂੰ ਆਵੇਂਗਾ ਨਾ?',
        '1) Notice: All parents are informed that because of rain the school’s annual sports day will not take place on Saturday 6 December. As a result, the event will be held on Saturday 13 December at 10 a.m. All parents are requested to attend. Principal  2) Hey, listen! They say the sports day on the 6th has been called off because of the rain. So now it’ll be next Saturday, the 13th, at 10 in the morning. Maybe your boy will win the race this time! You’re coming, right?'] },
  ],
};

export const EXT_C2_Y = { pa };
