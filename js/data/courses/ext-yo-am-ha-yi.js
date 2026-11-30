// Questions and commands for Yoruba, Amharic and Hausa (units 12–13); possessives for Yiddish (unit 15).
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U = (n, level, title, goal, can) => ({ n, level, title, goal, can });
const Q = 'Ask and answer everyday questions.', C = 'Invite, instruct and suggest.';

const yo = {
  units: [U(12, 'A1', 'Ìbéèrè: níbo, nígbà wo, kí ló dé', Q, ['Start yes / no questions with ṣé', 'Use kí ni, ta ni, níbo, nígbà wo, kí ló dé, báwo, mélòó', 'Answer why with nítorí pé']), U(13, 'A2', 'Wá! Má bẹ̀rù! Ẹ jẹ́ ká lọ!', C, ['Use the bare verb as a command, and ẹ for politeness', 'Say don’t with má', 'Say let’s with ẹ jẹ́ ká'])],
  vocab: [
    V('ṣé', 'yes / no question marker', 'part', 'grammar', 12, {}), V('níbo', 'where', 'adv', 'grammar', 12, {}), V('nígbà wo', 'when', 'phrase', 'grammar', 12, {}), V('kí ló dé', 'why; what happened', 'phrase', 'grammar', 12, {}), V('báwo', 'how', 'adv', 'grammar', 12, {}), V('nítorí pé', 'because', 'conj', 'grammar', 12, {}),
    V('jókòó', 'sit down!', 'v', 'grammar', 13, {}), V('má', 'don’t', 'adv', 'grammar', 13, {}), V('má bẹ̀rù', 'don’t be afraid', 'phrase', 'emotions', 13, {}), V('ẹ jẹ́ ká lọ', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    G('yo-questions', 12, 'A1', 'Questions', 'Yes / no: ṣé at the start (Ṣé o ń sọ Yorùbá?); question words: kí ni (what), ta ni (who), níbo (where), nígbà wo (when), kí ló dé / èéṣe (why), báwo (how), mélòó (how many); because = nítorí pé.',
      ['**Yes / no**: start with **ṣé**: *Ṣé o ń sọ Yorùbá?* (do you speak Yoruba?).', '**Question words** come first, usually followed by *ni*: *kí ni* (what), *ta ni* (who), *níbo* (where), *nígbà wo* (when), *kí ló dé* or *èéṣe* (why), *báwo* (how), *mélòó* (how many).', 'Answer *kí ló dé?* with **nítorí pé** (because).'],
      [['Níbo lo ń gbé? Mo ń gbé ní Èkó.', 'Where do you live? I live in Lagos.'], ['Kí ló dé tí o kò wá lánàá? Nítorí pé ara mi kò yá.', 'Why didn’t you come yesterday? Because I wasn’t well.']],
      [{ p: 'Where? ___', a: ['níbo', 'nibo'] }, { p: 'How? ___', a: ['báwo', 'bawo'] }, { p: 'because: nítorí ___', a: ['pé', 'pe'] }, { p: 'Do you speak Yoruba? ___ o ń sọ Yorùbá?', a: ['ṣé', 'se', 'Ṣé'] }]),
    G('yo-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'The bare verb is a command (Wá! Jókòó!); add ẹ for politeness or several people (Ẹ wá! Ẹ jókòó!); don’t: má + verb (Má bẹ̀rù! Má ṣe dààmú!); let’s: (ẹ) jẹ́ ká + verb (Ẹ jẹ́ ká lọ!).',
      ['The **bare verb** gives a command: *Wá!* (come), *Jókòó!* (sit down), *Dúró!* (wait, stop).', 'Add **ẹ** for politeness, to elders, or to several people: *Ẹ wá! Ẹ jókòó!*', '**Don’t**: **má** + verb: *Má bẹ̀rù!* (don’t be afraid), *Má ṣe dààmú!* (don’t worry).', '**Let’s**: **(ẹ) jẹ́ ká** + verb: *Ẹ jẹ́ ká lọ!* (let’s go), *Jẹ́ ká jẹun!* (let’s eat).'],
      [['Ẹ wọlé, ẹ jókòó!', 'Please come in and sit down!'], ['Má ṣe dààmú, gbogbo nǹkan yóò dára.', 'Don’t worry, everything will be fine.'], ['Ẹ jẹ́ ká lọ jẹun!', 'Let’s go and eat!']],
      [{ p: 'Come! ___', a: ['wá', 'wa'] }, { p: 'Don’t be afraid: ___ bẹ̀rù', a: ['má', 'ma'] }, { p: 'Sit down! ___', a: ['jókòó', 'jokoo'] }]),
  ],
  dialogues: [],
};

const am = {
  units: [U(12, 'A1', 'ጥያቄዎች: የት, መቼ, ለምን', Q, ['Ask yes / no questions with intonation', 'Use ምን, ማን, የት, መቼ, ለምን, እንዴት, ስንት, የትኛው', 'Answer why with ምክንያቱም']), U(13, 'A2', 'ና! አትጨነቅ! እንሂድ!', C, ['Use ና / ነይ / ኑ (come) for a man, a woman and several people', 'Say don’t with አት-: አትጨነቅ', 'Say let’s with እን-: እንሂድ'])],
  vocab: [
    V('የት', 'where', 'adv', 'grammar', 12, { tr: 'yet' }), V('መቼ', 'when', 'adv', 'grammar', 12, { tr: 'meche' }), V('ለምን', 'why', 'adv', 'grammar', 12, { tr: 'lemin' }), V('እንዴት', 'how', 'adv', 'grammar', 12, { tr: 'indet' }), V('ማን', 'who', 'pron', 'grammar', 12, { tr: 'man' }), V('ምክንያቱም', 'because', 'conj', 'grammar', 12, { tr: 'mikniyatum' }),
    V('ና', 'come! (to a man)', 'phrase', 'grammar', 13, { tr: 'na', forms: ['ነይ', 'ኑ'] }), V('ቁጭ በል', 'sit down! (to a man)', 'phrase', 'grammar', 13, { tr: 'quch bel', forms: ['ቁጭ በይ'] }), V('አትጨነቅ', 'don’t worry (to a man)', 'phrase', 'emotions', 13, { tr: 'atchenek', forms: ['አትጨነቂ'] }), V('እንሂድ', 'let’s go', 'phrase', 'grammar', 13, { tr: 'inhid' }),
  ],
  grammar: [
    G('am-questions', 12, 'A1', 'Questions', 'Yes / no: intonation; question words usually stand just before the verb: ምን (what), ማን (who), የት (where), መቼ (when), ለምን (why), እንዴት (how), ስንት (how many), የትኛው (which); because = ምክንያቱም.',
      ['**Yes / no** questions use rising intonation: *ቡና ትፈልጋለህ?* (do you want coffee?, to a man).', '**Question words** usually stand just before the verb: *የት ትኖራለህ?* (where do you live?). Others: *ምን* (what), *ማን* (who), *መቼ* (when), *ለምን* (why), *እንዴት* (how), *ስንት* (how many), *የትኛው* (which).', 'Answer *ለምን?* with **ምክንያቱም** (because).'],
      [['የት ትኖራለህ? አዲስ አበባ እኖራለሁ።', 'yet tinoraleh? addis abeba inoralehu. — Where do you live? I live in Addis Ababa.'], ['ትናንት ለምን አልመጣህም? ምክንያቱም ታምሜ ነበር።', 'tinant lemin almetahim? mikniyatum tamme neber. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? ___', a: ['የት', 'yet'] }, { p: 'When? ___', a: ['መቼ', 'meche'] }, { p: 'Why? ___', a: ['ለምን', 'lemin'] }, { p: 'because: ___', a: ['ምክንያቱም', 'mikniyatum'] }]),
    G('am-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'Commands change for a man, a woman and several people: ና / ነይ / ኑ (come), ቁጭ በል / በይ / በሉ (sit down); don’t: አት- … (አትጨነቅ / አትጨነቂ, don’t worry); let’s: እን- + verb (እንሂድ, let’s go).',
      ['Commands agree with the listener: to a man *ና!* (come), to a woman *ነይ!*, to several people (or politely) *ኑ!* Likewise *ቁጭ በል / ቁጭ በይ / ቁጭ በሉ* (sit down).', '**Don’t**: the prefix **አት-** with the jussive: *አትጨነቅ!* (don’t worry, to a man), *አትጨነቂ!* (to a woman).', '**Let’s**: **እን-** + verb: *እንሂድ!* (let’s go), *እንብላ!* (let’s eat).'],
      [['ና፣ ቁጭ በል!', 'na, quch bel! — Come, sit down! (to a man)'], ['አትጨነቅ፣ ሁሉም ነገር ጥሩ ይሆናል።', 'atchenek, hulum neger tiru yihonal. — Don’t worry, everything will be fine.'], ['እንሂድ!', 'inhid! — Let’s go!']],
      [{ p: 'Come! (to a woman): ___', a: ['ነይ', 'ney'] }, { p: 'Come! (to several people): ___', a: ['ኑ', 'nu'] }, { p: 'Let’s go: ___', a: ['እንሂድ', 'inhid'] }]),
  ],
  dialogues: [],
};

const ha = {
  units: [U(12, 'A1', 'Tambayoyi: ina, yaushe, don me', Q, ['Ask yes / no questions with intonation', 'Use me, wa, ina, yaushe, don me, yaya, nawa', 'Answer why with saboda']), U(13, 'A2', 'Zo! Kada ka damu! Mu je!', C, ['Use the bare verb as a command, ku for several people', 'Say don’t with kada', 'Say let’s with mu'])],
  vocab: [
    V('ina', 'where', 'adv', 'grammar', 12, {}), V('yaushe', 'when', 'adv', 'grammar', 12, {}), V('don me', 'why', 'phrase', 'grammar', 12, {}), V('yaya', 'how', 'adv', 'grammar', 12, {}), V('wa', 'who', 'pron', 'grammar', 12, {}), V('saboda', 'because', 'conj', 'grammar', 12, {}),
    V('zo', 'come!', 'v', 'grammar', 13, {}), V('zauna', 'sit down!', 'v', 'grammar', 13, {}), V('kada', 'don’t', 'adv', 'grammar', 13, {}), V('kada ka damu', 'don’t worry (to a man)', 'phrase', 'emotions', 13, {}), V('mu je', 'let’s go', 'phrase', 'grammar', 13, {}),
  ],
  grammar: [
    G('ha-questions', 12, 'A1', 'Questions', 'Yes / no: intonation; question words: me / mene ne (what), wa / wane ne (who), ina (where), yaushe (when), don me / me ya sa (why), yaya (how), nawa (how much); because = saboda / domin.',
      ['**Yes / no** questions use intonation: *Kana jin Hausa?* (do you understand Hausa?, to a man).', '**Question words** come first: *me* or *mene ne* (what), *wa* or *wane ne* (who), *ina* (where), *yaushe* (when), *don me* or *me ya sa* (why), *yaya* (how), *nawa* (how much).', 'Answer *don me?* with **saboda** or **domin** (because).'],
      [['Ina kake zaune? Ina zaune a Kano.', 'Where do you live? I live in Kano.'], ['Don me ba ka zo jiya ba? Saboda ina rashin lafiya.', 'Why didn’t you come yesterday? Because I was unwell.']],
      [{ p: 'Where? ___', a: ['ina', 'Ina'] }, { p: 'When? ___', a: ['yaushe', 'Yaushe'] }, { p: 'Why? don ___', a: ['me'] }, { p: 'because: ___', a: ['saboda', 'domin'] }]),
    G('ha-imperative', 13, 'A2', 'Commands, “don’t” and “let’s”', 'The bare verb is a command (Zo! Zauna! Jira!); to several people add ku (Ku zo!); don’t: kada + pronoun + verb (Kada ka damu! Kada ki damu!); let’s: mu + verb (Mu je!).',
      ['The **bare verb** gives a command to one person: *Zo!* (come), *Zauna!* (sit down), *Jira!* (wait).', 'To several people, put **ku** first: *Ku zo! Ku zauna!*', '**Don’t**: **kada** + pronoun (*ka* to a man, *ki* to a woman, *ku* to several) + verb: *Kada ka damu!* (don’t worry), *Kada ki manta!* (don’t forget).', '**Let’s**: **mu** + verb: *Mu je!* (let’s go), *Mu ci abinci!* (let’s eat).'],
      [['Ku zo, ku zauna!', 'Come in, sit down! (to several people)'], ['Kada ka damu, komai zai yi kyau.', 'Don’t worry, everything will be fine.'], ['Mu je mu ci abinci!', 'Let’s go and eat!']],
      [{ p: 'Come! ___', a: ['zo', 'Zo'] }, { p: 'Don’t worry (to a man): ___ ka damu', a: ['kada', 'Kada'] }, { p: 'Let’s go: ___ je', a: ['mu', 'Mu'] }]),
  ],
  dialogues: [],
};

const yi = {
  units: [U(15, 'A1', 'מײַן, דײַן, זײַן: possessives', 'Say whose something is.', ['Use מײַן, דײַן, זײַן, איר, אונדזער, אײַער, זייער', 'Add -ע before plural nouns: מײַנע ברידער', 'Use the possessive -ס with names: משהס בוך'])],
  vocab: [
    V('מײַן', 'my', 'det', 'grammar', 15, { tr: 'mayn', forms: ['מײַנע'] }), V('דײַן', 'your (du)', 'det', 'grammar', 15, { tr: 'dayn', forms: ['דײַנע'] }), V('זײַן', 'his', 'det', 'grammar', 15, { tr: 'zayn', forms: ['זײַנע'] }),
    V('איר', 'her; (also) you (plural / polite)', 'det', 'grammar', 15, { tr: 'ir', forms: ['אירע'] }), V('אונדזער', 'our', 'det', 'grammar', 15, { tr: 'undzer', forms: ['אונדזערע'] }), V('זייער', 'their; (also) very', 'det', 'grammar', 15, { tr: 'zeyer', forms: ['זייערע'] }),
  ],
  grammar: [
    G('yi-possessives', 15, 'A1', 'Possessives', 'מײַן, דײַן, זײַן, איר, אונדזער, אײַער, זייער before the noun; they add -ע before a plural noun (מײַנע ברידער); names take -ס: משהס בוך.',
      ['**Possessives** stand before the noun and do not change for gender in the singular: *מײַן ברודער, מײַן שוועסטער, מײַן הויז*. The set: *מײַן* (my), *דײַן* (your, du), *זײַן* (his), *איר* (her), *אונדזער* (our), *אײַער* (your, ir), *זייער* (their).', 'Before a **plural** noun they add **-ע**: *מײַנע ברידער* (my brothers), *אונדזערע קינדער* (our children).', 'With names, add **-ס**: *משהס בוך* (Moyshe’s book).'],
      [['מײַן שוועסטער וווינט אין מאָנטרעאָל מיט איר מאַן.', 'mayn shvester voynt in montreal mit ir man. — My sister lives in Montreal with her husband.'], ['דאָס זײַנען מײַנע ברידער.', 'dos zaynen mayne brider. — These are my brothers.']],
      [{ p: 'my brother: ___ ברודער', a: ['מײַן', 'mayn'] }, { p: 'my brothers: ___ ברידער', a: ['מײַנע', 'mayne'] }, { p: 'our children: ___ קינדער', a: ['אונדזערע', 'undzere'] }],
      [{ wrong: 'מײַן ברידער', right: 'מײַנע ברידער', why: 'Before a plural noun the possessive takes -ע.' }]),
  ],
  dialogues: [],
};

export const EXT_YO_AM_HA_YI = { yo, am, ha, yi };
