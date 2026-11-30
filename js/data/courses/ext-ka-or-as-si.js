// Georgian time (unit 13); questions, commands and time for Odia, Assamese and Sinhala (units 11–13).
// Transliteration follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U3 = (q, c, t) => [
  { n: 11, level: 'A1', title: q[0], goal: 'Ask and answer everyday questions.', can: q[1] },
  { n: 12, level: 'A2', title: c[0], goal: 'Invite, instruct and suggest.', can: c[1] },
  { n: 13, level: 'A1', title: t[0], goal: 'Tell the time and name the days.', can: t[1] },
];

const ka = {
  units: [{ n: 13, level: 'A1', title: 'რომელი საათია? Time and days', goal: 'Tell the time and name the days.', can: ['Say სამი საათია and ოთხის ნახევარია (3:30)', 'Count minutes towards the next hour: ოთხის თხუთმეტი წუთია (3:15)', 'Say სამ საათზე and ორშაბათს'] }],
  vocab: [V('რომელი საათია', 'what time is it?', 'phrase', 'time', 13, { tr: 'romeli saatia' }), V('ნახევარი', 'half', 'n', 'time', 13, { tr: 'nakhevari' }), V('წუთი', 'minute', 'n', 'time', 13, { tr: 'ts\'uti' }), V('აკლია', 'is missing; (with times) to', 'v', 'time', 13, { tr: 'ak\'lia' }), V('ორშაბათი', 'Monday', 'n', 'time', 13, { tr: 'orshabati' })],
  grammar: [G('ka-time', 13, 'A1', 'Time and days', 'რომელი საათია? — სამი საათია; minutes count towards the next hour: ოთხის ათი წუთია (3:10), ოთხის თხუთმეტი წუთია (3:15), ოთხის ნახევარია (3:30); to the hour: ოთხს აკლია თხუთმეტი წუთი (3:45); at = სამ საათზე; days: ორშაბათი, ორშაბათს (on Monday).',
    ['**რომელი საათია?** — *სამი საათია* (it’s three o’clock).', 'Minutes after the hour are counted **towards the next hour**, with that hour in the genitive: *ოთხის ათი წუთია* (3:10), *ოთხის თხუთმეტი წუთია* (3:15), *ოთხის ნახევარია* (3:30, half of four).', 'Before the hour: *ოთხს აკლია თხუთმეტი წუთი* (3:45, four lacks fifteen minutes).', '**At** a time: *-ზე*: *სამ საათზე*. **Days**: *ორშაბათი, სამშაბათი, ოთხშაბათი, ხუთშაბათი, პარასკევი, შაბათი, კვირა*; *ორშაბათს* = on Monday.'],
    [['რომელი საათია? ოთხის ნახევარია.', 'Romeli saatia? Otkhis nakhevaria. — What time is it? Half past three.'], ['შეხვედრა ორშაბათს, დილის ათ საათზეა.', 'Shekhvedra orshabats, dilis at saatzea. — The meeting is on Monday at ten in the morning.']],
    [{ p: '3:30: ___ ნახევარია', a: ['ოთხის', 'otkhis'] }, { p: 'at three: სამ ___', a: ['საათზე', 'saatze'] }, { p: 'Monday: ___', a: ['ორშაბათი', 'orshabati'] }, { p: 'What time is it? ___ საათია?', a: ['რომელი', 'romeli'] }],
    [{ wrong: 'სამის ნახევარია (meaning 3:30)', right: 'ოთხის ნახევარია', why: 'Georgian names the half hour by the coming hour: ოთხის ნახევარი is 3:30.' }])],
  dialogues: [],
};

