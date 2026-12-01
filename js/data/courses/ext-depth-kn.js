import { depthBlock } from './_depth.js';

// Kannada B2 → C1 depth (connectors, argument, hedging with the hearsay suffix -ante, disagreement) with a C1 opinion
// text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KN = depthBlock('kn', 21, {
  conn: { label: '-ಅರೂ, -ಅದಂತೆ, ಆದ್ದರಿಂದ', can: ['Use the concessive -arū (even though)', 'Use -adante for “so as not to”', 'Use āddarinda, ādare, allade'],
    words: [],
    summary: 'ಮಳೆ ಬರುತ್ತಿದ್ದರೂ ನಾವು ವಾಕಿಂಗ್ ಹೋದೆವು (even though it was raining, we went for a walk); ತಡವಾಗದಂತೆ ನಾನು ಬೇಗ ಏಳುತ್ತೇನೆ (I get up early so as not to be late).',
    body: ['**Even though / despite**: conditional + *-ಊ*: *ಬರುತ್ತಿದ್ದರೂ*, *ಮಳೆಯಿದ್ದರೂ*.', '**Purpose**: *-ಅಲು* (in order to) and *-ಅದಂತೆ* (so as not to): *ತಡವಾಗದಂತೆ*.', '**Linking**: *ಆದ್ದರಿಂದ* (therefore), *ಆದರೆ* (but), *ಅಲ್ಲದೆ* (moreover).'],
    ex: [['ಮಳೆ ಬರುತ್ತಿದ್ದರೂ ನಾವು ವಾಕಿಂಗ್ ಹೋದೆವು.', 'maḷe baruttiddarū nāvu vākiṅg hōdevu. — Even though it was raining, we went for a walk.'], ['ಮಳೆಯಿದ್ದರೂ ಪಂದ್ಯ ನಡೆಯಿತು.', 'maḷeyiddarū pandya naḍeyitu. — Despite the rain, the match took place.'], ['ತಡವಾಗದಂತೆ ನಾನು ಬೇಗ ಏಳುತ್ತೇನೆ.', 'taḍavāgadante nānu bēga ēḷuttēne. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['ಆದ್ದರಿಂದ', 'āddarinda', 'addarinda']], ['but: ___', ['ಆದರೆ', 'ādare', 'adare']]] },
  arg: { can: ['Use ondu kaḍe … innondu kaḍe', 'Use nanna abhiprāyadalli, saṅkṣēpavāgi'],
    words: [['ಒಂದು ಕಡೆ', 'on the one hand', 'phrase', 'ondu kaḍe'], ['ಇನ್ನೊಂದು ಕಡೆ', 'on the other hand', 'phrase', 'innondu kaḍe'], ['ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ', 'in my opinion', 'phrase', 'nanna abhiprāyadalli']],
    summary: 'ಮೊದಲನೆಯದಾಗಿ, ಎರಡನೆಯದಾಗಿ; ಒಂದು ಕಡೆ … ಇನ್ನೊಂದು ಕಡೆ; ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ; ಆದ್ದರಿಂದ; ಸಂಕ್ಷೇಪವಾಗಿ.',
    body: ['**Ordering**: *ಮೊದಲನೆಯದಾಗಿ, ಎರಡನೆಯದಾಗಿ, ಅಲ್ಲದೆ, ಕೊನೆಯದಾಗಿ* (finally).', '**Balancing**: *ಒಂದು ಕಡೆ …, ಇನ್ನೊಂದು ಕಡೆ …*.', '**Positioning**: *ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ* (in my opinion), *ಉದಾಹರಣೆಗೆ*, *ಆದ್ದರಿಂದ* (therefore), *ಸಂಕ್ಷೇಪವಾಗಿ* (in short).'],
    ex: [['ಒಂದು ಕಡೆ ದೊಡ್ಡ ನಗರದಲ್ಲಿ ಕೆಲಸ ಸಿಗುತ್ತದೆ, ಇನ್ನೊಂದು ಕಡೆ ಅಲ್ಲಿ ಜೀವನ ದುಬಾರಿ.', 'ondu kaḍe doḍḍa nagaradalli kelasa siguttade, innondu kaḍe alli jīvana dubāri. — On the one hand you find work in a big city; on the other, life there is expensive.'], ['ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ ಶಿಕ್ಷಣ ಅತ್ಯಂತ ಮುಖ್ಯ.', 'nanna abhiprāyadalli śikṣaṇa atyanta mukhya. — In my opinion, education matters most.']],
    drills: [['for example: ___', ['ಉದಾಹರಣೆಗೆ', 'udāharaṇege', 'udaharanege']], ['in short: ___', ['ಸಂಕ್ಷೇಪವಾಗಿ', 'saṅkṣēpavāgi', 'sankshepavagi']]] },
  hedge: { label: 'ಬಹುಶಃ, ಅನ್ನಿಸುತ್ತದೆ, -ಅಂತೆ', can: ['Use bahuśaḥ and … annisuttade', 'Report hearsay with the suffix -ante'],
    words: [['ಬಹುಶಃ', 'perhaps; probably', 'adv', 'bahuśaḥ'], ['ಅನ್ನಿಸುತ್ತದೆ', 'it seems; I feel', 'v', 'annisuttade']],
    summary: 'ಬಹುಶಃ (probably); … ಎಂದು ಅನ್ನಿಸುತ್ತದೆ (it seems that …); … -ಅಂತೆ (reportedly).',
    body: ['**Probability**: *ಖಂಡಿತ* (certainly), *ಬಹುಶಃ* (probably, perhaps).', '**Seeming**: *… ಎಂದು ಅನ್ನಿಸುತ್ತದೆ*.', '**Hearsay**: the suffix *-ಅಂತೆ* (reportedly): *ಸಾವಿರ ವರ್ಷವಂತೆ*; formal *ಎಂದು ಹೇಳಲಾಗುತ್ತದೆ*.'],
    ex: [['ಸಭೆ ಮುಂದೂಡಲಾಗುವುದು ಎಂದು ಅನ್ನಿಸುತ್ತದೆ.', 'sabhe mundūḍalāguvudu endu annisuttade. — It seems the meeting will be postponed.'], ['ಈ ದೇವಾಲಯಕ್ಕೆ ಸಾವಿರ ವರ್ಷವಂತೆ.', 'ī dēvālayakke sāvira varṣavante. — This temple is reportedly a thousand years old.']],
    drills: [['probably: ___', ['ಬಹುಶಃ', 'bahuśaḥ', 'bahusha']], ['it seems: ___', ['ಅನ್ನಿಸುತ್ತದೆ', 'annisuttade']]] },
  dis: { label: 'ನಿಜ … ಆದರೆ', can: ['Concede with … embudu nija, ādare', 'Disagree with sampūrṇavāgi oppuvudilla'],
    words: [['ಒಪ್ಪು', 'to agree', 'v', 'oppu']],
    summary: 'ಬೆಲೆ ಹೆಚ್ಚು ಎಂಬುದು ನಿಜ, ಆದರೆ ಅದು ಲಾಭದಾಯಕ (it’s true the price is high, but it pays off); ನಾನು ಸಂಪೂರ್ಣವಾಗಿ ಒಪ್ಪುವುದಿಲ್ಲ (I don’t fully agree).',
    body: ['**Concede, then counter**: *… ಎಂಬುದು ನಿಜ, ಆದರೆ …*.', '**Disagree politely**: *ನಾನು ಸಂಪೂರ್ಣವಾಗಿ ಒಪ್ಪುವುದಿಲ್ಲ*, *ನಾನು ಇದನ್ನು ಸ್ವಲ್ಪ ಬೇರೆ ರೀತಿಯಲ್ಲಿ ನೋಡುತ್ತೇನೆ*.', '**Steer the discussion**: *ಮುಖ್ಯ ವಿಷಯಕ್ಕೆ ಹಿಂತಿರುಗೋಣ* (let’s return to the main point).'],
    ex: [['ಬೆಲೆ ಹೆಚ್ಚು ಎಂಬುದು ನಿಜ, ಆದರೆ ಅದು ಲಾಭದಾಯಕ.', 'bele heccu embudu nija, ādare adu lābhadāyaka. — It’s true the price is high, but it pays off.'], ['ನಾನು ನಿಮ್ಮೊಂದಿಗೆ ಸಂಪೂರ್ಣವಾಗಿ ಒಪ್ಪುವುದಿಲ್ಲ.', 'nānu nimmondige sampūrṇavāgi oppuvudilla. — I don’t fully agree with you.']],
    drills: [['true: ___', ['ನಿಜ', 'nija']], ['to agree: ___', ['ಒಪ್ಪು', 'oppu']]] },
  text: { title: 'ಆನ್‌ಲೈನ್ ಶಿಕ್ಷಣ: ಒಂದು ಅಭಿಪ್ರಾಯ', paras: [
    ['ಒಂದು ಕಡೆ ಆನ್‌ಲೈನ್ ಶಿಕ್ಷಣ ಹಳ್ಳಿಯ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಕಲಿಯುವ ಅವಕಾಶ ನೀಡಿತು, ಇನ್ನೊಂದು ಕಡೆ ಎಲ್ಲಾ ಮನೆಗಳಲ್ಲೂ ಒಳ್ಳೆಯ ಇಂಟರ್ನೆಟ್ ಇಲ್ಲ.', 'ondu kaḍe ānlain śikṣaṇa haḷḷiya vidyārthigaḷige kaliyuva avakāśa nīḍitu, innondu kaḍe ellā manegaḷallū oḷḷeya iṇṭarneṭ illa. — On the one hand, online learning gave village students a chance to learn; on the other, not every home has good internet.'],
    ['ವಿಡಿಯೋಗಳಿಂದ ಬಹಳಷ್ಟು ಕಲಿಯಬಹುದಾದರೂ, ಶಿಕ್ಷಕರ ಸ್ಥಾನವನ್ನು ಯಾವುದೂ ತುಂಬಲಾರದು.', 'viḍiyōgaḷinda bahaḷaṣṭu kaliyabahudādarū, śikṣakara sthānavannu yāvudū tumbalāradu. — Even though much can be learned from videos, nothing can fill the teacher’s place.'],
    ['ಆದ್ದರಿಂದ ನನ್ನ ಅಭಿಪ್ರಾಯದಲ್ಲಿ ಎರಡನ್ನೂ ಸೇರಿಸುವುದು ಉತ್ತಮ.', 'āddarinda nanna abhiprāyadalli eraḍannū sērisuvudu uttama. — Therefore, in my opinion, combining both is best.']] },
});
