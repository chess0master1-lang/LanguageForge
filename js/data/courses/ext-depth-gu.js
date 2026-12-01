import { depthBlock } from './_depth.js';

// Gujarati B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_GU = depthBlock('gu', 21, {
  conn: { label: 'જોકે, છતાં, એટલે', can: ['Use joke … chatā̃ and hovā chatā̃', 'Use … eṭle / -vā māṭe for purpose', 'Use tethī, ūlṭũ, vaḷī'],
    words: [ ['વળી', 'moreover', 'adv', 'vaḷī']],
    summary: 'જોકે વરસાદ પડતો હતો, છતાં અમે ફરવા ગયા (although it was raining, we still went for a walk); વરસાદ હોવા છતાં મેચ થઈ (despite the rain the match took place).',
    body: ['**Although**: *જોકે …, છતાં …*; **despite**: noun + *હોવા છતાં* (even though there was).', '**Purpose**: *… એટલે* or *-વા માટે* (in order to): *મોડું ન થાય એટલે હું વહેલો ઊઠું છું*.', '**Linking**: *તેથી* (therefore), *ઊલટું* (on the contrary), *વળી* (moreover).'],
    ex: [['જોકે વરસાદ પડતો હતો, છતાં અમે ફરવા ગયા.', 'joke varsād paḍto hato, chatā̃ ame pharvā gayā. — Although it was raining, we still went for a walk.'], ['વરસાદ હોવા છતાં મેચ થઈ.', 'varsād hovā chatā̃ mec thaī. — Despite the rain, the match took place.'], ['મોડું ન થાય એટલે હું વહેલો ઊઠું છું.', 'moḍũ na thāy eṭle hũ vahelo ūṭhũ chũ. — I get up early so that I’m not late.']],
    drills: [['although: ___', ['જોકે', 'joke']], ['therefore: ___', ['તેથી', 'tethī', 'tethi']]] },
  arg: { can: ['Use ek taraph … bījī taraph', 'Use mārā mate, ṭū̃kmā̃'],
    words: [['એક તરફ', 'on the one hand', 'phrase', 'ek taraph'], ['બીજી તરફ', 'on the other hand', 'phrase', 'bījī taraph'], ['મારા મતે', 'in my opinion', 'phrase', 'mārā mate'], ['ટૂંકમાં', 'in short', 'adv', 'ṭū̃kmā̃']],
    summary: 'પહેલું, બીજું; એક તરફ … બીજી તરફ; મારા મતે; તેથી; ટૂંકમાં.',
    body: ['**Ordering**: *પહેલું, બીજું, વળી, છેલ્લે* (finally).', '**Balancing**: *એક તરફ …, બીજી તરફ …*.', '**Positioning**: *મારા મતે* (in my opinion), *ઉદાહરણ તરીકે*, *તેથી* (therefore), *ટૂંકમાં* (in short).'],
    ex: [['એક તરફ મોટા શહેરમાં કામ છે, બીજી તરફ ત્યાં રહેવું મોંઘું છે.', 'ek taraph moṭā śahermā̃ kām che, bījī taraph tyā̃ rahevũ mõghũ che. — On the one hand the big city has work; on the other, living there is expensive.'], ['મારા મતે શિક્ષણ સૌથી મહત્ત્વનું છે.', 'mārā mate śikṣaṇ sauthī mahattvanũ che. — In my opinion, education matters most.']],
    drills: [['in my opinion: મારા ___', ['મતે', 'mate']], ['in short: ___', ['ટૂંકમાં', 'ṭū̃kmā̃', 'tunkma']]] },
  hedge: { label: 'કદાચ, લાગે છે, કહેવાય છે', can: ['Use kadāc and lāge che ke', 'Use kahevāy che ke'],
    words: [['કદાચ', 'perhaps', 'adv', 'kadāc'], ['લાગે છે', 'it seems', 'phrase', 'lāge che'], ['કહેવાય છે', 'it is said', 'phrase', 'kahevāy che']],
    summary: 'કદાચ (perhaps); લાગે છે કે … (it seems that …); કહેવાય છે કે … (it is said that …).',
    body: ['**Probability**: *ચોક્કસ* (surely), *કદાચ* (perhaps), *હશે* (probably is: *તે ઘરે હશે*).', '**Seeming**: *લાગે છે કે …*.', '**Hearsay and distance**: *કહેવાય છે કે …*, *સાંભળ્યું છે કે …* (I’ve heard that).'],
    ex: [['લાગે છે કે બેઠક મુલતવી રહેશે.', 'lāge che ke beṭhak multavī raheśe. — It seems the meeting will be postponed.'], ['કહેવાય છે કે આ મંદિર હજાર વર્ષ જૂનું છે.', 'kahevāy che ke ā mandir hajār varṣ jūnũ che. — This temple is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['કદાચ', 'kadāc', 'kadach']], ['it is said that: ___ છે કે', ['કહેવાય', 'kahevāy', 'kahevay']]] },
  dis: { label: 'એ સાચું છે … પણ', can: ['Concede with e sācũ che ke … paṇ', 'Disagree with hũ pūrepūro sammat nathī'],
    words: [['સંમત', 'in agreement', 'adj', 'sammat'], ['વાંધો', 'objection', 'n', 'vā̃dho']],
    summary: 'એ સાચું છે કે તે મોંઘું છે, પણ તેનો ફાયદો થશે (it’s true it’s expensive, but it will pay off); હું તમારી સાથે પૂરેપૂરો સંમત નથી (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *એ સાચું છે કે …, પણ …*, *તમારી વાત બરાબર છે, છતાં …*.', '**Disagree politely**: *હું પૂરેપૂરો / પૂરેપૂરી સંમત નથી*, *હું આને જરા જુદી રીતે જોઉં છું*.', '**Steer the discussion**: *મૂળ મુદ્દા પર પાછા આવીએ* (let’s return to the main point).'],
    ex: [['એ સાચું છે કે તે મોંઘું છે, પણ તેનો ફાયદો થશે.', 'e sācũ che ke te mõghũ che, paṇ teno phāydo thaśe. — It’s true it’s expensive, but it will pay off.'], ['હું તમારી સાથે પૂરેપૂરો સંમત નથી.', 'hũ tamārī sāthe pūrepūro sammat nathī. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['સંમત', 'sammat']], ['objection: ___', ['વાંધો', 'vā̃dho', 'vandho']]] },
  text: { title: 'ઓનલાઇન શિક્ષણ: એક મત', paras: [
    ['એક તરફ ઓનલાઇન શિક્ષણે ગામડાંના વિદ્યાર્થીઓને ભણવાની તક આપી, બીજી તરફ દરેક ઘરમાં સારું ઇન્ટરનેટ નથી.', 'ek taraph onlāin śikṣaṇe gāmḍā̃nā vidyārthīone bhaṇvānī tak āpī, bījī taraph darek gharmā̃ sārũ iṇṭarneṭ nathī. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['જોકે વીડિયોમાંથી ઘણું શીખી શકાય છે, છતાં શિક્ષકની જગ્યા કોઈ લઈ શકતું નથી.', 'joke vīḍiyomā̃thī ghaṇũ śīkhī śakāy che, chatā̃ śikṣaknī jagyā koī laī śaktũ nathī. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['તેથી મારા મતે બંનેને સાથે રાખવું શ્રેષ્ઠ છે.', 'tethī mārā mate bannene sāthe rākhvũ śreṣṭh che. — Therefore, in my opinion, keeping both together is best.']] },
});
