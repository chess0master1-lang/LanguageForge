// Home and clothes units for seventeen African, Southeast Asian and Pacific courses (Javanese and Sundanese: clothes only).
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  home: ['Describing your home: there is, rooms, renting', 'Describe where you live: the rooms, the furniture and the rent.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes, including traditional dress, and say what you are wearing.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    out.grammar.push({ id: `${id}-topic-${s.cat}`, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const zu = topics('zu', 19,
  { cat: 'home', title: 'Ekhaya: home', can: ['Name rooms and furniture', 'Use kukhona for “there is”', 'Say ngiqasha ifulethi'],
    words: [['ifulethi', 'flat'], ['igumbi', 'room'], ['ikhishi', 'kitchen'], ['umbhede', 'bed'], ['isihlalo', 'chair'], ['ifasitela', 'window'], ['irenti', 'rent']],
    sum: 'kukhona = there is / are (kukhona itafula elikhulu ekhishini); ngihlala efulethini (I live in a flat); ngiqasha ifulethi (I rent a flat).',
    body: ['**There is / are**: *Kukhona itafula elikhulu ekhishini*, *Kukhona amagumbi amabili*.', '**Locatives** with *e-…-ini*: *ikhishi → ekhishini*, *ifulethi → efulethini*.', '**Renting**: *Ngiqasha ifulethi*, *Irenti ingakanani?*'],
    ex: [['Ngihlala efulethini elinamagumbi amabili.', 'I live in a flat with two rooms.'], ['Kukhona itafula elikhulu ekhishini.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: ___ itafula', a: ['kukhona', 'Kukhona'] }, { p: 'kitchen: ___', a: ['ikhishi'] }, { p: 'rent: ___', a: ['irenti'] }] },
  { cat: 'clothes', title: 'Izingubo: clothes', can: ['Name everyday clothes', 'Say ngigqoke ijazi', 'Say khumula izicathulo'],
    words: [['izingubo', 'clothes'], ['ihembe', 'shirt'], ['ibhulukwe', 'trousers'], ['isiketi', 'skirt'], ['izicathulo', 'shoes'], ['ijazi', 'coat; jacket'], ['isigqoko', 'hat'], ['usayizi', 'size']],
    sum: 'ukugqoka (put on; wear): ngigqoke ijazi (I’m wearing a coat); ukukhumula (take off): khumula izicathulo; ukuzama (try on): Ngingazama?',
    body: ['**Wearing**: the stative *ngigqoke* (I have on): *Ngigqoke ijazi*, *Ugqoke isiketi*.', '**Taking off**: *Khumula izicathulo*.', '**In the shop**: *Ngingazama?* *Usayizi bani?*'],
    ex: [['Namuhla ngigqoke ijazi ngoba kuyabanda.', 'Today I’m wearing a coat because it’s cold.'], ['Ngingalizama leli bhulukwe?', 'Can I try on these trousers?']],
    drills: [{ p: 'I’m wearing a coat: ___ ijazi', a: ['ngigqoke', 'Ngigqoke'] }, { p: 'Take off your shoes: ___ izicathulo', a: ['khumula', 'Khumula'] }, { p: 'size: ___', a: ['usayizi'] }] });

const xh = topics('xh', 19,
  { cat: 'home', title: 'Ekhaya: home', can: ['Name rooms and furniture', 'Use kukho for “there is”', 'Say ndiqesha iflethi'],
    words: [['iflethi', 'flat'], ['igumbi', 'room'], ['ikhitshi', 'kitchen'], ['ibhedi', 'bed'], ['isitulo', 'chair'], ['ifestile', 'window'], ['irenti', 'rent']],
    sum: 'kukho = there is / are (kukho itafile enkulu ekhitshini); ndihlala kwiflethi (I live in a flat); ndiqesha iflethi (I rent a flat).',
    body: ['**There is / are**: *Kukho itafile enkulu ekhitshini*, *Kukho amagumbi amabini*.', '**Locatives**: *ikhitshi → ekhitshini*; *kwi-* before a vowel noun: *kwiflethi*.', '**Renting**: *Ndiqesha iflethi*, *Yimalini irenti?*'],
    ex: [['Ndihlala kwiflethi enamagumbi amabini.', 'I live in a flat with two rooms.'], ['Kukho itafile enkulu ekhitshini.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: ___ itafile', a: ['kukho', 'Kukho'] }, { p: 'kitchen: ___', a: ['ikhitshi'] }, { p: 'window: ___', a: ['ifestile'] }] },
  { cat: 'clothes', title: 'Iimpahla: clothes', can: ['Name everyday clothes', 'Say ndinxibe idyasi', 'Say khulula izihlangu'],
    words: [['iimpahla', 'clothes'], ['ihempe', 'shirt'], ['ibhulukhwe', 'trousers'], ['ilokhwe', 'dress'], ['izihlangu', 'shoes'], ['idyasi', 'coat'], ['umnqwazi', 'hat'], ['isayizi', 'size']],
    sum: 'ukunxiba (put on; wear): ndinxibe idyasi (I’m wearing a coat); ukukhulula (take off): khulula izihlangu; ukuzama (try on).',
    body: ['**Wearing**: *Ndinxibe idyasi*, *Unxibe ilokhwe*.', '**Taking off**: *Khulula izihlangu zakho*.', '**In the shop**: *Ndingayizama?* *Isayizi ithini?*'],
    ex: [['Namhlanje ndinxibe idyasi kuba kuyabanda.', 'Today I’m wearing a coat because it’s cold.'], ['Khulula izihlangu zakho.', 'Take off your shoes.']],
    drills: [{ p: 'I’m wearing a coat: ___ idyasi', a: ['ndinxibe', 'Ndinxibe'] }, { p: 'Take off your shoes: ___ izihlangu', a: ['khulula', 'Khulula'] }, { p: 'shoes: ___', a: ['izihlangu'] }] });

