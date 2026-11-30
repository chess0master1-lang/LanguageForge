// Time and dates for Catalan, Romanian, Galician, Danish, Norwegian (Bokmål), Afrikaans and Icelandic (unit 14 each).
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const D = (q, a) => ({ u: 14, level: 'A1', title: 'At the station', lines: [['A', q[0], q[1]], ['B', a[0], a[1]]], qs: [{ q: 'When does it leave?', a: ['10:15', 'a quarter past ten', 'quarter past ten', 'at a quarter past ten'] }] });

const ca = {
  units: [{ n: 14, level: 'A1', title: 'Quina hora és? Time and dates', goal: 'Tell the time the Catalan way and give days and dates.', can: ['Use the quarters system: un quart de quatre (3:15), dos quarts de quatre (3:30)', 'Say a les tres, a dos quarts de quatre', 'Give dates and days: el 12 d’octubre, dilluns, els dilluns'] }],
  vocab: [V('quina hora és', 'what time is it?', 'phrase', 'time', 14, {}), V('un quart', 'a quarter (un quart de quatre = 3:15)', 'phrase', 'time', 14, {}), V('dos quarts', 'two quarters (dos quarts de quatre = 3:30)', 'phrase', 'time', 14, {}), V('tres quarts', 'three quarters (tres quarts de quatre = 3:45)', 'phrase', 'time', 14, {}), V('dilluns', 'Monday', 'n', 'time', 14, {})],
  grammar: [
    { id: 'ca-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Quina hora és? — És la una / Són les tres; Catalan counts quarters towards the next hour: un quart de quatre (3:15), dos quarts de quatre (3:30), tres quarts de quatre (3:45); at = a les tres, a un quart de quatre; dates: el 12 d’octubre; dilluns (on Monday), els dilluns (on Mondays).',
      body: ['**Quina hora és?** One o’clock is singular: *És la una*; other hours plural: *Són les tres*.', 'Traditional Catalan counts **quarters towards the next hour**: *un quart de quatre* (3:15), *dos quarts de quatre* (3:30), *tres quarts de quatre* (3:45). Minutes are added to a quarter: *dos quarts i cinc de quatre* (3:35). The Spanish-style *les tres i quart* is also heard, but the quarters system is the standard.', '**At** a time: *a la una, a les tres, a un quart de quatre*. *del matí, de la tarda, del vespre, de la nit*.', '**Dates**: *el 12 d’octubre (de 1998)*. **Days**: *dilluns* (on Monday), *els dilluns* (on Mondays); months: *a l’octubre*.'],
      examples: [['Quina hora és? Són dos quarts de quatre.', 'What time is it? It’s half past three.'], ['La reunió és dilluns a les deu del matí.', 'The meeting is on Monday at ten in the morning.'], ['Vaig néixer el 12 d’octubre de 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'dos quarts de tres (meaning 3:30)', right: 'dos quarts de quatre', why: 'Catalan quarters count towards the coming hour: dos quarts de quatre is 3:30.' }, { wrong: 'Són la una.', right: 'És la una.', why: 'One o’clock is singular.' }],
      drills: [{ p: '3:30: dos quarts de ___', a: ['quatre'] }, { p: '3:15: un ___ de quatre', a: ['quart'] }, { p: 'at three: ___ les tres', a: ['a'] }, { p: 'on Mondays: ___ dilluns', a: ['els'] }] },
  ],
  dialogues: [D(['A quina hora surt el tren cap a Girona?', 'What time does the train to Girona leave?'], ['A un quart d’onze.', 'At a quarter past ten.'])],
};

const ro = {
  units: [{ n: 14, level: 'A1', title: 'Cât e ceasul? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say e ora trei, trei și jumătate, patru fără un sfert', 'Say at a time: la ora trei', 'Give dates and days: pe 12 octombrie, luni, lunea'] }],
  vocab: [V('cât e ceasul', 'what time is it?', 'phrase', 'time', 14, {}), V('jumătate', 'half', 'n', 'time', 14, {}), V('un sfert', 'a quarter', 'phrase', 'time', 14, {}), V('fără', 'without; (with times) to', 'prep', 'time', 14, {}), V('lunea', 'on Mondays', 'adv', 'time', 14, {})],
  grammar: [
    { id: 'ro-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Cât e ceasul? / Cât e ora? — E ora trei; trei și un sfert (3:15), trei și jumătate (3:30), patru fără un sfert (3:45); at = la ora trei; dates: pe 12 octombrie; luni (on Monday), lunea (on Mondays).',
      body: ['**Cât e ceasul?** or **Cât e ora?** — *E ora trei* (it’s three). *E ora unu* (one o’clock).', 'Past the hour: *trei și zece* (3:10), *trei și un sfert* (3:15), *trei și jumătate* (3:30). To the hour: *patru fără un sfert* (3:45), *patru fără zece* (3:50). Timetables: *ora 15:30* (cincisprezece și treizeci).', '**At** a time: *la ora trei*, *la trei și jumătate*. *dimineața, după-amiaza, seara, noaptea*.', '**Dates**: *pe 12 octombrie (1998)*; the 1st: *pe întâi mai*. **Days**: *luni* (on Monday), *lunea* (on Mondays); months: *în mai*.'],
      examples: [['Cât e ceasul? E trei și jumătate.', 'What time is it? It’s half past three.'], ['Ședința e luni la ora zece dimineața.', 'The meeting is on Monday at ten in the morning.'], ['M-am născut pe 12 octombrie 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'trei fără un sfert (meaning 3:45)', right: 'patru fără un sfert', why: 'Before the hour, name the coming hour: patru fără un sfert is 3:45.' }],
      drills: [{ p: '3:30: trei și ___', a: ['jumătate', 'jumatate'] }, { p: '3:45: patru ___ un sfert', a: ['fără', 'fara'] }, { p: 'at three: ___ ora trei', a: ['la'] }, { p: 'on Mondays: ___', a: ['lunea'] }] },
  ],
  dialogues: [D(['La ce oră pleacă trenul spre Brașov?', 'What time does the train to Brașov leave?'], ['La zece și un sfert.', 'At a quarter past ten.'])],
};

const gl = {
  units: [{ n: 14, level: 'A1', title: 'Que hora é? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say é a unha, son as tres e media, as catro menos cuarto', 'Say at a time: ás tres', 'Give dates and days: o 12 de outubro, o luns, os luns'] }],
  vocab: [V('que hora é', 'what time is it?', 'phrase', 'time', 14, {}), V('e media', 'half past', 'phrase', 'time', 14, {}), V('menos cuarto', 'quarter to', 'phrase', 'time', 14, {}), V('ás', 'at (with times)', 'prep', 'time', 14, {}), V('o luns', 'on Monday', 'phrase', 'time', 14, {})],
  grammar: [
    { id: 'gl-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Que hora é? — É a unha / Son as tres; e cuarto, e media, menos cuarto; at = á unha, ás tres; dates: o 12 de outubro; o luns (on Monday), os luns (on Mondays).',
      body: ['**Que hora é?** One o’clock is singular: *É a unha*; other hours plural: *Son as tres*.', 'Add *e cuarto* (quarter past), *e media* (half past), *menos cuarto* (quarter to), *e dez, menos vinte*: *Son as catro menos cuarto* (3:45).', '**At** a time: *á unha, ás tres*. *da mañá, da tarde, da noite*.', '**Dates**: *o 12 de outubro (de 1998)*. **Days**: *o luns* (on Monday), *os luns* (on Mondays); months: *en outubro*.'],
      examples: [['Que hora é? Son as tres e media.', 'What time is it? It’s half past three.'], ['A reunión é o luns ás dez da mañá.', 'The meeting is on Monday at ten in the morning.'], ['Nacín o 12 de outubro de 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'Son a unha.', right: 'É a unha.', why: 'One o’clock is singular.' }],
      drills: [{ p: '3:30: Son as tres e ___', a: ['media'] }, { p: 'at three: ___ tres', a: ['ás', 'as'] }, { p: '3:45: as catro ___ cuarto', a: ['menos'] }, { p: 'on Mondays: ___ luns', a: ['os'] }] },
  ],
  dialogues: [D(['A que hora sae o tren para Santiago?', 'What time does the train to Santiago leave?'], ['Ás dez e cuarto.', 'At a quarter past ten.'])],
};

const da = {
  units: [{ n: 14, level: 'A1', title: 'Hvad er klokken? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say kvart over tre, halv fire, kvart i fire', 'Say klokken tre for “at three”', 'Say på mandag, i mandags, om mandagen, den 12. oktober'] }],
  vocab: [V('hvad er klokken', 'what time is it?', 'phrase', 'time', 14, {}), V('kvart', 'quarter', 'n', 'time', 14, {}), V('halv', 'half (halv fire = 3:30)', 'adj', 'time', 14, {}), V('i mandags', 'last Monday', 'phrase', 'time', 14, {}), V('om mandagen', 'on Mondays', 'phrase', 'time', 14, {})],
  grammar: [
    { id: 'da-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Hvad er klokken? — Den er tre; kvart over tre (3:15), halv fire (3:30), kvart i fire (3:45); fem minutter i halv fire (3:25); at = klokken tre; på mandag (this coming), i mandags (last), om mandagen (on Mondays); dates: den 12. oktober.',
      body: ['**Hvad er klokken?** — *Den er tre.* Quarters: *kvart over tre* (3:15), *kvart i fire* (3:45).', '**halv** counts towards the next hour: *halv fire* = 3:30. Near the half hour: *fem minutter i halv fire* (3:25), *fem minutter over halv fire* (3:35).', '**At** a time: *klokken tre* (or *kl. 15*). *om morgenen, om eftermiddagen, om aftenen*.', '**Days**: *på mandag* (this coming Monday), *i mandags* (last Monday), *om mandagen* (on Mondays). **Dates**: *den 12. oktober* (den tolvte oktober); months: *i maj*.'],
      examples: [['Hvad er klokken? Den er halv fire.', 'What time is it? It’s half past three.'], ['Mødet er på mandag klokken ti.', 'The meeting is on Monday at ten.'], ['Jeg er født den 12. oktober 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'halv tre (meaning 3:30)', right: 'halv fire', why: 'Danish counts towards the next hour: halv fire is 3:30.' }],
      drills: [{ p: '3:30: halv ___', a: ['fire'] }, { p: '3:45: kvart ___ fire', a: ['i'] }, { p: 'last Monday: i ___', a: ['mandags'] }, { p: 'on Mondays: om ___', a: ['mandagen'] }] },
  ],
  dialogues: [D(['Hvornår kører toget til Aarhus?', 'When does the train to Aarhus leave?'], ['Kvart over ti.', 'At a quarter past ten.'])],
};

const nb = {
  units: [{ n: 14, level: 'A1', title: 'Hva er klokka? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say kvart over tre, halv fire, kvart på fire', 'Say klokka tre for “at three”', 'Say på mandag, på mandager, den 12. oktober'] }],
  vocab: [V('hva er klokka', 'what time is it?', 'phrase', 'time', 14, {}), V('kvart', 'quarter', 'n', 'time', 14, {}), V('halv', 'half (halv fire = 3:30)', 'adj', 'time', 14, {}), V('på mandager', 'on Mondays', 'phrase', 'time', 14, {})],
  grammar: [
    { id: 'nb-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Hva er klokka? — Den er tre; kvart over tre (3:15), halv fire (3:30), kvart på fire (3:45); fem på halv fire (3:25); at = klokka tre; på mandag (this coming), på mandager (on Mondays), forrige mandag (last); dates: den 12. oktober.',
      body: ['**Hva er klokka?** (also *klokken*) — *Den er tre.* Quarters: *kvart over tre* (3:15), *kvart på fire* (3:45).', '**halv** counts towards the next hour: *halv fire* = 3:30. Near the half hour: *fem på halv fire* (3:25), *fem over halv fire* (3:35).', '**At** a time: *klokka tre* (or *kl. 15*). *om morgenen, om ettermiddagen, om kvelden*.', '**Days**: *på mandag* (this coming Monday), *på mandager* (on Mondays), *forrige mandag* (last Monday). **Dates**: *den 12. oktober* (den tolvte oktober); months: *i mai*.'],
      examples: [['Hva er klokka? Den er halv fire.', 'What time is it? It’s half past three.'], ['Møtet er på mandag klokka ti.', 'The meeting is on Monday at ten.'], ['Jeg er født den 12. oktober 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'halv tre (meaning 3:30)', right: 'halv fire', why: 'Norwegian counts towards the next hour: halv fire is 3:30.' }, { wrong: 'kvart i fire', right: 'kvart på fire', why: 'Norwegian says på for “to”: kvart på fire (Danish and Swedish use i).' }],
      drills: [{ p: '3:30: halv ___', a: ['fire'] }, { p: '3:45: kvart ___ fire', a: ['på', 'pa'] }, { p: 'on Mondays: på ___', a: ['mandager'] }, { p: 'at three: ___ tre', a: ['klokka', 'klokken'] }] },
  ],
  dialogues: [D(['Når går toget til Bergen?', 'When does the train to Bergen leave?'], ['Kvart over ti.', 'At a quarter past ten.'])],
};

const af = {
  units: [{ n: 14, level: 'A1', title: 'Hoe laat is dit? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say kwart oor drie, halfvier, kwart voor vier', 'Say om drie-uur for “at three”', 'Say Maandag, op Maandae, op 12 Oktober'] }],
  vocab: [V('hoe laat is dit', 'what time is it?', 'phrase', 'time', 14, {}), V('kwart oor', 'quarter past', 'phrase', 'time', 14, {}), V('halfvier', 'half past three (half four)', 'n', 'time', 14, {}), V('kwart voor', 'quarter to', 'phrase', 'time', 14, {}), V('Maandag', 'Monday', 'n', 'time', 14, {})],
  grammar: [
    { id: 'af-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Hoe laat is dit? — Dit is drie-uur; kwart oor drie (3:15), halfvier (3:30), kwart voor vier (3:45); at = om drie-uur; days: Maandag (on Monday), op Maandae (on Mondays); dates: op 12 Oktober.',
      body: ['**Hoe laat is dit?** — *Dit is drie-uur.* Quarters: *kwart oor drie* (3:15), *kwart voor vier* (3:45). Minutes: *tien oor drie, tien voor vier*.', '**half** counts towards the next hour: *halfvier* = 3:30.', '**At** a time: **om**: *om drie-uur, om halfvier*. *in die oggend, in die middag, in die aand*.', '**Days**: *Maandag* (on Monday), *op Maandae* (on Mondays). **Dates**: *op 12 Oktober (1998)*; months: *in Mei*.'],
      examples: [['Hoe laat is dit? Dit is halfvier.', 'What time is it? It’s half past three.'], ['Die vergadering is Maandag om tienuur.', 'The meeting is on Monday at ten.'], ['Ek is op 12 Oktober 1998 gebore.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'halfdrie (meaning 3:30)', right: 'halfvier', why: 'Afrikaans counts towards the next hour: halfvier is 3:30.' }],
      drills: [{ p: '3:30: half___', a: ['vier'] }, { p: 'at three: ___ drie-uur', a: ['om'] }, { p: '3:15: kwart ___ drie', a: ['oor'] }, { p: '3:45: kwart ___ vier', a: ['voor'] }] },
  ],
  dialogues: [D(['Hoe laat vertrek die trein Kaapstad toe?', 'What time does the train to Cape Town leave?'], ['Kwart oor tien.', 'At a quarter past ten.'])],
};

const is = {
  units: [{ n: 14, level: 'A1', title: 'Hvað er klukkan? Time and dates', goal: 'Tell the time and give days and dates.', can: ['Say korter yfir þrjú, hálf fjögur, korter í fjögur', 'Say klukkan þrjú for “at three”', 'Say á mánudaginn, á mánudögum, tólfta október'] }],
  vocab: [V('hvað er klukkan', 'what time is it?', 'phrase', 'time', 14, {}), V('korter', 'quarter (of an hour)', 'n', 'time', 14, {}), V('hálf', 'half (hálf fjögur = 3:30)', 'adj', 'time', 14, {}), V('á mánudaginn', 'on Monday', 'phrase', 'time', 14, {}), V('á mánudögum', 'on Mondays', 'phrase', 'time', 14, {})],
  grammar: [
    { id: 'is-time-dates', u: 14, level: 'A1', title: 'Time and dates', summary: 'Hvað er klukkan? — Hún er þrjú; korter yfir þrjú (3:15), hálf fjögur (3:30), korter í fjögur (3:45); at = klukkan þrjú; á mánudaginn (on Monday), á mánudögum (on Mondays); dates: tólfta október.',
      body: ['**Hvað er klukkan?** — *Hún er þrjú.* Quarters: *korter yfir þrjú* (3:15), *korter í fjögur* (3:45). Minutes: *tíu mínútur yfir þrjú*.', '**hálf** counts towards the next hour: *hálf fjögur* = 3:30.', '**At** a time: *klukkan þrjú* (or *kl. 15*). *á morgnana, síðdegis, á kvöldin*.', '**Days**: *á mánudaginn* (on Monday), *á mánudögum* (on Mondays). **Dates**: ordinal + month: *tólfta október* (written *12. október*); months: *í maí*.'],
      examples: [['Hvað er klukkan? Hún er hálf fjögur.', 'What time is it? It’s half past three.'], ['Fundurinn er á mánudaginn klukkan tíu.', 'The meeting is on Monday at ten.'], ['Ég fæddist tólfta október 1998.', 'I was born on 12 October 1998.']],
      mistakes: [{ wrong: 'hálf þrjú (meaning 3:30)', right: 'hálf fjögur', why: 'Icelandic counts towards the next hour: hálf fjögur is 3:30.' }],
      drills: [{ p: '3:30: hálf ___', a: ['fjögur'] }, { p: '3:15: korter ___ þrjú', a: ['yfir'] }, { p: '3:45: korter ___ fjögur', a: ['í', 'i'] }, { p: 'on Mondays: á ___', a: ['mánudögum', 'manudogum'] }] },
  ],
  dialogues: [D(['Hvenær fer rútan til Akureyrar?', 'When does the bus to Akureyri leave?'], ['Korter yfir tíu.', 'At a quarter past ten.'])],
};

export const EXT_TIME_MORE2 = { ca, ro, gl, da, nb, af, is };
