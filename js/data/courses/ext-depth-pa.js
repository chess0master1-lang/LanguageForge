import { depthBlock } from './_depth.js';

// Punjabi (Gurmukhi) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_PA = depthBlock('pa', 23, {
  conn: { label: 'ਭਾਵੇਂ, ਦੇ ਬਾਵਜੂਦ, ਤਾਂ ਜੋ', can: ['Use bhāvẽ … phir vī and de bāvajūd', 'Use tā̃ jo for purpose', 'Use is laī, sagõ, is tõ ilāvā'],
    words: [ ['ਦੇ ਬਾਵਜੂਦ', 'despite', 'postp', 'de bāvajūd'], ['ਤਾਂ ਜੋ', 'so that', 'conj', 'tā̃ jo'], ['ਇਸ ਤੋਂ ਇਲਾਵਾ', 'besides; moreover', 'phrase', 'is tõ ilāvā']],
    summary: 'ਭਾਵੇਂ ਮੀਂਹ ਪੈ ਰਿਹਾ ਸੀ, ਫਿਰ ਵੀ ਅਸੀਂ ਸੈਰ ਕਰਨ ਗਏ (although it was raining, we still went for a walk); ਮੀਂਹ ਦੇ ਬਾਵਜੂਦ ਮੈਚ ਹੋਇਆ (despite the rain the match took place).',
    body: ['**Although**: *ਭਾਵੇਂ …, ਫਿਰ ਵੀ …*; **despite**: noun + *ਦੇ ਬਾਵਜੂਦ*.', '**Purpose**: *ਤਾਂ ਜੋ* + subjunctive: *ਤਾਂ ਜੋ ਦੇਰ ਨਾ ਹੋਵੇ*.', '**Linking**: *ਇਸ ਲਈ* (so), *ਸਗੋਂ* (rather, on the contrary), *ਇਸ ਤੋਂ ਇਲਾਵਾ* (moreover).'],
    ex: [['ਭਾਵੇਂ ਮੀਂਹ ਪੈ ਰਿਹਾ ਸੀ, ਫਿਰ ਵੀ ਅਸੀਂ ਸੈਰ ਕਰਨ ਗਏ।', 'bhāvẽ mī̃h pai rihā sī, phir vī asī̃ sair karan gae. — Although it was raining, we still went for a walk.'], ['ਮੀਂਹ ਦੇ ਬਾਵਜੂਦ ਮੈਚ ਹੋਇਆ।', 'mī̃h de bāvajūd maic hoiā. — Despite the rain, the match took place.'], ['ਮੈਂ ਜਲਦੀ ਉੱਠਦਾ ਹਾਂ ਤਾਂ ਜੋ ਦੇਰ ਨਾ ਹੋਵੇ।', 'ma͠i jaldī uṭṭhdā hā̃ tā̃ jo der nā hove. — I get up early so that I’m not late.']],
    drills: [['although: ___', ['ਭਾਵੇਂ', 'bhāvẽ', 'bhaven']], ['so that: ___ ਜੋ', ['ਤਾਂ', 'tā̃', 'taan', 'tan']]] },
  arg: { can: ['Use ikk pāse … dūje pāse', 'Use merī rāe vicc, sankhep vicc'],
    words: [ ['ਮੇਰੀ ਰਾਏ ਵਿੱਚ', 'in my opinion', 'phrase', 'merī rāe vicc'], ['ਸੰਖੇਪ ਵਿੱਚ', 'in short', 'phrase', 'sankhep vicc']],
    summary: 'ਪਹਿਲੀ ਗੱਲ, ਦੂਜੀ ਗੱਲ; ਇੱਕ ਪਾਸੇ … ਦੂਜੇ ਪਾਸੇ; ਮੇਰੀ ਰਾਏ ਵਿੱਚ; ਇਸ ਲਈ; ਸੰਖੇਪ ਵਿੱਚ.',
    body: ['**Ordering**: *ਪਹਿਲੀ ਗੱਲ, ਦੂਜੀ ਗੱਲ, ਇਸ ਤੋਂ ਇਲਾਵਾ, ਅਖ਼ੀਰ ਵਿੱਚ* (finally).', '**Balancing**: *ਇੱਕ ਪਾਸੇ …, ਦੂਜੇ ਪਾਸੇ …*.', '**Positioning**: *ਮੇਰੀ ਰਾਏ ਵਿੱਚ* (in my opinion), *ਮਿਸਾਲ ਵਜੋਂ*, *ਇਸ ਲਈ* (so), *ਸੰਖੇਪ ਵਿੱਚ* (in short).'],
    ex: [['ਇੱਕ ਪਾਸੇ ਵੱਡੇ ਸ਼ਹਿਰ ਵਿੱਚ ਕੰਮ ਹੈ, ਦੂਜੇ ਪਾਸੇ ਉੱਥੇ ਰਹਿਣਾ ਮਹਿੰਗਾ ਹੈ।', 'ikk pāse vaḍḍe śahir vicc kamm hai, dūje pāse utthe rahiṇā mahingā hai. — On the one hand the big city has work; on the other, living there is expensive.'], ['ਮੇਰੀ ਰਾਏ ਵਿੱਚ ਸਿੱਖਿਆ ਸਭ ਤੋਂ ਜ਼ਰੂਰੀ ਹੈ।', 'merī rāe vicc sikkhiā sabh tõ zarūrī hai. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___ ਪਾਸੇ', ['ਦੂਜੇ', 'dūje', 'duje']], ['in short: ___ ਵਿੱਚ', ['ਸੰਖੇਪ', 'sankhep']]] },
  hedge: { label: 'ਸ਼ਾਇਦ, ਲੱਗਦਾ ਹੈ, ਕਿਹਾ ਜਾਂਦਾ ਹੈ', can: ['Use śāid and laggdā hai', 'Use kihā jāndā hai ki'],
    words: [ ['ਕਿਹਾ ਜਾਂਦਾ ਹੈ', 'it is said', 'phrase', 'kihā jāndā hai']],
    summary: 'ਸ਼ਾਇਦ (perhaps); ਲੱਗਦਾ ਹੈ … (it seems …); ਕਿਹਾ ਜਾਂਦਾ ਹੈ ਕਿ … (it is said that …).',
    body: ['**Probability**: *ਜ਼ਰੂਰ* (surely), *ਸ਼ਾਇਦ* (perhaps), *ਹੋਣਾ ਏ / ਹੋਵੇਗਾ* (must be, probably).', '**Seeming**: *ਲੱਗਦਾ ਹੈ …*.', '**Hearsay and distance**: *ਕਿਹਾ ਜਾਂਦਾ ਹੈ ਕਿ …*, *ਸੁਣਿਆ ਹੈ* (I’ve heard), and the hearsay forms from unit 11.'],
    ex: [['ਲੱਗਦਾ ਹੈ ਮੀਟਿੰਗ ਅੱਗੇ ਪੈ ਜਾਵੇਗੀ।', 'laggdā hai mīṭing agge pai jāvegī. — It seems the meeting will be postponed.'], ['ਕਿਹਾ ਜਾਂਦਾ ਹੈ ਕਿ ਇਹ ਗੁਰਦੁਆਰਾ ਬਹੁਤ ਪੁਰਾਣਾ ਹੈ।', 'kihā jāndā hai ki ih gurduārā bahut purāṇā hai. — This gurdwara is said to be very old.']],
    drills: [['perhaps: ___', ['ਸ਼ਾਇਦ', 'śāid', 'shayad', 'shaid']], ['it seems: ___ ਹੈ', ['ਲੱਗਦਾ', 'laggdā', 'lagda']]] },
  dis: { label: 'ਇਹ ਸਹੀ ਹੈ … ਪਰ', can: ['Concede with ih sahī hai ki … par', 'Disagree with ma͠i pūrī tarhā̃ sahimat nahī̃'],
    words: [['ਸਹਿਮਤ', 'in agreement', 'adj', 'sahimat'], ['ਇਤਰਾਜ਼', 'objection', 'n', 'itrāz']],
    summary: 'ਇਹ ਸਹੀ ਹੈ ਕਿ ਇਹ ਮਹਿੰਗਾ ਹੈ, ਪਰ ਇਸ ਦਾ ਫ਼ਾਇਦਾ ਹੋਵੇਗਾ (it’s true it’s expensive, but it will pay off); ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਹਿਮਤ ਨਹੀਂ ਹਾਂ (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *ਇਹ ਸਹੀ ਹੈ ਕਿ …, ਪਰ …*, *ਤੁਹਾਡੀ ਗੱਲ ਠੀਕ ਹੈ, ਫਿਰ ਵੀ …*.', '**Disagree politely**: *ਮੈਂ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਹਿਮਤ ਨਹੀਂ ਹਾਂ*, *ਮੈਂ ਇਸ ਨੂੰ ਥੋੜ੍ਹਾ ਵੱਖਰਾ ਵੇਖਦਾ ਹਾਂ*.', '**Steer the discussion**: *ਅਸਲ ਗੱਲ ਵੱਲ ਮੁੜੀਏ* (let’s get back to the real point).'],
    ex: [['ਇਹ ਸਹੀ ਹੈ ਕਿ ਇਹ ਮਹਿੰਗਾ ਹੈ, ਪਰ ਇਸ ਦਾ ਫ਼ਾਇਦਾ ਹੋਵੇਗਾ।', 'ih sahī hai ki ih mahingā hai, par is dā fāidā hovegā. — It’s true it’s expensive, but it will pay off.'], ['ਮੈਂ ਤੁਹਾਡੇ ਨਾਲ ਪੂਰੀ ਤਰ੍ਹਾਂ ਸਹਿਮਤ ਨਹੀਂ ਹਾਂ।', 'ma͠i tuhāḍe nāl pūrī tarhā̃ sahimat nahī̃ hā̃. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['ਸਹਿਮਤ', 'sahimat']], ['objection: ___', ['ਇਤਰਾਜ਼', 'itrāz', 'itraz']]] },
  text: { title: 'ਆਨਲਾਈਨ ਪੜ੍ਹਾਈ: ਇੱਕ ਰਾਏ', paras: [
    ['ਇੱਕ ਪਾਸੇ ਆਨਲਾਈਨ ਪੜ੍ਹਾਈ ਨੇ ਪਿੰਡਾਂ ਦੇ ਵਿਦਿਆਰਥੀਆਂ ਨੂੰ ਪੜ੍ਹਨ ਦਾ ਮੌਕਾ ਦਿੱਤਾ, ਦੂਜੇ ਪਾਸੇ ਹਰ ਘਰ ਵਿੱਚ ਚੰਗਾ ਇੰਟਰਨੈੱਟ ਨਹੀਂ ਹੈ।', 'ikk pāse ānlāīn paṛhāī ne piṇḍā̃ de vidiārthīā̃ nū̃ paṛhan dā maukā dittā, dūje pāse har ghar vicc cangā iṇṭarneṭ nahī̃ hai. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['ਭਾਵੇਂ ਵੀਡੀਓ ਤੋਂ ਬਹੁਤ ਕੁਝ ਸਿੱਖਿਆ ਜਾ ਸਕਦਾ ਹੈ, ਫਿਰ ਵੀ ਅਧਿਆਪਕ ਦੀ ਥਾਂ ਕੋਈ ਨਹੀਂ ਲੈ ਸਕਦਾ।', 'bhāvẽ vīḍīo tõ bahut kujh sikkhiā jā sakdā hai, phir vī adhiāpak dī thā̃ koī nahī̃ lai sakdā. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['ਇਸ ਲਈ ਮੇਰੀ ਰਾਏ ਵਿੱਚ ਦੋਵਾਂ ਨੂੰ ਮਿਲਾ ਕੇ ਚੱਲਣਾ ਸਭ ਤੋਂ ਵਧੀਆ ਹੈ।', 'is laī merī rāe vicc dovā̃ nū̃ milā ke callṇā sabh tõ vadhīā hai. — So, in my opinion, combining both is best.']] },
});
