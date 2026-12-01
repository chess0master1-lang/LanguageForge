import { depthBlock } from './_depth.js';

// Tajik B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TG = depthBlock('tg', 22, {
  conn: { label: 'Бо вуҷуди, то, барои ҳамин', can: ['Use bo vujudi on ki and sarfi nazar az', 'Use to + subjunctive for purpose', 'Use baroi hamin, bar’aks, ghayr az in'],
    words: [['бо вуҷуди он ки', 'although', 'conj', 'bo vujudi on ki'], ['сарфи назар аз', 'despite; regardless of', 'phrase', 'sarfi nazar az'], ['барои ҳамин', 'that is why', 'phrase', 'baroi hamin'], ['ғайр аз ин', 'besides; moreover', 'phrase', 'ghayr az in']],
    summary: 'Бо вуҷуди он ки борон меборид, мо ба сайр рафтем (although it was raining, we went for a walk); Ман барвақт мехезам, то дер накунам (I get up early so as not to be late).',
    body: ['**Although**: *бо вуҷуди он ки …* or *агарчи …*; **despite**: *сарфи назар аз* + noun.', '**Purpose**: *то / барои он ки* + subjunctive: *то дер накунам*.', '**Linking**: *барои ҳамин* (that is why), *баръакс* (on the contrary), *ғайр аз ин* (moreover).'],
    ex: [['Бо вуҷуди он ки борон меборид, мо ба сайр рафтем.', 'Bo vujudi on ki boron meborid, mo ba sayr raftem. — Although it was raining, we went for a walk.'], ['Сарфи назар аз борон, бозӣ баргузор шуд.', 'Sarfi nazar az boron, bozi barguzor shud. — Despite the rain, the match was held.'], ['Ман барвақт мехезам, то дер накунам.', 'Man barvaqt mekhezam, to der nakunam. — I get up early so as not to be late.']],
    drills: [['that is why: барои ___', ['ҳамин', 'hamin']], ['so that: ___', ['то', 'to']]] },
  arg: { can: ['Use az yak taraf … az tarafi digar', 'Use ba fikri man, binobar in, xulosa'],
    words: [ ['ба фикри ман', 'in my opinion', 'phrase', 'ba fikri man'],],
    summary: 'Аввалан, сониян; аз як тараф … аз тарафи дигар; ба фикри ман; бинобар ин; хулоса.',
    body: ['**Ordering**: *аввалан, сониян, ғайр аз ин, дар охир* (finally).', '**Balancing**: *аз як тараф …, аз тарафи дигар …*.', '**Positioning**: *ба фикри ман* (in my opinion), *масалан*, *бинобар ин* (therefore), *хулоса* (in short).'],
    ex: [['Аз як тараф, шаҳри калон кор пешниҳод мекунад, аз тарафи дигар, зиндагӣ дар он ҷо гарон аст.', 'Az yak taraf, shahri kalon kor peshnihod mekunad, az tarafi digar, zindagi dar on jo giron ast. — On the one hand a big city offers work; on the other, life there is expensive.'], ['Ба фикри ман, маориф аз ҳама муҳимтар аст.', 'Ba fikri man, maorif az hama muhimtar ast. — In my opinion, education matters most.']],
    drills: [['in my opinion: ба фикри ___', ['ман', 'man']], ['therefore: бинобар ___', ['ин', 'in']]] },
  hedge: { label: 'Шояд, эҳтимол, мегӯянд', can: ['Use shoyad and ehtimol', 'Use chunin menamoyad and meguyand'],
    words: [['шояд', 'perhaps', 'adv', 'shoyad'], ['эҳтимол', 'probably', 'adv', 'ehtimol'], ['мегӯянд', 'they say', 'v', 'meguyand']],
    summary: 'Шояд (perhaps), эҳтимол (probably); Чунин менамояд, ки … (it seems that …); Мегӯянд, ки … (they say that …).',
    body: ['**Probability**: *ҳатман* (certainly), *эҳтимол* (probably), *шояд* (perhaps).', '**Seeming**: *чунин менамояд, ки …*.', '**Hearsay**: *мегӯянд, ки …*, and the reported perfect from unit 10.'],
    ex: [['Чунин менамояд, ки ҷаласа ба таъхир меафтад.', 'Chunin menamoyad, ki jalasa ba ta’khir meaftad. — It seems the meeting will be postponed.'], ['Мегӯянд, ки ин масҷид ҳазорсола аст.', 'Meguyand, ki in masjid hazorsola ast. — They say this mosque is a thousand years old.']],
    drills: [['perhaps: ___', ['шояд', 'shoyad']], ['they say: ___', ['мегӯянд', 'meguyand']]] },
  dis: { label: 'Дуруст аст … вале', can: ['Concede with durust ast ki … vale', 'Disagree with purra rozi nestam'],
    words: [['розӣ', 'in agreement; content', 'adj', 'rozi'], ['эътироз', 'objection', 'n', 'e’tiroz']],
    summary: 'Дуруст аст, ки гарон аст, вале арзанда аст (it’s true it’s expensive, but it’s worth it); Ман бо шумо пурра розӣ нестам (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Дуруст аст, ки …, вале …*, *Ҳақ бо шумост, аммо …*.', '**Disagree politely**: *Ман пурра розӣ нестам*, *Ман инро каме дигар хел мебинам*.', '**Steer the discussion**: *Ба мавзӯи асосӣ баргардем* (let’s return to the main topic).'],
    ex: [['Дуруст аст, ки гарон аст, вале арзанда аст.', 'Durust ast, ki giron ast, vale arzanda ast. — It’s true it’s expensive, but it’s worth it.'], ['Ман бо шумо пурра розӣ нестам.', 'Man bo shumo purra rozi nestam. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['розӣ', 'rozi']], ['but: ___', ['вале', 'vale', 'аммо']]] },
  text: { title: 'Таҳсили фосилавӣ: андеша', paras: [
    ['Аз як тараф, таҳсили фосилавӣ ба хонандагони деҳот имкониятҳои нав дод, аз тарафи дигар, на дар ҳар хона интернети хуб ҳаст.', 'Az yak taraf, tahsili fosilavi ba khonandagoni dehot imkoniyathoi nav dod, az tarafi digar, na dar har khona interneti khub hast. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Бо вуҷуди он ки аз видео бисёр чиз омӯхтан мумкин аст, ҳеҷ чиз ҷои муаллимро намегирад.', 'Bo vujudi on ki az video bisyor chiz omukhtan mumkin ast, hech chiz joi muallimro namegirad. — Although much can be learned from videos, nothing takes the teacher’s place.'],
    ['Бинобар ин, ба фикри ман, беҳтар аст, ки ҳардуро якҷоя кунем.', 'Binobar in, ba fikri man, behtar ast, ki harduro yakjoya kunem. — Therefore, in my opinion, it is better to combine both.']] },
});
