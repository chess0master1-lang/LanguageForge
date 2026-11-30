// A questions unit (question words, yes / no questions, “why … because”) for Spanish, Italian, Portuguese, Romanian,
// Catalan, Dutch, Danish, Norwegian, Icelandic, Afrikaans, Finnish, Hungarian, Estonian, Latvian and Lithuanian.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const W = (t, g, extra) => V(t, g, 'adv', 'grammar', 0, extra || {});
function mk(n, title, can, vocab, summary, body, examples, drills, mistakes) {
  return {
    units: [{ n, level: 'A1', title, goal: 'Ask and answer questions with every question word.', can }],
    vocab: vocab.map(v => ({ ...v, u: n })),
    grammar: [{ id: '', u: n, level: 'A1', title: 'Question words', summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) }],
    dialogues: [],
  };
}
const withId = (c, id) => { c.grammar[0].id = id; return c; };

const es = withId(mk(29, '¿Qué, quién, dónde, cuándo? Questions', ['Use qué, quién, dónde, adónde, de dónde, cuándo, cómo, cuánto, cuál', 'Tell ¿por qué? (why) from porque (because)', 'Keep the accent in indirect questions: no sé dónde vive'],
  [W('adónde', 'where to'), W('cuál', 'which', { forms: ['cuáles'] }), W('cuánto', 'how much', { forms: ['cuánta', 'cuántos', 'cuántas'] })],
  'Question words carry an accent and the question opens with ¿: ¿Qué? ¿Quién(es)? ¿Dónde? ¿Adónde? ¿De dónde? ¿Cuándo? ¿Cómo? ¿Cuánto/a/os/as? ¿Cuál(es)?; ¿Por qué? (why) vs porque (because); yes / no by intonation; indirect questions keep the accent.',
  ['**Question words** always carry a written accent, and the question opens with **¿**: *¿Qué?* (what), *¿Quién / Quiénes?* (who), *¿Dónde?* (where), *¿Adónde?* (where to), *¿De dónde?* (where from), *¿Cuándo?* (when), *¿Cómo?* (how), *¿Cuánto / Cuánta / Cuántos / Cuántas?* (how much / many), *¿Cuál / Cuáles?* (which).', '**¿Por qué?** (why: two words, accent) is answered with **porque** (because: one word, no accent).', '**Yes / no** questions use intonation, often with the subject after the verb: *¿Hablas español? ¿Viene tu hermano?*', 'Indirect questions keep the accent: *No sé dónde vive. Pregúntale cuánto cuesta.*'],
  [['¿De dónde eres? Soy de Bogotá.', 'Where are you from? I’m from Bogotá.'], ['¿Por qué no viniste ayer? Porque estaba enfermo.', 'Why didn’t you come yesterday? Because I was ill.'], ['No sé cuál prefiere.', 'I don’t know which one she prefers.']],
  [{ p: 'Why? ¿___ qué?', a: ['por', 'Por'] }, { p: 'because: ___', a: ['porque'] }, { p: 'Where from? ¿De ___?', a: ['dónde', 'donde'] }, { p: 'How many books? ¿___ libros?', a: ['cuántos', 'Cuántos', 'cuantos'] }],
  [{ wrong: '¿Porqué no vienes?', right: '¿Por qué no vienes?', why: 'Why is two words with an accent: por qué; porque (one word) means because.' }, { wrong: 'No sé donde vive.', right: 'No sé dónde vive.', why: 'Indirect questions keep the accent.' }]), 'es-questions');

const it = withId(mk(24, 'Che cosa, chi, dove, quando? Questions', ['Use (che) cosa, chi, dove, quando, perché, come, quanto, quale', 'Use perché for both why and because', 'Write dov’è, com’è but qual è'],
  [W('chi', 'who'), W('quale', 'which', { forms: ['quali'] }), W('quanto', 'how much', { forms: ['quanta', 'quanti', 'quante'] })],
  'Question words: (che) cosa, chi, dove, quando, perché (why and because), come, quanto/a/i/e, quale/quali; yes / no by intonation; dov’è, com’è, but qual è.',
  ['**Question words**: *(che) cosa / che* (what), *chi* (who), *dove* (where), *quando* (when), *perché* (why), *come* (how), *quanto / quanta / quanti / quante* (how much / many), *quale / quali* (which).', '**perché** means both *why* and *because*: *Perché non vieni? — Perché sono stanco.*', '**Yes / no** questions keep statement word order and just rise in pitch: *Parli italiano?*', 'Contractions: *Dov’è? Com’è?* But *quale* is shortened without an apostrophe: *Qual è?*'],
  [['Di dove sei? Sono di Napoli.', 'Where are you from? I’m from Naples.'], ['Perché non sei venuto ieri? Perché ero malato.', 'Why didn’t you come yesterday? Because I was ill.'], ['Qual è il tuo numero?', 'What’s your number?']],
  [{ p: 'Where? ___', a: ['dove', 'Dove'] }, { p: 'Why? ___', a: ['perché', 'perche', 'Perché'] }, { p: 'Which is it? ___ è?', a: ['qual', 'Qual'] }, { p: 'Who? ___', a: ['chi', 'Chi'] }],
  [{ wrong: 'Qual’è?', right: 'Qual è?', why: 'quale is shortened, not elided: no apostrophe.' }]), 'it-questions');

