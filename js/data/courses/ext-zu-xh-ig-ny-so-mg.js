// Questions, commands and time for Zulu, Xhosa, Igbo, Chichewa (questions and commands only), Somali and Malagasy.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U = (n, level, title, goal, can) => ({ n, level, title, goal, can });
const Q = 'Ask and answer everyday questions.', C = 'Invite, instruct and suggest.', T = 'Tell the time and name the days.';

const zu = {
  units: [U(11, 'A1', 'Imibuzo: kuphi, nini, kungani', Q, ['Ask yes / no questions with intonation or Ingabe', 'Use -ni, ubani, -phi, nini, kungani, kanjani, malini', 'Answer why with ngoba']), U(12, 'A2', 'Woza! Ungakhathazeki! Masihambe!', C, ['Use one-person (Woza!) and plural / polite (Wozani!) commands', 'Say don’t with unga- … -i', 'Say let’s with masi- … -e']), U(13, 'A1', 'Yisikhathi sini? Time and days', T, ['Say ihora lesithathu and nengxenye', 'Say ngehora lesithathu for “at three”', 'Say ngoMsombuluko (on Monday)'])],
  vocab: [
    V('kuphi', 'where', 'adv', 'grammar', 11, {}), V('nini', 'when', 'adv', 'grammar', 11, {}), V('kungani', 'why', 'adv', 'grammar', 11, {}), V('kanjani', 'how', 'adv', 'grammar', 11, {}), V('ngoba', 'because', 'conj', 'grammar', 11, {}),
    V('woza', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['wozani'] }), V('hlala phansi', 'sit down! (one person)', 'phrase', 'grammar', 12, { forms: ['hlalani phansi'] }), V('ungakhathazeki', 'don’t worry', 'phrase', 'emotions', 12, {}), V('masihambe', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('isikhathi', 'time', 'n', 'time', 13, {}), V('ihora', 'hour; o’clock', 'n', 'time', 13, {}), V('ingxenye', 'half; part', 'n', 'time', 13, {}), V('uMsombuluko', 'Monday', 'n', 'time', 13, {}), V('ekuseni', 'in the morning', 'adv', 'time', 13, {}),
  ],
  grammar: [
    G('zu-questions', 11, 'A1', 'Questions', 'Yes / no: intonation, or Ingabe … at the start; question words: -ni on the verb (Wenzani?), ubani (who), -phi / kuphi (where: Uhlalaphi?), nini (when), kungani (why), kanjani (how), malini (how much); because = ngoba.',
      ['**Yes / no**: use rising intonation, or start with **Ingabe**: *Ingabe uyakhuluma isiZulu?* (do you speak Zulu?).', '**Question words**: **-ni** joined to the verb (what): *Wenzani?* (what are you doing?); *ubani* (who); **-phi** joined to the verb, or *kuphi* (where): *Uhlalaphi?* (where do you live?); *nini* (when); *kungani* (why); *kanjani* (how); *malini* (how much).', 'Answer *kungani?* with **ngoba** (because).'],
      [['Uhlalaphi? Ngihlala eThekwini.', 'Where do you live? I live in Durban.'], ['Kungani ungezanga izolo? Ngoba bengigula.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where do you live? Uhlala___?', a: ['phi'] }, { p: 'Why? ___', a: ['kungani', 'Kungani'] }, { p: 'because: ___', a: ['ngoba'] }, { p: 'When? ___', a: ['nini'] }]),
    G('zu-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: the stem (Woza! Hlala phansi! Linda!); several or polite: -ni (Wozani! Hlalani phansi!); don’t: unga- + verb in -i (Ungakhathazeki!); let’s: masi- + verb in -e (Masihambe!).',
      ['**To one person**: the verb stem: *Woza!* (come), *Hlala phansi!* (sit down), *Linda!* (wait).', '**To several people or politely**: add **-ni**: *Wozani! Hlalani phansi!*', '**Don’t**: **unga-** + the verb ending in **-i**: *Ungakhathazeki!* (don’t worry), *Ungahambi!* (don’t go).', '**Let’s**: **masi-** + the verb ending in **-e**: *Masihambe!* (let’s go), *Masidle!* (let’s eat).'],
      [['Wozani, hlalani phansi!', 'Come in, sit down! (to several people)'], ['Ungakhathazeki, konke kuzolunga.', 'Don’t worry, everything will be fine.'], ['Masihambe siyodla!', 'Let’s go and eat!']],
      [{ p: 'Come! (to several): ___', a: ['wozani', 'Wozani'] }, { p: 'Don’t worry: ___', a: ['ungakhathazeki', 'Ungakhathazeki'] }, { p: 'Let’s go: ___', a: ['masihambe', 'Masihambe'] }]),
    G('zu-time', 13, 'A1', 'Time and days', 'Yisikhathi sini? — everyday speech often uses English numbers (ngu-3, it’s three); the Zulu form uses ordinals: ihora lesithathu (three o’clock), nengxenye (and a half); at = ngehora lesithathu; days: uMsombuluko (Monday) … iSonto (Sunday); ngoMsombuluko = on Monday.',
      ['**Yisikhathi sini?** (what time is it?) In everyday speech times are very often given with English numbers: *Ngu-3* (it’s three).', 'The Zulu form uses the ordinal: *ihora lesithathu* (the third hour, three o’clock), *nengxenye* (and a half): *ihora lesithathu nengxenye* (3:30).', '**At** a time: *ngehora lesithathu*. *ekuseni* (in the morning), *emini* (at midday), *ntambama* (in the afternoon), *ebusuku* (at night).', '**Days**: *uMsombuluko, uLwesibili, uLwesithathu, uLwesine, uLwesihlanu, uMgqibelo, iSonto*; *ngoMsombuluko* = on Monday.'],
      [['Yisikhathi sini? Ihora lesithathu nengxenye.', 'What time is it? Half past three.'], ['Umhlangano ungoMsombuluko ngehora leshumi ekuseni.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: 'What time is it? Yisikhathi ___?', a: ['sini'] }, { p: 'and a half: ___', a: ['nengxenye'] }, { p: 'on Monday: ___', a: ['ngoMsombuluko', 'ngomsombuluko'] }]),
  ],
  dialogues: [],
};

const xh = {
  units: [U(11, 'A1', 'Imibuzo: phi, nini, kutheni', Q, ['Ask yes / no questions with intonation or Ingaba', 'Use -ntoni, ngubani, phi, nini, kutheni, njani, malini', 'Answer why with kuba']), U(12, 'A2', 'Yiza! Musa ukukhathazeka! Masihambe!', C, ['Use one-person (Yiza!) and plural / polite (Yizani!) commands', 'Say don’t with musa uku-', 'Say let’s with masi- … -e']), U(13, 'A1', 'Ngubani ixesha? Time and days', T, ['Say intsimbi yesithathu (three o’clock)', 'Say ngentsimbi yesithathu for “at three”', 'Say ngoMvulo (on Monday)'])],
  vocab: [
    V('phi', 'where (after the verb)', 'adv', 'grammar', 11, {}), V('nini', 'when', 'adv', 'grammar', 11, {}), V('kutheni', 'why', 'adv', 'grammar', 11, {}), V('njani', 'how', 'adv', 'grammar', 11, {}), V('kuba', 'because', 'conj', 'grammar', 11, {}),
    V('yiza', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['yizani'] }), V('hlala phantsi', 'sit down! (one person)', 'phrase', 'grammar', 12, { forms: ['hlalani phantsi'] }), V('musa', 'don’t (+ uku- verb)', 'v', 'grammar', 12, { forms: ['musani'] }), V('masihambe', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('ixesha', 'time', 'n', 'time', 13, {}), V('intsimbi', 'bell; o’clock', 'n', 'time', 13, {}), V('uMvulo', 'Monday', 'n', 'time', 13, {}), V('kusasa', 'in the morning', 'adv', 'time', 13, {}),
  ],
  grammar: [
    G('xh-questions', 11, 'A1', 'Questions', 'Yes / no: intonation, or Ingaba … at the start; question words: -ntoni (what: Wenza ntoni?), ngubani (who), phi (where: Uhlala phi?), nini (when), kutheni (why), njani (how), malini (how much); because = kuba.',
      ['**Yes / no**: use rising intonation, or start with **Ingaba**: *Ingaba uyasithetha isiXhosa?* (do you speak Xhosa?).', '**Question words**: *-ntoni* (what): *Wenza ntoni?* (what are you doing?); *ngubani* (who); *phi* (where): *Uhlala phi?*; *nini* (when); *kutheni* (why); *njani* (how); *malini* (how much).', 'Answer *kutheni?* with **kuba** (because).'],
      [['Uhlala phi? Ndihlala eKapa.', 'Where do you live? I live in Cape Town.'], ['Kutheni ungezanga izolo? Kuba bendigula.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? Uhlala ___?', a: ['phi'] }, { p: 'Why? ___', a: ['kutheni', 'Kutheni'] }, { p: 'because: ___', a: ['kuba'] }, { p: 'How? ___', a: ['njani'] }]),
    G('xh-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: Yiza! Hlala phantsi!; several or polite: -ni (Yizani! Hlalani phantsi!); don’t: musa uku- + verb (Musa ukukhathazeka!), plural musani; let’s: masi- + verb in -e (Masihambe!).',
      ['**To one person**: *Yiza!* (come), *Hlala phantsi!* (sit down), *Linda!* (wait).', '**To several people or politely**: add **-ni**: *Yizani! Hlalani phantsi!*', '**Don’t**: **musa** + the infinitive with *uku-*: *Musa ukukhathazeka!* (don’t worry); to several people *musani*.', '**Let’s**: **masi-** + the verb ending in **-e**: *Masihambe!* (let’s go).'],
      [['Yizani, hlalani phantsi!', 'Come in, sit down! (to several people)'], ['Musa ukukhathazeka, yonke into iza kulunga.', 'Don’t worry, everything will be fine.'], ['Masihambe siye kutya!', 'Let’s go and eat!']],
      [{ p: 'Come! (one person): ___', a: ['yiza', 'Yiza'] }, { p: 'Don’t worry: ___ ukukhathazeka', a: ['musa', 'Musa'] }, { p: 'Let’s go: ___', a: ['masihambe', 'Masihambe'] }]),
    G('xh-time', 13, 'A1', 'Time and days', 'Ngubani ixesha? — everyday speech often uses English numbers; the Xhosa form uses intsimbi (bell): yintsimbi yesithathu (it’s three o’clock); at = ngentsimbi yesithathu; days: uMvulo (Monday) … iCawe (Sunday); ngoMvulo = on Monday.',
      ['**Ngubani ixesha?** (what time is it?) Everyday speech often uses English numbers.', 'The Xhosa form counts with **intsimbi** (bell, o’clock) and an ordinal: *Yintsimbi yesithathu* (it’s three o’clock).', '**At** a time: *ngentsimbi yesithathu*. *kusasa* (in the morning), *emini* (at midday), *emva kwemini* (in the afternoon), *ebusuku* (at night).', '**Days**: *uMvulo, uLwesibini, uLwesithathu, uLwesine, uLwesihlanu, uMgqibelo, iCawe*; *ngoMvulo* = on Monday.'],
      [['Ngubani ixesha? Yintsimbi yesithathu.', 'What time is it? It’s three o’clock.'], ['Intlanganiso ingoMvulo ngentsimbi yeshumi kusasa.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: 'What time is it? Ngubani ___?', a: ['ixesha'] }, { p: 'at three o’clock: ___ yesithathu', a: ['ngentsimbi'] }, { p: 'on Monday: ___', a: ['ngoMvulo', 'ngomvulo'] }]),
  ],
  dialogues: [],
};

const ig = {
  units: [U(11, 'A1', 'Ajụjụ: ebee, olee mgbe, gịnị mere', Q, ['Ask yes / no questions with intonation', 'Use gịnị, onye, ebee, olee mgbe, gịnị mere, kedu, ole', 'Answer why with n’ihi na']), U(12, 'A2', 'Bịa! Echegbula! Ka anyị gaa!', C, ['Use the verb as a command: Bịa! Nọdụ ala!', 'Say don’t with the negative -la / -le', 'Say let’s with ka anyị']), U(13, 'A1', 'Kedu oge ọ bụ? Time and days', T, ['Say ọ bụ elekere atọ', 'Say elekere atọ na ọkara (3:30)', 'Name the days: Mọnde …'])],
  vocab: [
    V('ebee', 'where', 'adv', 'grammar', 11, {}), V('olee mgbe', 'when', 'phrase', 'grammar', 11, {}), V('gịnị mere', 'why', 'phrase', 'grammar', 11, {}), V('n’ihi na', 'because', 'conj', 'grammar', 11, {}),
    V('bịa', 'come!', 'phrase', 'grammar', 12, { forms: ['bịanụ'] }), V('nọdụ ala', 'sit down!', 'phrase', 'grammar', 12, {}), V('echegbula onwe gị', 'don’t worry', 'phrase', 'emotions', 12, {}), V('ka anyị gaa', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('oge', 'time', 'n', 'time', 13, {}), V('elekere', 'o’clock; clock', 'n', 'time', 13, {}), V('ọkara', 'half', 'n', 'time', 13, {}), V('Mọnde', 'Monday', 'n', 'time', 13, {}), V('ụtụtụ', 'morning', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('ig-questions', 11, 'A1', 'Questions', 'Yes / no: intonation; question words: gịnị (what), onye (who), ebee (where), olee mgbe (when), gịnị mere (why), kedu (how), ole (how many); because = n’ihi na.',
      ['**Yes / no**: use rising intonation: *Ị na-asụ Igbo?* (do you speak Igbo?).', '**Question words** come first: *gịnị* (what), *onye* (who), *ebee* (where), *olee mgbe* (when), *gịnị mere* (why), *kedu* (how), *ole* (how many).', 'Answer *gịnị mere?* with **n’ihi na** (because).'],
      [['Ebee ka ị bi? A na m ebi n’Enugu.', 'Where do you live? I live in Enugu.'], ['Gịnị mere i jighị bịa ụnyaahụ? N’ihi na ahụ adịghị m.', 'Why didn’t you come yesterday? Because I wasn’t well.']],
      [{ p: 'Where? ___', a: ['ebee', 'Ebee'] }, { p: 'What? ___', a: ['gịnị', 'gini'] }, { p: 'Who? ___', a: ['onye'] }, { p: 'because: n’ihi ___', a: ['na'] }]),
    G('ig-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'The verb is a command: Bịa! (come), Nọdụ ala! (sit down), Chere! (wait); plural -nụ: Bịanụ!; add biko (please); don’t: negative a- / e- … -la / -le (Abịala! Echegbula onwe gị!); let’s: ka anyị + verb (Ka anyị gaa!).',
      ['The **verb** gives a command: *Bịa!* (come), *Nọdụ ala!* (sit down), *Chere!* (wait). To several people add **-nụ**: *Bịanụ!* Add *biko* (please).', '**Don’t**: the negative form with **a- / e-** and **-la / -le**: *Abịala!* (don’t come), *Echegbula onwe gị!* (don’t worry).', '**Let’s**: **ka anyị** + verb: *Ka anyị gaa!* (let’s go), *Ka anyị rie nri!* (let’s eat).'],
      [['Biko, bịa nọdụ ala!', 'Please come and sit down!'], ['Echegbula onwe gị, ihe niile ga-adị mma.', 'Don’t worry, everything will be fine.'], ['Ka anyị gaa rie nri!', 'Let’s go and eat!']],
      [{ p: 'Come! ___', a: ['bịa', 'bia', 'Bịa'] }, { p: 'Let’s go: ___ anyị gaa', a: ['ka', 'Ka'] }, { p: 'Come! (to several): ___', a: ['bịanụ', 'bianu'] }]),
    G('ig-time', 13, 'A1', 'Time and days', 'Kedu oge ọ bụ? — Ọ bụ elekere atọ (three o’clock); elekere atọ na ọkara (3:30); at = n’elekere atọ; ụtụtụ (morning), ehihie (afternoon), mgbede (evening); days: Mọnde (Monday) …',
      ['**Kedu oge ọ bụ?** — *Ọ bụ elekere atọ* (it’s three o’clock).', '**ọkara** = half: *elekere atọ na ọkara* (3:30).', '**At** a time: *n’elekere atọ*. *n’ụtụtụ* (in the morning), *n’ehihie* (in the afternoon), *na mgbede* (in the evening).', '**Days** are commonly *Mọnde, Tuzdee, Wenezdee, Tọọzdee, Fraịdee, Satọdee, Sọndee*; the traditional Igbo week has four market days (*Eke, Orie, Afọ, Nkwọ*).'],
      [['Kedu oge ọ bụ? Ọ bụ elekere atọ na ọkara.', 'What time is it? It’s half past three.'], ['Nzukọ ahụ bụ na Mọnde n’elekere iri n’ụtụtụ.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: 'It’s three o’clock: Ọ bụ ___ atọ', a: ['elekere'] }, { p: 'half: ___', a: ['ọkara', 'okara'] }, { p: 'Monday: ___', a: ['Mọnde', 'Monde', 'monde'] }]),
  ],
  dialogues: [],
};

const ny = {
  units: [U(11, 'A1', 'Mafunso: kuti, liti, chifukwa chiyani', Q, ['Ask yes / no questions with intonation or kodi', 'Use chiyani, ndani, kuti, liti, chifukwa chiyani, bwanji, zingati', 'Answer why with chifukwa']), U(12, 'A2', 'Bwerani! Musadandaule! Tiyeni!', C, ['Use one-person (Bwera!) and polite / plural (Bwerani!) commands', 'Say don’t with musa-', 'Say let’s with tiyeni + ti- … -e'])],
  vocab: [
    V('kuti', 'where', 'adv', 'grammar', 11, {}), V('liti', 'when', 'adv', 'grammar', 11, {}), V('chifukwa chiyani', 'why', 'phrase', 'grammar', 11, {}), V('bwanji', 'how', 'adv', 'grammar', 11, {}), V('ndani', 'who', 'pron', 'grammar', 11, {}), V('chifukwa', 'because', 'conj', 'grammar', 11, {}), V('kodi', 'yes / no question marker', 'part', 'grammar', 11, {}),
    V('bwera', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['bwerani'] }), V('khala pansi', 'sit down! (one person)', 'phrase', 'grammar', 12, { forms: ['khalani pansi'] }), V('musadandaule', 'don’t worry (polite)', 'phrase', 'emotions', 12, {}), V('tiyeni', 'let’s', 'part', 'grammar', 12, {}),
  ],
  grammar: [
    G('ny-questions', 11, 'A1', 'Questions', 'Yes / no: intonation, or kodi at the start; question words: chiyani (what), ndani (who), kuti (where), liti (when), chifukwa chiyani (why), bwanji (how), zingati (how many); because = chifukwa.',
      ['**Yes / no**: use rising intonation, or start with **kodi**: *Kodi mumalankhula Chichewa?* (do you speak Chichewa?).', '**Question words** usually come after the verb: *Mumakhala kuti?* (where do you live?). Others: *chiyani* (what), *ndani* (who), *liti* (when), *chifukwa chiyani* (why, at the start), *bwanji* (how), *zingati* (how many).', 'Answer *chifukwa chiyani?* with **chifukwa** (because).'],
      [['Mumakhala kuti? Ndimakhala ku Lilongwe.', 'Where do you live? I live in Lilongwe.'], ['Chifukwa chiyani simunabwere dzulo? Chifukwa ndinali kudwala.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['kuti'] }, { p: 'When? ___', a: ['liti'] }, { p: 'because: ___', a: ['chifukwa'] }, { p: 'Who? ___', a: ['ndani'] }]),
    G('ny-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: the stem (Bwera! Khala pansi!); polite or plural: -ni (Bwerani! Khalani pansi!); don’t: musa- + verb in -e (Musadandaule!); let’s: tiyeni + ti- + verb in -e (Tiyeni tipite!).',
      ['**To one person**: the stem: *Bwera!* (come), *Khala pansi!* (sit down), *Dikira!* (wait).', '**Politely or to several people**: add **-ni**: *Bwerani! Khalani pansi!*', '**Don’t**: **musa-** + the verb ending in **-e**: *Musadandaule!* (don’t worry), *Musapite!* (don’t go).', '**Let’s**: **tiyeni** + *ti-* + the verb ending in **-e**: *Tiyeni tipite!* (let’s go).'],
      [['Bwerani, khalani pansi!', 'Please come in and sit down!'], ['Musadandaule, zonse zikhala bwino.', 'Don’t worry, everything will be fine.'], ['Tiyeni tipite tikadye!', 'Let’s go and eat!']],
      [{ p: 'Come (polite): ___', a: ['bwerani', 'Bwerani'] }, { p: 'Don’t worry: ___', a: ['musadandaule', 'Musadandaule'] }, { p: 'Let’s go: ___ tipite', a: ['tiyeni', 'Tiyeni'] }]),
  ],
  dialogues: [],
};

const so = {
  units: [U(11, 'A1', 'Su’aalo: halkee, goorma, sidee', Q, ['Ask yes / no questions with ma', 'Use maxay, yaa, halkee, goorma, sidee, immisa', 'Answer why with maxaa yeelay']), U(12, 'A2', 'Kaalay! Ha walwalin! Aan tagno!', C, ['Use one-person (Kaalay!) and plural (Kaalaya!) commands', 'Say don’t with ha', 'Say let’s with aan']), U(13, 'A1', 'Waa imisa saacaddu? Time and days', T, ['Say waa saddex and saddex iyo badh (3:30)', 'Say saddex iyo rubuc (3:15)', 'Name the days: Isniin …'])],
  vocab: [
    V('halkee', 'where', 'adv', 'grammar', 11, {}), V('goorma', 'when', 'adv', 'grammar', 11, {}), V('sidee', 'how', 'adv', 'grammar', 11, {}), V('yaa', 'who', 'pron', 'grammar', 11, {}), V('maxaa yeelay', 'because', 'phrase', 'grammar', 11, {}),
    V('kaalay', 'come! (one person)', 'phrase', 'grammar', 12, { forms: ['kaalaya'] }), V('fadhiiso', 'sit! (one person)', 'phrase', 'grammar', 12, { forms: ['fadhiista'] }), V('ha walwalin', 'don’t worry', 'phrase', 'emotions', 12, {}), V('aan tagno', 'let’s go', 'phrase', 'grammar', 12, {}),
    V('saacad', 'hour; clock; watch', 'n', 'time', 13, {}), V('badh', 'half', 'n', 'time', 13, {}), V('rubuc', 'quarter', 'n', 'time', 13, {}), V('Isniin', 'Monday', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('so-questions', 11, 'A1', 'Questions', 'Yes / no: ma before the verb phrase (Ma ku hadashaa Soomaali?); question words: maxay / maxaa (what), yaa (who), halkee / xaggee (where), goorma (when), sidee (how), immisa (how many); why = maxaa … u (maxaad u …); because = maxaa yeelay / sababtoo ah.',
      ['**Yes / no**: put **ma** before the verb phrase: *Ma ku hadashaa Soomaali?* (do you speak Somali?).', '**Question words**: *maxay / maxaa* (what), *yaa* (who), *halkee* or *xaggee* (where), *goorma* (when), *sidee* (how), *immisa* (how many). **Why** uses *maxaa* + *u*: *Maxaad u timid?* (why did you come?).', 'Answer *why* with **maxaa yeelay** or **sababtoo ah** (because).'],
      [['Halkee ku nooshahay? Waxaan ku noolahay Muqdisho.', 'Where do you live? I live in Mogadishu.'], ['Maxaad shalay u iman weyday? Maxaa yeelay waan xanuunsanayay.', 'Why couldn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['halkee', 'Halkee', 'xaggee'] }, { p: 'When? ___', a: ['goorma', 'Goorma'] }, { p: 'How? ___', a: ['sidee', 'Sidee'] }, { p: 'because: maxaa ___', a: ['yeelay'] }]),
    G('so-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'One person: Kaalay! Fadhiiso!; several: Kaalaya! Fadhiista!; don’t: ha + verb (Ha walwalin!); let’s: aan + verb (Aan tagno!).',
      ['**To one person**: *Kaalay!* (come), *Fadhiiso!* (sit), *Sug!* (wait).', '**To several people**: *Kaalaya! Fadhiista!*', '**Don’t**: **ha** + the negative verb form: *Ha walwalin!* (don’t worry), *Ha tegin!* (don’t go).', '**Let’s**: **aan** + verb: *Aan tagno!* (let’s go).'],
      [['Kaalay, fadhiiso!', 'Come in and sit down!'], ['Ha walwalin, wax walba way hagaagi doonaan.', 'Don’t worry, everything will be fine.'], ['Aan tagno oo shaah cabno!', 'Let’s go and drink tea!']],
      [{ p: 'Come! (one person): ___', a: ['kaalay', 'Kaalay'] }, { p: 'Don’t worry: ___ walwalin', a: ['ha', 'Ha'] }, { p: 'Let’s go: ___ tagno', a: ['aan', 'Aan'] }]),
    G('so-time', 13, 'A1', 'Time and days', 'Waa imisa saacaddu? — Waa saddex; saddex iyo rubuc (3:15), saddex iyo badh (3:30); subaxnimo (in the morning), galabnimo (in the afternoon), habeennimo (at night); days: Isniin (Monday), Talaado, Arbaco, Khamiis, Jimce, Sabti, Axad.',
      ['**Waa imisa saacaddu?** — *Waa saddex* (it’s three).', 'Add with **iyo** (and): *saddex iyo toban daqiiqo* (3:10), *saddex iyo rubuc* (3:15), *saddex iyo badh* (3:30).', 'Part of the day: *subaxnimo* (in the morning), *galabnimo* (in the afternoon), *habeennimo* (at night).', '**Days**: *Isniin, Talaado, Arbaco, Khamiis, Jimce, Sabti, Axad*.'],
      [['Waa imisa saacaddu? Waa saddex iyo badh.', 'What time is it? It’s half past three.'], ['Shirku waa Isniinta, saacadda tobanka subaxnimo.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: saddex iyo ___', a: ['badh'] }, { p: 'What time is it? Waa ___ saacaddu?', a: ['imisa'] }, { p: 'Monday: ___', a: ['Isniin', 'isniin'] }]),
  ],
  dialogues: [],
};

const mg = {
  units: [U(11, 'A1', 'Fanontaniana: aiza, rahoviana, nahoana', Q, ['Ask yes / no questions with ve', 'Use inona, iza, aiza, rahoviana, nahoana, ahoana, firy', 'Answer why with satria']), U(12, 'A2', 'Avia! Aza manahy! Andao!', C, ['Use imperatives in -a / -y: Avia! Mipetraha!', 'Say don’t with aza', 'Say let’s with andao']), U(13, 'A1', 'Amin’ny firy izao? Time and days', T, ['Say amin’ny telo, telo sy sasany, telo sy fahefany', 'Say efatra latsaka fahefany (3:45)', 'Name the days: Alatsinainy …'])],
  vocab: [
    V('aiza', 'where', 'adv', 'grammar', 11, {}), V('rahoviana', 'when (future)', 'adv', 'grammar', 11, { forms: ['oviana'] }), V('nahoana', 'why', 'adv', 'grammar', 11, {}), V('satria', 'because', 'conj', 'grammar', 11, {}), V('ve', 'yes / no question particle', 'part', 'grammar', 11, {}),
    V('avia', 'come!', 'phrase', 'grammar', 12, {}), V('mipetraha', 'sit down!', 'phrase', 'grammar', 12, {}), V('aza', 'don’t', 'adv', 'grammar', 12, {}), V('aza manahy', 'don’t worry', 'phrase', 'emotions', 12, {}), V('andao', 'let’s; come on', 'interj', 'grammar', 12, {}),
    V('sasany', 'half; some', 'n', 'time', 13, {}), V('fahefany', 'a quarter', 'n', 'time', 13, {}), V('latsaka', 'minus; (with times) to', 'adj', 'time', 13, {}), V('Alatsinainy', 'Monday', 'n', 'time', 13, {}), V('maraina', 'morning', 'n', 'time', 13, {}),
  ],
  grammar: [
    G('mg-questions', 11, 'A1', 'Questions', 'Yes / no: ve after the first word or phrase (Miteny malagasy ve ianao?); question words: inona (what), iza (who), aiza (where), rahoviana (when, future) / oviana (when, past), nahoana (why), ahoana (how), firy (how many), ohatrinona (how much); because = satria.',
      ['**Yes / no**: put **ve** after the first word or phrase: *Miteny malagasy ve ianao?* (do you speak Malagasy?).', '**Question words** come first, often followed by *no*: *Aiza no monina ianao?* (where do you live?). Others: *inona* (what), *iza* (who), *rahoviana* (when, future), *oviana* (when, past), *nahoana* (why), *ahoana* (how), *firy* (how many), *ohatrinona* (how much).', 'Answer *nahoana?* with **satria** (because).'],
      [['Aiza no monina ianao? Monina eto Antananarivo aho.', 'Where do you live? I live here in Antananarivo.'], ['Nahoana ianao no tsy tonga omaly? Satria narary aho.', 'Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['aiza', 'Aiza'] }, { p: 'Why? ___', a: ['nahoana', 'Nahoana'] }, { p: 'because: ___', a: ['satria'] }, { p: 'Do you speak Malagasy? Miteny malagasy ___ ianao?', a: ['ve'] }]),
    G('mg-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Imperatives end in -a / -y / -o: Avia! (come), Mipetraha! (sit down), Andraso! (wait); soften with azafady; don’t: aza + the present (Aza manahy!); let’s: andao (Andao isika!).',
      ['The **imperative** usually ends in **-a**, **-y** or **-o**: *Avia!* (come), *Mipetraha!* (sit down), *Andraso!* (wait). Add *azafady* (please).', '**Don’t**: **aza** + the plain present: *Aza manahy!* (don’t worry), *Aza mandeha!* (don’t go).', '**Let’s**: **andao**: *Andao isika!* (let’s go), *Andao hisakafo!* (let’s eat).'],
      [['Avia, mipetraha, azafady!', 'Come in and sit down, please!'], ['Aza manahy, ho tsara ny zava-drehetra.', 'Don’t worry, everything will be fine.'], ['Andao isika hisakafo!', 'Let’s go and eat!']],
      [{ p: 'Come! ___', a: ['avia', 'Avia'] }, { p: 'Don’t worry: ___ manahy', a: ['aza', 'Aza'] }, { p: 'Let’s go: ___ isika', a: ['andao', 'Andao'] }]),
    G('mg-time', 13, 'A1', 'Time and days', 'Amin’ny firy izao? — Amin’ny telo (three o’clock); telo sy fahefany (3:15), telo sy sasany (3:30), efatra latsaka fahefany (3:45); maraina / tolakandro / hariva follow; days: Alatsinainy (Monday) …',
      ['**Amin’ny firy izao?** — *Amin’ny telo* (it’s three o’clock).', 'Quarters and halves: *telo sy fahefany* (3:15), *telo sy sasany* (3:30); before the hour use **latsaka** (minus): *efatra latsaka fahefany* (3:45).', 'Part of the day follows: *amin’ny folo maraina* (10 a.m.), *amin’ny telo tolakandro* (3 p.m.), *amin’ny fito hariva* (7 p.m.).', '**Days**: *Alatsinainy, Talata, Alarobia, Alakamisy, Zoma, Asabotsy, Alahady*.'],
      [['Amin’ny firy izao? Amin’ny telo sy sasany.', 'What time is it? Half past three.'], ['Ny fivoriana dia ny Alatsinainy amin’ny folo maraina.', 'The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: telo sy ___', a: ['sasany'] }, { p: 'What time is it? Amin’ny ___ izao?', a: ['firy'] }, { p: 'Monday: ___', a: ['Alatsinainy', 'alatsinainy'] }]),
  ],
  dialogues: [],
};

export const EXT_ZU_XH_IG_NY_SO_MG = { zu, xh, ig, ny, so, mg };
