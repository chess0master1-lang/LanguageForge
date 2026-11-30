// B1–C1 speaking role-plays for Lingala, Wolof, Twi, Oromo, Guarani, Nahuatl, Scottish Gaelic and Breton (only the levels each course was missing).
// B1: sort out a faulty purchase · B2: plan around a condition · C1: argue a position at a public meeting.
// Built on each course’s own B1–C1 grammar; authored for LanguageForge (original); pending native-speaker review.

const B1 = { level: 'B1', goal: 'Explain a problem with something you bought and choose a solution.' };
const B2 = { level: 'B2', goal: 'Make a plan that depends on conditions and share out the tasks.' };
const C1 = { level: 'C1', goal: 'Give a balanced opinion, answer an objection and propose a way forward.' };

export const EXT_ROLEPLAY_4 = {
  ln: { scenarios: [
    { ...B1, title: 'Telefone esalaka te', setting: 'A phone shop in Kinshasa.', turns: [
      { bot: ['Nakoki kosalisa yo ndenge nini?', 'How can I help you?'], kw: [['nasombaki', 'somba'], ['esalaka te', 'esali te']], model: ['Nasombaki telefone oyo lobi, kasi esalaka te.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Osombaki yango ntango nini?', 'When did you buy it?'], kw: [['lobi']], model: ['Nasombaki yango lobi.', 'I bought it yesterday.'] },
      { bot: ['Olingi telefone mosusu to mbongo na yo?', 'Do you want another phone or your money?'], kw: [['mosusu', 'mbongo']], model: ['Nalingi telefone mosusu, nabondeli yo.', 'I want another phone, please.'] },
    ] },
    { ...B2, title: 'Kotambola pembeni ya ebale', setting: 'Two friends planning a walk by the river.', turns: [
      { bot: ['Tokende kotambola pembeni ya ebale lobi?', 'Shall we go for a walk by the river tomorrow?'], kw: [['soki'], ['toko']], model: ['Soki mbula enoki te, tokokende.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Mpe soki mbula enoki?', 'And if it rains?'], kw: [['tikala', 'ndako', 'tala']], model: ['Soki mbula enoki, tokotikala na ndako totala filme.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Nani akokumba motuka?', 'Who will drive the car?'], kw: [['kumba'], ['futa', 'esanse']], model: ['Ngai nakokumba motuka, kasi yo okofuta esanse.', 'I’ll drive the car, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Zando ya sika', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['Okanisi nini mpo na zando ya sika?', 'What do you think about the new market?'], kw: [['kasi']], model: ['Ezali malamu, kasi esengeli tokanisa mpo na bateki.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Basusu balobi ete ntalo na yango eleki.', 'Some say it costs too much.'], kw: [['atako']], model: ['Atako ntalo na yango eleki, ekosalisa engumba mobimba.', 'Although it costs a lot, it will help the whole town.'] },
      { bot: ['Yango wana, olobi nini?', 'So what do you say?'], kw: [['yango wana', 'tosolola']], model: ['Yango wana, tosolola liboso na bateki.', 'So let’s first talk with the sellers.'] },
    ] },
  ] },
  wo: { scenarios: [
    { ...B2, title: 'Dem géej gaawu', setting: 'Two friends planning a day at the beach in Dakar.', turns: [
      { bot: ['Ndax dinañu dem géej gaawu?', 'Are we going to the beach on Saturday?'], kw: [['bu'], ['taw']], model: ['Bu taw nee, duñu dem.', 'If it rains, we won’t go.'] },
      { bot: ['Kon lan lañuy def bu taw nee?', 'So what will we do if it rains?'], kw: [['toog', 'kër', 'ker', 'seetaan']], model: ['Bu taw nee, dinañu toog ci kër gi seetaan film.', 'If it rains, we’ll stay at home and watch a film.'] },
      { bot: ['Kan moo ciy dawal oto bi?', 'Who will drive the car?'], kw: [['dawal'], ['fey', 'esãs', 'esans']], model: ['Man maa ciy dawal, waaye yaw nga ciy fey esãs.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Marse bu bees bi', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['Lu nga xalaat ci marse bu bees bi?', 'What do you think of the new market?'], kw: [['waaye']], model: ['Baax na, waaye war nañu xalaat ci jaaykat yi.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Ñenn ñi ne dafa jafe lool.', 'Some say it’s very expensive.'], kw: [['donte']], model: ['Donte dafa jafe, dina dimbali dëkk bi yépp.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Moo tax, lan nga digle?', 'So what do you advise?'], kw: [['moo tax', 'waxtaan']], model: ['Moo tax, nañu waxtaan ak jaaykat yi bala nuy tàmbali.', 'So let’s talk with the sellers before we start.'] },
    ] },
  ] },
  tw: { scenarios: [
    { ...B1, title: 'Fon no nyɛ adwuma', setting: 'A phone shop in Kumasi.', turns: [
      { bot: ['Mɛyɛ dɛn aboa wo?', 'How can I help you?'], kw: [['metɔɔ', 'tɔ'], ['nyɛ adwuma', 'ɛnyɛ', 'nye']], model: ['Metɔɔ fon yi nnɛra, nanso ɛnyɛ adwuma.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Wotɔɔ no da bɛn?', 'When did you buy it?'], kw: [['nnɛra', 'nnera']], model: ['Metɔɔ no nnɛra.', 'I bought it yesterday.'] },
      { bot: ['Wopɛ fon foforɔ anaa wo sika?', 'Do you want a new phone or your money?'], kw: [['foforɔ', 'fofor', 'sika']], model: ['Mepɛ fon foforɔ, mepa wo kyɛw.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Mpoano Memeneda', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Yɛnkɔ mpoano Memeneda?', 'Shall we go to the beach on Saturday?'], kw: [['sɛ', 'se'], ['bɛkɔ', 'beko']], model: ['Sɛ nsuo antɔ a, yɛbɛkɔ.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Na sɛ nsuo tɔ nso ɛ?', 'And if it rains?'], kw: [['tena', 'fie', 'hwɛ']], model: ['Sɛ nsuo tɔ a, yɛbɛtena fie ahwɛ sini.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Hwan na ɔbɛka kaa no?', 'Who will drive the car?'], kw: [['mɛka', 'meka'], ['tua', 'petro']], model: ['Me na mɛka, nanso wo na wobɛtua petro no.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Dwam foforɔ no', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Wodwene sɛn wɔ dwam foforɔ no ho?', 'What do you think about the new market?'], kw: [['nanso']], model: ['Ɛyɛ, nanso ɛsɛ sɛ yɛdwene adetɔnfoɔ no ho.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Ebinom ka sɛ ne bo yɛ den dodo.', 'Some say it’s too expensive.'], kw: [['ɛwom sɛ', 'ewom se']], model: ['Ɛwom sɛ ne bo yɛ den de, nanso ɛbɛboa kurow no nyinaa.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Enti, dɛn na wopɛ sɛ yɛyɛ?', 'So what do you want us to do?'], kw: [['enti', 'kasa']], model: ['Enti, yɛnkasa nkyerɛ adetɔnfoɔ no kane.', 'So let’s speak to the traders first.'] },
    ] },
  ] },
  om: { scenarios: [
    { ...B1, title: 'Bilbilli hin hojjetu', setting: 'A phone shop in Adama.', turns: [
      { bot: ['Akkamitti si gargaaruu danda\'a?', 'How can I help you?'], kw: [['bitadhe', 'bite'], ['hin hojjetu']], model: ['Bilbila kana kaleessa bitadhe, garuu hin hojjetu.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Yoom bitatte?', 'When did you buy it?'], kw: [['kaleessa']], model: ['Kaleessa bitadhe.', 'I bought it yesterday.'] },
      { bot: ['Bilbila haaraa barbaaddaa moo maallaqa kee?', 'Do you want a new phone or your money?'], kw: [['haaraa', 'maallaqa']], model: ['Bilbila haaraa barbaada, maaloo.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Haroo Bishooftuu', setting: 'Two friends planning a day at the lakes of Bishoftu.', turns: [
      { bot: ['Sanbata haroo Bishooftuu dhaquu ni dandeenyaa?', 'Can we go to the lake at Bishoftu on Saturday?'], kw: [['yoo'], ['deemna']], model: ['Yoo roobni hin roobne, ni deemna.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Yoo roobe hoo?', 'And if it rains?'], kw: [['mana', 'taa']], model: ['Yoo roobe, mana taa\'nee fiilmii ilaalla.', 'If it rains, we’ll stay at home and watch a film.'] },
      { bot: ['Eenyutu konkolaataa oofa?', 'Who will drive the car?'], kw: [['oofa'], ['kaffal', 'boba']], model: ['Ani nan oofa, garuu ati boba\'aa ni kaffalta.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Gabaa haaraa', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Waa\'ee gabaa haaraa maal yaadda?', 'What do you think about the new market?'], kw: [['garuu']], model: ['Gaarii dha, garuu waa\'ee daldaltootaa yaaduu qabna.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Namoonni tokko tokko baay\'ee qaali dha jedhu.', 'Some people say it’s very expensive.'], kw: [['ta\'us', 'tahus', 'taus']], model: ['Qaali ta\'us, magaalaa guutuu ni gargaara.', 'Even though it’s expensive, it will help the whole town.'] },
      { bot: ['Kanaafuu, maal yaada dhiyeessita?', 'So what do you propose?'], kw: [['kanaafuu', 'mari']], model: ['Kanaafuu, jalqaba daldaltoota wajjin haa mari\'annu.', 'So let’s first discuss it with the traders.'] },
    ] },
  ] },
  gn: { scenarios: [
    { ...B2, title: 'Ysyry rembe’ýpe', setting: 'Two friends planning a day by the river.', turns: [
      { bot: ['Jaha piko ysyry rembe’ýpe ko’ẽrõ?', 'Shall we go to the riverside tomorrow?'], kw: [['ramo'], ['jaháta', 'jahata']], model: ['Ndokýiramo, jaháta.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ha oky ramo katu?', 'And what if it rains?'], kw: [['pyta', 'ógape', 'ogape']], model: ['Oky ramo, japytáta ógape ha jahecha peteĩ película.', 'If it rains, we’ll stay at home and watch a film.'] },
      { bot: ['Máva piko omaneja?', 'Who will drive?'], kw: [['amaneja', 'maneja'], ['nafta', 'ehepyme']], model: ['Che amanejáta, ha nde ehepyme’ẽta nafta.', 'I’ll drive, and you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Mercado pyahu', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['Mba’épa ere pe mercado pyahu rehe?', 'What do you say about the new market?'], kw: [['ha katu']], model: ['Iporã, ha katu japensava’erã ñemuhára rehe.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['Oĩ he’íva hepyeterei.', 'Some say it’s very expensive.'], kw: [['jepe']], model: ['Hepy jepe, oipytyvõta opavavépe.', 'Even though it’s expensive, it will help everyone.'] },
      { bot: ['Upévare, mba’épa ere jajapova’erã?', 'So what do you say we should do?'], kw: [['upévare', 'upevare', 'ñañomongeta', 'nanomongeta']], model: ['Upévare, ñañomongeta raẽ ñemuhára ndive.', 'So let’s first talk with the vendors.'] },
    ] },
  ] },
  nah: { scenarios: [
    { ...B1, title: 'Tzayanqui in comitl', setting: 'A pottery stall at a village market.', turns: [
      { bot: ['Tlen ticnequi?', 'What do you want?'], kw: [['nicnequi'], ['occe', 'tzayanqui']], model: ['Nicnequi occe comitl. Inin tzayanqui.', 'I want another pot. This one is broken.'] },
      { bot: ['Quemman oticcouh?', 'When did you buy it?'], kw: [['yalhua']], model: ['Yalhua oniccouh.', 'I bought it yesterday.'] },
      { bot: ['Ticnequi occe comitl anozo motomin?', 'Do you want another pot or your money?'], kw: [['occe', 'tomin']], model: ['Nicnequi occe comitl, tlazohcamati.', 'I want another pot, thank you.'] },
    ] },
    { ...B2, title: 'Intla quiahuiz', setting: 'Two friends planning a trip to the market.', turns: [
      { bot: ['Tiyazqueh tianquizco moztla?', 'Shall we go to the market tomorrow?'], kw: [['intla']], model: ['Intla amo quiahuiz, tiyazqueh.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Auh intla quiahuiz?', 'And if it rains?'], kw: [['mocahuazqueh', 'tochan']], model: ['Intla quiahuiz, timocahuazqueh tochan.', 'If it rains, we’ll stay at home.'] },
      { bot: ['Ac quihuicaz in tlaxcalli?', 'Who will bring the tortillas?'], kw: [['nehuatl', 'niquihuicaz']], model: ['Nehuatl niquihuicaz in tlaxcalli, auh tehuatl tiquihuicaz in etl.', 'I’ll bring the tortillas, and you’ll bring the beans.'] },
    ] },
    { ...C1, title: 'Nahuatl ipan tlamachtiloyan', setting: 'A village meeting about teaching Nahuatl at school.', turns: [
      { bot: ['Monequi momachtiz nahuatl ipan tlamachtiloyan?', 'Should Nahuatl be taught at school?'], kw: [['quema', 'monequi']], model: ['Quema, monequi, zan monequi cualli tlamachtianimeh.', 'Yes, it’s needed, but good teachers are needed.'] },
      { bot: ['Cequimeh quihtoah amo monequi.', 'Some say it isn’t necessary.'], kw: [['macihui']], model: ['Macihui cequimeh quihtoah, in tlahtolli nemi ipan tochan.', 'Although some say so, the language lives in our homes.'] },
      { bot: ['Tlen ticnequi ticchihuazqueh?', 'What do you want us to do?'], kw: [['ma', 'titlahtocan']], model: ['Ma titlahtocan nahuatl ihuan topilhuan.', 'Let’s speak Nahuatl with our children.'] },
    ] },
  ] },
  gd: { scenarios: [
    { ...C1, title: 'Am margadh ùr', setting: 'A community council meeting about a new market.', turns: [
      { bot: ['Dè do bheachd air a’ mhargadh ùr?', 'What’s your opinion of the new market?'], kw: [['ach']], model: ['Tha e math, ach feumaidh sinn smaoineachadh air na reiceadairean.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Tha cuid ag ràdh gu bheil e ro dhaor.', 'Some say it’s too expensive.'], kw: [['ged a']], model: ['Ged a tha e daor, cuidichidh e am baile gu lèir.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Mar sin, dè tha thu a’ moladh?', 'So what do you recommend?'], kw: [['mar sin', 'bruidhinn']], model: ['Mar sin, bu chòir dhuinn bruidhinn ris na reiceadairean an toiseach.', 'So we should talk to the sellers first.'] },
    ] },
  ] },
  br: { scenarios: [
    { ...B2, title: 'D’an aod disadorn', setting: 'Two friends planning a day on the coast.', turns: [
      { bot: ['Ha mont a reomp d’an aod disadorn?', 'Shall we go to the coast on Saturday?'], kw: [['mar'], ['aimp']], model: ['Mar ne vez ket glav, ez aimp.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ha mar bez glav?', 'And if it rains?'], kw: [['chom', 'gêr', 'ger']], model: ['Mar bez glav, e chomimp er gêr da sellet ouzh ur film.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Piv a vleno?', 'Who will drive?'], kw: [['vleno'], ['paeo', 'esañs', 'esans']], model: ['Me a vleno, met te a baeo an esañs.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Ar marc’had nevez', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Petra a soñjez eus ar marc’had nevez?', 'What do you think of the new market?'], kw: [['met']], model: ['Mat eo, met ret eo deomp soñjal er werzherien.', 'It’s good, but we must think of the sellers.'] },
      { bot: ['Lod a lavar eo re ger.', 'Some say it’s too expensive.'], kw: [['daoust ma']], model: ['Daoust ma’z eo ker, e skoazello ar gêr a-bezh.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Dre se, petra a ginnigez?', 'So what do you propose?'], kw: [['dre se', 'komz']], model: ['Dre se, komzomp gant ar werzherien da gentañ.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
};
