import { V } from './_make.js';

// Belarusian B2 → C1 depth: connectors, argument structure, hedging and polite disagreement, with a C1 opinion text.
// Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_BE = {
  be: {
    units: [
      { n: 24, level: 'B2', title: 'Хоць, нягледзячы на, каб: connectors', goal: 'Link ideas: concession, purpose and contrast.', can: ['Use хоць and нягледзячы на', 'Use каб for purpose', 'Use таму, з іншага боку, акрамя таго'] },
      { n: 25, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use з аднаго боку … з другога боку', 'Use на маю думку, такім чынам'] },
      { n: 26, level: 'C1', title: 'Мабыць, здаецца, лічыцца: hedging', goal: 'Express degrees of certainty.', can: ['Use мабыць, магчыма', 'Use здаецца and лічыцца, што'] },
      { n: 27, level: 'C1', title: 'Дазвольце не пагадзіцца: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with вядома … але', 'Disagree with я не зусім згодны'] },
    ],
    vocab: [
      V('каб', 'so that; in order to', 'conj', 'academic', 24, { tr: 'kab' }), V('акрамя таго', 'besides; moreover', 'phrase', 'academic', 24, { tr: 'akramia taho' }),
     
      V('мабыць', 'probably', 'adv', 'academic', 26, { tr: 'mabyć' }), V('магчыма', 'possibly; perhaps', 'adv', 'academic', 26, { tr: 'mahčyma' }), V('лічыцца', 'is considered', 'v', 'academic', 26, { tr: 'ličycca' }),
      V('згодны', 'in agreement (m.)', 'adj', 'academic', 27, { tr: 'zhodny' }), V('пярэчанне', 'objection', 'n', 'academic', 27, { tr: 'piarečannie' }),
    ],
    grammar: [
      { id: 'be-depth-connectors', u: 24, level: 'B2', title: 'Concession, purpose and contrast', summary: 'Хоць ішоў дождж, мы пайшлі на шпацыр (although it was raining, we went for a walk); Нягледзячы на дождж, матч адбыўся (despite the rain the match took place).',
        body: ['**Although**: *хоць / хаця*; **despite**: *нягледзячы на* + accusative.', '**Purpose**: *каб* + infinitive or past form: *Я ўстаю рана, каб не спазніцца*.', '**Linking**: *таму* (that is why), *з іншага боку* (on the other hand), *акрамя таго* (moreover).'],
        examples: [['Хоць ішоў дождж, мы пайшлі на шпацыр.', 'Choć išoŭ doždž, my pajšli na špacyr. — Although it was raining, we went for a walk.'], ['Нягледзячы на дождж, матч адбыўся.', 'Niahledziačy na doždž, matč adbyŭsia. — Despite the rain, the match took place.'], ['Я ўстаю рана, каб не спазніцца.', 'Ja ŭstaju rana, kab nie spaźnicca. — I get up early so as not to be late.']],
        drills: [{ p: 'although: ___', a: ['хоць', 'хаця', 'choć', 'chots'] }, { p: 'so that: ___', a: ['каб', 'kab'] }] },
      { id: 'be-depth-argument', u: 25, level: 'C1', title: 'Structuring an argument', summary: 'Па-першае, па-другое; з аднаго боку … з другога боку; на маю думку; такім чынам.',
        body: ['**Ordering**: *па-першае, па-другое, акрамя таго, нарэшце* (finally).', '**Balancing**: *з аднаго боку …, з другога боку …*.', '**Positioning**: *на маю думку* (in my view), *напрыклад*, *такім чынам* (thus), *карацей кажучы* (in short).'],
        examples: [['З аднаго боку, вялікі горад дае працу, з другога боку, жыццё там дарагое.', 'Z adnaho boku, vialiki horad daje pracu, z druhoha boku, žyccio tam darahoje. — On the one hand a big city gives work; on the other, life there is expensive.'], ['На маю думку, адукацыя найважнейшая.', 'Na maju dumku, adukacyja najvažniejšaja. — In my view, education matters most.']],
        drills: [{ p: 'thus: такім ___', a: ['чынам', 'čynam', 'chynam'] }, { p: 'in my view: на маю ___', a: ['думку', 'dumku'] }] },
      { id: 'be-depth-hedging', u: 26, level: 'C1', title: 'Hedging and degrees of certainty', summary: 'Мабыць (probably), магчыма (perhaps); Здаецца, … (it seems …); Лічыцца, што … (it is considered that …).',
        body: ['**Probability**: *напэўна* (surely, probably), *мабыць* (probably), *магчыма* (perhaps).', '**Seeming**: *здаецца, …*, *падобна, што …*.', '**Formal distance**: *лічыцца, што …*, *паводле ацэнак* (according to estimates).'],
        examples: [['Здаецца, сустрэчу перанясуць.', 'Zdajecca, sustreču pieraniasuć. — It seems the meeting will be postponed.'], ['Лічыцца, што гэтай царкве тысяча гадоў.', 'Ličycca, što hetaj carkvie tysiača hadoŭ. — This church is considered to be a thousand years old.']],
        drills: [{ p: 'probably: ___', a: ['мабыць', 'mabyć', 'mabyc'] }, { p: 'it seems: ___', a: ['здаецца', 'zdajecca'] }] },
      { id: 'be-depth-disagree', u: 27, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Вядома, гэта дорага, але гэта акупіцца (of course it’s expensive, but it will pay off); Я не зусім згодны з вамі (I don’t entirely agree with you).',
        body: ['**Concede, then counter**: *Вядома, …, але …*, *Вы маеце рацыю, аднак …*.', '**Disagree politely**: *Дазвольце не пагадзіцца*, *Я не зусім згодны / згодная*.', '**Steer the discussion**: *Вяртаемся да тэмы* (back to the topic).'],
        examples: [['Вядома, гэта дорага, але гэта акупіцца.', 'Viadoma, heta doraha, ale heta akupicca. — Of course it’s expensive, but it will pay off.'], ['Я не зусім згодны з вамі.', 'Ja nie zusim zhodny z vami. — I don’t entirely agree with you.']],
        drills: [{ p: 'in agreement (m.): ___', a: ['згодны', 'zhodny'] }, { p: 'of course: ___', a: ['вядома', 'viadoma'] }] },
    ],
    texts: [
      { title: 'Дыстанцыйнае навучанне: меркаванне', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['З аднаго боку, дыстанцыйнае навучанне дало вучням у вёсках новыя магчымасці, з другога боку, не ў кожным доме ёсць добры інтэрнэт.', 'Z adnaho boku, dystancyjnaje navučannie dalo vučniam u vioskach novyja mahčymasci, z druhoha boku, nie ŭ kožnym domie josć dobry internet. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'], ['Хоць з відэа можна шмат чаму навучыцца, настаўніка нішто не заменіць.', 'Choć z videa možna šmat čamu navučycca, nastaŭnika ništo nie zamienić. — Although you can learn a lot from videos, nothing will replace a teacher.'], ['Такім чынам, на маю думку, лепш за ўсё спалучаць абодва спосабы.', 'Takim čynam, na maju dumku, liepš za ŭsio spalučać abodva sposaby. — Thus, in my view, it is best to combine both approaches.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both approaches', 'both', 'a mix'] }] },
    ],
  },
};