const pt = withId(mk(23, 'O que, quem, onde, quando? Questions', ['Use o que, quem, onde, aonde, quando, como, quanto, qual', 'Write por que / porque the Brazilian way and porque é que the European way', 'Use é que in European Portuguese questions'],
  [W('quem', 'who'), W('aonde', 'where to'), W('qual', 'which', { forms: ['quais'] }), W('quanto', 'how much', { forms: ['quanta', 'quantos', 'quantas'] })],
  'Question words: o que, quem, onde / aonde, quando, como, quanto/a/os/as, qual/quais; why: Brazil por que (why) / porque (because) / por quê (at the end), Portugal porque (é que); European Portuguese often adds é que: Onde é que moras?',
  ['**Question words**: *o que* (what), *quem* (who), *onde* (where), *aonde* (where to), *de onde* (where from), *quando* (when), *como* (how), *quanto / quanta / quantos / quantas* (how much / many), *qual / quais* (which).', '**Why**: in Brazil *por que* (why) and *porque* (because); at the end of a sentence *por quê*. In Portugal *porque* is used for both: *Porque é que não vieste?*', 'European Portuguese often adds **é que** after the question word: *Onde é que moras?*', '**Yes / no** questions use intonation: *Você fala português?*'],
  [['De onde você é? Sou de Salvador.', 'Where are you from? I’m from Salvador.'], ['Porque é que não vieste ontem? Porque estava doente.', 'Why didn’t you come yesterday? Because I was ill. (Portugal)'], ['Por que você não veio? Porque estava doente.', 'Why didn’t you come? Because I was ill. (Brazil)']],
  [{ p: 'Who? ___', a: ['quem', 'Quem'] }, { p: 'Where from? De ___?', a: ['onde'] }, { p: 'because: ___', a: ['porque'] }, { p: 'Which? ___', a: ['qual', 'quais', 'Qual'] }]), 'pt-questions');

const ro = withId(mk(15, 'Ce, cine, unde, când? Questions', ['Use ce, cine, unde, de unde, când, de ce, cum, cât, care', 'Answer why with pentru că / fiindcă', 'Ask yes / no questions with intonation'],
  [W('cine', 'who'), W('de ce', 'why'), W('cum', 'how'), W('pentru că', 'because')],
  'Question words: ce, cine, unde, încotro, de unde, când, de ce (why), cum, cât / câtă / câți / câte, care; because = pentru că / fiindcă; yes / no by intonation.',
  ['**Question words**: *ce* (what), *cine* (who), *unde* (where), *încotro* (where to), *de unde* (where from), *când* (when), *de ce* (why), *cum* (how), *cât / câtă / câți / câte* (how much / many), *care* (which).', 'Answer *de ce?* with **pentru că** or **fiindcă** (because).', '**Yes / no** questions use intonation: *Vorbești românește?*'],
  [['De unde ești? Sunt din Iași.', 'Where are you from? I’m from Iași.'], ['De ce n-ai venit ieri? Pentru că eram bolnav.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___ ce', a: ['de', 'De'] }, { p: 'because: ___ că', a: ['pentru'] }, { p: 'How many (m)? ___', a: ['câți', 'cati'] }, { p: 'Who? ___', a: ['cine', 'Cine'] }]), 'ro-questions');