const or = {
  units: U3(['ପ୍ରଶ୍ନ: କେଉଁଠି, କେବେ, କାହିଁକି', ['Ask yes / no questions with କି at the end', 'Use କ’ଣ, କିଏ, କେଉଁଠି, କେବେ, କାହିଁକି, କିପରି, କେତେ', 'Answer why with କାରଣ']],
    ['ଆସନ୍ତୁ, ବସନ୍ତୁ: polite commands', ['Use familiar forms (ଆସ, ବସ) and polite -ନ୍ତୁ forms (ଆସନ୍ତୁ, ବସନ୍ତୁ)', 'Say don’t with ନାହିଁ: ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ', 'Say let’s with ଚାଲ … -ବା']],
    ['କେତେ ବାଜିଲାଣି? Time and days', ['Say ତିନିଟା, ସୱା ତିନିଟା, ସାଢ଼େ ତିନିଟା, ପାଉଣେ ଚାରିଟା', 'Say ତିନିଟାରେ for “at three”', 'Name the days: ସୋମବାର …']]),
  vocab: [
    V('କେଉଁଠି', 'where', 'adv', 'grammar', 11, { tr: 'keuṇṭhi' }), V('କେବେ', 'when', 'adv', 'grammar', 11, { tr: 'kebe' }), V('କାହିଁକି', 'why', 'adv', 'grammar', 11, { tr: 'kāhiṁki' }), V('କିପରି', 'how', 'adv', 'grammar', 11, { tr: 'kipari' }), V('କିଏ', 'who', 'pron', 'grammar', 11, { tr: 'kie' }), V('କାରଣ', 'because; reason', 'conj', 'grammar', 11, { tr: 'kāraṇa' }),
    V('ଆସନ୍ତୁ', 'please come (polite)', 'phrase', 'grammar', 12, { tr: 'āsantu', forms: ['ଆସ'] }), V('ବସନ୍ତୁ', 'please sit (polite)', 'phrase', 'grammar', 12, { tr: 'basantu', forms: ['ବସ'] }), V('ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'cintā karantu nāhiṁ' }), V('ଚାଲ', 'come on; let’s', 'interj', 'grammar', 12, { tr: 'cāla' }),
    V('ବାଜିଲାଣି', 'it has struck (the hour)', 'v', 'time', 13, { tr: 'bājilāṇi' }), V('ସାଢ଼େ', 'half past (+ hour)', 'adj', 'time', 13, { tr: 'sāṛhe' }), V('ସୱା', 'a quarter past (+ hour)', 'adj', 'time', 13, { tr: 'sawā' }), V('ପାଉଣେ', 'a quarter to (+ hour)', 'adj', 'time', 13, { tr: 'pāuṇe' }), V('ସୋମବାର', 'Monday', 'n', 'time', 13, { tr: 'somabāra' }),
  ],
  grammar: [
    G('or-questions', 11, 'A1', 'Questions', 'Yes / no: add କି at the end (ଆପଣ ଓଡ଼ିଆ କହନ୍ତି କି?); question words: କ’ଣ, କିଏ, କେଉଁଠି, କେବେ, କାହିଁକି, କିପରି, କେତେ; because = କାରଣ …',
      ['**Yes / no**: add **କି** at the end: *ଆପଣ ଓଡ଼ିଆ କହନ୍ତି କି?* (do you speak Odia?).', '**Question words**: *କ’ଣ* (what), *କିଏ* (who), *କେଉଁଠି* (where), *କେବେ* (when), *କାହିଁକି* (why), *କିପରି* (how), *କେତେ* (how much, how many).', 'Answer *କାହିଁକି?* with **କାରଣ …** (because …).'],
      [['ଆପଣ କେଉଁଠି ରୁହନ୍ତି? ମୁଁ ଭୁବନେଶ୍ୱରରେ ରହେ।', 'āpaṇa keuṇṭhi ruhanti? muṁ bhubaneśvarare rahe. — Where do you live? I live in Bhubaneswar.'], ['ଗତକାଲି କାହିଁକି ଆସିଲ ନାହିଁ? କାରଣ ମୋର ଜ୍ୱର ଥିଲା।', 'gatakāli kāhiṁki āsila nāhiṁ? kāraṇa mora jvara thilā. — Why didn’t you come yesterday? Because I had a fever.']],
      [{ p: 'Where? ___', a: ['କେଉଁଠି', 'keuṇṭhi', 'keunthi'] }, { p: 'Why? ___', a: ['କାହିଁକି', 'kāhiṁki', 'kahinki'] }, { p: 'When? ___', a: ['କେବେ', 'kebe'] }, { p: 'because: ___', a: ['କାରଣ', 'kāraṇa', 'karana'] }]),
    G('or-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Familiar: ଆସ, ବସ, ଯାଅ; polite: -ନ୍ତୁ (ଆସନ୍ତୁ, ବସନ୍ତୁ, ଯାଆନ୍ତୁ); don’t: + ନାହିଁ (ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ, ଯାଅ ନାହିଁ); let’s: ଚାଲ + we-form in -ବା (ଚାଲ ଯିବା).',
      ['**Familiar**: *ଆସ* (come), *ବସ* (sit), *ଯାଅ* (go).', '**Polite**: **-ନ୍ତୁ**: *ଆସନ୍ତୁ* (please come), *ବସନ୍ତୁ* (please sit), *ଯାଆନ୍ତୁ* (please go).', '**Don’t**: the command + **ନାହିଁ**: *ଯାଅ ନାହିଁ* (don’t go), *ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ* (don’t worry).', '**Let’s**: *ଚାଲ* (come on) + the we-form in **-ବା**: *ଚାଲ ଯିବା* (let’s go).'],
      [['ଆସନ୍ତୁ, ବସନ୍ତୁ!', 'āsantu, basantu! — Please come in and sit down!'], ['ଚିନ୍ତା କରନ୍ତୁ ନାହିଁ, ସବୁ ଠିକ୍ ହୋଇଯିବ।', 'cintā karantu nāhiṁ, sabu ṭhik hoijiba. — Don’t worry, everything will be fine.'], ['ଚାଲ, ସିନେମା ଦେଖିବାକୁ ଯିବା!', 'cāla, sinemā dekhibāku jibā! — Come on, let’s go and see a film!']],
      [{ p: 'Please come: ___', a: ['ଆସନ୍ତୁ', 'āsantu', 'asantu'] }, { p: 'Please sit: ___', a: ['ବସନ୍ତୁ', 'basantu'] }, { p: 'Let’s go: ଚାଲ ___', a: ['ଯିବା', 'jibā', 'jiba'] }]),
    G('or-time', 13, 'A1', 'Time and days', 'କେତେ ବାଜିଲାଣି? — ତିନିଟା ବାଜିଲାଣି; ସୱା ତିନିଟା (3:15), ସାଢ଼େ ତିନିଟା (3:30), ପାଉଣେ ଚାରିଟା (3:45); ଦେଢ଼ଟା (1:30), ଅଢ଼େଇଟା (2:30); at = ତିନିଟାରେ; days: ସୋମବାର (Monday) …',
      ['**କେତେ ବାଜିଲାଣି?** — *ତିନିଟା ବାଜିଲାଣି* (it’s three).', 'Quarters: **ସୱା** + hour (*ସୱା ତିନିଟା*, 3:15); **ସାଢ଼େ** + hour (*ସାଢ଼େ ତିନିଟା*, 3:30); **ପାଉଣେ** + next hour (*ପାଉଣେ ଚାରିଟା*, 3:45). 1:30 and 2:30 are *ଦେଢ଼ଟା* and *ଅଢ଼େଇଟା*.', '**At** a time: *-ରେ*: *ତିନିଟାରେ*. *ସକାଳ* (morning), *ସନ୍ଧ୍ୟା* (evening) come first.', '**Days**: *ସୋମବାର, ମଙ୍ଗଳବାର, ବୁଧବାର, ଗୁରୁବାର, ଶୁକ୍ରବାର, ଶନିବାର, ରବିବାର*.'],
      [['କେତେ ବାଜିଲାଣି? ସାଢ଼େ ତିନିଟା।', 'kete bājilāṇi? sāṛhe tiniṭā. — What time is it? Half past three.'], ['ବୈଠକ ସୋମବାର ସକାଳ ଦଶଟାରେ।', 'baiṭhaka somabāra sakāḷa daśaṭāre. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ___ ତିନିଟା', a: ['ସାଢ଼େ', 'sāṛhe', 'sadhe'] }, { p: 'at three: ___', a: ['ତିନିଟାରେ', 'tiniṭāre', 'tinitare'] }, { p: 'Monday: ___', a: ['ସୋମବାର', 'somabāra', 'somabara'] }]),
  ],
  dialogues: [],
};

const as = {
  units: U3(['প্ৰশ্ন: ক’ত, কেতিয়া, কিয়', ['Ask yes / no questions with নেকি at the end', 'Use কি, কোন, ক’ত, কেতিয়া, কিয়, কেনেকৈ, কিমান', 'Answer why with কাৰণ']],
    ['আহক, বহক: polite commands', ['Use familiar forms (আহা, বহা) and polite forms (আহক, বহক)', 'Say don’t with ন-: চিন্তা নকৰিব', 'Say let’s with বলক … যাওঁ']],
    ['কেইটা বাজিছে? Time and days', ['Say তিনিটা বাজিছে, সোৱা তিনিটা, সাৰে তিনিটা', 'Say তিনিটাত for “at three”', 'Say সোমবাৰে (on Monday)']]),
  vocab: [
    V('ক’ত', 'where', 'adv', 'grammar', 11, { tr: 'kot' }), V('কেতিয়া', 'when', 'adv', 'grammar', 11, { tr: 'ketiya' }), V('কিয়', 'why', 'adv', 'grammar', 11, { tr: 'kiyo' }), V('কেনেকৈ', 'how', 'adv', 'grammar', 11, { tr: 'kenekoi' }), V('কোন', 'who', 'pron', 'grammar', 11, { tr: 'kon' }), V('কাৰণ', 'because; reason', 'conj', 'grammar', 11, { tr: 'karon' }), V('নেকি', 'yes / no question particle', 'part', 'grammar', 11, { tr: 'neki' }),
    V('আহক', 'please come (polite)', 'phrase', 'grammar', 12, { tr: 'ahok', forms: ['আহা'] }), V('বহক', 'please sit (polite)', 'phrase', 'grammar', 12, { tr: 'bohok', forms: ['বহা'] }), V('চিন্তা নকৰিব', 'don’t worry (polite)', 'phrase', 'emotions', 12, { tr: 'sinta nokoribo' }), V('বলক', 'come on; let’s (polite)', 'interj', 'grammar', 12, { tr: 'bolok' }),
    V('বাজিছে', 'it has struck (the hour)', 'v', 'time', 13, { tr: 'bajise' }), V('সাৰে', 'half past (+ hour)', 'adj', 'time', 13, { tr: 'sare' }), V('সোৱা', 'a quarter past (+ hour)', 'adj', 'time', 13, { tr: 'sowa' }), V('সোমবাৰ', 'Monday', 'n', 'time', 13, { tr: 'sombar' }),
  ],
  grammar: [
    G('as-questions', 11, 'A1', 'Questions', 'Yes / no: add নেকি at the end; question words: কি, কোন, ক’ত, কেতিয়া, কিয়, কেনেকৈ, কিমান; because = কাৰণ …',
      ['**Yes / no**: add **নেকি** at the end: *আপুনি চাহ খাব নেকি?* (will you have tea?).', '**Question words**: *কি* (what), *কোন* (who), *ক’ত* (where), *কেতিয়া* (when), *কিয়* (why), *কেনেকৈ* (how), *কিমান* (how much, how many).', 'Answer *কিয়?* with **কাৰণ …** (because …).'],
      [['আপুনি ক’ত থাকে? মই গুৱাহাটীত থাকোঁ।', 'apuni kot thake? moi guwahatit thakõ. — Where do you live? I live in Guwahati.'], ['কালি কিয় নাহিলা? কাৰণ মোৰ জ্বৰ আছিল।', 'kali kiyo nahila? karon mor jor asil. — Why didn’t you come yesterday? Because I had a fever.']],
      [{ p: 'Where? ___', a: ['ক’ত', 'ক\'ত', 'kot'] }, { p: 'Why? ___', a: ['কিয়', 'kiyo', 'kio'] }, { p: 'When? ___', a: ['কেতিয়া', 'ketiya'] }, { p: 'because: ___', a: ['কাৰণ', 'karon'] }]),
    G('as-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Familiar: আহা, বহা; polite: আহক, বহক; don’t: the negative prefix ন- (চিন্তা নকৰিব, নাযাবা); let’s: বলক / বলা + যাওঁ.',
      ['**Familiar**: *আহা* (come), *বহা* (sit), *যোৱা* (go).', '**Polite**: *আহক* (please come), *বহক* (please sit), *যাওক* (please go).', '**Don’t**: the negative prefix **ন-**: *চিন্তা নকৰিব* (don’t worry, polite), *নাযাবা* (don’t go, familiar).', '**Let’s**: *বলক* (polite) or *বলা* (familiar) + *যাওঁ* (let us go).'],
      [['আহক, বহক!', 'ahok, bohok! — Please come in and sit down!'], ['চিন্তা নকৰিব, সকলো ঠিক হৈ যাব।', 'sinta nokoribo, sokolu thik hoi jabo. — Don’t worry, everything will be fine.'], ['বলক, চাহ খাবলৈ যাওঁ!', 'bolok, sah khabaloi jaõ! — Come on, let’s go and have tea!']],
      [{ p: 'Please come: ___', a: ['আহক', 'ahok'] }, { p: 'Please sit: ___', a: ['বহক', 'bohok'] }, { p: 'Let’s go: বলক ___', a: ['যাওঁ', 'jaõ', 'jao'] }, { p: 'Don’t worry: চিন্তা ___', a: ['নকৰিব', 'nokoribo'] }]),
    G('as-time', 13, 'A1', 'Time and days', 'কেইটা বাজিছে? — তিনিটা বাজিছে; সোৱা তিনিটা (3:15), সাৰে তিনিটা (3:30); at = তিনিটাত; days: সোমবাৰ (Monday), সোমবাৰে (on Monday).',
      ['**কেইটা বাজিছে?** — *তিনিটা বাজিছে* (it’s three).', 'Quarters and halves: **সোৱা** + hour (*সোৱা তিনিটা*, 3:15), **সাৰে** + hour (*সাৰে তিনিটা*, 3:30). Exact minutes are also common: *তিনিটা দহ মিনিট* (3:10).', '**At** a time: *-ত*: *তিনিটাত*. *পুৱা* (morning), *আবেলি* (afternoon), *গধূলি* (dusk), *ৰাতি* (night) come first.', '**Days**: *সোমবাৰ, মঙ্গলবাৰ, বুধবাৰ, বৃহস্পতিবাৰ, শুক্ৰবাৰ, শনিবাৰ, দেওবাৰ*; *সোমবাৰে* = on Monday.'],
      [['কেইটা বাজিছে? সাৰে তিনিটা।', 'keita bajise? sare tinita. — What time is it? Half past three.'], ['সভাখন সোমবাৰে পুৱা দহটাত।', 'sobhakhon sombare puwa dohtat. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ___ তিনিটা', a: ['সাৰে', 'sare'] }, { p: 'at three: ___', a: ['তিনিটাত', 'tinitat'] }, { p: 'Monday: ___', a: ['সোমবাৰ', 'sombar'] }]),
  ],
  dialogues: [],
};

const si = {
  units: U3(['ප්‍රශ්න: කොහෙද, කවදාද, ඇයි', ['Ask yes / no questions with -da on the verb', 'Use මොකක්ද, කවුද, කොහෙද, කවදාද, ඇයි, කොහොමද, කීයද', 'Answer why with මොකද']],
    ['එන්න, ඉඳගන්න: commands', ['Use the -nna form for polite commands: එන්න, ඉඳගන්න', 'Say don’t with … එපා', 'Say let’s with -mu: යමු']],
    ['වෙලාව කීයද? Time and days', ['Say තුනයි, තුනයි කාලයි, තුන හමාරයි, හතරට කාලයි', 'Say තුනට for “at three”', 'Name the days: සඳුදා …']]),
  vocab: [
    V('කොහෙද', 'where?', 'adv', 'grammar', 11, { tr: 'koheda' }), V('කවදාද', 'when?', 'adv', 'grammar', 11, { tr: 'kavadāda' }), V('ඇයි', 'why', 'adv', 'grammar', 11, { tr: 'æyi' }), V('කොහොමද', 'how?', 'adv', 'grammar', 11, { tr: 'kohomada' }), V('කවුද', 'who?', 'pron', 'grammar', 11, { tr: 'kavuda' }), V('මොකද', 'because (spoken); why', 'conj', 'grammar', 11, { tr: 'mokada' }),
    V('එන්න', 'come (please)', 'phrase', 'grammar', 12, { tr: 'enna' }), V('ඉඳගන්න', 'sit down (please)', 'phrase', 'grammar', 12, { tr: 'iňdaganna' }), V('එපා', 'don’t; no thanks', 'part', 'grammar', 12, { tr: 'epā' }), V('යමු', 'let’s go', 'phrase', 'grammar', 12, { tr: 'yamu' }),
    V('වෙලාව', 'time', 'n', 'time', 13, { tr: 'velāva' }), V('හමාර', 'half', 'n', 'time', 13, { tr: 'hamāra' }), V('කාල', 'quarter', 'n', 'time', 13, { tr: 'kāla' }), V('සඳුදා', 'Monday', 'n', 'time', 13, { tr: 'saňdudā' }),
  ],
  grammar: [
    G('si-questions', 11, 'A1', 'Questions', 'Spoken Sinhala marks questions with -da: yes / no on the verb (කරනවද?), and on question words: මොකක්ද, කවුද, කොහෙද, කවදාද, කොහොමද, කීයද; ඇයි = why; because (spoken) = මොකද …',
      ['**Yes / no**: add **-da** to the verb: *ඔයා සිංහල කතා කරනවද?* (do you speak Sinhala?).', '**Question words** carry *-da* too: *මොකක්ද* (what), *කවුද* (who), *කොහෙද* (where), *කවදාද* (when), *කොහොමද* (how), *කීයද* (how much); *ඇයි* (why).', 'Answer *ඇයි?* with **මොකද …** (because …) in speech, or *… නිසා* (because of …).'],
      [['ඔයා කොහෙද ඉන්නේ? මම කොළඹ ඉන්නවා.', 'oyā koheda innē? mama koḷam̆ba innavā. — Where do you live? I live in Colombo.'], ['ඊයේ ඇයි ආවේ නැත්තේ? මොකද මට උණ තිබුණා.', 'īyē æyi āvē nættē? mokada maṭa uṇa tibuṇā. — Why didn’t you come yesterday? Because I had a fever.']],
      [{ p: 'Where? ___', a: ['කොහෙද', 'koheda'] }, { p: 'Why? ___', a: ['ඇයි', 'æyi', 'ayi'] }, { p: 'When? ___', a: ['කවදාද', 'kavadāda', 'kavadada'] }, { p: 'How? ___', a: ['කොහොමද', 'kohomada'] }]),
    G('si-imperative', 12, 'A2', 'Commands, “don’t” and “let’s”', 'Polite everyday commands use the -nna form (එන්න, ඉඳගන්න, ඉන්න); don’t: -nna + එපා (බය වෙන්න එපා); let’s: -mu (යමු, කමු).',
      ['The **-nna** form is the everyday polite command: *එන්න* (come), *ඉඳගන්න* (sit down), *ඉන්න* (wait, stay).', '**Don’t**: the *-nna* form + **එපා**: *බය වෙන්න එපා* (don’t be afraid, don’t worry), *යන්න එපා* (don’t go).', '**Let’s**: **-mu**: *යමු* (let’s go), *කමු* (let’s eat).'],
      [['එන්න, ඉඳගන්න!', 'enna, iňdaganna! — Come in, sit down!'], ['බය වෙන්න එපා, ඔක්කොම හරි යයි.', 'baya venna epā, okkoma hari yayi. — Don’t worry, everything will be fine.'], ['යමු, චිත්‍රපටියක් බලන්න!', 'yamu, citrapaṭiyak balanna! — Let’s go and see a film!']],
      [{ p: 'Come: ___', a: ['එන්න', 'enna'] }, { p: 'Sit down: ___', a: ['ඉඳගන්න', 'iňdaganna', 'indaganna'] }, { p: 'Let’s go: ___', a: ['යමු', 'yamu'] }, { p: 'Don’t be afraid: බය වෙන්න ___', a: ['එපා', 'epā', 'epa'] }]),
    G('si-time', 13, 'A1', 'Time and days', 'වෙලාව කීයද? — තුනයි (3:00); තුනයි කාලයි (3:15), තුන හමාරයි (3:30), හතරට කාලයි (3:45); at = තුනට; days: සඳුදා (Monday) …',
      ['**වෙලාව කීයද?** — *තුනයි* (it’s three).', 'Quarters: *තුනයි කාලයි* (3:15), *තුන හමාරයි* (3:30), *හතරට කාලයි* (3:45, a quarter to four).', '**At** a time: dative *-ට*: *තුනට, දහයට*. *උදේ* (morning), *හවස* (afternoon), *රෑ* (night) come first.', '**Days**: *සඳුදා, අඟහරුවාදා, බදාදා, බ්‍රහස්පතින්දා, සිකුරාදා, සෙනසුරාදා, ඉරිදා*.'],
      [['වෙලාව කීයද? තුන හමාරයි.', 'velāva kīyada? tuna hamārayi. — What time is it? Half past three.'], ['රැස්වීම සඳුදා උදේ දහයට.', 'ræsvīma saňdudā udē dahayaṭa. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: තුන ___', a: ['හමාරයි', 'hamārayi', 'hamarayi'] }, { p: 'at three: ___', a: ['තුනට', 'tunaṭa', 'tunata'] }, { p: 'Monday: ___', a: ['සඳුදා', 'saňdudā', 'sanduda'] }]),
  ],
  dialogues: [],
};

export const EXT_KA_OR_AS_SI = { ka, or, as, si };
