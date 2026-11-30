// “Getting around” units for sixteen more courses: transport, tickets, asking the way, left / right / straight on.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function travel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Buy a ticket, use public transport and ask for and follow directions.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'travel', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-travel`, u: n, level: 'A2', title: 'Asking the way and buying tickets', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const he = travel('he', 23, { title: 'איך מגיעים ל…? Getting around', can: ['Ask איך מגיעים ל…?', 'Follow ישר, שמאלה, ימינה', 'Buy כרטיס ל…'],
  words: [['כרטיס', 'ticket', 'kartis'], ['רכבת', 'train', 'rakevet'], ['אוטובוס', 'bus', 'otobus'], ['תחנה', 'station; stop', 'takhana'], ['תחנה מרכזית', 'central bus station', 'takhana merkazit'], ['שדה תעופה', 'airport', 'sde te’ufa'], ['מטוס', 'plane', 'matos'], ['שמאלה', 'to the left', 'smola', 'adv'], ['ימינה', 'to the right', 'yamina', 'adv'], ['ישר', 'straight on', 'yashar', 'adv'], ['רחוק', 'far', 'rakhok', 'adj'], ['קרוב', 'near', 'karov', 'adj']],
  sum: 'איך מגיעים ל…? (how does one get to …?); לך ישר ואז פנה שמאלה / ימינה (to a man; to a woman: לכי ישר ואז פני …); כרטיס לחיפה, בבקשה.',
  body: ['**Asking**: *סליחה, איך מגיעים לתחנה המרכזית?* *זה רחוק?*', '**Directions** (imperatives agree): *לך ישר / לכי ישר*, *פנה ימינה / פני ימינה*, *זה קרוב*.', '**Tickets and transport**: *כרטיס לחיפה, בבקשה*, *קח את אוטובוס 5*, *רדי בתחנה השנייה* (get off at the second stop).'],
  ex: [['סליחה, איך מגיעים לתחנה המרכזית?', 'slikha, ekh magi’im la-takhana ha-merkazit? — Excuse me, how do I get to the central bus station?'], ['לך ישר ואז פנה ימינה.', 'lekh yashar ve-az pne yamina. — Go straight on and then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['שמאלה', 'smola'] }, { p: 'straight on: ___', a: ['ישר', 'yashar'] }, { p: 'ticket: ___', a: ['כרטיס', 'kartis'] }] });

const hi = travel('hi', 23, { title: 'स्टेशन कैसे पहुँचूँ? Getting around', can: ['Ask … कैसे पहुँचूँ?', 'Follow सीधे, बाएँ, दाएँ', 'Buy … का टिकट'],
  words: [['टिकट', 'ticket', 'ṭikaṭ'], ['रेलगाड़ी', 'train', 'relgāṛī'], ['बस', 'bus', 'bas'], ['स्टेशन', 'station', 'sṭeśan'], ['बस अड्डा', 'bus station', 'bas aḍḍā'], ['हवाई अड्डा', 'airport', 'havāī aḍḍā'], ['हवाई जहाज़', 'plane', 'havāī jahāz'], ['बाएँ', 'left', 'bāẽ', 'adv'], ['दाएँ', 'right', 'dāẽ', 'adv'], ['सीधे', 'straight on', 'sīdhe', 'adv'], ['दूर', 'far', 'dūr', 'adv'], ['पास', 'near', 'pās', 'adv']],
  sum: '… कैसे पहुँचूँ? (how do I get to …?); सीधे जाइए, फिर बाएँ / दाएँ मुड़िए; दिल्ली का एक टिकट दीजिए.',
  body: ['**Asking**: *माफ़ कीजिए, स्टेशन कैसे पहुँचूँ?* *क्या यह दूर है?*', '**Directions**: *सीधे जाइए*, *बाएँ / दाएँ मुड़िए*, *पास ही है*.', '**Tickets and transport**: *दिल्ली का एक टिकट दीजिए*, *पाँच नंबर की बस लीजिए*, *दूसरे स्टॉप पर उतरिए*.'],
  ex: [['माफ़ कीजिए, स्टेशन कैसे पहुँचूँ?', 'māf kījie, sṭeśan kaise pahũcũ? — Excuse me, how do I get to the station?'], ['सीधे जाइए, फिर दाएँ मुड़िए।', 'sīdhe jāie, phir dāẽ muṛie. — Go straight, then turn right.']],
  drills: [{ p: 'left: ___', a: ['बाएँ', 'bāẽ', 'baen', 'bayen'] }, { p: 'straight on: ___', a: ['सीधे', 'sīdhe', 'sidhe'] }, { p: 'ticket: ___', a: ['टिकट', 'ṭikaṭ', 'tikat'] }] });

const vi = travel('vi', 22, { title: 'Đi đến ga như thế nào? Getting around', can: ['Ask Đi đến … như thế nào?', 'Follow đi thẳng, rẽ trái, rẽ phải', 'Buy một vé đi …'],
  words: [['vé', 'ticket'], ['tàu hỏa', 'train'], ['xe buýt', 'bus'], ['ga', 'railway station'], ['trạm xe buýt', 'bus stop'], ['sân bay', 'airport'], ['máy bay', 'plane'], ['xe ôm', 'motorbike taxi'], ['rẽ trái', 'turn left', null, 'v'], ['rẽ phải', 'turn right', null, 'v'], ['đi thẳng', 'go straight on', null, 'v'], ['gần', 'near', null, 'adj']],
  sum: 'Đi đến … như thế nào? (how do I get to …?); Đi thẳng rồi rẽ trái / rẽ phải; Cho tôi một vé đi Huế; xe ôm = motorbike taxi.',
  body: ['**Asking**: *Xin lỗi, đi đến ga như thế nào?* *Có xa không?*', '**Directions**: *Đi thẳng*, *rẽ trái / rẽ phải*, *gần lắm*.', '**Tickets and transport**: *Cho tôi một vé đi Huế*, *Đi xe buýt số 5*, *Xuống ở trạm thứ hai*; for short trips many people take a *xe ôm*.'],
  ex: [['Xin lỗi, đi đến ga như thế nào?', 'Excuse me, how do I get to the station?'], ['Đi thẳng rồi rẽ phải.', 'Go straight on, then turn right.']],
  drills: [{ p: 'turn left: rẽ ___', a: ['trái', 'trai'] }, { p: 'go straight: đi ___', a: ['thẳng', 'thang'] }, { p: 'ticket: ___', a: ['vé', 've'] }] });

const th = travel('th', 22, { title: 'ไป…ยังไง: getting around', can: ['Ask ไป … ยังไง', 'Follow ตรงไป, เลี้ยวซ้าย, เลี้ยวขวา', 'Buy ตั๋วไป …'],
  words: [['ตั๋ว', 'ticket', 'tǔa'], ['รถไฟ', 'train', 'rót-fai'], ['รถเมล์', 'city bus', 'rót-mee'], ['สถานี', 'station', 'sà-thǎa-nii'], ['ป้ายรถเมล์', 'bus stop', 'pâai rót-mee'], ['สนามบิน', 'airport', 'sà-nǎam-bin'], ['เครื่องบิน', 'plane', 'khrûeang-bin'], ['เลี้ยวซ้าย', 'turn left', 'líao sáai', 'v'], ['เลี้ยวขวา', 'turn right', 'líao khwǎa', 'v'], ['ตรงไป', 'go straight on', 'trong pai', 'v'], ['ไกล', 'far', 'glai', 'adj'], ['ใกล้', 'near', 'glâi', 'adj']],
  sum: 'ไป … ยังไง (how do I go to …?); ตรงไปแล้วเลี้ยวซ้าย / เลี้ยวขวา; ตั๋วไปเชียงใหม่หนึ่งใบ (one ticket to Chiang Mai).',
  body: ['**Asking**: *ขอโทษครับ ไปสถานีรถไฟยังไงครับ* *ไกลไหม*', '**Directions**: *ตรงไป*, *เลี้ยวซ้าย / เลี้ยวขวา*, *ใกล้ ๆ*. Note *ไกล* (far, mid tone) vs *ใกล้* (near, falling tone).', '**Tickets and transport**: *ตั๋วไปเชียงใหม่หนึ่งใบ*, *นั่งรถเมล์สายห้า*, *ลงป้ายที่สอง*.'],
  ex: [['ขอโทษครับ ไปสถานีรถไฟยังไงครับ', 'khǎo-thôht khráp, pai sà-thǎa-nii rót-fai yang-ngai khráp? — Excuse me, how do I get to the railway station?'], ['ตรงไปแล้วเลี้ยวขวา', 'trong pai láeo líao khwǎa — Go straight on, then turn right.']],
  drills: [{ p: 'turn left: เลี้ยว___', a: ['ซ้าย', 'sáai', 'saai', 'sai'] }, { p: 'go straight: ___ไป', a: ['ตรง', 'trong'] }, { p: 'ticket: ___', a: ['ตั๋ว', 'tǔa', 'tua'] }] });

const id = travel('id', 23, { title: 'Bagaimana cara ke stasiun? Getting around', can: ['Ask Bagaimana cara ke …?', 'Follow lurus, belok kiri, belok kanan', 'Buy satu tiket ke …'],
  words: [['tiket', 'ticket'], ['kereta api', 'train'], ['stasiun', 'station'], ['halte', 'bus stop'], ['bandara', 'airport'], ['pesawat', 'plane'], ['ojek', 'motorbike taxi'], ['belok kiri', 'turn left', null, 'v'], ['belok kanan', 'turn right', null, 'v'], ['lurus', 'straight on', null, 'adv'], ['jauh', 'far', null, 'adj'], ['dekat', 'near', null, 'adj']],
  sum: 'Bagaimana cara ke …? / Ke … lewat mana? (how do I get to …?); Jalan lurus, lalu belok kiri / kanan; Satu tiket ke Bandung; ojek = motorbike taxi.',
  body: ['**Asking**: *Permisi, bagaimana cara ke stasiun?* *Jauh tidak?*', '**Directions**: *Jalan lurus*, *belok kiri / belok kanan*, *dekat*.', '**Tickets and transport**: *Satu tiket ke Bandung*, *Naik bus nomor 5*, *Turun di halte kedua*; for short trips many people take an *ojek*.'],
  ex: [['Permisi, bagaimana cara ke stasiun?', 'Excuse me, how do I get to the station?'], ['Jalan lurus, lalu belok kanan.', 'Go straight on, then turn right.']],
  drills: [{ p: 'turn left: belok ___', a: ['kiri'] }, { p: 'straight on: ___', a: ['lurus'] }, { p: 'airport: ___', a: ['bandara'] }] });

const ms = travel('ms', 22, { title: 'Macam mana nak pergi ke stesen? Getting around', can: ['Ask Macam mana nak pergi ke …?', 'Follow jalan terus, belok kiri, belok kanan', 'Buy satu tiket ke …'],
  words: [['tiket', 'ticket'], ['kereta api', 'train'], ['bas', 'bus'], ['stesen', 'station'], ['perhentian bas', 'bus stop'], ['lapangan terbang', 'airport'], ['kapal terbang', 'plane'], ['belok kiri', 'turn left', null, 'v'], ['belok kanan', 'turn right', null, 'v'], ['terus', 'straight on', null, 'adv'], ['jauh', 'far', null, 'adj'], ['dekat', 'near', null, 'adj']],
  sum: 'Macam mana nak pergi ke …? (how do I get to …?); Jalan terus, kemudian belok kiri / kanan; Satu tiket ke Ipoh. Malay bas, stesen, lapangan terbang = Indonesian bus, stasiun, bandara.',
  body: ['**Asking**: *Maaf, macam mana nak pergi ke stesen?* *Jauh tak?*', '**Directions**: *Jalan terus*, *belok kiri / belok kanan*, *dekat sahaja*.', '**Tickets and transport**: *Satu tiket ke Ipoh*, *Naik bas nombor 5*, *Turun di perhentian kedua*.'],
  ex: [['Maaf, macam mana nak pergi ke stesen?', 'Excuse me, how do I get to the station?'], ['Jalan terus, kemudian belok kanan.', 'Go straight on, then turn right.']],
  drills: [{ p: 'turn left: belok ___', a: ['kiri'] }, { p: 'straight on: jalan ___', a: ['terus'] }, { p: 'bus: ___', a: ['bas'] }] });

const tl = travel('tl', 21, { title: 'Paano pumunta sa istasyon? Getting around', can: ['Ask Paano pumunta sa …?', 'Follow diretso, kumaliwa, kumanan', 'Ride a dyip'],
  words: [['tiket', 'ticket'], ['tren', 'train'], ['istasyon', 'station'], ['sakayan', 'stop; terminal'], ['paliparan', 'airport'], ['eroplano', 'plane'], ['dyip', 'jeepney'], ['kaliwa', 'left'], ['kanan', 'right'], ['diretso', 'straight on', null, 'adv'], ['malayo', 'far', null, 'adj'], ['malapit', 'near', null, 'adj']],
  sum: 'Paano pumunta sa …? (how do I get to …?); Diretso lang, tapos kumaliwa / kumanan; Isang tiket papuntang Baguio; para po! (stop here, please — said to a jeepney driver).',
  body: ['**Asking**: *Paano pumunta sa istasyon?* *Malayo ba?*', '**Directions**: *Diretso lang*, *kumaliwa* (turn left), *kumanan* (turn right), *malapit lang*.', '**Transport**: *Isang tiket papuntang Baguio*; on a *dyip* (jeepney) say *Para po!* to get off.'],
  ex: [['Paano pumunta sa istasyon?', 'How do I get to the station?'], ['Diretso lang, tapos kumanan.', 'Just go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['kaliwa'] }, { p: 'straight on: ___', a: ['diretso', 'derecho'] }, { p: 'How do I get to the station?: ___ pumunta sa istasyon?', a: ['paano', 'Paano'] }] });

const ka = travel('ka', 19, { title: 'როგორ მივიდე სადგურამდე? Getting around', can: ['Ask როგორ მივიდე …-მდე?', 'Follow პირდაპირ, მარცხნივ, მარჯვნივ', 'Buy ბილეთი …-მდე'],
  words: [['ბილეთი', 'ticket', 'bileti'], ['მატარებელი', 'train', 'mat\'arebeli'], ['ავტობუსი', 'bus', 'avt\'obusi'], ['სადგური', 'station', 'sadguri'], ['გაჩერება', 'stop', 'gachereba'], ['აეროპორტი', 'airport', 'aerop\'ort\'i'], ['თვითმფრინავი', 'plane', 'tvitmprinavi'], ['მარცხნივ', 'to the left', 'martskhniv', 'adv'], ['მარჯვნივ', 'to the right', 'marjvniv', 'adv'], ['პირდაპირ', 'straight on', 'p\'irdap\'ir', 'adv'], ['შორს', 'far', 'shors', 'adv'], ['ახლოს', 'near', 'akhlos', 'adv']],
  sum: 'როგორ მივიდე …-მდე? (-მდე = up to: სადგურამდე); პირდაპირ წადით, მერე მარცხნივ / მარჯვნივ მოუხვიეთ; ერთი ბილეთი ბათუმამდე.',
  body: ['**Asking**: *ბოდიში, როგორ მივიდე სადგურამდე?* *შორსაა?*', '**Directions**: *პირდაპირ წადით*, *მარცხნივ / მარჯვნივ მოუხვიეთ*, *ახლოსაა*.', '**Tickets and transport**: *ერთი ბილეთი ბათუმამდე*, *მეორე გაჩერებაზე ჩადით*.'],
  ex: [['ბოდიში, როგორ მივიდე სადგურამდე?', 'Bodishi, rogor mivide sadguramde? — Excuse me, how do I get to the station?'], ['პირდაპირ წადით, მერე მარჯვნივ.', 'P\'irdap\'ir ts\'adit, mere marjvniv. — Go straight on, then right.']],
  drills: [{ p: 'to the left: ___', a: ['მარცხნივ', 'martskhniv'] }, { p: 'straight on: ___', a: ['პირდაპირ', 'p\'irdap\'ir', 'pirdapir'] }, { p: 'ticket: ___', a: ['ბილეთი', 'bileti'] }] });

const ta = travel('ta', 20, { title: 'எப்படிப் போவது? Getting around', can: ['Ask … எப்படிப் போவது?', 'Follow நேராக, இடது, வலது', 'Buy …-க்கு ஒரு டிக்கெட்'],
  words: [['டிக்கெட்', 'ticket', 'ṭikkeṭ'], ['ரயில்', 'train', 'rayil'], ['பேருந்து', 'bus', 'pēruntu'], ['நிலையம்', 'station', 'nilaiyam'], ['விமான நிலையம்', 'airport', 'vimāṉa nilaiyam'], ['விமானம்', 'plane', 'vimāṉam'], ['இடது', 'left', 'iṭatu'], ['வலது', 'right', 'valatu'], ['நேராக', 'straight on', 'nērāka', 'adv'], ['தூரம்', 'distance; far', 'tūram'], ['அருகில்', 'near', 'arukil', 'adv']],
  sum: '…-க்கு எப்படிப் போவது? (how to get to …?); நேராகப் போய் இடது / வலது பக்கம் திரும்புங்கள்; மதுரைக்கு ஒரு டிக்கெட் (one ticket to Madurai).',
  body: ['**Asking**: *மன்னிக்கவும், ரயில் நிலையத்துக்கு எப்படிப் போவது?* *தூரமா?*', '**Directions**: *நேராகப் போங்கள்*, *இடது / வலது பக்கம் திரும்புங்கள்*, *அருகில் தான்*.', '**Tickets and transport**: *மதுரைக்கு ஒரு டிக்கெட்*, *ஐந்தாம் எண் பேருந்தில் போங்கள்*.'],
  ex: [['மன்னிக்கவும், ரயில் நிலையத்துக்கு எப்படிப் போவது?', 'maṉṉikkavum, rayil nilaiyattukku eppaṭip pōvatu? — Excuse me, how do I get to the railway station?'], ['நேராகப் போய் வலது பக்கம் திரும்புங்கள்.', 'nērākap pōy valatu pakkam tirumpuṅkaḷ. — Go straight on and turn right.']],
  drills: [{ p: 'left: ___', a: ['இடது', 'iṭatu', 'idathu', 'idatu'] }, { p: 'straight on: ___', a: ['நேராக', 'nērāka', 'neraaga', 'neraka'] }, { p: 'train: ___', a: ['ரயில்', 'rayil'] }] });

const mr = travel('mr', 20, { title: '… ला कसे जायचे? Getting around', can: ['Ask … ला कसे जायचे?', 'Follow सरळ, डावीकडे, उजवीकडे', 'Buy … चे तिकीट'],
  words: [['तिकीट', 'ticket', 'tikīṭ'], ['रेल्वे', 'railway; train', 'relve'], ['बस', 'bus', 'bas'], ['स्टेशन', 'station', 'sṭeśan'], ['बस थांबा', 'bus stop', 'bas thāmbā'], ['विमानतळ', 'airport', 'vimāntaḷ'], ['विमान', 'plane', 'vimān'], ['डावीकडे', 'to the left', 'ḍāvīkaḍe', 'adv'], ['उजवीकडे', 'to the right', 'ujvīkaḍe', 'adv'], ['सरळ', 'straight on', 'saraḷ', 'adv'], ['लांब', 'far', 'lāmb', 'adv'], ['जवळ', 'near', 'javaḷ', 'adv']],
  sum: '… ला कसे जायचे? (how to get to …?); सरळ जा, मग डावीकडे / उजवीकडे वळा; पुण्याचे एक तिकीट द्या.',
  body: ['**Asking**: *माफ करा, स्टेशनला कसे जायचे?* *लांब आहे का?*', '**Directions**: *सरळ जा*, *डावीकडे / उजवीकडे वळा*, *जवळच आहे*.', '**Tickets and transport**: *पुण्याचे एक तिकीट द्या*, *पाच नंबरची बस घ्या*.'],
  ex: [['माफ करा, स्टेशनला कसे जायचे?', 'māph karā, sṭeśanlā kase jāyce? — Excuse me, how do I get to the station?'], ['सरळ जा आणि मग उजवीकडे वळा.', 'saraḷ jā āṇi mag ujvīkaḍe vaḷā. — Go straight on and then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['डावीकडे', 'ḍāvīkaḍe', 'davikade'] }, { p: 'straight on: ___', a: ['सरळ', 'saraḷ', 'saral'] }, { p: 'ticket: ___', a: ['तिकीट', 'tikīṭ', 'tikit'] }] });

const az = travel('az', 20, { title: 'Vağzala necə gedə bilərəm? Getting around', can: ['Ask …-a necə gedə bilərəm?', 'Follow düz, sola, sağa', 'Buy …-a bir bilet'],
  words: [['bilet', 'ticket'], ['qatar', 'train'], ['avtobus', 'bus'], ['vağzal', 'railway station'], ['dayanacaq', 'stop'], ['hava limanı', 'airport'], ['təyyarə', 'plane'], ['sola', 'to the left', null, 'adv'], ['sağa', 'to the right', null, 'adv'], ['düz', 'straight on', null, 'adv'], ['uzaq', 'far', null, 'adj'], ['yaxın', 'near', null, 'adj']],
  sum: 'place + -a / -ə + necə gedə bilərəm? (Vağzala necə gedə bilərəm?); Düz gedin, sonra sola / sağa dönün; Gəncəyə bir bilet, zəhmət olmasa (dative).',
  body: ['**Asking**: *Bağışlayın, vağzala necə gedə bilərəm?* *Uzaqdır?*', '**Directions**: *Düz gedin*, *Sola / sağa dönün*, *Yaxındır*.', '**Tickets and transport**: *Gəncəyə bir bilet, zəhmət olmasa*, *5 nömrəli avtobusa minin*, *İkinci dayanacaqda düşün*.'],
  ex: [['Bağışlayın, vağzala necə gedə bilərəm?', 'Excuse me, how can I get to the station?'], ['Düz gedin, sonra sağa dönün.', 'Go straight on, then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['sola'] }, { p: 'straight on: ___', a: ['düz', 'duz'] }, { p: 'train: ___', a: ['qatar'] }] });

const ne = travel('ne', 19, { title: '… कसरी जाने? Getting around', can: ['Ask … कसरी जाने?', 'Follow सिधा, देब्रे, दाहिने', 'Buy … को टिकट'],
  words: [['टिकट', 'ticket', 'ṭikaṭ'], ['बस', 'bus', 'bas'], ['बसपार्क', 'bus station', 'bas pārk'], ['बिसौनी', 'stop', 'bisaunī'], ['विमानस्थल', 'airport', 'vimānsthal'], ['हवाईजहाज', 'plane', 'havāījahāj'], ['देब्रे', 'left', 'debre'], ['दाहिने', 'right', 'dāhine'], ['सिधा', 'straight on', 'sidhā', 'adv'], ['टाढा', 'far', 'ṭāḍhā', 'adv'], ['नजिक', 'near', 'najik', 'adv']],
  sum: '… कसरी जाने? (how to get to …?); सिधा जानुहोस्, अनि देब्रे / दाहिने मोड्नुहोस्; पोखराको एउटा टिकट (one ticket to Pokhara).',
  body: ['**Asking**: *माफ गर्नुहोस्, बसपार्क कसरी जाने?* *टाढा छ?*', '**Directions**: *सिधा जानुहोस्*, *देब्रे / दाहिने मोड्नुहोस्*, *नजिकै छ*.', '**Tickets and transport**: *पोखराको एउटा टिकट दिनुहोस्*; long-distance travel in Nepal is mostly by bus.'],
  ex: [['माफ गर्नुहोस्, बसपार्क कसरी जाने?', 'māph garnuhos, bas pārk kasarī jāne? — Excuse me, how do I get to the bus station?'], ['सिधा जानुहोस्, अनि दाहिने मोड्नुहोस्।', 'sidhā jānuhos, ani dāhine moḍnuhos. — Go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['देब्रे', 'debre'] }, { p: 'straight on: ___', a: ['सिधा', 'sidhā', 'sidha'] }, { p: 'far: ___', a: ['टाढा', 'ṭāḍhā', 'tadha', 'taadha'] }] });

const pa = travel('pa', 17, { title: 'ਸਟੇਸ਼ਨ ਕਿਵੇਂ ਜਾਵਾਂ? Getting around', can: ['Ask … ਕਿਵੇਂ ਜਾਵਾਂ?', 'Follow ਸਿੱਧੇ, ਖੱਬੇ, ਸੱਜੇ', 'Buy … ਦੀ ਟਿਕਟ'],
  words: [['ਟਿਕਟ', 'ticket', 'ṭikaṭ'], ['ਰੇਲਗੱਡੀ', 'train', 'relgaḍḍī'], ['ਬੱਸ', 'bus', 'bass'], ['ਸਟੇਸ਼ਨ', 'station', 'saṭeshan'], ['ਬੱਸ ਅੱਡਾ', 'bus station', 'bass aḍḍā'], ['ਹਵਾਈ ਅੱਡਾ', 'airport', 'havāī aḍḍā'], ['ਜਹਾਜ਼', 'plane; ship', 'jahāz'], ['ਖੱਬੇ', 'left', 'khabbe', 'adv'], ['ਸੱਜੇ', 'right', 'sajje', 'adv'], ['ਸਿੱਧੇ', 'straight on', 'siddhe', 'adv'], ['ਦੂਰ', 'far', 'dūr', 'adv'], ['ਨੇੜੇ', 'near', 'neṛe', 'adv']],
  sum: '… ਕਿਵੇਂ ਜਾਵਾਂ? (how do I go to …?); ਸਿੱਧੇ ਜਾਓ, ਫਿਰ ਖੱਬੇ / ਸੱਜੇ ਮੁੜੋ; ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਇੱਕ ਟਿਕਟ ਦਿਓ.',
  body: ['**Asking**: *ਮਾਫ਼ ਕਰਨਾ, ਸਟੇਸ਼ਨ ਕਿਵੇਂ ਜਾਵਾਂ?* *ਕੀ ਇਹ ਦੂਰ ਹੈ?*', '**Directions**: *ਸਿੱਧੇ ਜਾਓ*, *ਖੱਬੇ / ਸੱਜੇ ਮੁੜੋ*, *ਨੇੜੇ ਹੀ ਹੈ*.', '**Tickets and transport**: *ਅੰਮ੍ਰਿਤਸਰ ਦੀ ਇੱਕ ਟਿਕਟ ਦਿਓ*, *ਪੰਜ ਨੰਬਰ ਬੱਸ ਲਓ*.'],
  ex: [['ਮਾਫ਼ ਕਰਨਾ, ਸਟੇਸ਼ਨ ਕਿਵੇਂ ਜਾਵਾਂ?', 'māf karnā, saṭeshan kivẽ jāvā̃? — Excuse me, how do I get to the station?'], ['ਸਿੱਧੇ ਜਾਓ, ਫਿਰ ਸੱਜੇ ਮੁੜੋ।', 'siddhe jāo, phir sajje muṛo. — Go straight, then turn right.']],
  drills: [{ p: 'left: ___', a: ['ਖੱਬੇ', 'khabbe'] }, { p: 'straight on: ___', a: ['ਸਿੱਧੇ', 'ਸਿੱਧਾ', 'siddhe', 'sidhe'] }, { p: 'ticket: ___', a: ['ਟਿਕਟ', 'ṭikaṭ', 'tikat'] }] });

const bn = travel('bn', 23, { title: 'স্টেশনে কীভাবে যাব? Getting around', can: ['Ask … কীভাবে যাব?', 'Follow সোজা, বাঁদিকে, ডানদিকে', 'Buy …-এর একটা টিকিট'],
  words: [['টিকিট', 'ticket', 'ṭikiṭ'], ['ট্রেন', 'train', 'ṭren'], ['বাস', 'bus', 'bas'], ['স্টেশন', 'station', 'sṭeshon'], ['বিমানবন্দর', 'airport', 'biman-bondor'], ['প্লেন', 'plane', 'plen'], ['রিকশা', 'rickshaw', 'riksha'], ['বাঁদিকে', 'to the left', 'bãdike', 'adv'], ['ডানদিকে', 'to the right', 'ḍandike', 'adv'], ['সোজা', 'straight on', 'shoja', 'adv'], ['দূরে', 'far away', 'dure', 'adv'], ['কাছে', 'near', 'kache', 'adv']],
  sum: '… কীভাবে যাব? (how will I get to …?); সোজা গিয়ে বাঁদিকে / ডানদিকে ঘুরুন; ঢাকার একটা টিকিট দিন (a ticket to Dhaka).',
  body: ['**Asking**: *মাফ করবেন, স্টেশনে কীভাবে যাব?* *অনেক দূরে?*', '**Directions**: *সোজা যান*, *বাঁদিকে / ডানদিকে ঘুরুন*, *কাছেই*.', '**Tickets and transport**: *ঢাকার একটা টিকিট দিন*; for short trips take a *রিকশা*.'],
  ex: [['মাফ করবেন, স্টেশনে কীভাবে যাব?', 'maf korben, sṭeshone kibhabe jabo? — Excuse me, how do I get to the station?'], ['সোজা গিয়ে ডানদিকে ঘুরুন।', 'shoja giye ḍandike ghurun. — Go straight and turn right.']],
  drills: [{ p: 'to the left: ___', a: ['বাঁদিকে', 'bãdike', 'badike', 'bandike'] }, { p: 'straight on: ___', a: ['সোজা', 'shoja', 'soja'] }, { p: 'ticket: ___', a: ['টিকিট', 'ṭikiṭ', 'tikit'] }] });

const fa = travel('fa', 24, { title: 'چطور به ایستگاه بروم؟ Getting around', can: ['Ask چطور به … بروم؟', 'Follow مستقیم، چپ، راست', 'Buy یک بلیت به …'],
  words: [['بلیت', 'ticket', 'belit'], ['قطار', 'train', 'qatār'], ['اتوبوس', 'bus', 'otobus'], ['ایستگاه', 'station; stop', 'istgāh'], ['فرودگاه', 'airport', 'forudgāh'], ['هواپیما', 'plane', 'havāpeymā'], ['مترو', 'metro', 'metro'], ['چپ', 'left', 'chap'], ['راست', 'right', 'rāst'], ['مستقیم', 'straight on', 'mostaqim', 'adv'], ['دور', 'far', 'dur', 'adj'], ['نزدیک', 'near', 'nazdik', 'adj']],
  sum: 'چطور به … بروم؟ (how do I get to …?); مستقیم بروید، بعد به چپ / راست بپیچید; یک بلیت به اصفهان، لطفاً.',
  body: ['**Asking**: *ببخشید، چطور به ایستگاه قطار بروم؟* *دور است؟*', '**Directions**: *مستقیم بروید*, *به چپ / راست بپیچید*, *نزدیک است*.', '**Tickets and transport**: *یک بلیت به اصفهان، لطفاً*, *با مترو بروید*, *ایستگاه دوم پیاده شوید*.'],
  ex: [['ببخشید، چطور به ایستگاه قطار بروم؟', 'bebaxshid, chetor be istgāh-e qatār beravam? — Excuse me, how do I get to the railway station?'], ['مستقیم بروید، بعد به راست بپیچید.', 'mostaqim beravid, ba’d be rāst bepichid. — Go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['چپ', 'chap'] }, { p: 'straight on: ___', a: ['مستقیم', 'mostaqim'] }, { p: 'ticket: ___', a: ['بلیت', 'بلیط', 'belit'] }] });

const uz = travel('uz', 20, { title: 'Vokzalga qanday boraman? Getting around', can: ['Ask …-ga qanday borsam bo\'ladi?', 'Follow to\'g\'ri, chapga, o\'ngga', 'Buy …-ga bitta chipta'],
  words: [['chipta', 'ticket'], ['poyezd', 'train'], ['avtobus', 'bus'], ['vokzal', 'railway station'], ['bekat', 'stop'], ['aeroport', 'airport'], ['samolyot', 'plane'], ['chapga', 'to the left', null, 'adv'], ['o\'ngga', 'to the right', null, 'adv'], ['to\'g\'ri', 'straight on', null, 'adv'], ['uzoq', 'far', null, 'adj'], ['yaqin', 'near', null, 'adj']],
  sum: 'place + -ga + qanday borsam bo\'ladi? (Vokzalga qanday borsam bo\'ladi?); To\'g\'ri boring, keyin chapga / o\'ngga buriling; Samarqandga bitta chipta, iltimos.',
  body: ['**Asking**: *Kechirasiz, vokzalga qanday borsam bo\'ladi?* *Uzoqmi?*', '**Directions**: *To\'g\'ri boring*, *Chapga / o\'ngga buriling*, *Yaqin*.', '**Tickets and transport**: *Samarqandga bitta chipta, iltimos*, *5-avtobusga chiqing*, *Ikkinchi bekatda tushing*.'],
  ex: [['Kechirasiz, vokzalga qanday borsam bo\'ladi?', 'Excuse me, how can I get to the station?'], ['To\'g\'ri boring, keyin o\'ngga buriling.', 'Go straight on, then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['chapga'] }, { p: 'straight on: ___', a: ['to\'g\'ri', 'togri'] }, { p: 'ticket: ___', a: ['chipta'] }] });

export const EXT_TRAVEL_2 = { he, hi, vi, th, id, ms, tl, ka, ta, mr, az, ne, pa, bn, fa, uz };
