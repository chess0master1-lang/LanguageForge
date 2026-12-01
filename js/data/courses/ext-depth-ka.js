import { depthBlock } from './_depth.js';

// Georgian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KA = depthBlock('ka', 22, {
  conn: { label: 'მიუხედავად, რომ, ამიტომ', can: ['Use miukhedavad (imisa, rom) and tumtsa', 'Use rom + subjunctive for purpose', 'Use amitom, p’irikit, garda amisa'],
    words: [['მიუხედავად', 'despite (after genitive)', 'postp', 'miukhedavad'], ['პირიქით', 'on the contrary', 'adv', 'p’irikit'], ['გარდა ამისა', 'besides; moreover', 'phrase', 'garda amisa']],
    summary: 'მიუხედავად იმისა, რომ წვიმდა, სასეირნოდ წავედით (although it was raining, we went for a walk); წვიმის მიუხედავად მატჩი ჩატარდა (despite the rain the match was held).',
    body: ['**Although**: *მიუხედავად იმისა, რომ …* or *თუმცა …*; **despite**: genitive + *მიუხედავად* (*წვიმის მიუხედავად*).', '**Purpose**: *რომ* + subjunctive (optative): *ადრე ვდგები, რომ არ დავაგვიანო*.', '**Linking**: *ამიტომ* (that is why), *პირიქით* (on the contrary), *გარდა ამისა* (moreover).'],
    ex: [['მიუხედავად იმისა, რომ წვიმდა, სასეირნოდ წავედით.', 'miukhedavad imisa, rom ts’vimda, saseirnod ts’avedit. — Although it was raining, we went for a walk.'], ['წვიმის მიუხედავად მატჩი ჩატარდა.', 'ts’vimis miukhedavad matchi chatarda. — Despite the rain, the match was held.'], ['ადრე ვდგები, რომ არ დავაგვიანო.', 'adre vdgebi, rom ar davagviano. — I get up early so as not to be late.']],
    drills: [['despite the rain: წვიმის ___', ['მიუხედავად', 'miukhedavad']], ['that is why: ___', ['ამიტომ', 'amitom']]] },
  arg: { can: ['Use erti mkhriv … meore mkhriv', 'Use chemi azrit, amrigad, mok’led'],
    words: [['ერთი მხრივ', 'on the one hand', 'phrase', 'erti mkhriv'], ['მეორე მხრივ', 'on the other hand', 'phrase', 'meore mkhriv'], ['ჩემი აზრით', 'in my opinion', 'phrase', 'chemi azrit'], ['ამრიგად', 'thus; therefore', 'adv', 'amrigad'], ['მოკლედ', 'in short', 'adv', 'mok’led']],
    summary: 'ჯერ ერთი, მეორეც; ერთი მხრივ … მეორე მხრივ; ჩემი აზრით; ამრიგად; მოკლედ.',
    body: ['**Ordering**: *პირველ რიგში, მეორეც, გარდა ამისა, ბოლოს* (finally).', '**Balancing**: *ერთი მხრივ …, მეორე მხრივ …*.', '**Positioning**: *ჩემი აზრით* (in my opinion), *მაგალითად*, *ამრიგად* (thus), *მოკლედ* (in short).'],
    ex: [['ერთი მხრივ, დიდი ქალაქი სამუშაოს გთავაზობს, მეორე მხრივ, იქ ცხოვრება ძვირია.', 'erti mkhriv, didi kalaki samushaos gtavazobs, meore mkhriv, ik tskhovreba dzviria. — On the one hand a big city offers you work; on the other, life there is expensive.'], ['ჩემი აზრით, განათლება ყველაზე მნიშვნელოვანია.', 'chemi azrit, ganatleba qvelaze mnishvnelovania. — In my opinion, education matters most.']],
    drills: [['in my opinion: ჩემი ___', ['აზრით', 'azrit']], ['in short: ___', ['მოკლედ', 'mok’led', 'mokled']]] },
  hedge: { label: 'ალბათ, როგორც ჩანს, ითვლება', can: ['Use albat and shesadzloa', 'Use rogorts chans and itvleba, rom'],
    words: [['ალბათ', 'probably', 'adv', 'albat'], ['შესაძლოა', 'possibly; it may be', 'adv', 'shesadzloa'], ['როგორც ჩანს', 'apparently', 'phrase', 'rogorts chans'], ['ითვლება', 'is considered', 'v', 'itvleba']],
    summary: 'ალბათ (probably), შესაძლოა (possibly); როგორც ჩანს (apparently); ითვლება, რომ … (it is considered that …).',
    body: ['**Probability**: *აუცილებლად* (certainly), *ალბათ* (probably), *შესაძლოა* (possibly).', '**Seeming**: *როგორც ჩანს, …* (apparently), *თითქოს* (as if).', '**Distance and hearsay**: *ითვლება, რომ …*, and the evidential perfect from unit 10, which marks unwitnessed events.'],
    ex: [['როგორც ჩანს, შეხვედრა გადაიდება.', 'rogorts chans, shekhvedra gadaideba. — Apparently the meeting will be postponed.'], ['ითვლება, რომ ეს ეკლესია ათასი წლისაა.', 'itvleba, rom es ek’lesia atasi ts’lisaa. — This church is considered to be a thousand years old.']],
    drills: [['probably: ___', ['ალბათ', 'albat']], ['apparently: როგორც ___', ['ჩანს', 'chans']]] },
  dis: { label: 'მართალია … მაგრამ', can: ['Concede with martalia … magram', 'Disagree with srulad ver dagetankhmebit'],
    words: [['დათანხმება', 'agreeing; to agree', 'v', 'datankhmeba'], ['შენიშვნა', 'remark; objection', 'n', 'shenishvna']],
    summary: 'მართალია, ძვირია, მაგრამ ღირს (true, it’s expensive, but it’s worth it); სრულად ვერ დაგეთანხმებით (I can’t entirely agree with you).',
    body: ['**Concede, then counter**: *მართალია, …, მაგრამ …*, *თქვენ მართალი ხართ, თუმცა …*.', '**Disagree politely**: *სრულად ვერ დაგეთანხმებით*, *მე ამას ცოტა სხვანაირად ვხედავ*.', '**Steer the discussion**: *მთავარ საკითხს დავუბრუნდეთ* (let’s return to the main issue).'],
    ex: [['მართალია, ძვირია, მაგრამ ღირს.', 'martalia, dzviria, magram ghirs. — True, it’s expensive, but it’s worth it.'], ['სრულად ვერ დაგეთანხმებით.', 'srulad ver dagetankhmebit. — I can’t entirely agree with you.']],
    drills: [['true, admittedly: ___', ['მართალია', 'martalia']], ['but: ___', ['მაგრამ', 'magram']]] },
  text: { title: 'დისტანციური სწავლება: აზრი', paras: [
    ['ერთი მხრივ, დისტანციურმა სწავლებამ სოფლის მოსწავლეებს ახალი შესაძლებლობები მისცა, მეორე მხრივ, ყველა სახლში კარგი ინტერნეტი არ არის.', 'erti mkhriv, distantsiurma sts’avlebam soplis mosts’avleebs akhali shesadzleblobebi mistsa, meore mkhriv, qvela sakhlshi k’argi int’ernet’i ar aris. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['მიუხედავად იმისა, რომ ვიდეოებიდან ბევრის სწავლა შეიძლება, მასწავლებელს ვერაფერი შეცვლის.', 'miukhedavad imisa, rom videoebidan bevris sts’avla sheidzleba, masts’avlebels veraperi shetsvlis. — Although much can be learned from videos, nothing can replace a teacher.'],
    ['ამრიგად, ჩემი აზრით, საუკეთესოა ორივეს შეთავსება.', 'amrigad, chemi azrit, sauk’etesoa orives shetavseba. — Thus, in my opinion, combining both is best.']] },
});
