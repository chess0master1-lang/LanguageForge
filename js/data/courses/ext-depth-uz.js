import { depthBlock } from './_depth.js';

// Uzbek B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review. Strings use double quotes because Uzbek Latin uses '.
export const EXT_DEPTH_UZ = depthBlock("uz", 23, {
  conn: { label: "Qaramay, uchun, aksincha", can: ["Use -ganiga qaramay and + dative qaramay", "Use -maslik uchun for purpose", "Use shuning uchun, aksincha, bundan tashqari"],
    words: [["qaramay", "despite; although", "postp"], ["aksincha", "on the contrary", "adv"],],
    summary: "Yomg'ir yog'ayotganiga qaramay, sayrga chiqdik (although it was raining, we went for a walk); Yomg'irga qaramay, o'yin bo'lib o'tdi (despite the rain the match took place).",
    body: ["**Although / despite**: verb + *-ganiga qaramay*, or noun + dative + *qaramay* (*yomg'irga qaramay*); also *garchi … bo'lsa ham*.", "**Purpose**: *-ish uchun* / *-maslik uchun*: *Kechikmaslik uchun erta turaman*.", "**Linking**: *shuning uchun* (that is why), *aksincha* (on the contrary), *bundan tashqari* (moreover)."],
    ex: [["Yomg'ir yog'ayotganiga qaramay, sayrga chiqdik.", "Although it was raining, we went for a walk."], ["Yomg'irga qaramay, o'yin bo'lib o'tdi.", "Despite the rain, the match took place."], ["Kechikmaslik uchun erta turaman.", "I get up early so as not to be late."]],
    drills: [["despite the rain: yomg'irga ___", ["qaramay"]], ["so as not to be late: kechikmaslik ___", ["uchun"]]] },
  arg: { can: ["Use bir tomondan … ikkinchi tomondan", "Use mening fikrimcha, demak, qisqasi"],
    words: [ ["mening fikrimcha", "in my opinion", "phrase"], ["demak", "so; therefore", "conj"], ["qisqasi", "in short", "adv"]],
    summary: "Birinchidan, ikkinchidan; bir tomondan … ikkinchi tomondan; mening fikrimcha; demak; qisqasi.",
    body: ["**Ordering**: *birinchidan, ikkinchidan, bundan tashqari, nihoyat* (finally).", "**Balancing**: *bir tomondan …, ikkinchi tomondan …*.", "**Positioning**: *mening fikrimcha* (in my opinion), *masalan*, *demak* (so), *qisqasi* (in short)."],
    ex: [["Bir tomondan katta shahar ish taklif qiladi, ikkinchi tomondan u yerda hayot qimmat.", "On the one hand the big city offers work; on the other, life there is expensive."], ["Mening fikrimcha, ta'lim eng muhimi.", "In my opinion, education matters most."]],
    drills: [["firstly: ___", ["birinchidan"]], ["so, therefore: ___", ["demak"]]] },
  hedge: { label: "Ehtimol, shekilli, taxmin qilinadi", can: ["Use ehtimol, balki", "Use shekilli and taxmin qilinadi"],
    words: [["ehtimol", "probably; possibly", "adv"], ["balki", "perhaps", "adv"], ["shekilli", "apparently; it seems", "adv"], ["taxmin qilinadi", "it is assumed", "phrase"]],
    summary: "Ehtimol (probably), balki (perhaps), shekilli (apparently); … deb taxmin qilinadi (it is assumed that …).",
    body: ["**Probability**: *albatta* (certainly), *ehtimol* (probably), *balki* (perhaps).", "**Seeming**: *shekilli*, *-ga o'xshaydi* (it looks like).", "**Distance and hearsay**: *… deb taxmin qilinadi*, *aytishlaricha* (reportedly), and the evidential forms from unit 10."],
    ex: [["Shekilli, yig'ilish qoldiriladi.", "It seems the meeting will be postponed."], ["Bu masjid ming yillik deb taxmin qilinadi.", "This mosque is assumed to be a thousand years old."]],
    drills: [["perhaps: ___", ["balki"]], ["apparently: ___", ["shekilli"]]] },
  dis: { label: "To'g'ri … lekin", can: ["Concede with to'g'ri … lekin", "Disagree with siz bilan to'liq rozi emasman"],
    words: [["rozi", "in agreement; willing", "adj"], ["e'tiroz", "objection", "n"]],
    summary: "To'g'ri, qimmat, lekin arziydi (true, it’s expensive, but it’s worth it); Siz bilan to'liq rozi emasman (I don’t entirely agree with you).",
    body: ["**Concede, then counter**: *To'g'ri, …, lekin …*, *Haqsiz, ammo …*.", "**Disagree politely**: *Siz bilan to'liq rozi emasman*, *Men bunga biroz boshqacha qarayman*.", "**Steer the discussion**: *Asosiy mavzuga qaytaylik* (let’s get back to the main topic)."],
    ex: [["To'g'ri, qimmat, lekin arziydi.", "True, it’s expensive, but it’s worth it."], ["Siz bilan to'liq rozi emasman.", "I don’t entirely agree with you."]],
    drills: [["in agreement: ___", ["rozi"]], ["objection: ___", ["e'tiroz", "etiroz"]]] },
  text: { title: "Masofaviy ta'lim: bir fikr", paras: [
    ["Bir tomondan masofaviy ta'lim qishloq o'quvchilariga yangi imkoniyatlar berdi, ikkinchi tomondan har bir uyda yaxshi internet yo'q.", "On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet."],
    ["Videolardan ko'p narsa o'rganish mumkin bo'lsa ham, hech narsa o'qituvchining o'rnini bosa olmaydi.", "Although you can learn a lot from videos, nothing can take the teacher’s place."],
    ["Demak, mening fikrimcha, ikkalasini birlashtirish eng yaxshisi.", "So, in my opinion, combining the two is best."]] },
});
