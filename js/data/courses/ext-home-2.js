// “Home” units for fifteen more courses: flats and rooms, furniture, “there is”, renting customs.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function home(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Describe where you live: the rooms, the furniture and the rent.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'home', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-home`, u: n, level: 'A2', title: 'Describing your home: there is, rooms, renting', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const sv = home('sv', 23, { title: 'Hemma: home', can: ['Name rooms and furniture', 'Say jag bor i en tvåa', 'Use det finns for “there is / are”'],
  words: [['lägenhet', 'flat; apartment'], ['rum', 'room'], ['kök', 'kitchen'], ['badrum', 'bathroom'], ['sovrum', 'bedroom'], ['vardagsrum', 'living room'], ['säng', 'bed'], ['fönster', 'window'], ['hyra', 'rent'], ['tvåa', 'two-room flat']],
  sum: 'det finns = there is / are (det finns ett litet kök); flats are named by rooms: etta, tvåa, trea (one-, two-, three-room); jag hyr (I rent).',
  body: ['**There is / are**: *Det finns ett litet kök*, *Det finns två sovrum*.', '**Flat sizes**: *en etta, en tvåa, en trea* — *Jag bor i en tvåa* (I live in a two-room flat).', '**Renting**: *Jag hyr en lägenhet*, *Hur mycket är hyran?*'],
  ex: [['Jag bor i en tvåa i centrum.', 'I live in a two-room flat in the centre.'], ['Det finns ett stort bord i köket.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'There is a kitchen: Det ___ ett kök', a: ['finns'] }, { p: 'two-room flat: en ___', a: ['tvåa', 'tvaa'] }, { p: 'rent: ___', a: ['hyra', 'hyran'] }] });

const pl = home('pl', 27, { title: 'W domu: home', can: ['Name rooms and furniture', 'Say mieszkam w dwupokojowym mieszkaniu', 'Use jest / są for “there is / are”'],
  words: [['mieszkanie', 'flat; apartment'], ['pokój', 'room'], ['kuchnia', 'kitchen'], ['łazienka', 'bathroom'], ['sypialnia', 'bedroom'], ['salon', 'living room'], ['łóżko', 'bed'], ['krzesło', 'chair'], ['okno', 'window'], ['czynsz', 'rent; service charge']],
  sum: 'jest / są = there is / are (w mieszkaniu jest mała kuchnia); mieszkam w + locative (w mieszkaniu); dwupokojowe mieszkanie (two-room flat); wynajmuję (I rent).',
  body: ['**There is / are**: *W mieszkaniu jest mała kuchnia*, *W pokoju są dwa łóżka*.', '**Your home**: *Mieszkam w mieszkaniu / w domu*; *dwupokojowe mieszkanie* (a two-room flat).', '**Renting**: *Wynajmuję mieszkanie*, *Ile wynosi czynsz?*'],
  ex: [['Mieszkam w dwupokojowym mieszkaniu.', 'I live in a two-room flat.'], ['W kuchni jest duży stół.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['mieszkanie'] }, { p: 'bathroom: ___', a: ['łazienka', 'lazienka'] }, { p: 'I rent a flat: ___ mieszkanie', a: ['wynajmuję', 'wynajmuje', 'Wynajmuję'] }] });

const uk = home('uk', 23, { title: 'Удома: home', can: ['Name rooms and furniture', 'Say я живу у двокімнатній квартирі', 'Use є for “there is / are”'],
  words: [['квартира', 'flat; apartment', 'kvartyra'], ['кімната', 'room', 'kimnata'], ['кухня', 'kitchen', 'kukhnia'], ['ванна кімната', 'bathroom', 'vanna kimnata'], ['спальня', 'bedroom', 'spalnia'], ['вітальня', 'living room', 'vitalnia'], ['ліжко', 'bed', 'lizhko'], ['стілець', 'chair', 'stilets'], ['вікно', 'window', 'vikno'], ['оренда', 'rent; renting', 'orenda']],
  sum: 'є = there is / are (у квартирі є маленька кухня); я живу у двокімнатній квартирі (two-room flat); винаймати квартиру (to rent a flat).',
  body: ['**There is / are**: *У квартирі є маленька кухня*, *У кімнаті є два ліжка*.', '**Your home**: *Я живу у квартирі / у будинку*; *двокімнатна квартира* (a two-room flat).', '**Renting**: *Я винаймаю квартиру*, *Скільки коштує оренда?*'],
  ex: [['Я живу у двокімнатній квартирі.', 'Ya zhyvu u dvokimnatnii kvartyri. — I live in a two-room flat.'], ['На кухні є великий стіл.', 'Na kukhni ye velykyi stil. — In the kitchen there is a big table.']],
  drills: [{ p: 'flat: ___', a: ['квартира', 'kvartyra'] }, { p: 'there is: ___', a: ['є', 'ye'] }, { p: 'bed: ___', a: ['ліжко', 'lizhko'] }] });

const el = home('el', 23, { title: 'Στο σπίτι: home', can: ['Name rooms and furniture', 'Say μένω σε ένα διαμέρισμα', 'Use υπάρχει / έχει for “there is”'],
  words: [['διαμέρισμα', 'flat; apartment', 'diamérisma'], ['δωμάτιο', 'room', 'domátio'], ['κουζίνα', 'kitchen', 'kouzína'], ['μπάνιο', 'bathroom', 'bánio'], ['υπνοδωμάτιο', 'bedroom', 'ipnodomátio'], ['σαλόνι', 'living room', 'salóni'], ['κρεβάτι', 'bed', 'kreváti'], ['καρέκλα', 'chair', 'karékla'], ['παράθυρο', 'window', 'paráthiro'], ['ενοίκιο', 'rent', 'eníkio']],
  sum: 'υπάρχει / υπάρχουν = there is / are (στην κουζίνα υπάρχει ένα τραπέζι); or έχει (“it has”): το διαμέρισμα έχει δύο υπνοδωμάτια; μένω σε διαμέρισμα; νοικιάζω (I rent).',
  body: ['**There is / are**: *Στην κουζίνα υπάρχει ένα τραπέζι*, *Υπάρχουν δύο δωμάτια*; often *έχει*: *Το διαμέρισμα έχει μεγάλο σαλόνι*.', '**Your home**: *Μένω σε ένα διαμέρισμα / σε ένα σπίτι*.', '**Renting**: *Νοικιάζω ένα διαμέρισμα*, *Πόσο είναι το ενοίκιο;*'],
  ex: [['Μένω σε ένα διαμέρισμα με δύο υπνοδωμάτια.', 'Méno se éna diamérisma me dío ipnodomátia. — I live in a flat with two bedrooms.'], ['Στην κουζίνα υπάρχει ένα μεγάλο τραπέζι.', 'Stin kouzína ipárchi éna megálo trapézi. — In the kitchen there is a big table.']],
  drills: [{ p: 'There is a table: ___ ένα τραπέζι', a: ['υπάρχει', 'ipárchi', 'iparchi'] }, { p: 'flat: ___', a: ['διαμέρισμα', 'diamérisma', 'diamerisma'] }, { p: 'rent: ___', a: ['ενοίκιο', 'eníkio', 'enikio'] }] });

const tr = home('tr', 23, { title: 'Evde: home', can: ['Name rooms and furniture', 'Say 2+1 bir dairede oturuyorum', 'Use var for “there is / are”'],
  words: [['daire', 'flat; apartment'], ['oda', 'room'], ['mutfak', 'kitchen'], ['banyo', 'bathroom'], ['yatak odası', 'bedroom'], ['oturma odası', 'living room'], ['yatak', 'bed'], ['sandalye', 'chair'], ['pencere', 'window'], ['kira', 'rent']],
  sum: 'var = there is / are (mutfakta bir masa var); flats are labelled bedrooms + living room: 2+1 (iki artı bir); kirada oturmak (to rent).',
  body: ['**There is / are**: place + *-da / -de* + *var*: *Mutfakta büyük bir masa var*, *Evde iki yatak odası var*.', '**Flat sizes**: *2+1* (“iki artı bir”: two bedrooms + a living room), *3+1*.', '**Renting**: *Kirada oturuyorum*, *Kira ne kadar?*'],
  ex: [['2+1 bir dairede oturuyorum.', 'I live in a 2+1 flat (two bedrooms and a living room).'], ['Mutfakta büyük bir masa var.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'There is a table: Mutfakta bir masa ___', a: ['var'] }, { p: 'kitchen: ___', a: ['mutfak'] }, { p: 'I rent: ___ oturuyorum', a: ['kirada'] }] });

const ko = home('ko', 26, { title: '우리 집: home', can: ['Name rooms and furniture', 'Say 방이 두 개 있어요', 'Explain 월세 and 전세'],
  words: [['아파트', 'flat; apartment block', 'apateu'], ['방', 'room', 'bang'], ['부엌', 'kitchen', 'bueok'], ['화장실', 'bathroom; toilet', 'hwajangsil'], ['침실', 'bedroom', 'chimsil'], ['거실', 'living room', 'geosil'], ['침대', 'bed', 'chimdae'], ['창문', 'window', 'changmun'], ['월세', 'monthly rent', 'wolse'], ['전세', 'lump-sum deposit lease', 'jeonse']],
  sum: 'place + 에 + noun + 이/가 있어요 = there is (거실에 소파가 있어요); 방이 두 개 있어요 (there are two rooms); 월세 = monthly rent; 전세 = a large deposit paid instead of monthly rent and returned at the end.',
  body: ['**There is / are**: *부엌에 식탁이 있어요*, *방이 두 개 있어요*.', '**Your home**: *방 두 개짜리 아파트에 살아요* (I live in a two-room flat).', '**Renting in Korea**: *월세* (monthly rent) or *전세* (a big deposit instead of rent, returned when you leave).'],
  ex: [['저는 방 두 개짜리 아파트에 살아요.', 'jeoneun bang du gaejjari apateue sarayo — I live in a two-room flat.'], ['거실에 큰 소파가 있어요.', 'geosire keun sopaga isseoyo — There is a big sofa in the living room.']],
  drills: [{ p: 'room: ___', a: ['방', 'bang'] }, { p: 'There is a sofa: 소파가 ___', a: ['있어요', 'isseoyo'] }, { p: 'monthly rent: ___', a: ['월세', 'wolse'] }] });

const zh = home('zh', 30, { title: '我的家: home', can: ['Name rooms and furniture', 'Say 两室一厅', 'Use place + 有 for “there is”'],
  words: [['公寓', 'flat; apartment', 'gōngyù'], ['房间', 'room', 'fángjiān'], ['厨房', 'kitchen', 'chúfáng'], ['卫生间', 'bathroom', 'wèishēngjiān'], ['卧室', 'bedroom', 'wòshì'], ['客厅', 'living room', 'kètīng'], ['床', 'bed', 'chuáng'], ['椅子', 'chair', 'yǐzi'], ['窗户', 'window', 'chuānghu'], ['房租', 'rent', 'fángzū']],
  sum: 'place + 有 = there is (厨房里有一张桌子); flats are described as bedrooms + living rooms: 两室一厅 (two bedrooms, one living room); 租房子 = rent a place; 房租 = the rent.',
  body: ['**There is / are**: place + *有*: *厨房里有一张大桌子*, *卧室里有一张床*.', '**Flat sizes**: *一室一厅, 两室一厅, 三室两厅* (bedrooms + living rooms).', '**Renting**: *我租了一套公寓*, *房租多少钱？*'],
  ex: [['我住在一套两室一厅的公寓里。', 'Wǒ zhù zài yí tào liǎng shì yì tīng de gōngyù lǐ. — I live in a flat with two bedrooms and a living room.'], ['厨房里有一张大桌子。', 'Chúfáng lǐ yǒu yì zhāng dà zhuōzi. — There is a big table in the kitchen.']],
  drills: [{ p: 'There is a table: 厨房里___一张桌子', a: ['有', 'yǒu', 'you'] }, { p: 'rent: ___', a: ['房租', 'fángzū', 'fangzu'] }, { p: 'bed: ___', a: ['床', 'chuáng', 'chuang'] }] });

const vi = home('vi', 21, { title: 'Nhà tôi: home', can: ['Name rooms and furniture', 'Say căn hộ có hai phòng ngủ', 'Use có for “there is / are”'],
  words: [['căn hộ', 'flat; apartment'], ['phòng', 'room'], ['bếp', 'kitchen'], ['phòng tắm', 'bathroom'], ['phòng ngủ', 'bedroom'], ['phòng khách', 'living room'], ['giường', 'bed'], ['ghế', 'chair'], ['cửa sổ', 'window'], ['tiền thuê nhà', 'rent']],
  sum: 'có = there is / are (trong bếp có một cái bàn); căn hộ có hai phòng ngủ (the flat has two bedrooms); thuê nhà (to rent a place).',
  body: ['**There is / are**: *Trong bếp có một cái bàn lớn*, *Căn hộ có hai phòng ngủ*.', '**Rooms** are *phòng* + purpose: *phòng ngủ* (sleep), *phòng khách* (guests), *phòng tắm* (bathe).', '**Renting**: *Tôi thuê nhà*, *Tiền thuê nhà bao nhiêu?*'],
  ex: [['Tôi sống ở một căn hộ có hai phòng ngủ.', 'I live in a flat with two bedrooms.'], ['Trong bếp có một cái bàn lớn.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'There is a table: Trong bếp ___ một cái bàn', a: ['có', 'co'] }, { p: 'bedroom: phòng ___', a: ['ngủ', 'ngu'] }, { p: 'rent a place: ___ nhà', a: ['thuê', 'thue'] }] });

const th = home('th', 21, { title: 'ที่บ้าน: home', can: ['Name rooms and furniture', 'Say คอนโดมีสองห้องนอน', 'Use มี for “there is / are”'],
  words: [['คอนโด', 'condo; flat', 'khon-doo'], ['ห้อง', 'room', 'hông'], ['ห้องครัว', 'kitchen', 'hông khrua'], ['ห้องน้ำ', 'bathroom', 'hông náam'], ['ห้องนอน', 'bedroom', 'hông non'], ['ห้องนั่งเล่น', 'living room', 'hông nâng lên'], ['เตียง', 'bed', 'tiang'], ['เก้าอี้', 'chair', 'gâo-îi'], ['หน้าต่าง', 'window', 'nâa-tàang'], ['ค่าเช่า', 'rent', 'khâa châo']],
  sum: 'มี = there is / are (ในห้องครัวมีโต๊ะ); rooms are ห้อง + purpose (ห้องนอน, ห้องน้ำ); เช่า = to rent; ค่าเช่า = the rent.',
  body: ['**There is / are**: *มี*: *ในห้องครัวมีโต๊ะใหญ่*, *คอนโดมีสองห้องนอน*.', '**Rooms** are *ห้อง* + purpose: *ห้องนอน* (sleep), *ห้องน้ำ* (water), *ห้องครัว* (kitchen).', '**Renting**: *ฉันเช่าคอนโด*, *ค่าเช่าเดือนละเท่าไร* (how much is the rent a month?).'],
  ex: [['ฉันอยู่คอนโดที่มีสองห้องนอน', 'chǎn yùu khon-doo thîi mii sǒng hông non — I live in a condo with two bedrooms.'], ['ในห้องครัวมีโต๊ะใหญ่', 'nai hông khrua mii tó yài — In the kitchen there is a big table.']],
  drills: [{ p: 'there is: ___', a: ['มี', 'mii', 'mee'] }, { p: 'bedroom: ห้อง___', a: ['นอน', 'non', 'norn'] }, { p: 'rent: ค่า___', a: ['เช่า', 'châo', 'chao'] }] });

const id = home('id', 22, { title: 'Di rumah: home', can: ['Name rooms and furniture', 'Say saya tinggal di apartemen', 'Use ada for “there is / are”'],
  words: [['apartemen', 'flat; apartment'], ['kamar', 'room'], ['dapur', 'kitchen'], ['kamar mandi', 'bathroom'], ['kamar tidur', 'bedroom'], ['ruang tamu', 'living room'], ['tempat tidur', 'bed'], ['kursi', 'chair'], ['jendela', 'window'], ['sewa', 'rent'], ['kos', 'rented room (boarding house)']],
  sum: 'ada = there is / are (di dapur ada meja besar); saya tinggal di apartemen dengan dua kamar tidur; sewa (rent); many students and workers rent a kos (a room in a boarding house).',
  body: ['**There is / are**: *ada*: *Di dapur ada meja besar*, *Ada dua kamar tidur*.', '**Your home**: *Saya tinggal di rumah / di apartemen / di kos*.', '**Renting**: *Saya menyewa apartemen*, *Berapa sewanya per bulan?*'],
  ex: [['Saya tinggal di apartemen dengan dua kamar tidur.', 'I live in a flat with two bedrooms.'], ['Di dapur ada meja besar.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'There is a table: Di dapur ___ meja', a: ['ada'] }, { p: 'kitchen: ___', a: ['dapur'] }, { p: 'rent: ___', a: ['sewa'] }] });

const ms = home('ms', 20, { title: 'Di rumah: home', can: ['Name rooms and furniture', 'Say saya tinggal di pangsapuri', 'Use ada for “there is / are”'],
  words: [['pangsapuri', 'flat; apartment'], ['bilik', 'room'], ['dapur', 'kitchen'], ['bilik air', 'bathroom'], ['bilik tidur', 'bedroom'], ['ruang tamu', 'living room'], ['katil', 'bed'], ['kerusi', 'chair'], ['tingkap', 'window'], ['sewa', 'rent']],
  sum: 'ada = there is / are (di dapur ada meja besar); saya tinggal di pangsapuri dengan dua bilik tidur; menyewa (to rent). Malay bilik, katil, tingkap = Indonesian kamar, tempat tidur, jendela.',
  body: ['**There is / are**: *ada*: *Di dapur ada meja besar*, *Ada dua bilik tidur*.', '**Your home**: *Saya tinggal di rumah teres* (terraced house) / *di pangsapuri*.', '**Renting**: *Saya menyewa bilik*, *Berapa sewanya sebulan?*'],
  ex: [['Saya tinggal di pangsapuri dengan dua bilik tidur.', 'I live in a flat with two bedrooms.'], ['Di dapur ada meja besar.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'there is: ___', a: ['ada'] }, { p: 'bed: ___', a: ['katil'] }, { p: 'window: ___', a: ['tingkap'] }] });

const bn = home('bn', 21, { title: 'আমার বাসা: home', can: ['Name rooms and furniture', 'Say দুই কামরার ফ্ল্যাট', 'Use আছে for “there is / are”'],
  words: [['ফ্ল্যাট', 'flat', 'flæṭ'], ['ঘর', 'room', 'ghor'], ['রান্নাঘর', 'kitchen', 'rannaghor'], ['বাথরুম', 'bathroom', 'bathrum'], ['শোবার ঘর', 'bedroom', 'shobar ghor'], ['বসার ঘর', 'living room', 'bosar ghor'], ['খাট', 'bed', 'khaṭ'], ['জানালা', 'window', 'janala'], ['ভাড়া', 'rent', 'bhaṛa']],
  sum: 'আছে = there is / are (রান্নাঘরে একটা টেবিল আছে); দুই কামরার ফ্ল্যাট (two-room flat); ভাড়া থাকি (I rent); ভাড়া = rent.',
  body: ['**There is / are**: place + *-এ* + *আছে*: *রান্নাঘরে একটা বড় টেবিল আছে*.', '**Rooms** are *ঘর* + purpose: *শোবার ঘর* (sleeping room), *বসার ঘর* (sitting room), *রান্নাঘর* (cooking room).', '**Renting**: *আমরা ভাড়া থাকি*, *ভাড়া কত?*'],
  ex: [['আমি একটা দুই কামরার ফ্ল্যাটে থাকি।', 'ami ekṭa dui kamrar flæṭe thaki. — I live in a two-room flat.'], ['রান্নাঘরে একটা বড় টেবিল আছে।', 'rannaghore ekṭa boṛo ṭebil ache. — There is a big table in the kitchen.']],
  drills: [{ p: 'there is: ___', a: ['আছে', 'ache'] }, { p: 'kitchen: ___', a: ['রান্নাঘর', 'rannaghor'] }, { p: 'rent: ___', a: ['ভাড়া', 'bhaṛa', 'bhara'] }] });

const fa = home('fa', 22, { title: 'خانهٔ من: home', can: ['Name rooms and furniture', 'Say آپارتمان دوخوابه', 'Use هست / دارد for “there is”'],
  words: [['آپارتمان', 'flat; apartment', 'āpārtemān'], ['اتاق', 'room', 'otāq'], ['آشپزخانه', 'kitchen', 'āshpazxāne'], ['حمام', 'bathroom', 'hammām'], ['اتاق خواب', 'bedroom', 'otāq-e xāb'], ['پذیرایی', 'living room', 'pazirāyi'], ['تخت', 'bed', 'taxt'], ['صندلی', 'chair', 'sandali'], ['پنجره', 'window', 'panjare'], ['اجاره', 'rent', 'ejāre']],
  sum: 'هست = there is (در آشپزخانه یک میز هست); or دارد (“has”): آپارتمان دو اتاق خواب دارد; آپارتمان دوخوابه (two-bedroom flat); اجاره کردن (to rent); رهن = a deposit lease.',
  body: ['**There is / are**: *در آشپزخانه یک میز بزرگ هست*; or with *دارد*: *آپارتمان دو اتاق خواب دارد*.', '**Flat sizes**: *یک‌خوابه، دوخوابه* (one-, two-bedroom).', '**Renting**: *اجاره کردن*; Iranian leases often combine *رهن* (a deposit) and *اجاره* (monthly rent).'],
  ex: [['در یک آپارتمان دوخوابه زندگی می‌کنم.', 'dar yek āpārtemān-e do-xābe zendegi mikonam. — I live in a two-bedroom flat.'], ['در آشپزخانه یک میز بزرگ هست.', 'dar āshpazxāne yek miz-e bozorg hast. — There is a big table in the kitchen.']],
  drills: [{ p: 'room: ___', a: ['اتاق', 'otāq', 'otaq'] }, { p: 'rent: ___', a: ['اجاره', 'ejāre', 'ejare'] }, { p: 'there is: ___', a: ['هست', 'hast'] }] });

const eo = home('eo', 20, { title: 'Hejme: home', can: ['Name rooms and furniture', 'Build rooms with -ejo and -ĉambro', 'Use estas for “there is / are”'],
  words: [['apartamento', 'flat; apartment'], ['ĉambro', 'room'], ['kuirejo', 'kitchen'], ['banĉambro', 'bathroom'], ['dormoĉambro', 'bedroom'], ['salono', 'living room'], ['lito', 'bed'], ['seĝo', 'chair'], ['fenestro', 'window'], ['luprezo', 'rent']],
  sum: 'estas = there is / are (en la kuirejo estas tablo); -ejo = place for (kuiri → kuirejo); compounds with ĉambro (dormoĉambro, banĉambro); lui = to rent.',
  body: ['**There is / are**: *En la kuirejo estas granda tablo*, *Estas du dormoĉambroj*.', '**Word-building**: *kuiri → kuirejo* (kitchen), *dormi + ĉambro → dormoĉambro* (bedroom).', '**Renting**: *Mi luas apartamenton*, *Kiom estas la luprezo?*'],
  ex: [['Mi loĝas en apartamento kun du dormoĉambroj.', 'I live in a flat with two bedrooms.'], ['En la kuirejo estas granda tablo.', 'In the kitchen there is a big table.']],
  drills: [{ p: 'kitchen (from kuiri): ___', a: ['kuirejo'] }, { p: 'There is a table: En la kuirejo ___ tablo', a: ['estas'] }, { p: 'bed: ___', a: ['lito'] }] });

const cy = home('cy', 21, { title: 'Gartref: home', can: ['Name rooms and furniture', 'Say dw i’n byw mewn fflat', 'Use mae … for “there is”'],
  words: [['fflat', 'flat'], ['ystafell', 'room'], ['cegin', 'kitchen'], ['ystafell ymolchi', 'bathroom'], ['ystafell wely', 'bedroom'], ['lolfa', 'living room'], ['gwely', 'bed'], ['cadair', 'chair'], ['ffenest', 'window'], ['rhent', 'rent']],
  sum: 'mae … yn y … = there is … in the … (mae bwrdd mawr yn y gegin: cegin softens after y); dw i’n byw mewn fflat; dw i’n rhentu (I rent).',
  body: ['**There is**: *Mae bwrdd mawr yn y gegin* (*y* softens a feminine noun: *cegin → gegin*); *Mae dwy ystafell wely*.', '**Your home**: *Dw i’n byw mewn fflat / mewn tŷ*.', '**Renting**: *Dw i’n rhentu fflat*, *Faint yw’r rhent?*'],
  ex: [['Dw i’n byw mewn fflat gyda dwy ystafell wely.', 'I live in a flat with two bedrooms.'], ['Mae bwrdd mawr yn y gegin.', 'There is a big table in the kitchen.']],
  drills: [{ p: 'kitchen: ___', a: ['cegin'] }, { p: 'I live in a flat: Dw i’n byw ___ fflat', a: ['mewn'] }, { p: 'bed: ___', a: ['gwely'] }] });

export const EXT_HOME_2 = { sv, pl, uk, el, tr, ko, zh, vi, th, id, ms, bn, fa, eo, cy };
