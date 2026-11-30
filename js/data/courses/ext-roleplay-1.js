// B1–C1 speaking role-plays for seven creole courses (Nigerian Pidgin, Papiamento, Jamaican, Mauritian, Antillean, Krio, Cape Verdean).
// B1: return a faulty purchase · B2: plan around a condition · C1: argue a position at a public meeting.
// Built on each course’s own B1–C1 grammar; authored for LanguageForge (original); pending native-speaker review.

const B1 = { level: 'B1', goal: 'Explain a problem with something you bought and choose a solution.' };
const B2 = { level: 'B2', goal: 'Make a plan that depends on conditions and share out the tasks.' };
const C1 = { level: 'C1', goal: 'Give a balanced opinion, answer an objection and propose a way forward.' };

export const EXT_ROLEPLAY_1 = {
  pcm: { scenarios: [
    { ...B1, title: 'Dis phone no dey work', setting: 'A phone stall at Computer Village, Ikeja.', turns: [
      { bot: ['Wetin I fit do for you?', 'What can I do for you?'], kw: [['buy', 'bought'], ['no dey work', 'no work', 'spoil']], model: ['I buy dis phone yesterday, but e no dey work.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['You get receipt?', 'Do you have a receipt?'], kw: [['yes', 'e dey', 'here']], model: ['Yes, e dey here.', 'Yes, here it is.'] },
      { bot: ['You wan make I change am or you wan your money?', 'Do you want me to change it or do you want your money?'], kw: [['change', 'money', 'new one']], model: ['Abeg change am give me new one.', 'Please change it for a new one.'] },
    ] },
    { ...B2, title: 'Weekend for Bar Beach', setting: 'Two friends planning a trip to the beach in Lagos.', turns: [
      { bot: ['Make we go beach on Saturday?', 'Shall we go to the beach on Saturday?'], kw: [['if'], ['rain']], model: ['If rain no fall, we go go.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['And if rain fall nko?', 'And what if it rains?'], kw: [['stay', 'house', 'watch']], model: ['If rain fall, we go stay for house watch film.', 'If it rains, we’ll stay at home and watch a film.'] },
      { bot: ['Who go drive?', 'Who will drive?'], kw: [['drive'], ['fuel', 'pay', 'money']], model: ['I go drive, but you go pay for fuel.', 'I’ll drive, but you’ll pay for fuel.'] },
    ] },
    { ...C1, title: 'Di new market', setting: 'A meeting in the town hall about a new market.', turns: [
      { bot: ['Wetin you think about di new market wey dem wan build?', 'What do you think of the new market they want to build?'], kw: [['but']], model: ['E good, but we must think about di traders wey dey there now.', 'It’s good, but we must think about the traders who are there now.'] },
      { bot: ['Some people talk say e cost too much.', 'Some people say it costs too much.'], kw: [['even though', 'even if']], model: ['Even though e cost plenty, e go help di whole town.', 'Even though it costs a lot, it will help the whole town.'] },
      { bot: ['So wetin you propose?', 'So what do you propose?'], kw: [['so', 'make we', 'talk']], model: ['So make we first talk with di traders before dem start.', 'So let’s talk with the traders first, before they start.'] },
    ] },
  ] },
  pap: { scenarios: [
    { ...B1, title: 'E telefon no ta traha', setting: 'A phone shop in Punda, Willemstad.', turns: [
      { bot: ['Kon mi por yuda bo?', 'How can I help you?'], kw: [['kumpra'], ['no ta traha', 'no ta']], model: ['Mi a kumpra e telefon akí ayera, pero e no ta traha.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Bo tin e resibu?', 'Do you have the receipt?'], kw: [['si', 'aki', 'akí']], model: ['Si, aki e ta.', 'Yes, here it is.'] },
      { bot: ['Bo ke un otro telefon òf bo ke bo plaka?', 'Do you want another phone or do you want your money?'], kw: [['otro', 'plaka', 'ke']], model: ['Mi ke un otro telefon, por fabor.', 'I’d like another phone, please.'] },
    ] },
    { ...B2, title: 'Un dia na playa', setting: 'Two friends planning a day at Kenepa beach.', turns: [
      { bot: ['Nos ta bai playa djasabra?', 'Are we going to the beach on Saturday?'], kw: [['si'], ['lo']], model: ['Si awa no kai, lo nos bai.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['I si awa kai?', 'And if it rains?'], kw: [['keda', 'kas']], model: ['Si awa kai, lo nos keda na kas mira un pelíkula.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ken lo manehá?', 'Who will drive?'], kw: [['manehá', 'maneha'], ['pagá', 'paga', 'gasolin']], model: ['Mi lo manehá, pero bo ta pagá gasolin.', 'I’ll drive, but you pay for the petrol.'] },
    ] },
    { ...C1, title: 'E merkado nobo', setting: 'A neighbourhood meeting in Otrobanda about a new market.', turns: [
      { bot: ['Kiko bo ta pensa di e merkado nobo?', 'What do you think of the new market?'], kw: [['pero']], model: ['Ta bon, pero nos mester pensa riba e bendedónan.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['Algun hende ta bisa ku e ta muchu karu.', 'Some people say it’s too expensive.'], kw: [['maske']], model: ['Maske e ta karu, e lo yuda henter e bario.', 'Even though it’s expensive, it will help the whole neighbourhood.'] },
      { bot: ['Pesei, kiko bo ta proponé?', 'So what do you propose?'], kw: [['pesei', 'proponé', 'propone', 'papia']], model: ['Pesei mi ta proponé pa nos papia ku e bendedónan promé.', 'So I propose that we talk with the vendors first.'] },
    ] },
  ] },
  jam: { scenarios: [
    { ...B1, title: 'Di phone nuh work', setting: 'A phone shop in Half-Way-Tree, Kingston.', turns: [
      { bot: ['Wah mi can do fi yuh?', 'What can I do for you?'], kw: [['buy'], ['nuh work', 'nah work', 'mash up']], model: ['Mi did buy dis phone yessideh, but it nuh work.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Yuh have di receipt?', 'Do you have the receipt?'], kw: [['yes', 'yah']], model: ['Yes, see it yah.', 'Yes, here it is.'] },
      { bot: ['Yuh want a new one or yuh money back?', 'Do you want a new one or your money back?'], kw: [['new one', 'money']], model: ['Mi want a new one, please.', 'I want a new one, please.'] },
    ] },
    { ...B2, title: 'Beach a Satideh', setting: 'Two friends planning a day at Hellshire Beach.', turns: [
      { bot: ['Wi a go a beach Satideh?', 'Are we going to the beach on Saturday?'], kw: [['if'], ['rain']], model: ['If it nuh rain, wi a go go.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['An if it rain?', 'And if it rains?'], kw: [['stay', 'yaad', 'watch']], model: ['If it rain, wi a go stay a yaad an watch a movie.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['A who a go drive?', 'Who’s going to drive?'], kw: [['drive'], ['gas', 'pay']], model: ['Mi wi drive, but yuh haffi pay fi di gas.', 'I’ll drive, but you have to pay for the petrol.'] },
    ] },
    { ...C1, title: 'Di new market', setting: 'A community meeting about a new market in the parish.', turns: [
      { bot: ['Wah yuh tink bout di new market?', 'What do you think about the new market?'], kw: [['but']], model: ['It good, but wi haffi tink bout di higglers weh deh deh now.', 'It’s good, but we have to think about the vendors who are there now.'] },
      { bot: ['Some people seh it cost too much.', 'Some people say it costs too much.'], kw: [['even though']], model: ['Even though it cost nuff, it a go help di whole community.', 'Even though it costs a lot, it will help the whole community.'] },
      { bot: ['So wah yuh propose?', 'So what do you propose?'], kw: [['so', 'talk', 'mek wi']], model: ['So mek wi talk to di higglers first.', 'So let’s talk to the vendors first.'] },
    ] },
  ] },
  mfe: { scenarios: [
    { ...B1, title: 'Telefonn-la pa marse', setting: 'A phone shop in Port Louis.', turns: [
      { bot: ['Kouma mo kapav ed ou?', 'How can I help you?'], kw: [['aste'], ['pa marse', 'pa pe marse']], model: ['Mo ti aste sa telefonn-la yer, me li pa marse.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Ou ena resi?', 'Do you have the receipt?'], kw: [['wi', 'ala']], model: ['Wi, ala li.', 'Yes, here it is.'] },
      { bot: ['Ou anvi enn lot telefonn ouswa ou kas?', 'Would you like another phone or your money?'], kw: [['lot', 'kas', 'anvi']], model: ['Mo anvi enn lot telefonn, silvouple.', 'I’d like another phone, please.'] },
    ] },
    { ...B2, title: 'Enn zour laplaz', setting: 'Two friends planning a day at Flic en Flac beach.', turns: [
      { bot: ['Nou al laplaz samdi?', 'Shall we go to the beach on Saturday?'], kw: [['si'], ['pou']], model: ['Si lapli pa tonbe, nou pou ale.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ek si lapli tonbe?', 'And if it rains?'], kw: [['res', 'lakaz', 'get']], model: ['Si lapli tonbe, nou pou res lakaz get enn fim.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Kisannla pou kondir?', 'Who will drive?'], kw: [['kondir'], ['pey', 'lesans']], model: ['Mwa mo pou kondir, me ou pou pey lesans.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Nouvo bazar-la', setting: 'A village council meeting about a new market.', turns: [
      { bot: ['Ki ou panse lor nouvo bazar-la?', 'What do you think about the new market?'], kw: [['me']], model: ['Li bon, me nou bizin panse lor bann marsan.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Serten dimounn dir li tro ser.', 'Some people say it’s too expensive.'], kw: [['mem si']], model: ['Mem si li ser, li pou ed tou vilaz.', 'Even though it’s expensive, it will help the whole village.'] },
      { bot: ['Alor, ki ou propoze?', 'So what do you propose?'], kw: [['alor', 'propoze', 'koz']], model: ['Alor mo propoze ki nou koz ar bann marsan avan.', 'So I propose that we talk with the traders first.'] },
    ] },
  ] },
  gcf: { scenarios: [
    { ...B1, title: 'Téléfòn-la pa ka maché', setting: 'A phone shop in Pointe-à-Pitre.', turns: [
      { bot: ['Kijan mwen pé édé-w?', 'How can I help you?'], kw: [['achté', 'achte'], ['pa ka maché', 'pa ka mache', 'pa ka travay']], model: ['Mwen achté téléfòn-lasa yè, mé i pa ka maché.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Ou ni tikè-la?', 'Do you have the receipt?'], kw: [['wi']], model: ['Wi, i la.', 'Yes, here it is.'] },
      { bot: ['Ou vlé on dòt téléfòn oben lajan a-w?', 'Do you want another phone or your money?'], kw: [['dòt', 'dot', 'lajan', 'vlé', 'vle']], model: ['Mwen vlé on dòt téléfòn, souplé.', 'I’d like another phone, please.'] },
    ] },
    { ...B2, title: 'On jou bò lanmè', setting: 'Two friends planning a day at Sainte-Anne beach.', turns: [
      { bot: ['Nou ka ay bò lanmè sanmdi?', 'Are we going to the seaside on Saturday?'], kw: [['si'], ['ké', 'ke']], model: ['Si lapli pa tonbé, nou ké ay.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['É si lapli tonbé?', 'And if it rains?'], kw: [['rété', 'rete', 'lakay', 'gadé', 'gade']], model: ['Si lapli tonbé, nou ké rété lakay gadé on fim.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Kimoun ké kondui?', 'Who will drive?'], kw: [['kondui'], ['péyé', 'peye', 'lésans', 'lesans']], model: ['Mwen ké kondui, mé ou ké péyé lésans.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Nouvo maché-la', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['Ki sa ou ka pansé di nouvo maché-la?', 'What do you think of the new market?'], kw: [['mé', 'me']], model: ['I bon, mé fò nou pansé a machann-la.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['Dé moun ka di i two chè.', 'Some people say it’s too expensive.'], kw: [['menmsi']], model: ['Menmsi i chè, i ké édé tout lavil-la.', 'Even though it’s expensive, it will help the whole town.'] },
      { bot: ['Kidonk, ki sa ou ka pwopozé?', 'So what do you propose?'], kw: [['kidonk', 'pwopozé', 'pwopoze', 'palé', 'pale']], model: ['Kidonk mwen ka pwopozé nou palé épi machann-la avan.', 'So I propose that we talk with the vendors first.'] },
    ] },
  ] },
  kri: { scenarios: [
    { ...B1, title: 'Di fon nɔ de wok', setting: 'A phone shop on Kissy Street, Freetown.', turns: [
      { bot: ['Wetin a go du fɔ yu?', 'What can I do for you?'], kw: [['bay'], ['nɔ de wok', 'no de wok', 'nɔ wok', 'pwɛl']], model: ['A bin bay dis fon yɛstade, bɔt i nɔ de wok.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Yu gɛt di risit?', 'Do you have the receipt?'], kw: [['yɛs', 'yes', 'na dis']], model: ['Yɛs, na dis.', 'Yes, here it is.'] },
      { bot: ['Yu want nyu wan ɔ yu want yu mɔni?', 'Do you want a new one or do you want your money?'], kw: [['nyu', 'mɔni', 'moni']], model: ['A want nyu wan, duya.', 'I want a new one, please.'] },
    ] },
    { ...B2, title: 'Satide na Lumley Bich', setting: 'Two friends planning a day at Lumley Beach.', turns: [
      { bot: ['Wi go go bich Satide?', 'Shall we go to the beach on Saturday?'], kw: [['if'], ['ren']], model: ['If ren nɔ fɔdɔm, wi go go.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ɛn if ren fɔdɔm?', 'And if it rains?'], kw: [['os', 'wach']], model: ['If ren fɔdɔm, wi go de na os wach fim.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Udat go drayv?', 'Who will drive?'], kw: [['drayv'], ['pe', 'fyul']], model: ['Mi go drayv, bɔt yu go pe fɔ di fyul.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Di nyu makit', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Wetin yu tink bɔt di nyu makit?', 'What do you think about the new market?'], kw: [['bɔt', 'bot']], model: ['I fayn, bɔt wi fɔ tink bɔt di uman dɛm we de sɛl de naw.', 'It’s good, but we must think about the women who sell there now.'] },
      { bot: ['Bɔt di gɔvmɛnt nɔ gɛt mɔni.', 'But the government has no money.'], kw: [['if']], model: ['If wi ɔl pe smɔl smɔl, wi go mek am.', 'If we all pay a little, we’ll manage it.'] },
      { bot: ['So wetin yu se wi fɔ du?', 'So what do you say we should do?'], kw: [['so', 'lɛ wi', 'le wi', 'tɔk']], model: ['So lɛ wi fɔs tɔk to di makit uman dɛm.', 'So let’s first talk to the market women.'] },
    ] },
  ] },
  kea: { scenarios: [
    { ...B1, title: 'Telefoni ka ta trabadja', setting: 'A phone shop in Plateau, Praia.', turns: [
      { bot: ['Modi ki N pode djuda-u?', 'How can I help you?'], kw: [['kumpra'], ['ka ta trabadja', 'ka ta']], model: ['N kumpra es telefoni onti, ma e ka ta trabadja.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Bu tene resibu?', 'Do you have the receipt?'], kw: [['sin']], model: ['Sin, el e li.', 'Yes, here it is.'] },
      { bot: ['Bu kre otu telefoni o bu dinheru?', 'Do you want another phone or your money?'], kw: [['otu', 'dinheru', 'kre']], model: ['N kre otu telefoni, pur favor.', 'I want another phone, please.'] },
    ] },
    { ...B2, title: 'Un dia na praia', setting: 'Two friends planning a day at Quebra Canela beach.', turns: [
      { bot: ['Nu ta bai praia sabadu?', 'Are we going to the beach on Saturday?'], kw: [['si'], ['ta']], model: ['Si ka txobe, nu ta bai.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['E si txobe?', 'And if it rains?'], kw: [['fika', 'kaza']], model: ['Si txobe, nu ta fika na kaza ta odja un filmi.', 'If it rains, we’ll stay home watching a film.'] },
      { bot: ['Kenha ki ta guia?', 'Who will drive?'], kw: [['guia'], ['paga', 'gazolina']], model: ['Ami N ta guia, ma bu ta paga gazolina.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Merkadu novu', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['Kuzé ki bu ta pensa di merkadu novu?', 'What do you think of the new market?'], kw: [['ma']], model: ['E bon, ma nu meste pensa na rabidantis.', 'It’s good, but we must think about the market traders.'] },
      { bot: ['Alguns algen ta fla ma e karu dimás.', 'Some people say it’s too expensive.'], kw: [['mésmu ki', 'mesmu ki']], model: ['Mésmu ki e karu, e ta djuda tudu bairu.', 'Even though it’s expensive, it will help the whole neighbourhood.'] },
      { bot: ['Pur isu, kuzé ki bu ta propoi?', 'So what do you propose?'], kw: [['pur isu', 'propoi', 'papia']], model: ['Pur isu N ta propoi pa nu papia ku rabidantis purmeru.', 'So I propose that we talk with the traders first.'] },
    ] },
  ] },
};