const yo = topics('yo', 19,
  { cat: 'home', title: 'Ilé mi: home', can: ['Name rooms and furniture', 'Use wà for “there is”', 'Talk about owó ilé'],
    words: [['yàrá', 'room'], ['ilé ìdáná', 'kitchen'], ['yàrá ìsùn', 'bedroom'], ['balùwẹ̀', 'bathroom'], ['ibùsùn', 'bed'], ['àga', 'chair'], ['fèrèsé', 'window'], ['owó ilé', 'rent (“house money”)']],
    sum: 'wà = be located; there is (tábìlì ńlá kan wà nínú ilé ìdáná); yàrá méjì ló wà nínú ilé mi (there are two rooms in my house); owó ilé = rent.',
    body: ['**There is / are** with *wà*: *Tábìlì ńlá kan wà nínú ilé ìdáná*, *Yàrá méjì ló wà*.', '**Rooms**: *ilé ìdáná* (kitchen: “cooking house”), *yàrá ìsùn* (bedroom: “sleeping room”).', '**Renting**: *Mo ń san owó ilé* (I pay rent).'],
    ex: [['Yàrá méjì ló wà nínú ilé mi.', 'There are two rooms in my house.'], ['Tábìlì ńlá kan wà nínú ilé ìdáná.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['yàrá', 'yara'] }, { p: 'kitchen: ilé ___', a: ['ìdáná', 'idana'] }, { p: 'rent: owó ___', a: ['ilé', 'ile'] }] },
  { cat: 'clothes', title: 'Aṣọ: clothes', can: ['Name everyday and Yoruba clothes', 'Say mo wọ …, dé fìlà, wé gèlè', 'Say bọ́ bàtà rẹ'],
    words: [['aṣọ', 'clothes; cloth'], ['ṣòkòtò', 'trousers'], ['bàtà', 'shoes'], ['fìlà', 'cap'], ['gèlè', 'head-tie'], ['agbádá', 'agbada (flowing robe)'], ['ìwọ̀n', 'size; measure']],
    sum: 'wọ (put on; wear): mo wọ agbádá; caps are “covered”: dé fìlà; head-ties are “wrapped”: wé gèlè; bọ́ (take off): bọ́ bàtà rẹ.',
    body: ['**Wearing**: *wọ*: *Mo wọ aṣọ*, *Ó wọ agbádá*.', '**Headwear has its own verbs**: *dé fìlà* (put on a cap), *wé gèlè* (tie a head-tie).', '**Taking off**: *bọ́*: *Bọ́ bàtà rẹ*.'],
    ex: [['Mo wọ agbádá àti fìlà lónìí.', 'Today I’m wearing an agbada and a cap.'], ['Bọ́ bàtà rẹ.', 'Take off your shoes.']],
    drills: [{ p: 'to wear: ___', a: ['wọ', 'wo'] }, { p: 'cap: ___', a: ['fìlà', 'fila'] }, { p: 'Take off your shoes: ___ bàtà rẹ', a: ['bọ́', 'bo'] }] });

const ha = topics('ha', 19,
  { cat: 'home', title: 'Gidana: home', can: ['Name rooms and furniture', 'Use akwai for “there is”', 'Say ina haya'],
    words: [['ɗaki', 'room'], ['kicin', 'kitchen'], ['ɗakin kwana', 'bedroom'], ['banɗaki', 'bathroom; toilet'], ['gado', 'bed'], ['kujera', 'chair'], ['taga', 'window'], ['kuɗin haya', 'rent']],
    sum: 'akwai = there is / are (akwai babban tebur a kicin); gidana yana da ɗakuna biyu (my house has two rooms); ina haya (I rent); kuɗin haya = rent.',
    body: ['**There is / are**: *Akwai babban tebur a kicin*, *Akwai ɗakuna biyu*.', '**Having**: *Gidana yana da ɗakuna biyu* (my house has two rooms).', '**Renting**: *Ina haya*, *Nawa ne kuɗin haya?*'],
    ex: [['Gidana yana da ɗakuna biyu.', 'My house has two rooms.'], ['Akwai babban tebur a kicin.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: ___ tebur', a: ['akwai', 'Akwai'] }, { p: 'room: ___', a: ['ɗaki', 'daki'] }, { p: 'rent: kuɗin ___', a: ['haya'] }] },
  { cat: 'clothes', title: 'Tufafi: clothes', can: ['Name everyday and Hausa clothes', 'Say na sa riga', 'Say cire takalmi'],
    words: [['tufafi', 'clothes'], ['riga', 'gown; shirt'], ['wando', 'trousers'], ['takalmi', 'shoes'], ['hula', 'cap'], ['zane', 'wrapper (cloth)'], ['girma', 'size']],
    sum: 'sa (put on; wear): na sa riga (I put on a gown); cire (take off): cire takalmi; gwada (try on): Zan iya gwadawa?',
    body: ['**Wearing**: *Na sa babbar riga* (I’m wearing a big gown) and a *hula* (cap).', '**Taking off**: *Cire takalmanka* (take off your shoes).', '**In the shop**: *Zan iya gwadawa?* *Wane girma?*'],
    ex: [['Yau na sa babbar riga da hula.', 'Today I’m wearing a big gown and a cap.'], ['Cire takalmanka.', 'Take off your shoes.']],
    drills: [{ p: 'I put on a gown: na ___ riga', a: ['sa'] }, { p: 'take off: ___ takalmi', a: ['cire', 'Cire'] }, { p: 'cap: ___', a: ['hula'] }] });

const ig = topics('ig', 19,
  { cat: 'home', title: 'Ụlọ m: home', can: ['Name rooms and furniture', 'Use e nwere for “there is”', 'Say ana m akwụ ụgwọ ụlọ'],
    words: [['ọnụ ụlọ', 'room'], ['kichin', 'kitchen'], ['akwa', 'bed'], ['oche', 'chair'], ['windo', 'window'], ['ụgwọ ụlọ', 'rent']],
    sum: 'e nwere = there is (e nwere nnukwu tebụl na kichin); ụlọ m nwere ọnụ ụlọ abụọ (my house has two rooms); ana m akwụ ụgwọ ụlọ (I pay rent).',
    body: ['**There is / are**: *E nwere nnukwu tebụl na kichin*.', '**Having**: *Ụlọ m nwere ọnụ ụlọ abụọ*.', '**Renting**: *Ana m akwụ ụgwọ ụlọ*, *Ego ole bụ ụgwọ ụlọ?*'],
    ex: [['Ụlọ m nwere ọnụ ụlọ abụọ.', 'My house has two rooms.'], ['E nwere nnukwu tebụl na kichin.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: E ___ tebụl', a: ['nwere'] }, { p: 'chair: ___', a: ['oche'] }, { p: 'rent: ụgwọ ___', a: ['ụlọ', 'ulo'] }] },
  { cat: 'clothes', title: 'Uwe: clothes', can: ['Name everyday clothes', 'Say eyi m jaket', 'Say yipụ akpụkpọ ụkwụ gị'],
    words: [['uwe', 'clothes; garment'], ['traụza', 'trousers'], ['akpụkpọ ụkwụ', 'shoes'], ['okpu', 'hat; cap'], ['jaket', 'jacket']],
    sum: 'iyi (put on; wear): eyi m jaket (I’m wearing a jacket); yipụ (take off): yipụ akpụkpọ ụkwụ gị; nwalee (try on).',
    body: ['**Wearing**: *Eyi m jaket*, *O yi okpu* (he is wearing a cap).', '**Taking off**: *Yipụ akpụkpọ ụkwụ gị*.', '**In the shop**: *Enwere m ike ịnwale ya?* (may I try it?)'],
    ex: [['Taa, eyi m jaket n’ihi na oyi na-atụ.', 'Today I’m wearing a jacket because it’s cold.'], ['Yipụ akpụkpọ ụkwụ gị.', 'Take off your shoes.']],
    drills: [{ p: 'clothes: ___', a: ['uwe'] }, { p: 'hat: ___', a: ['okpu'] }, { p: 'Take off your shoes: ___ akpụkpọ ụkwụ gị', a: ['yipụ', 'yipu', 'Yipụ'] }] });

const so = topics('so', 19,
  { cat: 'home', title: 'Gurigayga: home', can: ['Name rooms and furniture', 'Say … waxaa yaal …', 'Talk about kiro'],
    words: [['qol', 'room'], ['jiko', 'kitchen'], ['qolka jiifka', 'bedroom'], ['musqul', 'bathroom; toilet'], ['sariir', 'bed'], ['kursi', 'chair'], ['daaqad', 'window'], ['kiro', 'rent']],
    sum: 'waxaa yaal = there is (placed): jikada waxaa yaal miis weyn; gurigaygu wuxuu leeyahay laba qol (my house has two rooms); guri kiro ah (a rented house).',
    body: ['**There is**: *Jikada waxaa yaal miis weyn* (*yaal* = lies, is placed).', '**Having**: *Gurigaygu wuxuu leeyahay laba qol*.', '**Renting**: *Guri kiro ah ayaan degganahay*, *Kiradu waa imisa?*'],
    ex: [['Gurigaygu wuxuu leeyahay laba qol.', 'My house has two rooms.'], ['Jikada waxaa yaal miis weyn.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['qol'] }, { p: 'kitchen: ___', a: ['jiko'] }, { p: 'rent: ___', a: ['kiro'] }] },
  { cat: 'clothes', title: 'Dhar: clothes', can: ['Name everyday and Somali clothes', 'Say jaakad baan xirtay', 'Say kabaha iska bixi'],
    words: [['dhar', 'clothes'], ['shaati', 'shirt'], ['surwaal', 'trousers'], ['macawis', 'macawis (men’s sarong)'], ['kabo', 'shoes'], ['jaakad', 'jacket'], ['koofiyad', 'cap'], ['cabbir', 'size']],
    sum: 'xiran (put on; wear): jaakad baan xirtay (I put on a jacket); iska bixi (take off): kabaha iska bixi; men often wear a macawis (sarong).',
    body: ['**Wearing**: *Jaakad baan xirtay*, *Wuxuu xiran yahay macawis* (he’s wearing a macawis).', '**Taking off**: *Kabaha iska bixi*.', '**In the shop**: *Ma isku tijaabin karaa?* (can I try it on?) *Cabbirkaagu waa imisa?*'],
    ex: [['Maanta jaakad baan xirtay sababtoo ah waa qabow.', 'Today I put on a jacket because it’s cold.'], ['Kabaha iska bixi.', 'Take off your shoes.']],
    drills: [{ p: 'clothes: ___', a: ['dhar'] }, { p: 'shoes: ___', a: ['kabo'] }, { p: 'size: ___', a: ['cabbir'] }] });

const ny = topics('ny', 18,
  { cat: 'home', title: 'Kunyumba: home', can: ['Name rooms and furniture', 'Say … ili ndi …', 'Say ndimalipira lendi'],
    words: [['chipinda', 'room'], ['khitchini', 'kitchen'], ['chipinda chogona', 'bedroom'], ['bafa', 'bathroom'], ['bedi', 'bed'], ['mpando', 'chair'], ['zenera', 'window'], ['lendi', 'rent']],
    sum: 'kuli / pali = there is (kukhitchini kuli tebulo lalikulu); nyumba yanga ili ndi zipinda ziwiri (my house has two rooms); ndimalipira lendi (I pay rent).',
    body: ['**There is**: *Kukhitchini kuli tebulo lalikulu*.', '**Having**: *Nyumba yanga ili ndi zipinda ziwiri*; plural *chipinda → zipinda*.', '**Renting**: *Ndimalipira lendi*, *Lendi ndi ndalama zingati?*'],
    ex: [['Nyumba yanga ili ndi zipinda ziwiri.', 'My house has two rooms.'], ['Kukhitchini kuli tebulo lalikulu.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'room: ___', a: ['chipinda'] }, { p: 'chair: ___', a: ['mpando'] }, { p: 'rent: ___', a: ['lendi'] }] },
  { cat: 'clothes', title: 'Zovala: clothes', can: ['Name everyday and Malawian clothes', 'Say ndavala jekete', 'Say vula nsapato'],
    words: [['zovala', 'clothes'], ['malaya', 'shirt'], ['buluku', 'trousers'], ['nsapato', 'shoes'], ['jekete', 'jacket'], ['chipewa', 'hat'], ['chitenje', 'chitenje (printed wrap cloth)']],
    sum: 'kuvala (put on; wear): ndavala jekete (I’ve put on a jacket); kuvula (take off — vala → vula reverses it): vula nsapato; kuyesa (try on): Ndingayese?',
    body: ['**Wearing**: *Ndavala jekete*, *Wavala chitenje* (she’s wearing a chitenje).', '**Reversing**: *-vala* (put on) → *-vula* (take off): *Vula nsapato*.', '**In the shop**: *Ndingayese?*'],
    ex: [['Lero ndavala jekete chifukwa kukuzizira.', 'Today I’ve put on a jacket because it’s cold.'], ['Vula nsapato.', 'Take off your shoes.']],
    drills: [{ p: 'I’ve put on a jacket: ___ jekete', a: ['ndavala', 'Ndavala'] }, { p: 'Take off your shoes: ___ nsapato', a: ['vula', 'Vula'] }, { p: 'clothes: ___', a: ['zovala'] }] });

const sn = topics('sn', 18,
  { cat: 'home', title: 'Kumba: home', can: ['Name rooms and furniture', 'Say … ine …', 'Say ndinobhadhara rendi'],
    words: [['kamuri', 'room'], ['kicheni', 'kitchen'], ['bhavhu', 'bathroom'], ['mubhedha', 'bed'], ['chigaro', 'chair'], ['hwindo', 'window'], ['rendi', 'rent']],
    sum: 'mune / pane = there is (mukicheni mune tafura huru); imba yangu ine makamuri maviri (my house has two rooms); ndinobhadhara rendi (I pay rent).',
    body: ['**There is**: *Mukicheni mune tafura huru* (*mu-…mune* = inside there is).', '**Having**: *Imba yangu ine makamuri maviri*.', '**Renting**: *Ndinobhadhara rendi*, *Rendi imarii?*'],
    ex: [['Imba yangu ine makamuri maviri.', 'My house has two rooms.'], ['Mukicheni mune tafura huru.', 'In the kitchen there is a big table.']],
    drills: [{ p: 'room: ___', a: ['kamuri'] }, { p: 'chair: ___', a: ['chigaro'] }, { p: 'window: ___', a: ['hwindo'] }] },
  { cat: 'clothes', title: 'Mbatya: clothes', can: ['Name everyday clothes', 'Say ndapfeka bhachi', 'Say bvisa shangu'],
    words: [['mbatya', 'clothes'], ['hembe', 'shirt'], ['bhurugwa', 'trousers'], ['rokwe', 'dress'], ['shangu', 'shoes'], ['bhachi', 'jacket; coat'], ['ngowani', 'hat']],
    sum: 'kupfeka (put on; wear): ndapfeka bhachi (I’ve put on a jacket); kubvisa (take off): bvisa shangu; kuedza (try on).',
    body: ['**Wearing**: *Ndapfeka bhachi*, *Apfeka rokwe* (she’s wearing a dress).', '**Taking off**: *Bvisa shangu*.', '**In the shop**: *Ndingaedza here?* (may I try?)'],
    ex: [['Nhasi ndapfeka bhachi nekuti kunotonhora.', 'Today I’ve put on a jacket because it’s cold.'], ['Bvisa shangu.', 'Take off your shoes.']],
    drills: [{ p: 'I’ve put on a jacket: ___ bhachi', a: ['ndapfeka', 'Ndapfeka'] }, { p: 'clothes: ___', a: ['mbatya'] }, { p: 'Take off your shoes: ___ shangu', a: ['bvisa', 'Bvisa'] }] });

const mg = topics('mg', 19,
  { cat: 'home', title: 'Ao an-trano: home', can: ['Name rooms and furniture', 'Use misy for “there is”', 'Say manofa trano aho'],
    words: [['efitra', 'room'], ['lakozia', 'kitchen'], ['efitra fatoriana', 'bedroom'], ['fandriana', 'bed'], ['seza', 'chair'], ['varavarankely', 'window'], ['hofan-trano', 'rent']],
    sum: 'misy = there is / are (misy latabatra lehibe ao an-dakozia); misy efitra roa ny tranoko (my house has two rooms); manofa trano aho (I rent a house).',
    body: ['**There is / are**: *Misy latabatra lehibe ao an-dakozia*, *Misy efitra roa ny tranoko*.', '**Rooms**: *lakozia* (kitchen), *efitra fatoriana* (bedroom: “room for sleeping”).', '**Renting**: *Manofa trano aho*, *Ohatrinona ny hofan-trano?*'],
    ex: [['Misy efitra roa ny tranoko.', 'My house has two rooms.'], ['Misy latabatra lehibe ao an-dakozia.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: ___ latabatra', a: ['misy', 'Misy'] }, { p: 'room: ___', a: ['efitra'] }, { p: 'chair: ___', a: ['seza'] }] },
  { cat: 'clothes', title: 'Akanjo: clothes', can: ['Name everyday and Malagasy clothes', 'Say manao palitao aho', 'Name the lamba'],
    words: [['akanjo', 'clothes; garment'], ['pataloha', 'trousers'], ['kiraro', 'shoes'], ['palitao', 'coat; jacket'], ['satroka', 'hat'], ['lamba', 'lamba (traditional shawl)'], ['habe', 'size']],
    sum: 'manao (wear: “do”): manao palitao aho (I’m wearing a coat); mitafy (to get dressed); manala (take off): esory ny kiraronao; manandrana (try on).',
    body: ['**Wearing** uses *manao*: *Manao palitao aho*, *Manao satroka izy*.', '**The lamba** is a traditional shawl worn over the shoulders, especially for ceremonies.', '**In the shop**: *Afaka manandrana ve aho?* *Inona ny habe?*'],
    ex: [['Manao palitao aho androany satria mangatsiaka.', 'I’m wearing a coat today because it’s cold.'], ['Afaka manandrana ity pataloha ity ve aho?', 'Can I try on these trousers?']],
    drills: [{ p: 'coat: ___', a: ['palitao'] }, { p: 'shoes: ___', a: ['kiraro'] }, { p: 'traditional shawl: ___', a: ['lamba'] }] });

const am = topics('am', 19,
  { cat: 'home', title: 'ቤቴ: home', can: ['Name rooms and furniture', 'Say … አለ', 'Talk about ኪራይ'],
    words: [['ክፍል', 'room', 'kifil'], ['ኩሽና', 'kitchen', 'kushina'], ['መኝታ ቤት', 'bedroom', 'megnita bet'], ['መታጠቢያ ቤት', 'bathroom', 'metatebiya bet'], ['አልጋ', 'bed', 'alga'], ['ወንበር', 'chair', 'wenber'], ['መስኮት', 'window', 'meskot'], ['ኪራይ', 'rent', 'kiray']],
    sum: 'አለ = there is (ኩሽና ውስጥ ትልቅ ጠረጴዛ አለ); ቤቴ ሁለት ክፍሎች አሉት (my house has two rooms); ቤት ተከራይቻለሁ (I have rented a house).',
    body: ['**There is / are**: *ኩሽና ውስጥ ትልቅ ጠረጴዛ አለ*, *ሁለት ክፍሎች አሉ*.', '**Having**: *ቤቴ ሁለት ክፍሎች አሉት*.', '**Renting**: *ቤት ተከራይቻለሁ*, *ኪራዩ ስንት ነው?*'],
    ex: [['ቤቴ ሁለት ክፍሎች አሉት።', 'bete hulet kifiloch alut. — My house has two rooms.'], ['ኩሽና ውስጥ ትልቅ ጠረጴዛ አለ።', 'kushina wist tilik terepeza alle. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['አለ', 'alle', 'ale'] }, { p: 'room: ___', a: ['ክፍል', 'kifil'] }, { p: 'rent: ___', a: ['ኪራይ', 'kiray'] }] },
  { cat: 'clothes', title: 'ልብስ: clothes', can: ['Name everyday and Ethiopian clothes', 'Say ጃኬት ለብሻለሁ', 'Say ጫማህን አውልቅ'],
    words: [['ልብስ', 'clothes', 'libs'], ['ሸሚዝ', 'shirt', 'shemiz'], ['ሱሪ', 'trousers', 'suri'], ['ቀሚስ', 'dress; skirt', 'qemis'], ['ጫማ', 'shoes', 'chama'], ['ኮፍያ', 'hat', 'kofya'], ['ነጠላ', 'netela (white cotton shawl)', 'netela']],
    sum: 'መልበስ (put on; wear): ጃኬት ለብሻለሁ (I’ve put on a jacket); ማውለቅ (take off): ጫማህን አውልቅ; the netela is the traditional white cotton shawl.',
    body: ['**Wearing**: *ጃኬት ለብሻለሁ*, *ነጠላ ለብሳለች* (she’s wearing a netela).', '**Taking off**: *ጫማህን አውልቅ* (to a man).', '**In the shop**: *ልሞክረው?* (may I try it?)'],
    ex: [['ዛሬ ብርድ ስለሆነ ጃኬት ለብሻለሁ።', 'zare bird silehone jaket lebshalehu. — Today I’ve put on a jacket because it’s cold.'], ['ጫማህን አውልቅ።', 'chamahin awlik. — Take off your shoes.']],
    drills: [{ p: 'clothes: ___', a: ['ልብስ', 'libs'] }, { p: 'shoes: ___', a: ['ጫማ', 'chama'] }, { p: 'I’ve put on a jacket: ጃኬት ___', a: ['ለብሻለሁ', 'lebshalehu'] }] });

const km = topics('km', 19,
  { cat: 'home', title: 'ផ្ទះខ្ញុំ: home', can: ['Name rooms and furniture', 'Use មាន for “there is”', 'Say ជួលផ្ទះ'],
    words: [['បន្ទប់', 'room', 'bantob'], ['ផ្ទះបាយ', 'kitchen', 'phteah bay'], ['បន្ទប់គេង', 'bedroom', 'bantob keng'], ['បន្ទប់ទឹក', 'bathroom', 'bantob tuek'], ['គ្រែ', 'bed', 'kre'], ['កៅអី', 'chair', 'kav ei'], ['ថ្លៃឈ្នួល', 'rent', 'thlai chhnuol']],
    sum: 'មាន = there is / to have (ក្នុងផ្ទះបាយមានតុធំមួយ); ផ្ទះខ្ញុំមានបន្ទប់ពីរ (my house has two rooms); ជួលផ្ទះ (to rent a house).',
    body: ['**There is / to have**: *ក្នុងផ្ទះបាយមានតុធំមួយ*, *ផ្ទះខ្ញុំមានបន្ទប់ពីរ*.', '**Rooms** are *បន្ទប់* + purpose: *បន្ទប់គេង* (sleep), *បន្ទប់ទឹក* (water).', '**Renting**: *ខ្ញុំជួលផ្ទះ*, *ថ្លៃឈ្នួលប៉ុន្មាន?*'],
    ex: [['ផ្ទះខ្ញុំមានបន្ទប់ពីរ។', 'phteah khnhom mean bantob pir. — My house has two rooms.'], ['ក្នុងផ្ទះបាយមានតុធំមួយ។', 'knong phteah bay mean tok thom muoy. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['មាន', 'mean', 'mien'] }, { p: 'room: ___', a: ['បន្ទប់', 'bantob', 'bantup'] }, { p: 'bed: ___', a: ['គ្រែ', 'kre'] }] },
  { cat: 'clothes', title: 'សម្លៀកបំពាក់: clothes', can: ['Name everyday and Khmer clothes', 'Choose ពាក់ or ស្លៀក', 'Name the sampot and krama'],
    words: [['សម្លៀកបំពាក់', 'clothes', 'samliek bampeak'], ['អាវ', 'shirt; top', 'av'], ['ខោ', 'trousers', 'khao'], ['សំពត់', 'sampot (wrap skirt)', 'sampot'], ['ស្បែកជើង', 'shoes', 'sbaek cheung'], ['មួក', 'hat', 'muok'], ['ក្រមា', 'krama (checked scarf)', 'krama']],
    sum: 'ពាក់ (wear on the upper body and head: ពាក់អាវ, ពាក់មួក) but ស្លៀក (wear on the lower body: ស្លៀកខោ, ស្លៀកសំពត់); ដោះ (take off): ដោះស្បែកជើង; សាក (try): អាចសាកបានទេ?',
    body: ['**Two “wear” verbs**: *ពាក់* for tops and hats, *ស្លៀក* for trousers and the *សំពត់*.', '**The krama** (*ក្រមា*) is a checked cotton scarf used as a headcloth, towel or sling.', '**Taking off / trying**: *សូមដោះស្បែកជើង*; *អាចសាកបានទេ?*'],
    ex: [['គាត់ស្លៀកសំពត់ ហើយពាក់អាវស។', 'koat sliek sampot haeuy peak av sa. — She is wearing a sampot and a white top.'], ['សូមដោះស្បែកជើង។', 'som doh sbaek cheung. — Please take off your shoes.']],
    drills: [{ p: 'wear a top: ___អាវ', a: ['ពាក់', 'peak'] }, { p: 'wear trousers: ___ខោ', a: ['ស្លៀក', 'sliek', 'sleak'] }, { p: 'Take off your shoes: ___ស្បែកជើង', a: ['ដោះ', 'doh'] }] });

const lo = topics('lo', 19,
  { cat: 'home', title: 'ເຮືອນຂ້ອຍ: home', can: ['Name rooms and furniture', 'Use ມີ for “there is”', 'Say ເຊົ່າເຮືອນ'],
    words: [['ຫ້ອງ', 'room', 'hong'], ['ເຮືອນຄົວ', 'kitchen', 'huean khua'], ['ຫ້ອງນອນ', 'bedroom', 'hong non'], ['ຫ້ອງນ້ຳ', 'bathroom', 'hong nam'], ['ຕຽງ', 'bed', 'tiang'], ['ປ່ອງຢ້ຽມ', 'window', 'pong yiam'], ['ຄ່າເຊົ່າ', 'rent', 'kha sao']],
    sum: 'ມີ = there is / to have (ຢູ່ເຮືອນຄົວມີໂຕະໃຫຍ່); ເຮືອນຂ້ອຍມີສອງຫ້ອງນອນ (my house has two bedrooms); ເຊົ່າເຮືອນ (to rent a house).',
    body: ['**There is / to have**: *ຢູ່ເຮືອນຄົວມີໂຕະໃຫຍ່*, *ເຮືອນຂ້ອຍມີສອງຫ້ອງນອນ*.', '**Rooms** are *ຫ້ອງ* + purpose: *ຫ້ອງນອນ*, *ຫ້ອງນ້ຳ*.', '**Renting**: *ຂ້ອຍເຊົ່າເຮືອນ*, *ຄ່າເຊົ່າເທົ່າໃດ?*'],
    ex: [['ເຮືອນຂ້ອຍມີສອງຫ້ອງນອນ.', 'huean khoi mi song hong non. — My house has two bedrooms.'], ['ຢູ່ເຮືອນຄົວມີໂຕະໃຫຍ່.', 'yu huean khua mi to nyai. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___', a: ['ມີ', 'mi', 'mee'] }, { p: 'bedroom: ຫ້ອງ___', a: ['ນອນ', 'non'] }, { p: 'rent: ຄ່າ___', a: ['ເຊົ່າ', 'sao'] }] },
  { cat: 'clothes', title: 'ເສື້ອຜ້າ: clothes', can: ['Name everyday and Lao clothes', 'Say ໃສ່ … and ນຸ່ງສິ້ນ', 'Say ຖອດເກີບ'],
    words: [['ເສື້ອຜ້າ', 'clothes', 'suea pha'], ['ເສື້ອ', 'shirt; top', 'suea'], ['ໂສ້ງ', 'trousers', 'song'], ['ສິ້ນ', 'sin (Lao wrap skirt)', 'sin'], ['ເກີບ', 'shoes', 'koep'], ['ໝວກ', 'hat', 'muak'], ['ຂະໜາດ', 'size', 'khanat']],
    sum: 'ໃສ່ (wear; put on): ໃສ່ເສື້ອ, ໃສ່ເກີບ; the sin is “wrapped on”: ນຸ່ງສິ້ນ; ຖອດ (take off): ຖອດເກີບ; ລອງ (try).',
    body: ['**Wearing**: *ໃສ່*: *ໃສ່ເສື້ອ, ໃສ່ໝວກ*.', '**The sin** (*ສິ້ນ*), a woven wrap skirt, is wrapped on: *ນຸ່ງສິ້ນ*, and worn to the temple.', '**Taking off**: *ກະລຸນາຖອດເກີບ* (please take off your shoes).'],
    ex: [['ນາງນຸ່ງສິ້ນໄປວັດ.', 'nang nung sin pai vat. — She wears a sin to the temple.'], ['ກະລຸນາຖອດເກີບ.', 'kaluna thot koep. — Please take off your shoes.']],
    drills: [{ p: 'to wear: ___', a: ['ໃສ່', 'sai'] }, { p: 'Take off your shoes: ___ເກີບ', a: ['ຖອດ', 'thot'] }, { p: 'size: ___', a: ['ຂະໜາດ', 'khanat', 'khanad'] }] });

const my = topics('my', 19,
  { cat: 'home', title: 'အိမ်: home', can: ['Name rooms and furniture', 'Say … ရှိတယ်', 'Say အိမ်ငှားနေတယ်'],
    words: [['အခန်း', 'room', 'a-hkan'], ['မီးဖိုချောင်', 'kitchen', 'mi hpo chaung'], ['အိပ်ခန်း', 'bedroom', 'eik hkan'], ['ရေချိုးခန်း', 'bathroom', 'ye cho hkan'], ['ကုတင်', 'bed', 'ga din'], ['ကုလားထိုင်', 'chair', 'ka la htaing'], ['အိမ်လခ', 'rent', 'ein la hka']],
    sum: 'ရှိတယ် = there is / to have (မီးဖိုချောင်မှာ စားပွဲကြီး ရှိတယ်); အိမ်မှာ အခန်းနှစ်ခန်း ရှိတယ် (the house has two rooms); အိမ်ငှားနေတယ် (I rent a house).',
    body: ['**There is**: place + *မှာ* + thing + *ရှိတယ်*: *မီးဖိုချောင်မှာ စားပွဲကြီး ရှိတယ်*.', '**Rooms** end in *-ခန်း*: *အိပ်ခန်း* (sleep), *ရေချိုးခန်း* (bathe).', '**Renting**: *အိမ်ငှားနေတယ်*, *အိမ်လခ ဘယ်လောက်လဲ*'],
    ex: [['ကျွန်တော့်အိမ်မှာ အခန်းနှစ်ခန်း ရှိတယ်။', 'kya naw ein hma a-hkan hna hkan shi de. — My house has two rooms.'], ['မီးဖိုချောင်မှာ စားပွဲကြီး ရှိတယ်။', 'mi hpo chaung hma sa bwe gyi shi de. — There is a big table in the kitchen.']],
    drills: [{ p: 'there is: ___တယ်', a: ['ရှိ', 'shi'] }, { p: 'room: ___', a: ['အခန်း', 'a-hkan', 'akhan'] }, { p: 'rent: ___', a: ['အိမ်လခ', 'ein la hka', 'einlakha'] }] },
  { cat: 'clothes', title: 'အဝတ်အစား: clothes', can: ['Name everyday and Myanmar clothes', 'Choose ဝတ်, ဆောင်း or စီး', 'Say ဖိနပ် ချွတ်ပါ'],
    words: [['အဝတ်အစား', 'clothes', 'a-wut a-sa'], ['အင်္ကျီ', 'shirt; top', 'in-gyi'], ['လုံချည်', 'longyi (sarong)', 'loun gyi'], ['ဖိနပ်', 'shoes; sandals', 'hpa nat'], ['ဦးထုပ်', 'hat', 'ou htouk'], ['ဆိုဒ်', 'size', 'hsaik']],
    sum: 'ဝတ် (wear clothes: အင်္ကျီဝတ်, လုံချည်ဝတ်), ဆောင်း (wear a hat: ဦးထုပ်ဆောင်း), စီး (wear shoes: “ride” — ဖိနပ်စီး); ချွတ် (take off): ဖိနပ်ချွတ်ပါ.',
    body: ['**Three “wear” verbs**: *ဝတ်* for clothes, *ဆောင်း* for hats, *စီး* for shoes and sandals.', '**The longyi** (*လုံချည်*) is the everyday sarong worn by men and women.', '**Taking off**: shoes come off in homes and pagodas: *ဖိနပ် ချွတ်ပါ*.'],
    ex: [['သူ လုံချည် ဝတ်ထားတယ်။', 'thu loun gyi wut hta de. — He is wearing a longyi.'], ['ဘုရားထဲမှာ ဖိနပ် ချွတ်ပါ။', 'hpaya hte hma hpa nat chut ba. — Take off your shoes inside the pagoda.']],
    drills: [{ p: 'to wear (clothes): ___', a: ['ဝတ်', 'wut'] }, { p: 'Take off your shoes: ဖိနပ် ___ပါ', a: ['ချွတ်', 'chut'] }, { p: 'longyi: ___', a: ['လုံချည်', 'loun gyi', 'longyi'] }] });

const tpi = topics('tpi', 19,
  { cat: 'home', title: 'Haus bilong mi: home', can: ['Name rooms and furniture', 'Use i gat for “there is”', 'Say haus bilong mi i gat …'],
    words: [['rum', 'room'], ['kuk haus', 'kitchen'], ['rum slip', 'bedroom'], ['bet', 'bed'], ['sia', 'chair'], ['windo', 'window']],
    sum: 'i gat = there is / has (i gat bikpela tebol long kuk haus); haus bilong mi i gat tupela rum (my house has two rooms).',
    body: ['**There is**: *I gat bikpela tebol long kuk haus*.', '**Having**: *Haus bilong mi i gat tupela rum*.', '**Rooms**: *kuk haus* (kitchen: “cook house”), *rum slip* (bedroom: “sleep room”).'],
    ex: [['Haus bilong mi i gat tupela rum.', 'My house has two rooms.'], ['I gat bikpela tebol long kuk haus.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a table: I ___ tebol', a: ['gat'] }, { p: 'kitchen: kuk ___', a: ['haus'] }, { p: 'bedroom: rum ___', a: ['slip'] }] },
  { cat: 'clothes', title: 'Klos: clothes', can: ['Name everyday and PNG clothes', 'Say mi putim …', 'Say rausim su'],
    words: [['klos', 'clothes'], ['siot', 'shirt'], ['trausis', 'trousers'], ['laplap', 'laplap (wrap cloth)'], ['su', 'shoes'], ['meri blaus', 'meri blouse (loose blouse)']],
    sum: 'putim (put on; wear): mi putim siot; rausim (take off): rausim su bilong yu; traim (try).',
    body: ['**Wearing**: *Mi putim siot*, *Em i putim laplap*.', '**Taking off**: *Rausim su bilong yu*.', '**PNG dress**: the *meri blaus* (loose blouse) and the *laplap* (wrap cloth) are everyday wear.'],
    ex: [['Ol meri i save putim meri blaus.', 'The women wear the meri blouse.'], ['Rausim su bilong yu.', 'Take off your shoes.']],
    drills: [{ p: 'I put on a shirt: Mi ___ siot', a: ['putim'] }, { p: 'Take off your shoes: ___ su bilong yu', a: ['rausim', 'Rausim'] }, { p: 'clothes: ___', a: ['klos'] }] });

const ceb = topics('ceb', 19,
  { cat: 'home', title: 'Sa balay: home', can: ['Name rooms and furniture', 'Use naay for “there is”', 'Say nag-abang ko'],
    words: [['kuwarto', 'room; bedroom'], ['kusina', 'kitchen'], ['banyo', 'bathroom'], ['sala', 'living room'], ['katre', 'bed'], ['lingkoranan', 'chair'], ['bintana', 'window'], ['abang', 'rent']],
    sum: 'naay = there is / are (naay dakong lamesa sa kusina); nag-abang ko (I rent); abang = rent.',
    body: ['**There is / are**: *Naay dakong lamesa sa kusina*, *Naay duha ka kuwarto*.', '**Rooms**: *kusina, sala, banyo, kuwarto*.', '**Renting**: *Nag-abang ko ug apartment*, *Pila ang abang?*'],
    ex: [['Nag-abang ko ug apartment nga duha ang kuwarto.', 'I rent a flat with two rooms.'], ['Naay dakong lamesa sa kusina.', 'There is a big table in the kitchen.']],
    drills: [{ p: 'There is a big table: ___ dakong lamesa', a: ['naay', 'Naay'] }, { p: 'rent: ___', a: ['abang'] }, { p: 'chair: ___', a: ['lingkoranan'] }] },
  { cat: 'clothes', title: 'Sinina: clothes', can: ['Name everyday clothes', 'Say nagsul-ob ko ug …', 'Say huboa imong sapatos'],
    words: [['sinina', 'clothes; shirt'], ['karsones', 'trousers'], ['sayal', 'skirt'], ['sapatos', 'shoes'], ['dyaket', 'jacket'], ['kalo', 'hat'], ['gidak-on', 'size']],
    sum: 'magsul-ob (wear; put on): nagsul-ob ko ug dyaket (I put on a jacket); huboa (take off): huboa imong sapatos; sukda (try on): Pwede nako sukdon?',
    body: ['**Wearing**: *Nagsul-ob ko ug dyaket*, *Nagsul-ob siya ug sayal*.', '**Taking off**: *Huboa imong sapatos*.', '**In the shop**: *Pwede nako sukdon?* *Unsa imong gidak-on?*'],
    ex: [['Nagsul-ob ko ug dyaket kay bugnaw.', 'I put on a jacket because it’s cold.'], ['Huboa imong sapatos.', 'Take off your shoes.']],
    drills: [{ p: 'clothes: ___', a: ['sinina'] }, { p: 'Take off your shoes: ___ imong sapatos', a: ['huboa', 'Huboa'] }, { p: 'hat: ___', a: ['kalo'] }] });

const jv = topics('jv', 20,
  { cat: 'clothes', title: 'Sandhangan: clothes', can: ['Name everyday and Javanese clothes', 'Say aku nganggo …', 'Name the blangkon and jarik'],
    words: [['sandhangan', 'clothes'], ['klambi', 'shirt; top'], ['clana', 'trousers'], ['jarik', 'jarik (batik wrap cloth)'], ['blangkon', 'blangkon (Javanese headcloth)'], ['ukuran', 'size']],
    sum: 'nganggo (wear; use — ngoko), ngagem (krama): aku nganggo klambi batik; nyopot (take off): copoten sepatumu; njajal (try): Oleh tak jajal?',
    body: ['**Wearing**: *Aku nganggo klambi batik* (ngoko); *Bapak ngagem blangkon* (krama, respectful).', '**Traditional dress**: men wear the *blangkon* (headcloth) with a *jarik* (batik wrap).', '**Trying / taking off**: *Oleh tak jajal?* (may I try?), *Copoten sepatumu* (take off your shoes).'],
    ex: [['Bapak nganggo blangkon lan jarik.', 'Father is wearing a blangkon and a batik wrap.'], ['Oleh tak jajal?', 'May I try it on?']],
    drills: [{ p: 'I’m wearing a shirt: aku ___ klambi', a: ['nganggo'] }, { p: 'May I try?: Oleh tak ___?', a: ['jajal'] }, { p: 'Javanese headcloth: ___', a: ['blangkon'] }] });

const su = topics('su', 20,
  { cat: 'clothes', title: 'Pakéan: clothes', can: ['Name everyday and Sundanese clothes', 'Say abdi maké …', 'Say laan sapatu'],
    words: [['pakéan', 'clothes'], ['kaos', 'T-shirt'], ['calana', 'trousers'], ['sapatu', 'shoes'], ['iket', 'iket (Sundanese headcloth)'], ['kabaya', 'kebaya (blouse)'], ['ukuran', 'size']],
    sum: 'maké (wear; put on): abdi maké jaket; laan (take off): laan sapatu anjeun; nyobian (try, polite): Tiasa dicobian?',
    body: ['**Wearing**: *Abdi maké jaket*, *Manéhna maké kabaya*.', '**Traditional dress**: men may wear an *iket* (headcloth), women a *kabaya*.', '**Trying / taking off**: *Tiasa dicobian?* (can it be tried on?), *Laan sapatu* (take off your shoes).'],
    ex: [['Abdi maké jaket margi tiis.', 'I’m wearing a jacket because it’s cold.'], ['Tiasa dicobian?', 'Can it be tried on?']],
    drills: [{ p: 'I’m wearing a jacket: abdi ___ jaket', a: ['maké', 'make'] }, { p: 'size: ___', a: ['ukuran'] }, { p: 'trousers: ___', a: ['calana'] }] });

export const EXT_TOPICS_12 = { zu, xh, yo, ha, ig, so, ny, sn, mg, am, km, lo, my, tpi, ceb, jv, su };
