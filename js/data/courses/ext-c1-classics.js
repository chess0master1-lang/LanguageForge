// Authentic advanced reading for courses that currently stop at C1: short public-domain classics, quoted exactly (only
// the lines that are certain), with original LanguageForge translations and questions. Lines in Telugu, Gujarati and
// Georgian carry transliteration like the rest of those courses.
const PD = 'Public domain text; original translation';
const T = (title, kind, source, paras, qs) => ({ title, level: 'C1', kind, source: `${source}; translation by LanguageForge`, license: PD, paras, qs });

export const EXT_C1_CLASSICS = {
  lb: { texts: [T('Michel Lentz, Ons Heemecht (éischt Strof)', 'Song (Michel Lentz, 1859)', 'Michel Lentz, Ons Heemecht, first verse (1859; public domain), modern spelling', [
    ['Wou d’Uelzecht durech d’Wisen zéit, / Duerch d’Fielsen d’Sauer brécht, / Wou d’Rief laanscht d’Musel dofteg bléit, / Den Himmel Wäin ons mécht:', 'Where the Alzette winds through the meadows, / the Sûre breaks through the rocks, / where the vine blooms fragrant along the Moselle / and heaven makes wine for us:'],
    ['Dat ass onst Land, fir dat mir géif / Heinidden alles won, / Ons Heemechtsland, dat mir sou déif / An onsen Hierzer dron.', 'that is our land, for which we would / dare everything here below, / our homeland, which we carry / so deep in our hearts.']],
    [{ q: 'Which three rivers does the song name?', a: ['the Alzette, the Sûre and the Moselle'] }, { q: 'What grows along the Moselle?', a: ['the vine'] }, { q: 'What would the singers risk for their land?', a: ['everything'] }, { q: 'What role does the song have today?', a: ['it is Luxembourg’s national anthem'] }])] },
  te: { texts: [T('వేమన పద్యం', 'Verse (Vemana, 17th century)', 'Vemana, a padyam from the Vemana Satakam (17th century; public domain)', [
    ['ఉప్పు కప్పురంబు నొక్క పోలికనుండు / చూడ చూడ రుచుల జాడ వేరు', 'uppu kappuraṁbu nokka pōlikanuṁḍu / cūḍa cūḍa rucula jāḍa vēru — Salt and camphor look alike, / but look closely and their tastes are different;'],
    ['పురుషులందు పుణ్య పురుషులు వేరయా / విశ్వదాభిరామ వినుర వేమ', 'puruṣulaṁdu puṇya puruṣulu vērayā / viśvadābhirāma vinura vēma — among men, the virtuous are different too. / Viśvadābhirāma, listen, Vēma!']],
    [{ q: 'Which two things look alike?', a: ['salt and camphor'] }, { q: 'How do you tell them apart?', a: ['by looking closely; their tastes differ'] }, { q: 'What is the lesson about people?', a: ['good people look like others but are different'] }, { q: 'What is the last line?', a: ['the signature refrain of Vemana’s verses'] }])] },
  gu: { texts: [T('નરસિંહ મહેતા, «વૈષ્ણવ જન તો»', 'Song (Narsinh Mehta, 15th century)', 'Narsinh Mehta, Vaishnav jan to, opening lines (15th century; public domain)', [
    ['વૈષ્ણવ જન તો તેને કહીએ, જે પીડ પરાઈ જાણે રે;', 'vaiṣṇav jan to tene kahīe, je pīḍ parāī jāṇe re; — Call him a true devotee who feels the pain of others,'],
    ['પર દુઃખે ઉપકાર કરે તો યે, મન અભિમાન ન આણે રે.', 'par duḥkhe upkār kare to ye, man abhimān na āṇe re. — who helps others in their sorrow and yet lets no pride into his mind.']],
    [{ q: 'Who is a true devotee, according to the song?', a: ['someone who feels the pain of others'] }, { q: 'What must such a person avoid?', a: ['pride'] }, { q: 'Who made this song famous in the 20th century?', a: ['Mahatma Gandhi'] }, { q: 'What does the particle “રે” at the end of the line do?', a: ['it is a sung address, adding warmth and rhythm'] }])] },
  ka: { texts: [T('შოთა რუსთაველი, «ვეფხისტყაოსანი» (დასაწყისი)', 'Epic poem (Shota Rustaveli, 12th century)', 'Shota Rustaveli, The Knight in the Panther’s Skin, opening lines (12th century; public domain)', [
    ['რომელმან შექმნა სამყარო ძალითა მით ძლიერითა,', 'romelman shekmna samq’aro dzalita mit dzlierita, — He who created the universe by that mighty power'],
    ['ზეგარდმო არსნი სულითა ყვნა ზეცით მონაბერითა,', 'zegardmo arsni sulita q’vna zetsit monaberita, — and from on high gave life to beings with souls breathed from heaven,']],
    [{ q: 'Whom do the opening lines praise?', a: ['the creator of the universe'] }, { q: 'How did the creator give life to beings?', a: ['with souls breathed from heaven'] }, { q: 'Which old instrumental ending appears in ძალითა and სულითა?', a: ['-ითა, an older form of -ით'] }, { q: 'Why do Georgians still learn these lines?', a: ['the poem is the national epic'] }])] },
};
