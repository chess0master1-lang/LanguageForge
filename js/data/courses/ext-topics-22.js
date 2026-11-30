// Numbers and age, describing people, phone and internet, and celebrations units for Zulu, Haitian Creole and Hawaiian.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  numbers: ['Numbers and age', 'Count, give your age and ask how old someone is.'],
  people: ['Describing people', 'Describe how people look: tall, short, young, old, hair and eyes.'],
  technology: ['Phone and internet', 'Call someone, send messages and give your number.'],
  culture: ['Celebrations and festivals', 'Wish people well and talk about birthdays, weddings and festivals.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: s.level, title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: s.level, title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const zu = topics('zu', 27,
  { cat: 'numbers', level: 'A1', title: 'Izinombolo: numbers and age', can: ['Count from one to ten', 'Ask Uneminyaka emingaki?', 'Say Ngineminyaka engamashumi amabili'],
    words: [['kunye', 'one'], ['kubili', 'two'], ['kuthathu', 'three'], ['kune', 'four'], ['kuhlanu', 'five'], ['ishumi', 'ten'], ['iminyaka', 'years (age)']],
    sum: 'Uneminyaka emingaki? (how old are you?) — Ngineminyaka engamashumi amabili (I’m twenty); counting: kunye, kubili, kuthathu, kune, kuhlanu … ishumi.',
    body: ['**Counting**: *kunye, kubili, kuthathu, kune, kuhlanu, isithupha, isikhombisa, isishiyagalombili, isishiyagalolunye, ishumi*.', '**Tens**: *amashumi amabili* (20: “two tens”), *amashumi amathathu* (30).', '**Age**: *Uneminyaka emingaki?* — *Ngineminyaka engamashumi amabili*; in everyday speech many people use English numbers for prices and times.'],
    ex: [['Uneminyaka emingaki?', 'How old are you?'], ['Ngineminyaka engamashumi amathathu.', 'I’m thirty years old.']],
    drills: [{ p: 'three: ___', a: ['kuthathu'] }, { p: 'ten: ___', a: ['ishumi'] }, { p: 'How old are you?: Uneminyaka ___?', a: ['emingaki'] }] },
  { cat: 'people', level: 'A2', title: 'Ubukeka kanjani? Describing people', can: ['Say Ubaba wami mude', 'Say unezinwele ezinde', 'Use -de, -fushane, -dala, -sha'],
    words: [['-de', 'tall; long', '', 'adj'], ['-fushane', 'short', '', 'adj'], ['-hle', 'beautiful; good', '', 'adj'], ['-dala', 'old', '', 'adj'], ['-sha', 'young; new', '', 'adj'], ['izinwele', 'hair'], ['amehlo', 'eyes']],
    sum: 'Ubaba wami mude (my father is tall); Umama muhle (my mother is beautiful); Unezinwele ezinde (she has long hair).',
    body: ['**“Is” + description** with people (class 1): *mu-*: *Ubaba wami mude*, *Umama muhle*, *Umkhulu mdala* (grandfather is old).', '**Having**: *unezinwele ezinde* (she has long hair), *unamehlo amnyama* (he has dark eyes).', '**Asking**: *Ubukeka kanjani?* (what does he/she look like?).'],
    ex: [['Ubaba wami mude.', 'My father is tall.'], ['Udadewethu unezinwele ezinde.', 'My sister has long hair.']],
    drills: [{ p: 'tall; long: -___', a: ['de', '-de'] }, { p: 'My father is tall: Ubaba wami ___', a: ['mude'] }, { p: 'hair: ___', a: ['izinwele'] }] },
  { cat: 'technology', level: 'B1', title: 'Ucingo ne-inthanethi: phone and internet', can: ['Say Ngizokushayela ucingo', 'Say Ngithumele umyalezo', 'Ask for a phone number'],
    words: [['ucingo', 'telephone; phone call'], ['umakhalekhukhwini', 'mobile phone'], ['umyalezo', 'message'], ['i-inthanethi', 'internet'], ['inombolo', 'number'], ['ukuthumela', 'to send', '', 'v']],
    sum: 'Ngizokushayela ucingo (I’ll call you); Ngithumele umyalezo (send me a message); Inombolo yakho yocingo ithini? (what’s your phone number?).',
    body: ['**Calling**: *ukushaya ucingo* (to phone, “to strike the wire”): *Ngizokushayela ucingo kusasa*.', '**Messages**: *Ngithumele umyalezo* (send me a message); *ngi-* inside the verb means “me”.', '**Numbers**: *Inombolo yakho yocingo ithini?*; a mobile is *umakhalekhukhwini* (“the one that cries in the pocket”).'],
    ex: [['Ngizokushayela ucingo kusasa.', 'I’ll call you tomorrow.'], ['Ngithumele umyalezo uma ufika.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['umyalezo'] }, { p: 'phone: ___', a: ['ucingo'] }, { p: 'Send me a message: ___ umyalezo', a: ['ngithumele', 'Ngithumele'] }] },
  { cat: 'culture', level: 'B1', title: 'Imigubho: celebrations', can: ['Say Usuku lokuzalwa oluhle!', 'Talk about umshado', 'Name Zulu celebrations'],
    words: [['umshado', 'wedding'], ['usuku lokuzalwa', 'birthday'], ['isipho', 'gift'], ['umgubho', 'celebration'], ['uKhisimusi', 'Christmas'], ['umhlanga', 'umhlanga (Reed Dance)']],
    sum: 'Usuku lokuzalwa oluhle! (happy birthday!); Sizoya emshadweni (we’re going to the wedding); isipho (gift).',
    body: ['**Wishes**: *Usuku lokuzalwa oluhle!* (happy birthday!), *UKhisimusi omuhle!* (merry Christmas!).', '**Going to**: *Sizoya emshadweni* (we’ll go to the wedding); locative of *umshado* → *emshadweni*.', '**Culture**: the *umhlanga* (Reed Dance) and traditional weddings feature singing, dancing and gifts of cattle.'],
    ex: [['Usuku lokuzalwa oluhle!', 'Happy birthday!'], ['Ngempelasonto sizoya emshadweni.', 'At the weekend we’re going to a wedding.']],
    drills: [{ p: 'wedding: ___', a: ['umshado'] }, { p: 'gift: ___', a: ['isipho'] }, { p: 'Happy birthday!: Usuku lokuzalwa ___!', a: ['oluhle'] }] });

const ht = topics('ht', 28,
  { cat: 'numbers', level: 'A1', title: 'Nimewo: numbers and age', can: ['Count from one to ten', 'Ask Ki laj ou?', 'Say Mwen gen trant an'],
    words: [['en', 'one'], ['de', 'two'], ['twa', 'three'], ['kat', 'four'], ['senk', 'five'], ['dis', 'ten'], ['laj', 'age'], ['ane', 'year']],
    sum: 'Ki laj ou? (how old are you?) — Mwen gen trant an (I’m thirty); counting: en, de, twa, kat, senk … dis.',
    body: ['**Counting**: *en, de, twa, kat, senk, sis, sèt, uit, nèf, dis*.', '**Age** with *gen* (have): *Mwen gen ventan* (I’m twenty), *Mwen gen trant an* (I’m thirty).', '**Asking**: *Ki laj ou?* (how old are you?).'],
    ex: [['Ki laj ou?', 'How old are you?'], ['Mwen gen trant an.', 'I’m thirty years old.']],
    drills: [{ p: 'three: ___', a: ['twa'] }, { p: 'ten: ___', a: ['dis'] }, { p: 'How old are you?: Ki ___ ou?', a: ['laj'] }] },
  { cat: 'people', level: 'A2', title: 'Ki jan li ye? Describing people', can: ['Say Papa m wo', 'Say Li gen cheve long', 'Use wo, kout, jèn, granmoun'],
    words: [['wo', 'tall; high', '', 'adj'], ['kout', 'short', '', 'adj'], ['bèl', 'beautiful; handsome', '', 'adj'], ['jèn', 'young', '', 'adj'], ['granmoun', 'old; elderly; adult', '', 'adj'], ['cheve', 'hair'], ['je', 'eyes; eye']],
    sum: 'Papa m wo (my dad is tall); Li gen cheve long (she has long hair); Li bèl (she is beautiful); no “to be” before adjectives.',
    body: ['**No “to be” before adjectives**: *Papa m wo*, *Li jèn* (he is young), *Grann mwen granmoun* (my grandma is old).', '**Having**: *Li gen cheve long* (she has long hair), *Li gen je nwa* (he has dark eyes).', '**Asking**: *Ki jan li ye?* (what is he/she like?).'],
    ex: [['Papa m wo anpil.', 'My dad is very tall.'], ['Sè m nan gen cheve long.', 'My sister has long hair.']],
    drills: [{ p: 'tall: ___', a: ['wo'] }, { p: 'young: ___', a: ['jèn', 'jen'] }, { p: 'hair: ___', a: ['cheve'] }] },
  { cat: 'technology', level: 'B1', title: 'Telefòn ak entènèt: phone and internet', can: ['Say M ap rele w demen', 'Say Voye yon mesaj ban mwen', 'Ask Ki nimewo telefòn ou?'],
    words: [['telefòn', 'telephone'], ['mesaj', 'message'], ['entènèt', 'internet'], ['imèl', 'email'], ['voye', 'to send', '', 'v'], ['nimewo', 'number']],
    sum: 'M ap rele w demen (I’ll call you tomorrow); Voye yon mesaj ban mwen (send me a message); Ki nimewo telefòn ou? (what’s your phone number?).',
    body: ['**Calling**: *rele* (to call): *M ap rele w demen*; *ap* also expresses the near future.', '**Messages**: *Voye yon mesaj ban mwen*; *ban mwen* = to me.', '**Numbers**: *Ki nimewo telefòn ou?*; *Pa gen entènèt* (there’s no internet).'],
    ex: [['M ap rele w demen.', 'I’ll call you tomorrow.'], ['Voye yon mesaj ban mwen lè w rive.', 'Send me a message when you arrive.']],
    drills: [{ p: 'message: ___', a: ['mesaj'] }, { p: 'to send: ___', a: ['voye'] }, { p: 'telephone: ___', a: ['telefòn', 'telefon'] }] },
  { cat: 'culture', level: 'B1', title: 'Fèt ak kanaval: celebrations', can: ['Say Bòn fèt!', 'Talk about kanaval and Nwèl', 'Explain soup joumou'],
    words: [['fèt', 'party; birthday; holiday'], ['maryaj', 'wedding'], ['kado', 'gift'], ['kanaval', 'carnival'], ['Nwèl', 'Christmas'], ['soup joumou', 'soup joumou (squash soup)']],
    sum: 'Bòn fèt! (happy birthday!); Jwaye Nwèl! (merry Christmas!); Premye janvye nou manje soup joumou (on 1 January we eat soup joumou).',
    body: ['**Wishes**: *Bòn fèt!* (happy birthday!), *Jwaye Nwèl!* (merry Christmas!), *Bòn ane!* (happy new year!).', '**Festivals**: *kanaval* (carnival, before Lent) with *konpa* and *rara* music.', '**Independence Day** (1 January): families eat *soup joumou*, a squash soup that celebrates freedom.'],
    ex: [['Bòn fèt!', 'Happy birthday!'], ['Premye janvye, nou manje soup joumou.', 'On the first of January, we eat soup joumou.']],
    drills: [{ p: 'gift: ___', a: ['kado'] }, { p: 'carnival: ___', a: ['kanaval'] }, { p: 'Happy birthday!: Bòn ___!', a: ['fèt', 'fet'] }] });

const haw = topics('haw', 25,
  { cat: 'numbers', level: 'A1', title: 'Nā helu: numbers and age', can: ['Count from one to ten', 'Ask ʻEhia ou makahiki?', 'Say He iwakālua oʻu makahiki'],
    words: [['ʻekahi', 'one'], ['ʻelua', 'two'], ['ʻekolu', 'three'], ['ʻehā', 'four'], ['ʻelima', 'five'], ['ʻumi', 'ten'], ['makahiki', 'year']],
    sum: 'ʻEhia ou makahiki? (how old are you?) — He iwakālua oʻu makahiki (I’m twenty); counting: ʻekahi, ʻelua, ʻekolu, ʻehā, ʻelima … ʻumi.',
    body: ['**Counting**: *ʻekahi, ʻelua, ʻekolu, ʻehā, ʻelima, ʻeono, ʻehiku, ʻewalu, ʻeiwa, ʻumi*.', '**Twenty**: *iwakālua*; *kanakolu* (thirty).', '**Age**: *ʻEhia ou makahiki?* — *He iwakālua oʻu makahiki* (literally “twenty are my years”).'],
    ex: [['ʻEhia ou makahiki?', 'How old are you?'], ['He iwakālua oʻu makahiki.', 'I’m twenty years old.']],
    drills: [{ p: 'three: ___', a: ['ʻekolu', "'ekolu", 'ekolu'] }, { p: 'ten: ___', a: ['ʻumi', "'umi", 'umi'] }, { p: 'year: ___', a: ['makahiki'] }] },
  { cat: 'people', level: 'A2', title: 'Pehea kona helehelena? Describing people', can: ['Say Lōʻihi koʻu makuakāne', 'Say Lōʻihi kona lauoho', 'Use ʻōpio, ʻelemakule, luahine'],
    words: [['lōʻihi', 'tall; long', '', 'adj'], ['pōkole', 'short', '', 'adj'], ['ʻōpio', 'young; youth', '', 'adj'], ['ʻelemakule', 'old man'], ['luahine', 'old woman'], ['lauoho', 'hair (of the head)'], ['maka', 'eye; face']],
    sum: 'Lōʻihi koʻu makuakāne (my father is tall); Lōʻihi kona lauoho (her hair is long); the description comes first, as with feelings.',
    body: ['**The description comes first**: *Lōʻihi koʻu makuakāne*, *Pōkole ʻo ia* (she is short), *ʻŌpio ʻo ia* (he is young).', '**Hair and eyes**: *Lōʻihi kona lauoho* (her hair is long), *ʻEleʻele kona maka* (his eyes are dark).', '**Elders**: *ʻelemakule* (old man) and *luahine* (old woman) are terms of respect.'],
    ex: [['Lōʻihi koʻu makuakāne.', 'My father is tall.'], ['Lōʻihi kona lauoho.', 'Her hair is long.']],
    drills: [{ p: 'tall; long: ___', a: ['lōʻihi', "lō'ihi", 'loihi'] }, { p: 'short: ___', a: ['pōkole', 'pokole'] }, { p: 'hair: ___', a: ['lauoho'] }] },
  { cat: 'technology', level: 'B1', title: 'Kelepona a me ka pūnaewele: phone and internet', can: ['Say E kelepona aku au iā ʻoe', 'Say E hoʻouna mai i leka uila', 'Ask for a helu kelepona'],
    words: [['kelepona', 'telephone; to phone'], ['leka', 'letter; message'], ['leka uila', 'email'], ['pūnaewele', 'internet; web'], ['helu', 'number'], ['hoʻouna', 'to send', '', 'v']],
    sum: 'E kelepona aku au iā ʻoe (I’ll phone you); E hoʻouna mai i leka uila (send me an email); He aha kou helu kelepona? (what’s your phone number?).',
    body: ['**Phoning**: *kelepona* is both noun and verb: *E kelepona aku au iā ʻoe i ka lā ʻapōpō*.', '**Direction words**: *mai* (toward me) and *aku* (away): *E hoʻouna mai* (send it to me), *kelepona aku* (call out to someone).', '**Email** is *leka uila* (“lightning letter”); the internet is *ka pūnaewele* (“the net”).'],
    ex: [['E kelepona aku au iā ʻoe i ka lā ʻapōpō.', 'I’ll phone you tomorrow.'], ['E hoʻouna mai i leka uila.', 'Send me an email.']],
    drills: [{ p: 'telephone: ___', a: ['kelepona'] }, { p: 'email: leka ___', a: ['uila'] }, { p: 'to send: ___', a: ['hoʻouna', "ho'ouna", 'houna', 'hoouna'] }] },
  { cat: 'culture', level: 'B1', title: 'Nā lā nui: celebrations', can: ['Say Hauʻoli lā hānau!', 'Talk about the lūʻau', 'Name the Makahiki season'],
    words: [['lā hānau', 'birthday'], ['male', 'wedding; to marry'], ['makana', 'gift'], ['lūʻau', 'lūʻau (feast)'], ['Kalikimaka', 'Christmas'], ['Makahiki', 'Makahiki (harvest season of peace)']],
    sum: 'Hauʻoli lā hānau! (happy birthday!); Mele Kalikimaka! (merry Christmas!); Ua hele mākou i ka lūʻau (we went to the feast).',
    body: ['**Wishes**: *Hauʻoli lā hānau!* (happy birthday!), *Mele Kalikimaka!* (merry Christmas!), *Hauʻoli makahiki hou!* (happy new year!).', '**Feasts**: a *lūʻau* marks a baby’s first birthday, a wedding (*male*) or a graduation.', '**The Makahiki** was the traditional harvest season of peace, games and offerings to Lono.'],
    ex: [['Hauʻoli lā hānau!', 'Happy birthday!'], ['Ua hele mākou i ka lūʻau no ka male.', 'We went to the feast for the wedding.']],
    drills: [{ p: 'gift: ___', a: ['makana'] }, { p: 'Happy birthday!: Hauʻoli lā ___!', a: ['hānau', 'hanau'] }, { p: 'feast: ___', a: ['lūʻau', "lū'au", 'luau'] }] });

export const EXT_TOPICS_22 = { zu, ht, haw };
