// “Feelings” units for eighteen more courses: how you feel, what happened, afraid of, bored.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function feel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Say how you feel, ask what’s wrong and say what you are afraid of.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'adj', 'emotions', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-feelings`, u: n, level: 'A2', title: 'Saying how you feel', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const ur = feel('ur', 20, { title: 'کیا ہوا؟ Feelings', can: ['Say میں خوش ہوں, میں تھکا ہوا ہوں', 'Say مجھے ڈر لگتا ہے', 'Ask کیا ہوا؟'],
  words: [['خوش', 'happy', 'khush'], ['اداس', 'sad', 'udās'], ['تھکا ہوا', 'tired', 'thakā huā'], ['ناراض', 'upset; angry', 'nārāz'], ['پریشان', 'worried; troubled', 'pareshān'], ['بور', 'bored', 'bor'], ['حیران', 'surprised', 'hairān'], ['پرسکون', 'calm', 'pursukūn']],
  sum: 'میں خوش ہوں (I’m happy); -ā adjectives agree: میں تھکا ہوا ہوں (m) / تھکی ہوئی ہوں (f); مجھے ڈر لگتا ہے (I’m scared); کیا ہوا؟ (what happened?).',
  body: ['**I am …**: *میں خوش ہوں، میں اداس ہوں*; *-ā* adjectives agree: *تھکا ہوا / تھکی ہوئی*.', '**Fear** “strikes” you: *مجھے ڈر لگتا ہے*; afraid of: *مجھے کتوں سے ڈر لگتا ہے*.', '**What happened?** *کیا ہوا؟*; upset with: *وہ مجھ سے ناراض ہے*.'],
  ex: [['کیا ہوا؟ — میں تھوڑا تھکا ہوا ہوں۔', 'kyā huā? — maĩ thoṛā thakā huā hũ. — What happened? I’m a bit tired.'], ['مجھے کتوں سے ڈر لگتا ہے۔', 'mujhe kuttõ se ḍar lagtā hai. — I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['خوش', 'khush'] }, { p: 'What happened?: کیا ___؟', a: ['ہوا', 'huā', 'hua'] }, { p: 'worried: ___', a: ['پریشان', 'pareshān', 'pareshan'] }] });

const bn = feel('bn', 19, { title: 'কী হয়েছে? Feelings', can: ['Say আমি ক্লান্ত, আমার মন খারাপ', 'Say আমি … ভয় পাই', 'Ask কী হয়েছে?'],
  words: [['খুশি', 'happy', 'khushi'], ['দুঃখিত', 'sad; sorry', 'dukkhito'], ['মন খারাপ', 'feeling down', 'mon kharap'], ['ক্লান্ত', 'tired', 'klanto'], ['রাগ', 'anger', 'rag', 'n'], ['চিন্তিত', 'worried', 'chintito'], ['বিরক্ত', 'annoyed; fed up', 'birokto'], ['অবাক', 'surprised', 'obak'], ['শান্ত', 'calm', 'shanto']],
  sum: 'আমি ক্লান্ত (I’m tired — no verb needed); আমার মন খারাপ (I feel down); আমার রাগ হচ্ছে (I’m getting angry); আমি কুকুরকে ভয় পাই (I’m afraid of dogs); কী হয়েছে? (what happened?).',
  body: ['**I am …** with no verb: *আমি খুশি, আমি ক্লান্ত, আমি চিন্তিত*.', '**Feelings with আমার**: *আমার মন খারাপ* (I feel down), *আমার রাগ হচ্ছে* (I’m getting angry). Fear: *ভয় পাওয়া*: *আমি কুকুরকে ভয় পাই*.', '**What happened?** *কী হয়েছে?* — *আমি একটু ক্লান্ত*.'],
  ex: [['কী হয়েছে? — আমি একটু ক্লান্ত।', 'ki hoyeche? — ami ekṭu klanto. — What happened? I’m a bit tired.'], ['আমি কুকুরকে ভয় পাই।', 'ami kukurke bhoy pai. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['ক্লান্ত', 'klanto'] }, { p: 'What happened?: কী ___?', a: ['হয়েছে', 'hoyeche'] }, { p: 'fear: ___', a: ['ভয়', 'bhoy'] }] });

const fa = feel('fa', 20, { title: 'چی شده؟ Feelings', can: ['Say خسته‌ام, خوشحالم', 'Say از … می‌ترسم', 'Ask چی شده؟'],
  words: [['خوشحال', 'happy', 'khoshhāl'], ['غمگین', 'sad', 'ghamgin'], ['ناراحت', 'upset', 'nārāhat'], ['خسته', 'tired', 'khaste'], ['عصبانی', 'angry', 'asabāni'], ['نگران', 'worried', 'negarān'], ['ترس', 'fear', 'tars', 'n'], ['آرام', 'calm', 'ārām']],
  sum: 'adjective + -am (I am): خسته‌ام (I’m tired), خوشحالم (I’m happy); از … می‌ترسم (I’m afraid of): از سگ می‌ترسم; از … عصبانی‌ام (angry at); حوصله‌ام سر رفته (I’m bored); چی شده؟ (what happened?, colloquial).',
  body: ['**I am …** with the ending *-am*: *خسته‌ام، خوشحالم، نگرانم*.', '**Afraid / angry**: *از سگ می‌ترسم*; *از او عصبانی‌ام*. **Bored**: *حوصله‌ام سر رفته* (literally “my patience has run out”).', '**What happened?** *چی شده؟* (colloquial), *چه شده است؟* (formal).'],
  ex: [['چی شده؟ — یه کم خسته‌ام.', 'chi shode? — ye kam khaste-am. — What happened? I’m a bit tired.'], ['از سگ می‌ترسم.', 'az sag mitarsam. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['خسته', 'khaste'] }, { p: 'I’m afraid of dogs: از سگ ___', a: ['می‌ترسم', 'میترسم', 'mitarsam'] }, { p: 'worried: ___', a: ['نگران', 'negarān', 'negaran'] }] });

const sw = feel('sw', 19, { title: 'Una nini? Feelings', can: ['Say nimechoka, nina furaha', 'Say naogopa …', 'Ask Una nini?'],
  words: [['furaha', 'happiness; joy', null, 'n'], ['huzuni', 'sadness', null, 'n'], ['hasira', 'anger', null, 'n'], ['wasiwasi', 'worry', null, 'n'], ['hofu', 'fear', null, 'n'], ['kuchoka', 'to get tired', null, 'v'], ['kushangaa', 'to be surprised', null, 'v'], ['kuogopa', 'to be afraid (of)', null, 'v']],
  sum: 'nina + noun for many feelings: nina furaha (I’m happy), nina huzuni, nina wasiwasi; perfect verbs for states: nimechoka (I’m tired), nimekasirika (I’m angry), nimeshangaa (I’m surprised); naogopa + noun (naogopa mbwa); Una nini? (what’s wrong?).',
  body: ['**I have a feeling**: *Nina furaha* (I’m happy), *nina huzuni* (I’m sad), *nina wasiwasi* (I’m worried).', '**States with -me-**: *Nimechoka* (I’m tired: “I have got tired”), *nimekasirika* (I’m angry), *nimeshangaa* (I’m surprised).', '**Afraid of**: *Naogopa mbwa*. **What’s wrong?** *Una nini?* or *Kuna nini?*'],
  ex: [['Una nini? — Nimechoka kidogo.', 'What’s wrong? I’m a bit tired.'], ['Naogopa mbwa.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['nimechoka', 'Nimechoka'] }, { p: 'I’m happy: Nina ___', a: ['furaha'] }, { p: 'I’m afraid of dogs: ___ mbwa', a: ['naogopa', 'Naogopa'] }] });

const ms = feel('ms', 18, { title: 'Kenapa? Feelings', can: ['Say saya gembira, saya penat', 'Ask Kenapa?', 'Say takut akan …'],
  words: [['gembira', 'happy'], ['sedih', 'sad'], ['penat', 'tired'], ['marah', 'angry'], ['risau', 'worried'], ['bosan', 'bored'], ['gementar', 'nervous'], ['takut', 'afraid'], ['terkejut', 'surprised; shocked'], ['tenang', 'calm']],
  sum: 'subject + adjective, no “to be”: saya penat (I’m tired); agak + adjective = a bit; Kenapa? (what’s wrong?); takut akan / takut pada (afraid of); marah dengan (angry at).',
  body: ['**No “to be”**: *Saya gembira, saya sedih, saya penat*; *agak* = a bit, *sangat* = very.', '**What’s wrong?** *Kenapa?* — *Saya agak penat*.', '**Prepositions**: *takut akan anjing* or *takut anjing* (afraid of dogs), *marah dengan adiknya* (angry at a younger sibling). Malay *penat* and *risau* correspond to Indonesian *capek* and *khawatir*.'],
  ex: [['Kenapa? — Saya agak penat.', 'What’s wrong? I’m a bit tired.'], ['Saya takut anjing.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['penat'] }, { p: 'afraid: ___', a: ['takut'] }, { p: 'worried: ___', a: ['risau'] }] });

const tl = feel('tl', 18, { title: 'Anong nangyari? Feelings', can: ['Say masaya ako, pagod ako', 'Say takot ako sa …', 'Ask Anong nangyari?'],
  words: [['masaya', 'happy'], ['malungkot', 'sad'], ['pagod', 'tired'], ['galit', 'angry'], ['nag-aalala', 'worried'], ['nababagot', 'bored'], ['kinakabahan', 'nervous'], ['takot', 'afraid'], ['nagulat', 'surprised'], ['kalmado', 'calm']],
  sum: 'adjective + ako (masaya ako = I’m happy, pagod ako = I’m tired); takot ako sa (afraid of); galit siya sa (angry at); Anong nangyari? (what happened?).',
  body: ['**I am …**: adjective first: *Masaya ako, pagod ako, malungkot ako*; *medyo* = a bit.', '**Prepositions**: *Takot ako sa aso* (I’m afraid of dogs), *Galit siya sa kapatid niya* (angry at a sibling).', '**What happened?** *Anong nangyari?* — *Medyo pagod ako*.'],
  ex: [['Anong nangyari? — Medyo pagod ako.', 'What happened? I’m a bit tired.'], ['Takot ako sa aso.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___ ako', a: ['pagod', 'Pagod'] }, { p: 'I’m afraid of dogs: Takot ako ___ aso', a: ['sa'] }, { p: 'What happened?: Anong ___?', a: ['nangyari'] }] });

const cy = feel('cy', 19, { title: 'Beth sy’n bod? Feelings', can: ['Say dw i’n hapus, dw i wedi blino', 'Say mae ofn arna i', 'Ask Beth sy’n bod?'],
  words: [['hapus', 'happy'], ['trist', 'sad'], ['wedi blino', 'tired'], ['crac', 'angry'], ['poeni', 'to worry', null, 'v'], ['wedi diflasu', 'bored'], ['nerfus', 'nervous'], ['ofn', 'fear', null, 'n'], ['tawel', 'calm; quiet']],
  sum: 'dw i’n hapus / dw i’n drist (yn softens trist → drist); dw i wedi blino (I’m tired); mae ofn arna i (I’m afraid: “fear is on me”), mae ofn cŵn arna i (I’m afraid of dogs); Beth sy’n bod? (what’s wrong?).',
  body: ['**I am …**: *Dw i’n hapus, dw i’n drist* (*yn* softens *t* → *d*), *dw i’n nerfus*.', '**States with wedi**: *Dw i wedi blino* (I’m tired), *dw i wedi diflasu* (I’m bored). **Fear** is “on” you: *Mae ofn arna i*, *Mae ofn cŵn arna i*.', '**What’s wrong?** *Beth sy’n bod?*'],
  ex: [['Beth sy’n bod? — Dw i wedi blino.', 'What’s wrong? I’m tired.'], ['Mae ofn cŵn arna i.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m sad: Dw i’n ___', a: ['drist'] }, { p: 'I’m tired: Dw i wedi ___', a: ['blino'] }, { p: 'What’s wrong?: Beth sy’n ___?', a: ['bod'] }] });

const ga = feel('ga', 19, { title: 'Cad atá cearr? Feelings', can: ['Say tá mé tuirseach / brónach', 'Say tá eagla orm, tá áthas orm', 'Ask Cad atá cearr?'],
  words: [['sona', 'happy'], ['brónach', 'sad'], ['tuirseach', 'tired'], ['crosta', 'cross; angry'], ['buartha', 'worried'], ['neirbhíseach', 'nervous'], ['eagla', 'fear', null, 'n'], ['áthas', 'joy; gladness', null, 'n'], ['fearg', 'anger', null, 'n'], ['suaimhneach', 'calm']],
  sum: 'tá mé tuirseach / brónach; feelings as nouns “on” you: tá eagla orm (I’m afraid), tá áthas orm (I’m glad), tá fearg orm (I’m angry), tá leadrán orm (I’m bored); eagla roimh (afraid of); Cad atá cearr? (what’s wrong?).',
  body: ['**Adjectives**: *Tá mé tuirseach, tá mé brónach, tá mé buartha*.', '**Feelings “on” you** with *ar*: *Tá eagla orm, tá áthas orm, tá fearg orm, tá leadrán orm* (I’m bored). Afraid of: *Tá eagla orm roimh mhadraí*.', '**What’s wrong?** *Cad atá cearr?*'],
  ex: [['Cad atá cearr? — Tá mé beagán tuirseach.', 'What’s wrong? I’m a bit tired.'], ['Tá eagla orm roimh mhadraí.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m afraid: Tá ___ orm', a: ['eagla'] }, { p: 'I’m glad: Tá ___ orm', a: ['áthas', 'athas'] }, { p: 'tired: ___', a: ['tuirseach'] }] });

const eo = feel('eo', 18, { title: 'Kio okazis? Feelings', can: ['Say mi estas laca / feliĉa', 'Say mi enuas, mi timas …', 'Ask Kio okazis?'],
  words: [['feliĉa', 'happy'], ['malĝoja', 'sad'], ['laca', 'tired'], ['kolera', 'angry'], ['maltrankvila', 'worried'], ['enui', 'to be bored', null, 'v'], ['nervoza', 'nervous'], ['timi', 'to fear; to be afraid of', null, 'v'], ['surprizita', 'surprised'], ['trankvila', 'calm']],
  sum: 'mi estas laca (I’m tired); mi enuas (I’m bored — a verb); mi timas + accusative (mi timas hundojn); koleri kontraŭ (be angry at); Kio okazis? (what happened?).',
  body: ['**I am …**: *Mi estas feliĉa, laca, malĝoja* (*mal-* gives the opposite: *ĝoja* → *malĝoja*).', '**Verbs of feeling**: *Mi enuas* (I’m bored), *Mi timas hundojn* (I’m afraid of dogs), *Li koleras kontraŭ mi*.', '**What happened?** *Kio okazis?* — *Mi estas iom laca*.'],
  ex: [['Kio okazis? — Mi estas iom laca.', 'What happened? I’m a bit tired.'], ['Mi timas hundojn.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Mi ___', a: ['enuas'] }, { p: 'I’m afraid of dogs: Mi timas ___', a: ['hundojn'] }, { p: 'What happened?: Kio ___?', a: ['okazis'] }] });

const az = feel('az', 17, { title: 'Nə olub? Feelings', can: ['Say yorğunam, xoşbəxtəm', 'Say …-dan qorxuram', 'Ask Nə olub?'],
  words: [['xoşbəxt', 'happy'], ['kədərli', 'sad'], ['yorğun', 'tired'], ['əsəbi', 'angry; irritated'], ['narahat', 'worried'], ['darıxmaq', 'to be bored; to miss', null, 'v'], ['qorxmaq', 'to be afraid', null, 'v'], ['təəccüblü', 'surprised; surprising'], ['sakit', 'calm']],
  sum: 'personal endings: yorğunam (I’m tired), xoşbəxtəm (I’m happy); -dan / -dən qorxuram (itlərdən qorxuram = I’m afraid of dogs); darıxıram (I’m bored / I miss); Nə olub? (what happened?).',
  body: ['**I am …** with *-am / -əm*: *Yorğunam, xoşbəxtəm, narahatam*.', '**Afraid of** with the ablative: *Itlərdən qorxuram*. *Darıxıram* means “I’m bored” — and with *üçün* “I miss”: *Səninçün darıxmışam*.', '**What happened?** *Nə olub?* — *Bir az yorğunam*.'],
  ex: [['Nə olub? — Bir az yorğunam.', 'What happened? I’m a bit tired.'], ['Itlərdən qorxuram.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['yorğunam', 'yorgunam'] }, { p: 'afraid of dogs: itlər___ qorxuram', a: ['dən', 'den'] }, { p: 'What happened?: Nə ___?', a: ['olub'] }] });

const uz = feel('uz', 17, { title: 'Nima bo\'ldi? Feelings', can: ['Say charchadim, xafaman', 'Say …-dan qo\'rqaman', 'Ask Nima bo\'ldi?'],
  words: [['baxtli', 'happy'], ['xafa', 'sad; upset'], ['charchagan', 'tired'], ['jahldor', 'angry; irritable'], ['xavotir', 'worry', null, 'n'], ['zerikmoq', 'to be bored', null, 'v'], ['qo\'rqmoq', 'to be afraid', null, 'v'], ['hayron', 'surprised; amazed'], ['xotirjam', 'calm']],
  sum: 'charchadim (I’m tired: “I got tired”), xafaman (I’m upset); -dan qo\'rqaman (itlardan qo\'rqaman = I’m afraid of dogs); zerikdim (I’m bored); Nima bo\'ldi? (what happened?).',
  body: ['**Feelings as verbs**: *Charchadim* (I’m tired), *Zerikdim* (I’m bored); as adjectives with endings: *Xafaman* (I’m upset), *Baxtliman*.', '**Afraid of** with the ablative: *Itlardan qo\'rqaman*; worried: *Xavotirdaman*.', '**What happened?** *Nima bo\'ldi?* — *Biroz charchadim*.'],
  ex: [['Nima bo\'ldi? — Biroz charchadim.', 'What happened? I’m a bit tired.'], ['Itlardan qo\'rqaman.', 'I’m afraid of dogs.']],
  drills: [{ p: 'What happened?: Nima ___?', a: ['bo\'ldi', 'boldi'] }, { p: 'afraid of dogs: itlar___ qo\'rqaman', a: ['dan'] }, { p: 'I’m bored: ___', a: ['zerikdim'] }] });

const ka = feel('ka', 16, { title: 'რა მოხდა? Feelings', can: ['Say დაღლილი ვარ, ბედნიერი ვარ', 'Say … მეშინია', 'Ask რა მოხდა?'],
  words: [['ბედნიერი', 'happy', 'bednieri'], ['მოწყენილი', 'sad; bored', 'mots\'q\'enili'], ['დაღლილი', 'tired', 'daghlili'], ['გაბრაზებული', 'angry', 'gabrazebuli'], ['შეწუხებული', 'worried', 'shets\'ukhebuli'], ['ნერვიული', 'nervous', 'nerviuli'], ['შეშინებული', 'scared', 'sheshinebuli'], ['გაკვირვებული', 'surprised', 'gakvirvebuli'], ['მშვიდი', 'calm', 'mshvidi']],
  sum: 'adjective + ვარ (I am): დაღლილი ვარ (I’m tired); მეშინია + genitive (ძაღლების მეშინია = I’m afraid of dogs); რა მოხდა? (what happened?).',
  body: ['**I am …**: *დაღლილი ვარ, ბედნიერი ვარ, მოწყენილი ვარ* (sad or bored).', '**Afraid of**: *მეშინია* + genitive: *ძაღლების მეშინია*.', '**What happened?** *რა მოხდა?* — *ცოტა დაღლილი ვარ*.'],
  ex: [['რა მოხდა? — ცოტა დაღლილი ვარ.', 'Ra mokhda? — Tsot\'a daghlili var. — What happened? I’m a bit tired.'], ['ძაღლების მეშინია.', 'Dzaghlebis meshinia. — I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: დაღლილი ___', a: ['ვარ', 'var'] }, { p: 'I’m afraid: ___', a: ['მეშინია', 'meshinia'] }, { p: 'What happened?: რა ___?', a: ['მოხდა', 'mokhda'] }] });

const hy = feel('hy', 16, { title: 'Ի՞նչ է պատահել: feelings', can: ['Say հոգնած եմ, ուրախ եմ', 'Say …-ից վախենում եմ', 'Ask Ի՞նչ է պատահել։'],
  words: [['ուրախ', 'happy', 'urakh'], ['տխուր', 'sad', 'tkhur'], ['հոգնած', 'tired', 'hognats'], ['բարկացած', 'angry', 'barkatsats'], ['անհանգիստ', 'worried; restless', 'anhangist'], ['ձանձրացած', 'bored', 'dzandzratsats'], ['նյարդային', 'nervous', 'nyardayin'], ['վախեցած', 'scared', 'vakhetsats'], ['զարմացած', 'surprised', 'zarmatsats'], ['հանգիստ', 'calm', 'hangist']],
  sum: 'adjective + եմ (I am): հոգնած եմ (I’m tired); վախենում եմ + ablative -ից (շներից վախենում եմ = I’m afraid of dogs); Ի՞նչ է պատահել (what happened?).',
  body: ['**I am …**: *Հոգնած եմ, ուրախ եմ, տխուր եմ*.', '**Afraid of** with the ablative *-ից*: *Շներից վախենում եմ*.', '**What happened?** *Ի՞նչ է պատահել։* — *Մի քիչ հոգնած եմ*.'],
  ex: [['Ի՞նչ է պատահել։ — Մի քիչ հոգնած եմ։', 'Inch e patahel? — Mi kich hognats em. — What happened? I’m a bit tired.'], ['Շներից վախենում եմ։', 'Shnerits vakhenum em. — I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: հոգնած ___', a: ['եմ', 'em'] }, { p: 'afraid of dogs: շներ___ վախենում եմ', a: ['ից', 'its'] }, { p: 'happy: ___', a: ['ուրախ', 'urakh'] }] });

const eu = feel('eu', 16, { title: 'Zer gertatu da? Feelings', can: ['Say nekatuta nago, pozik nago', 'Say … beldur naiz', 'Ask Zer gertatu da?'],
  words: [['pozik', 'happy; glad'], ['triste', 'sad'], ['nekatuta', 'tired'], ['haserre', 'angry'], ['kezkatuta', 'worried'], ['aspertuta', 'bored'], ['urduri', 'nervous'], ['beldurtuta', 'scared'], ['harrituta', 'surprised'], ['lasai', 'calm']],
  sum: 'feelings with nago (egon): nekatuta nago (I’m tired), pozik nago (I’m happy); genitive + beldur naiz (txakurren beldur naiz = I’m afraid of dogs); Zer gertatu da? (what happened?).',
  body: ['**Feelings use egon**: *Nekatuta nago, pozik nago, aspertuta nago*.', '**Afraid of**: genitive + *beldur naiz*: *Txakurren beldur naiz*.', '**What happened?** *Zer gertatu da?* — *Pixka bat nekatuta nago*.'],
  ex: [['Zer gertatu da? — Pixka bat nekatuta nago.', 'What happened? I’m a bit tired.'], ['Txakurren beldur naiz.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: nekatuta ___', a: ['nago'] }, { p: 'What happened?: Zer gertatu ___?', a: ['da'] }, { p: 'happy: ___', a: ['pozik'] }] });

const ta = feel('ta', 17, { title: 'என்ன ஆச்சு? Feelings', can: ['Say எனக்கு கோபம், எனக்கு பயமாக இருக்கிறது', 'Say நான் சந்தோஷமாக இருக்கிறேன்', 'Ask என்ன ஆச்சு?'],
  words: [['சந்தோஷம்', 'happiness', 'cantōṣam', 'n'], ['சோகம்', 'sadness', 'cōkam', 'n'], ['களைப்பு', 'tiredness', 'kaḷaippu', 'n'], ['கோபம்', 'anger', 'kōpam', 'n'], ['கவலை', 'worry', 'kavalai', 'n'], ['சலிப்பு', 'boredom', 'calippu', 'n'], ['பயம்', 'fear', 'payam', 'n'], ['ஆச்சரியம்', 'surprise', 'āccariyam', 'n'], ['அமைதி', 'calm; peace', 'amaiti', 'n']],
  sum: 'feelings as nouns with எனக்கு (to me): எனக்கு கோபம் (I’m angry), எனக்கு கவலை (I’m worried); with -ஆக இருக்கிறது: எனக்கு களைப்பாக இருக்கிறது (I feel tired); நான் சந்தோஷமாக இருக்கிறேன் (I’m happy); என்ன ஆச்சு? (what happened?).',
  body: ['**Feelings “to me”**: *எனக்கு கோபம், எனக்கு கவலை, எனக்கு பயம்*.', '**Feel + adverb**: *எனக்கு களைப்பாக இருக்கிறது* (I feel tired); *நான் சந்தோஷமாக இருக்கிறேன்* (I am happy).', '**What happened?** *என்ன ஆச்சு?* (colloquial), *என்ன ஆயிற்று?* (formal).'],
  ex: [['என்ன ஆச்சு? — எனக்கு கொஞ்சம் களைப்பாக இருக்கிறது.', 'eṉṉa āccu? — eṉakku koñcam kaḷaippāka irukkiṟatu. — What happened? I’m a bit tired.'], ['எனக்கு நாய் என்றால் பயம்.', 'eṉakku nāy eṉṟāl payam. — I’m afraid of dogs.']],
  drills: [{ p: 'fear: ___', a: ['பயம்', 'payam', 'bayam'] }, { p: 'anger: ___', a: ['கோபம்', 'kōpam', 'kopam', 'kobam'] }, { p: 'worry: ___', a: ['கவலை', 'kavalai'] }] });

const te = feel('te', 16, { title: 'ఏమైంది? Feelings', can: ['Say నేను అలసిపోయాను', 'Say నాకు కోపం వచ్చింది, నాకు భయంగా ఉంది', 'Ask ఏమైంది?'],
  words: [['సంతోషం', 'happiness', 'santōṣaṁ', 'n'], ['బాధ', 'sadness; pain', 'bādha', 'n'], ['అలసట', 'tiredness', 'alasaṭa', 'n'], ['కోపం', 'anger', 'kōpaṁ', 'n'], ['ఆందోళన', 'worry; anxiety', 'āndōḷana', 'n'], ['విసుగు', 'boredom', 'visugu', 'n'], ['భయం', 'fear', 'bhayaṁ', 'n'], ['ఆశ్చర్యం', 'surprise', 'āścaryaṁ', 'n']],
  sum: 'feelings with నాకు (to me): నాకు కోపం వచ్చింది (I got angry), నాకు భయంగా ఉంది (I’m scared), నాకు విసుగ్గా ఉంది (I’m bored); నేను అలసిపోయాను (I’m tired); ఏమైంది? (what happened?).',
  body: ['**Feelings “to me”**: *నాకు సంతోషంగా ఉంది* (I’m happy), *నాకు భయంగా ఉంది*, *నాకు విసుగ్గా ఉంది*.', '**Anger “comes”**: *నాకు కోపం వచ్చింది*. **Tired**: *నేను అలసిపోయాను*.', '**Afraid of**: *నాకు కుక్కలంటే భయం*. **What happened?** *ఏమైంది?*'],
  ex: [['ఏమైంది? — నేను కొంచెం అలసిపోయాను.', 'ēmaindi? — nēnu kon̄ceṁ alasipōyānu. — What happened? I’m a bit tired.'], ['నాకు కుక్కలంటే భయం.', 'nāku kukkalaṇṭē bhayaṁ. — I’m afraid of dogs.']],
  drills: [{ p: 'fear: ___', a: ['భయం', 'bhayaṁ', 'bhayam'] }, { p: 'anger: ___', a: ['కోపం', 'kōpaṁ', 'kopam'] }, { p: 'What happened?: ___?', a: ['ఏమైంది', 'ēmaindi', 'emaindi'] }] });

const mr = feel('mr', 17, { title: 'काय झालं? Feelings', can: ['Say मी थकलो आहे / थकले आहे', 'Say मला कंटाळा आला आहे, मला भीती वाटते', 'Ask काय झालं?'],
  words: [['आनंदी', 'happy', 'ānandī'], ['दुःखी', 'sad', 'duḥkhī'], ['थकलेला', 'tired', 'thaklelā'], ['रागावलेला', 'angry', 'rāgāvlelā'], ['काळजी', 'worry', 'kāḷjī', 'n'], ['कंटाळा', 'boredom', 'kaṇṭāḷā', 'n'], ['भीती', 'fear', 'bhītī', 'n'], ['आश्चर्य', 'surprise', 'āścarya', 'n'], ['शांत', 'calm', 'śānt']],
  sum: 'मी थकलो आहे (m) / थकले आहे (f) = I’m tired; मला कंटाळा आला आहे (I’m bored); मला भीती वाटते (I’m scared); मला काळजी वाटते (I’m worried); काय झालं? (what happened?).',
  body: ['**I am tired** agrees with the speaker: *मी थकलो आहे* (m), *मी थकले आहे* (f).', '**Feelings with मला**: *मला कंटाळा आला आहे* (I’m bored), *मला भीती वाटते* (I’m scared), *मला काळजी वाटते* (I’m worried); afraid of: *मला कुत्र्यांची भीती वाटते*.', '**What happened?** *काय झालं?*'],
  ex: [['काय झालं? — मी थोडा थकलो आहे.', 'kāy jhāla? — mī thoḍā thaklo āhe. — What happened? I’m (m) a bit tired.'], ['मला कुत्र्यांची भीती वाटते.', 'malā kutryāñcī bhītī vāṭte. — I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: मला ___ आला आहे', a: ['कंटाळा', 'kaṇṭāḷā', 'kantala', 'kantaala'] }, { p: 'fear: ___', a: ['भीती', 'bhītī', 'bhiti'] }, { p: 'What happened?: काय ___?', a: ['झालं', 'झाले', 'jhāla', 'zala', 'jhala'] }] });

const ne = feel('ne', 17, { title: 'के भयो? Feelings', can: ['Say म खुसी छु, म थाकेँ', 'Say मलाई डर लाग्छ, मलाई दिक्क लाग्यो', 'Ask के भयो?'],
  words: [['खुसी', 'happy; happiness', 'khusī'], ['दुःखी', 'sad', 'duḥkhī'], ['थकित', 'tired', 'thakit'], ['रिसाएको', 'angry', 'risāeko'], ['चिन्तित', 'worried', 'cintit'], ['दिक्क', 'boredom; being fed up', 'dikka', 'n'], ['अचम्म', 'surprise', 'acamma', 'n'], ['शान्त', 'calm', 'śānta']],
  sum: 'म खुसी छु (I’m happy); म थाकेँ (I’m tired: “I got tired”); मलाई डर लाग्छ (I’m scared); मलाई दिक्क लाग्यो (I’m bored); के भयो? (what happened?).',
  body: ['**I am …**: *म खुसी छु, म दुःखी छु, म चिन्तित छु*; tired is a verb: *म थाकेँ*.', '**Feelings that “strike”** with *मलाई … लाग्छ / लाग्यो*: *मलाई डर लाग्छ*, *मलाई दिक्क लाग्यो*; afraid of: *मलाई कुकुरसँग डर लाग्छ*.', '**What happened?** *के भयो?*'],
  ex: [['के भयो? — म अलि थाकेँ।', 'ke bhayo? — ma ali thākẽ. — What happened? I’m a bit tired.'], ['मलाई कुकुरसँग डर लाग्छ।', 'malāī kukursãga ḍar lāgcha. — I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['खुसी', 'khusī', 'khusi'] }, { p: 'What happened?: के ___?', a: ['भयो', 'bhayo'] }, { p: 'I’m bored: मलाई ___ लाग्यो', a: ['दिक्क', 'dikka', 'dikk'] }] });

export const EXT_EMOTIONS_3 = { ur, bn, fa, sw, ms, tl, cy, ga, eo, az, uz, ka, hy, eu, ta, te, mr, ne };
