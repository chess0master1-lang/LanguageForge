import { V } from './_make.js';

// Vietnamese B2 → C1 depth: reported speech, argument structure, hedging and hearsay, polite disagreement, with a C1
// opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_VI = {
  vi: {
    units: [
      { n: 24, level: 'B2', title: 'Anh ấy nói rằng…: reported speech', goal: 'Report what people said and asked.', can: ['Use nói rằng / bảo là', 'Report yes/no questions with có … không'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use một mặt … mặt khác', 'Use theo tôi, do đó, tóm lại'] },
      { n: 26, level: 'C1', title: 'Có lẽ, hình như, nghe nói: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use có lẽ, chắc là, hình như', 'Use nghe nói and được cho là'] },
      { n: 27, level: 'C1', title: 'Đúng là … nhưng: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with đúng là … nhưng', 'Disagree with tôi không hoàn toàn đồng ý'] },
    ],
    vocab: [
      V('nói rằng', 'to say that', 'v', 'grammar', 24), V('hỏi', 'to ask', 'v', 'essentials', 24), V('giải thích', 'to explain', 'v', 'academic', 24), V('tin tức', 'news', 'n', 'academic', 24),
      V('một mặt', 'on the one hand', 'phrase', 'academic', 25), V('mặt khác', 'on the other hand', 'phrase', 'academic', 25), V('thứ nhất', 'firstly', 'phrase', 'academic', 25), V('tóm lại', 'in short; to sum up', 'phrase', 'academic', 25),
      V('có lẽ', 'perhaps; probably', 'adv', 'academic', 26), V('hình như', 'it seems', 'adv', 'academic', 26), V('nghe nói', 'reportedly; I hear that', 'phrase', 'academic', 26), V('được cho là', 'is believed to be', 'phrase', 'academic', 26),
      V('đồng ý', 'to agree', 'v', 'academic', 27), V('phản đối', 'to object; to oppose', 'v', 'academic', 27), V('quan điểm', 'point of view', 'n', 'academic', 27),
    ],
    grammar: [
      { id: 'vi-depth-reported', u: 24, level: 'B2', title: 'Reported speech: nói rằng, hỏi … có … không', summary: 'Anh ấy nói rằng ngày mai anh ấy sẽ đến (he said he would come tomorrow); Chị ấy hỏi tôi có nói được tiếng Việt không (she asked whether I can speak Vietnamese).',
        body: ['**Statements**: *nói rằng / nói là* (formal / everyday), *bảo là*, *giải thích rằng*.', '**No tense shift**: time words and *đã / sẽ* stay as in the original words.', '**Yes/no questions**: *hỏi … có … không*; question words stay in place: *Tôi không biết anh ấy sống ở đâu*.'],
        examples: [['Anh ấy nói rằng ngày mai anh ấy sẽ đến.', 'He said that he would come tomorrow.'], ['Chị ấy hỏi tôi có nói được tiếng Việt không.', 'She asked whether I can speak Vietnamese.'], ['Tôi không biết anh ấy sống ở đâu.', 'I don’t know where he lives.']],
        drills: [{ p: 'He said that…: Anh ấy nói ___ …', a: ['rằng', 'là'] }, { p: 'asked whether … : hỏi … có … ___', a: ['không'] }] },
      { id: 'vi-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Thứ nhất, thứ hai; một mặt … mặt khác; theo tôi; do đó; tóm lại.',
        body: ['**Ordering**: *thứ nhất, thứ hai, ngoài ra* (besides), *cuối cùng* (finally).', '**Balancing**: *một mặt …, mặt khác …*.', '**Positioning**: *theo tôi* (in my view), *ví dụ như*, *do đó / vì vậy* (therefore), *tóm lại* (in short).'],
        examples: [['Một mặt, thành phố lớn có nhiều việc làm, mặt khác, chi phí sinh hoạt ở đó rất cao.', 'On the one hand the big city has many jobs; on the other, the cost of living there is very high.'], ['Theo tôi, giáo dục là quan trọng nhất.', 'In my view, education matters most.']],
        drills: [{ p: 'on the other hand: mặt ___', a: ['khác'] }, { p: 'in short: ___', a: ['tóm lại'] }] },
      { id: 'vi-depth-hedging', u: 26, level: 'C1', title: 'Hedging and hearsay', summary: 'Có lẽ cuộc họp sẽ bị hoãn (the meeting will probably be postponed); Hình như trời sắp mưa (it seems it’s about to rain); Nghe nói anh ấy rất giàu (I hear he’s very rich).',
        body: ['**Probability**: *chắc chắn* (certainly), *chắc là* (probably), *có lẽ* (perhaps, probably), *có thể* (may).', '**Seeming**: *hình như*, *có vẻ như*.', '**Hearsay and distance**: *nghe nói* (I hear), *được cho là* (is believed to be), *theo ước tính* (according to estimates).'],
        examples: [['Có lẽ cuộc họp sẽ bị hoãn.', 'The meeting will probably be postponed.'], ['Hình như trời sắp mưa.', 'It seems it’s about to rain.'], ['Nghe nói anh ấy rất giàu.', 'I hear he’s very rich.']],
        drills: [{ p: 'it seems: ___', a: ['hình như', 'có vẻ như'] }, { p: 'I hear that: ___', a: ['nghe nói'] }] },
      { id: 'vi-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Đúng là nó đắt, nhưng đáng tiền (it’s true it’s expensive, but it’s worth the money); Tôi không hoàn toàn đồng ý với anh (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Đúng là …, nhưng …*, *Anh nói cũng có lý, nhưng …* (you have a point, but …).', '**Disagree politely**: *Tôi không hoàn toàn đồng ý*, *Tôi nghĩ hơi khác một chút* (I think a little differently).', '**Steer the discussion**: *Chúng ta quay lại vấn đề chính nhé* (let’s get back to the main issue).'],
        examples: [['Đúng là nó đắt, nhưng đáng tiền.', 'It’s true it’s expensive, but it’s worth the money.'], ['Tôi không hoàn toàn đồng ý với anh.', 'I don’t entirely agree with you.']],
        drills: [{ p: 'to agree: ___', a: ['đồng ý'] }, { p: 'it’s true that…: ___ là', a: ['đúng'] }] },
    ],
    texts: [
      { title: 'Học trực tuyến: một quan điểm', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Một mặt, học trực tuyến giúp học sinh ở vùng nông thôn tiếp cận giáo dục, mặt khác, không phải nhà nào cũng có mạng tốt.', 'On the one hand, online learning helps pupils in rural areas access education; on the other, not every home has a good connection.'], ['Mặc dù có thể học được nhiều điều từ video, không gì có thể thay thế giáo viên.', 'Although you can learn a lot from videos, nothing can replace a teacher.'], ['Tóm lại, theo tôi, tốt nhất là kết hợp cả hai.', 'In short, in my view, it is best to combine both.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both', 'both', 'a mix'] }] },
    ],
  },
};