const ca = withId(mk(15, 'Què, qui, on, quan? Questions', ['Use què, qui, on, d’on, quan, com, quant, quin', 'Tell per què (why) from perquè (because)', 'Ask yes / no questions with intonation'],
  [W('qui', 'who'), W('on', 'where'), W('quan', 'when'), W('per què', 'why'), W('perquè', 'because'), W('quin', 'which', { forms: ['quina', 'quins', 'quines'] })],
  'Question words: què, qui, on, d’on, quan, com, quant / quanta / quants / quantes, quin / quina / quins / quines; per què (why, two words) vs perquè (because, one word); yes / no by intonation.',
  ['**Question words**: *què* (what), *qui* (who), *on* (where), *d’on* (where from), *quan* (when), *com* (how), *quant / quanta / quants / quantes* (how much / many), *quin / quina / quins / quines* (which).', '**Why** is *per què* (two words); **because** is *perquè* (one word).', '**Yes / no** questions use intonation: *Parles català?*'],
  [['D’on ets? Soc de Girona.', 'Where are you from? I’m from Girona.'], ['Per què no vas venir ahir? Perquè estava malalt.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___ què', a: ['per', 'Per'] }, { p: 'because: ___', a: ['perquè', 'perque'] }, { p: 'Which (f)? ___', a: ['quina', 'Quina'] }, { p: 'Where? ___', a: ['on', 'On'] }],
  [{ wrong: 'Perquè no vens? (as a question)', right: 'Per què no vens?', why: 'Why is per què (two words); perquè means because.' }]), 'ca-questions');

