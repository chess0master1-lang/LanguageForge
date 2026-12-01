import { depthBlock } from './_depth.js';

// Thai B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text; romanisation follows the
// main course. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TH = depthBlock('th', 23, {
  conn: { label: 'ถึงแม้, เพื่อ, ดังนั้น', can: ['Use thʉ̌ng-mɛ́ɛ … kɔ̂ɔ yang', 'Use phʉ̂a (jà dâai) for purpose', 'Use dang-nán and nɔ̂ɔk-jàak níi'],
    words: [['ถึงแม้', 'although; even though', 'conj', 'thʉ̌ng-mɛ́ɛ'], ['นอกจากนี้', 'moreover; besides', 'phrase', 'nɔ̂ɔk-jàak níi'], ['ในทางกลับกัน', 'conversely; on the other hand', 'phrase', 'nai thaang klàp kan']],
    summary: 'ถึงแม้ฝนจะตก เราก็ยังไปเดินเล่น (even though it was raining, we still went for a walk); ฉันตื่นเช้าเพื่อจะได้ไม่สาย (I get up early so as not to be late).',
    body: ['**Although**: *ถึงแม้ (ว่า) … ก็ยัง …* or *แม้ว่า … ก็ …*; the second clause usually takes *ก็*.', '**Purpose**: *เพื่อ* (in order to), often *เพื่อจะได้* (so that one can).', '**Linking**: *ดังนั้น* (therefore), *ในทางกลับกัน* (conversely), *นอกจากนี้* (moreover).'],
    ex: [['ถึงแม้ฝนจะตก เราก็ยังไปเดินเล่น', 'thʉ̌ng-mɛ́ɛ fǒn jà tòk, rao kɔ̂ɔ yang pai dəən-lên — Even though it was raining, we still went for a walk.'], ['แม้จะมีฝน การแข่งขันก็ยังจัดขึ้น', 'mɛ́ɛ jà mii fǒn, kaan-khɛ̀ng-khǎn kɔ̂ɔ yang jàt khʉ̂n — Despite the rain, the match still took place.'], ['ฉันตื่นเช้าเพื่อจะได้ไม่สาย', 'chǎn tʉ̀ʉn cháao phʉ̂a jà dâai mâi sǎai — I get up early so as not to be late.']],
    drills: [['although: ___', ['ถึงแม้', 'แม้ว่า', 'thʉ̌ng-mɛ́ɛ', 'thueng mae']], ['in order to: ___', ['เพื่อ', 'phʉ̂a', 'phuea']]] },
  arg: { can: ['Use dâan nʉ̀ng … ìik dâan nʉ̀ng', 'Use nai khwaam-khít khɔ̌ɔng chǎn, dooi sà-rùp'],
    words: [['ด้านหนึ่ง', 'on the one hand', 'phrase', 'dâan nʉ̀ng'], ['อีกด้านหนึ่ง', 'on the other hand', 'phrase', 'ìik dâan nʉ̀ng'], ['ในความคิดของฉัน', 'in my opinion', 'phrase', 'nai khwaam-khít khɔ̌ɔng chǎn'], ['โดยสรุป', 'in conclusion', 'phrase', 'dooi sà-rùp']],
    summary: 'ประการแรก, ประการที่สอง; ด้านหนึ่ง … อีกด้านหนึ่ง; ในความคิดของฉัน; ดังนั้น; โดยสรุป.',
    body: ['**Ordering**: *ประการแรก, ประการที่สอง, นอกจากนี้, สุดท้าย* (finally).', '**Balancing**: *ด้านหนึ่ง …, อีกด้านหนึ่ง …*.', '**Positioning**: *ในความคิดของฉัน / ผม* (in my opinion), *ตัวอย่างเช่น*, *ดังนั้น* (therefore), *โดยสรุป* (in conclusion).'],
    ex: [['ด้านหนึ่ง เมืองใหญ่มีงานให้ทำ อีกด้านหนึ่ง ค่าครองชีพที่นั่นสูง', 'dâan nʉ̀ng mʉang yài mii ngaan hâi tham, ìik dâan nʉ̀ng khâa-khrɔɔng-chîip thîi-nân sǔung — On the one hand the big city has work; on the other, the cost of living there is high.'], ['ในความคิดของฉัน การศึกษาสำคัญที่สุด', 'nai khwaam-khít khɔ̌ɔng chǎn kaan-sʉ̀k-sǎa sǎm-khan thîi-sùt — In my opinion, education matters most.']],
    drills: [['in conclusion: โดย___', ['สรุป', 'sà-rùp', 'sarup']], ['on the other hand: ___ด้านหนึ่ง', ['อีก', 'ìik', 'iik', 'eek']]] },
  hedge: { label: 'คงจะ, ดูเหมือนว่า, เชื่อกันว่า', can: ['Use khong jà and àat jà', 'Use duu-mʉ̌an wâa and chʉ̂a kan wâa'],
    words: [['คงจะ', 'probably', 'adv', 'khong jà'], ['อาจจะ', 'maybe; might', 'adv', 'àat jà'], ['ดูเหมือนว่า', 'it seems that', 'phrase', 'duu-mʉ̌an wâa'], ['เชื่อกันว่า', 'it is believed that', 'phrase', 'chʉ̂a kan wâa']],
    summary: 'คงจะ (probably), อาจจะ (maybe); ดูเหมือนว่า … (it seems that …); เขาว่ากันว่า … (they say that …); เชื่อกันว่า … (it is believed that …).',
    body: ['**Probability**: *แน่นอน* (certainly), *คงจะ* (probably), *อาจจะ* (maybe, might).', '**Seeming**: *ดูเหมือนว่า …*.', '**Hearsay and distance**: *เขาว่ากันว่า …* (people say), *เชื่อกันว่า …* (it is believed).'],
    ex: [['ดูเหมือนว่าการประชุมจะถูกเลื่อน', 'duu-mʉ̌an wâa kaan-prà-chum jà thùuk lʉ̂an — It seems the meeting will be postponed.'], ['เชื่อกันว่าวัดนี้มีอายุพันปี', 'chʉ̂a kan wâa wát níi mii aa-yú phan pii — This temple is believed to be a thousand years old.']],
    drills: [['probably: ___', ['คงจะ', 'khong jà', 'khong ja']], ['it seems that: ___', ['ดูเหมือนว่า', 'duu-mʉ̌an wâa']]] },
  dis: { label: 'จริงอยู่ … แต่', can: ['Concede with jing yùu thîi … tɛ̀ɛ', 'Disagree with mâi khɔ̂i hěn dûai'],
    words: [['เห็นด้วย', 'to agree', 'v', 'hěn dûai'], ['ข้อโต้แย้ง', 'counter-argument; objection', 'n', 'khɔ̂ɔ-tôo-yɛ́ɛng']],
    summary: 'จริงอยู่ที่มันแพง แต่ก็คุ้ม (it’s true it’s expensive, but it’s worth it); ฉันไม่ค่อยเห็นด้วยกับคุณเท่าไร (I don’t really agree with you).',
    body: ['**Concede, then counter**: *จริงอยู่ที่ … แต่ …*, *ที่คุณพูดก็มีเหตุผล แต่ …*.', '**Disagree politely**: *ไม่ค่อยเห็นด้วยเท่าไร* (softened “don’t really agree”), *ฉันมองต่างออกไปนิดหน่อย*.', '**Steer the discussion**: *กลับมาที่ประเด็นหลักกันดีกว่า* (let’s get back to the main point).'],
    ex: [['จริงอยู่ที่มันแพง แต่ก็คุ้ม', 'jing yùu thîi man phɛɛng, tɛ̀ɛ kɔ̂ɔ khúm — It’s true it’s expensive, but it’s worth it.'], ['ฉันไม่ค่อยเห็นด้วยกับคุณเท่าไร', 'chǎn mâi khɔ̂i hěn dûai kàp khun thâo-rai — I don’t really agree with you.']],
    drills: [['to agree: ___', ['เห็นด้วย', 'hěn dûai', 'hen duai']], ['but: ___', ['แต่', 'tɛ̀ɛ', 'tae']]] },
  text: { title: 'การเรียนออนไลน์: ความคิดเห็น', paras: [
    ['ด้านหนึ่ง การเรียนออนไลน์ทำให้นักเรียนในชนบทมีโอกาสเรียน อีกด้านหนึ่ง ไม่ใช่ทุกบ้านที่มีอินเทอร์เน็ตดี', 'dâan nʉ̀ng kaan-rian ɔɔn-lai tham-hâi nák-rian nai chon-ná-bòt mii oo-kàat rian, ìik dâan nʉ̀ng mâi-châi thúk bâan thîi mii in-thəə-nét dii — On the one hand, online learning gave rural students a chance to study; on the other, not every home has good internet.'],
    ['ถึงแม้จะเรียนรู้อะไรได้มากจากวิดีโอ แต่ก็ไม่มีอะไรแทนครูได้', 'thʉ̌ng-mɛ́ɛ jà rian-rúu à-rai dâai mâak jàak wí-dii-oo, tɛ̀ɛ kɔ̂ɔ mâi mii à-rai thɛɛn khruu dâai — Although much can be learned from videos, nothing can replace a teacher.'],
    ['ดังนั้น ในความคิดของฉัน การผสมผสานทั้งสองแบบดีที่สุด', 'dang-nán nai khwaam-khít khɔ̌ɔng chǎn kaan phà-sǒm-phà-sǎan tháng sɔ̌ɔng bɛ̀ɛp dii thîi-sùt — Therefore, in my opinion, combining both is best.']] },
});