const nl = withId(mk(19, 'Wat, wie, waar, wanneer? Questions', ['Use wat, wie, waar, wanneer, waarom, hoe, hoeveel, welk / welke', 'Put the verb first in yes / no questions: Spreek je Nederlands?', 'Answer why with omdat or want'],
  [W('waarom', 'why'), W('wanneer', 'when'), W('hoeveel', 'how much; how many'), W('welk', 'which (with het-words)', { forms: ['welke'] })],
  'Question words: wat, wie, waar, wanneer, waarom, hoe, hoeveel, welk / welke, followed directly by the verb; yes / no: verb first (Spreek je Nederlands?); because = omdat (verb last) / want.',
  ['**Question words** are followed directly by the verb: *Waar woon je?* (where do you live?). Others: *wat* (what), *wie* (who), *wanneer* (when), *waarom* (why), *hoe* (how), *hoeveel* (how much / many), *welk / welke* (which; *welk* with het-words).', '**Yes / no**: put the verb first: *Spreek je Nederlands?* When *je / jij* follows the verb, the *-t* drops: *spreek je*, not *spreekt je*.', 'Answer *waarom?* with **omdat** (verb at the end) or **want** (normal order).'],
  [['Waar kom je vandaan? Ik kom uit Utrecht.', 'Where are you from? I’m from Utrecht.'], ['Waarom ben je gisteren niet gekomen? Omdat ik ziek was.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['waarom', 'Waarom'] }, { p: 'When? ___', a: ['wanneer', 'Wanneer'] }, { p: 'Which book (het boek)? ___ boek?', a: ['welk', 'Welk'] }, { p: 'because (verb last): ___', a: ['omdat'] }],
  [{ wrong: 'Spreekt je Nederlands?', right: 'Spreek je Nederlands?', why: 'When je / jij follows the verb, the -t ending drops.' }]), 'nl-questions');

const da = withId(mk(15, 'Hvad, hvem, hvor, hvornår? Questions', ['Use hvad, hvem, hvor, hvornår, hvorfor, hvordan, hvor meget / mange, hvilken', 'Put the verb first in yes / no questions', 'Answer why with fordi'],
  [W('hvorfor', 'why'), W('hvornår', 'when'), W('hvordan', 'how'), W('hvem', 'who'), W('hvilken', 'which', { forms: ['hvilket', 'hvilke'] })],
  'Question words start with hv- and are followed by the verb: hvad, hvem, hvor, hvornår, hvorfor, hvordan, hvor meget / mange, hvilken / hvilket / hvilke; yes / no: verb first (Taler du dansk?); because = fordi.',
  ['**Question words** start with *hv-* and are followed by the verb: *Hvor bor du?* Others: *hvad* (what), *hvem* (who), *hvornår* (when), *hvorfor* (why), *hvordan* (how), *hvor meget / hvor mange* (how much / many), *hvilken / hvilket / hvilke* (which).', '**Yes / no**: verb first: *Taler du dansk?*', 'Answer *hvorfor?* with **fordi** (because).'],
  [['Hvor kommer du fra? Jeg kommer fra Odense.', 'Where are you from? I’m from Odense.'], ['Hvorfor kom du ikke i går? Fordi jeg var syg.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['hvorfor', 'Hvorfor'] }, { p: 'When? ___', a: ['hvornår', 'hvornar', 'Hvornår'] }, { p: 'How? ___', a: ['hvordan', 'Hvordan'] }, { p: 'because: ___', a: ['fordi'] }]), 'da-questions');

const nb = withId(mk(15, 'Hva, hvem, hvor, når? Questions', ['Use hva, hvem, hvor, når, hvorfor, hvordan, hvor mye / mange, hvilken', 'Put the verb first in yes / no questions', 'Answer why with fordi'],
  [W('hvorfor', 'why'), W('hvordan', 'how'), W('hvem', 'who'), W('hvilken', 'which', { forms: ['hvilket', 'hvilke'] })],
  'Question words are followed by the verb: hva, hvem, hvor, når, hvorfor, hvordan, hvor mye / mange, hvilken / hvilket / hvilke; yes / no: verb first (Snakker du norsk?); because = fordi.',
  ['**Question words** are followed by the verb: *Hvor bor du?* Others: *hva* (what), *hvem* (who), *når* (when), *hvorfor* (why), *hvordan* (how), *hvor mye / hvor mange* (how much / many), *hvilken / hvilket / hvilke* (which).', '**Yes / no**: verb first: *Snakker du norsk?*', 'Answer *hvorfor?* with **fordi** (because).'],
  [['Hvor kommer du fra? Jeg kommer fra Tromsø.', 'Where are you from? I’m from Tromsø.'], ['Hvorfor kom du ikke i går? Fordi jeg var syk.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['hvorfor', 'Hvorfor'] }, { p: 'When? ___', a: ['når', 'nar', 'Når'] }, { p: 'How? ___', a: ['hvordan', 'Hvordan'] }, { p: 'because: ___', a: ['fordi'] }]), 'nb-questions');

const is = withId(mk(15, 'Hvað, hver, hvar, hvenær? Questions', ['Use hvað, hver, hvar, hvert, hvaðan, hvenær, af hverju, hvernig, hvaða', 'Put the verb first in yes / no questions: Talarðu íslensku?', 'Answer why with af því að'],
  [W('hvenær', 'when'), W('hvaðan', 'where from'), W('hvernig', 'how'), W('af hverju', 'why'), W('hvaða', 'which; what kind of'), W('af því að', 'because')],
  'Question words: hvað, hver, hvar, hvert (where to), hvaðan (where from), hvenær, af hverju / hvers vegna, hvernig, hvað mikið / hvað margir, hvaða; yes / no: verb first (Talarðu íslensku?); because = af því að.',
  ['**Question words**: *hvað* (what), *hver* (who), *hvar* (where), *hvert* (where to), *hvaðan* (where from), *hvenær* (when), *af hverju* or *hvers vegna* (why), *hvernig* (how), *hvað mikið / hvað margir* (how much / many), *hvaða* (which).', '**Yes / no**: verb first; *þú* often joins the verb: *Talarðu íslensku?* (= talar þú).', 'Answer *af hverju?* with **af því að** (because).'],
  [['Hvaðan ertu? Ég er frá Akureyri.', 'Where are you from? I’m from Akureyri.'], ['Af hverju komstu ekki í gær? Af því að ég var veikur.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'When? ___', a: ['hvenær', 'hvenaer'] }, { p: 'Where from? ___', a: ['hvaðan', 'hvadan'] }, { p: 'Why? af ___', a: ['hverju'] }, { p: 'because: af ___ að', a: ['því', 'thvi'] }]), 'is-questions');

const af = withId(mk(15, 'Wat, wie, waar, wanneer? Questions', ['Use wat, wie, waar, wanneer, hoekom, hoe, hoeveel, watter', 'Put the verb first in yes / no questions', 'Answer why with omdat or want'],
  [W('hoekom', 'why'), W('wanneer', 'when'), W('hoeveel', 'how much; how many'), W('watter', 'which')],
  'Question words are followed by the verb: wat, wie, waar, wanneer, hoekom / waarom, hoe, hoeveel, watter; yes / no: verb first (Praat jy Afrikaans?); because = omdat (verb last) / want.',
  ['**Question words** are followed by the verb: *Waar woon jy?* Others: *wat* (what), *wie* (who), *wanneer* (when), *hoekom* or *waarom* (why), *hoe* (how), *hoeveel* (how much / many), *watter* (which).', '**Yes / no**: verb first: *Praat jy Afrikaans?*', 'Answer *hoekom?* with **omdat** (verb at the end) or **want** (normal order).'],
  [['Waar kom jy vandaan? Ek kom van Stellenbosch.', 'Where are you from? I’m from Stellenbosch.'], ['Hoekom het jy nie gister gekom nie? Omdat ek siek was.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Why? ___', a: ['hoekom', 'Hoekom', 'waarom'] }, { p: 'When? ___', a: ['wanneer', 'Wanneer'] }, { p: 'Which? ___', a: ['watter', 'Watter'] }, { p: 'because (verb last): ___', a: ['omdat'] }]), 'af-questions');

const fi = withId(mk(15, 'Mikä, kuka, missä, milloin? Questions', ['Ask yes / no questions with -ko / -kö: Puhutko suomea?', 'Use mikä / mitä, kuka, missä / mihin / mistä, milloin, miksi, miten, paljonko', 'Answer why with koska'],
  [W('miksi', 'why'), W('milloin', 'when'), W('mistä', 'where from'), W('mihin', 'where to'), W('kuka', 'who'), W('koska', 'because'), W('-ko', 'yes / no question suffix', { forms: ['-kö'] })],
  'Yes / no: -ko / -kö on the first word, usually the verb (Puhutko suomea?); question words: mikä / mitä, kuka, missä / mihin / mistä, milloin, miksi, miten / kuinka, paljonko, kumpi (which of two); because = koska.',
  ['**Yes / no**: add **-ko / -kö** (vowel harmony) to the first word, usually the verb, which then comes first: *Puhutko suomea?* (do you speak Finnish?), *Onko sinulla aikaa?*', '**Question words**: *mikä / mitä* (what), *kuka* (who), *missä* (where), *mihin* (where to), *mistä* (where from), *milloin* (when), *miksi* (why), *miten* or *kuinka* (how), *paljonko* (how much), *kumpi* (which of two).', 'Answer *miksi?* with **koska** (because).'],
  [['Mistä olet kotoisin? Olen Tampereelta.', 'Where are you from? I’m from Tampere.'], ['Miksi et tullut eilen? Koska olin sairas.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Finnish? Puhut___ suomea?', a: ['ko'] }, { p: 'Why? ___', a: ['miksi', 'Miksi'] }, { p: 'When? ___', a: ['milloin', 'Milloin'] }, { p: 'because: ___', a: ['koska'] }]), 'fi-questions');

const hu = withId(mk(14, 'Mi, ki, hol, mikor? Questions', ['Use mi, ki, hol / hova / honnan, mikor, miért, hogyan, mennyi / hány, melyik', 'Put the question word right before the verb', 'Ask indirect yes / no questions with -e: jön-e'],
  [W('miért', 'why'), W('mikor', 'when'), W('honnan', 'where from'), W('hova', 'where to'), W('melyik', 'which'), W('mert', 'because')],
  'Question words stand right before the verb: mi, ki, hol / hova / honnan, mikor, miért, hogyan, mennyi / hány, melyik; yes / no by intonation; indirect yes / no questions use -e (Nem tudom, jön-e); because = mert.',
  ['**Question words** take the stressed position right **before the verb**: *Hol laksz?* (where do you live?). Others: *mi* (what), *ki* (who), *hova* (where to), *honnan* (where from), *mikor* (when), *miért* (why), *hogyan* or *hogy* (how), *mennyi* (how much), *hány* (how many), *melyik* (which).', '**Yes / no** questions are marked by intonation only (rising, then falling on the last syllable): *Beszélsz magyarul?*', 'In **indirect** yes / no questions the verb takes **-e**: *Nem tudom, jön-e* (I don’t know whether he’s coming). Answer *miért?* with **mert** (because).'],
  [['Honnan jöttél? Debrecenből.', 'Where have you come from? From Debrecen.'], ['Miért nem jöttél tegnap? Mert beteg voltam.', 'Why didn’t you come yesterday? Because I was ill.'], ['Nem tudom, jön-e.', 'I don’t know whether he’s coming.']],
  [{ p: 'Why? ___', a: ['miért', 'miert'] }, { p: 'Where to? ___', a: ['hova', 'hová'] }, { p: 'because: ___', a: ['mert'] }, { p: 'whether he’s coming: jön-___', a: ['e'] }]), 'hu-questions');

const et = withId(mk(15, 'Kas, mis, kus, millal? Questions', ['Start yes / no questions with kas', 'Use mis, kes, kus / kuhu / kust, millal, miks, kuidas, kui palju, milline', 'Answer why with sest'],
  [W('kas', 'yes / no question particle; whether'), W('miks', 'why'), W('millal', 'when'), W('kust', 'where from'), W('kuhu', 'where to'), W('sest', 'because')],
  'Yes / no: kas at the start (Kas sa räägid eesti keelt?); question words: mis, kes, kus / kuhu / kust, millal, miks, kuidas, kui palju, milline; because = sest / kuna.',
  ['**Yes / no**: start with **kas**: *Kas sa räägid eesti keelt?* (do you speak Estonian?).', '**Question words**: *mis* (what), *kes* (who), *kus* (where), *kuhu* (where to), *kust* (where from), *millal* (when), *miks* (why), *kuidas* (how), *kui palju* (how much), *milline* (which).', 'Answer *miks?* with **sest** or **kuna** (because).'],
  [['Kust sa pärit oled? Ma olen pärit Tartust.', 'Where are you from? I’m from Tartu.'], ['Miks sa eile ei tulnud? Sest ma olin haige.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Estonian? ___ sa räägid eesti keelt?', a: ['kas', 'Kas'] }, { p: 'Why? ___', a: ['miks', 'Miks'] }, { p: 'When? ___', a: ['millal', 'Millal'] }, { p: 'because: ___', a: ['sest'] }]), 'et-questions');

const lv = withId(mk(15, 'Vai, kas, kur, kad? Questions', ['Start yes / no questions with vai', 'Use kas, kur, kad, kāpēc, kā, cik, kurš', 'Answer why with jo'],
  [W('vai', 'yes / no question particle; or'), W('kāpēc', 'why'), W('kad', 'when'), W('kur', 'where'), W('cik', 'how much; how many'), W('jo', 'because')],
  'Yes / no: vai at the start (Vai tu runā latviski?); question words: kas (what, who), kur, kad, kāpēc, kā, cik, kurš / kura; because = jo / tāpēc ka.',
  ['**Yes / no**: start with **vai**: *Vai tu runā latviski?* (do you speak Latvian?).', '**Question words**: *kas* (what; who), *kur* (where), *no kurienes* (where from), *kad* (when), *kāpēc* (why), *kā* (how), *cik* (how much / many), *kurš / kura* (which).', 'Answer *kāpēc?* with **jo** or **tāpēc ka** (because).'],
  [['No kurienes tu esi? Es esmu no Rīgas.', 'Where are you from? I’m from Riga.'], ['Kāpēc tu vakar neatnāci? Jo biju slims.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Latvian? ___ tu runā latviski?', a: ['vai', 'Vai'] }, { p: 'Why? ___', a: ['kāpēc', 'kapec', 'Kāpēc'] }, { p: 'When? ___', a: ['kad', 'Kad'] }, { p: 'because: ___', a: ['jo'] }]), 'lv-questions');

const lt = withId(mk(15, 'Ar, kas, kur, kada? Questions', ['Start yes / no questions with ar', 'Use kas, kur, kada, kodėl, kaip, kiek, kuris', 'Answer why with nes'],
  [W('ar', 'yes / no question particle; whether'), W('kodėl', 'why'), W('kada', 'when'), W('kur', 'where'), W('kiek', 'how much; how many'), W('nes', 'because')],
  'Yes / no: ar at the start (Ar tu kalbi lietuviškai?); question words: kas, kur, kada, kodėl, kaip, kiek, kuris / kuri; because = nes / kadangi.',
  ['**Yes / no**: start with **ar**: *Ar tu kalbi lietuviškai?* (do you speak Lithuanian?).', '**Question words**: *kas* (what; who), *kur* (where), *iš kur* (where from), *kada* (when), *kodėl* (why), *kaip* (how), *kiek* (how much / many), *kuris / kuri* (which).', 'Answer *kodėl?* with **nes** or **kadangi** (because).'],
  [['Iš kur tu esi? Aš esu iš Kauno.', 'Where are you from? I’m from Kaunas.'], ['Kodėl vakar neatėjai? Nes sirgau.', 'Why didn’t you come yesterday? Because I was ill.']],
  [{ p: 'Do you speak Lithuanian? ___ tu kalbi lietuviškai?', a: ['ar', 'Ar'] }, { p: 'Why? ___', a: ['kodėl', 'kodel', 'Kodėl'] }, { p: 'When? ___', a: ['kada', 'Kada'] }, { p: 'because: ___', a: ['nes'] }]), 'lt-questions');

export const EXT_QUESTIONS_1 = { es, it, pt, ro, ca, nl, da, nb, is, af, fi, hu, et, lv, lt };
