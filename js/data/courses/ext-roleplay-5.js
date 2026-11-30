// B1–C1 speaking role-plays for Tigrinya, Maithili, Kabyle, Occitan, Taiwanese Hokkien, Hmong, Minangkabau, Ilocano, Hiligaynon and Tetum.
// B1: sort out a faulty purchase · B2: plan around a condition · C1: argue a position at a public meeting.
// Built on each course’s own B1–C1 grammar; authored for LanguageForge (original); pending native-speaker review.

const B1 = { level: 'B1', goal: 'Explain a problem with something you bought and choose a solution.' };
const B2 = { level: 'B2', goal: 'Make a plan that depends on conditions and share out the tasks.' };
const C1 = { level: 'C1', goal: 'Give a balanced opinion, answer an objection and propose a way forward.' };

export const EXT_ROLEPLAY_5 = {
  ti: { scenarios: [
    { ...B1, title: 'ተሌፎን ኣይሰርሕን', setting: 'A phone shop in Asmara.', turns: [
      { bot: ['ብኸመይ ክሕግዘካ?', 'bkemey kihgizeka? — How can I help you?'], kw: [['ገዚአ', 'gezi\'e', 'gezie'], ['ኣይሰርሕን', 'aysirhin']], model: ['እዚ ተሌፎን ትማሊ ገዚአዮ፣ ግን ኣይሰርሕን።', 'izi telefon timali gezi\'eyo, gin aysirhin. — I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['መዓስ ገዚእካዮ?', 'me\'as gezi\'kayo? — When did you buy it?'], kw: [['ትማሊ', 'timali']], model: ['ትማሊ ገዚአዮ።', 'timali gezi\'eyo. — I bought it yesterday.'] },
      { bot: ['ሓድሽ ተሌፎን ትደሊ ዶ ወይስ ገንዘብካ?', 'hadish telefon tideli do weys genzebka? — Do you want a new phone or your money?'], kw: [['ሓድሽ', 'hadish', 'ገንዘብ', 'genzeb']], model: ['ሓድሽ ተሌፎን እደሊ፣ በጃኻ።', 'hadish telefon idelli, bejaka. — I want a new phone, please.'] },
    ] },
    { ...B2, title: 'ናብ ምጽዋዕ', setting: 'Two friends planning a trip to Massawa.', turns: [
      { bot: ['ቀዳም ናብ ምጽዋዕ ንኺድ ዶ?', 'qedam nab mitswa\' nikid do? — Shall we go to Massawa on Saturday?'], kw: [['እንተ', 'inte'], ['ክንከይድ', 'kinkeyd']], model: ['እንተዘይዘኒቡ ክንከይድ ኢና።', 'intezeyzenibu kinkeyd ina. — If it doesn’t rain, we’ll go.'] },
      { bot: ['እንተዘኒቡኸ?', 'intezenibukhe? — And if it rains?'], kw: [['ገዛ', 'geza']], model: ['እንተዘኒቡ ኣብ ገዛ ክንጸንሕ ኢና።', 'intezenibu ab geza kintsenih ina. — If it rains, we’ll stay at home.'] },
      { bot: ['መን እዩ ዝዝውር?', 'men iyu zizewir? — Who will drive?'], kw: [['ኣነ', 'ane'], ['ክዝውር', 'kizewir']], model: ['ኣነ ክዝውር እየ፣ ግን ንስኻ ነዳዲ ክትከፍል ኢኻ።', 'ane kizewir iye, gin niska nedadi kitkefil ika. — I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'ሓድሽ ዕዳጋ', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['ብዛዕባ እቲ ሓድሽ ዕዳጋ እንታይ ትሓስብ?', 'bza\'ba iti hadish idaga intay tihasib? — What do you think about the new market?'], kw: [['ግን', 'gin']], model: ['ጽቡቕ እዩ፣ ግን ብዛዕባ ነጋዶ ክንሓስብ ኣለና።', 'tsibuq iyu, gin bza\'ba negado kinhasib alena. — It’s good, but we must think about the traders.'] },
      { bot: ['ገሊኦም ኣዝዩ ክቡር እዩ ይብሉ።', 'geli\'om azyu kibur iyu yiblu. — Some say it’s very expensive.'], kw: [['ዋላ እኳ', 'wala ika']], model: ['ዋላ እኳ ክቡር እንተኾነ፣ ንብዘላ ከተማ ክሕግዛ እዩ።', 'wala ika kibur intekhone, nibzela ketema kihigza iyu. — Although it’s expensive, it will help the whole town.'] },
      { bot: ['ስለዚ እንታይ ትሕብር?', 'slezi intay tihbir? — So what do you suggest?'], kw: [['ስለዚ', 'slezi']], model: ['ስለዚ ቅድም ምስ ነጋዶ ንዘራረብ።', 'slezi qidem mis negado nizerareb. — So let’s first talk with the traders.'] },
    ] },
  ] },
  mai: { scenarios: [
    { ...B1, title: 'फोन नहि चलैत अछि', setting: 'A phone shop in Darbhanga.', turns: [
      { bot: ['हम अहाँक की सहायता करू?', 'ham ahā̃k kī sahāytā karū? — How can I help you?'], kw: [['किनलहुँ', 'kinlahũ', 'kinlahu'], ['नहि', 'nahi']], model: ['हम काल्हि ई फोन किनलहुँ, मुदा ई नहि चलैत अछि।', 'ham kālhi ī phon kinlahũ, mudā ī nahi calait achi. — I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['अहाँ लग रसीद अछि?', 'ahā̃ lag rasīd achi? — Do you have the receipt?'], kw: [['हँ', 'hã', 'ha']], model: ['हँ, ई रहल।', 'hã, ī rahal. — Yes, here it is.'] },
      { bot: ['अहाँकेँ नव फोन चाही कि पाइ?', 'ahā̃kẽ nav phon cāhī ki pāi? — Do you want a new phone or the money?'], kw: [['नव', 'nav', 'पाइ', 'pai']], model: ['हमरा नव फोन चाही।', 'hamrā nav phon cāhī. — I want a new phone.'] },
    ] },
    { ...B2, title: 'शनि दिन मेला', setting: 'Two friends planning a day at the fair.', turns: [
      { bot: ['शनि दिन मेला चली?', 'śani din melā calī? — Shall we go to the fair on Saturday?'], kw: [['जँ', 'jã', 'ja'], ['चलब', 'calab']], model: ['जँ बरखा नहि होएत तँ चलब।', 'jã barkhā nahi hoet tã calab. — If it doesn’t rain, we’ll go.'] },
      { bot: ['आ जँ बरखा होएत तँ?', 'ā jã barkhā hoet tã? — And if it rains?'], kw: [['घर', 'ghar', 'रहब', 'rahab']], model: ['जँ बरखा होएत तँ घर मे रहब।', 'jã barkhā hoet tã ghar me rahab. — If it rains, we’ll stay at home.'] },
      { bot: ['गाड़ी के चलाओत?', 'gāṛī ke calāot? — Who will drive the car?'], kw: [['हम', 'ham'], ['चलाएब', 'calāeb', 'calaeb']], model: ['हम चलाएब, मुदा पेट्रोलक पाइ अहाँ देब।', 'ham calāeb, mudā peṭrolak pāi ahā̃ deb. — I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'नव बजार', setting: 'A town meeting about a new market.', turns: [
      { bot: ['नव बजारक बारे मे अहाँ की सोचैत छी?', 'nav bajārak bāre me ahā̃ kī socait chī? — What do you think about the new market?'], kw: [['मुदा', 'mudā', 'muda']], model: ['नीक अछि, मुदा दोकानदार सभक बारे मे सोचबाक चाही।', 'nīk achi, mudā dokāndār sabhak bāre me socbāk cāhī. — It’s good, but we should think about the shopkeepers.'] },
      { bot: ['किछु लोक कहैत छथि जे ई बड़ महग अछि।', 'kichu lok kahait chathi je ī baṛ mahag achi. — Some people say it’s very expensive.'], kw: [['यद्यपि', 'yadyapi']], model: ['यद्यपि ई महग अछि, तैयो पूरा शहरक मदति करत।', 'yadyapi ī mahag achi, taiyo pūrā śaharak madati karat. — Although it’s expensive, it will still help the whole town.'] },
      { bot: ['तेँ अहाँ की कहैत छी?', 'tẽ ahā̃ kī kahait chī? — So what do you say?'], kw: [['तेँ', 'tẽ', 'te']], model: ['तेँ पहिने दोकानदार सभ सँ गप करी।', 'tẽ pahine dokāndār sabh sã gap karī. — So let’s first talk with the shopkeepers.'] },
    ] },
  ] },
  kab: { scenarios: [
    { ...B1, title: 'Tilifun ur ixeddem ara', setting: 'A phone shop in Tizi Ouzou.', turns: [
      { bot: ['Amek ara k-ɛawneɣ?', 'How can I help you?'], kw: [['uɣeɣ', 'ugheg', 'ugeg'], ['ur ixeddem ara', 'ur ixeddem']], model: ['Uɣeɣ tilifun-agi iḍelli, maca ur ixeddem ara.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Melmi i t-tuɣeḍ?', 'When did you buy it?'], kw: [['iḍelli', 'idelli']], model: ['Uɣeɣ-t iḍelli.', 'I bought it yesterday.'] },
      { bot: ['Tebɣiḍ tilifun nniḍen neɣ idrimen-ik?', 'Do you want another phone or your money?'], kw: [['nniḍen', 'nniden', 'idrimen']], model: ['Bɣiɣ tilifun nniḍen, ma ulac aɣilif.', 'I want another phone, please.'] },
    ] },
    { ...B2, title: 'Ɣer lebḥer ass n sebt', setting: 'Two friends planning a day by the sea near Béjaïa.', turns: [
      { bot: ['Ad nruḥ ɣer lebḥer ass n sebt?', 'Shall we go to the sea on Saturday?'], kw: [['ma'], ['nruḥ', 'nruh']], model: ['Ma ur yewwit ara ugeffur, ad nruḥ.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ma yewwet ugeffur?', 'And if it rains?'], kw: [['qqim', 'uxxam']], model: ['Ma yewwet ugeffur, ad nqqim deg uxxam.', 'If it rains, we’ll stay at home.'] },
      { bot: ['Anwa ara yenhren?', 'Who will drive?'], kw: [['nhareɣ', 'nhareg', 'nhar'], ['ḥelseḍ', 'helsed', 'lesans']], model: ['Nekk ad nhareɣ, maca kečč ad tḥelseḍ lesans.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Ssuq amaynut', setting: 'A village assembly about a new market.', turns: [
      { bot: ['Acu i txemmeḍ ɣef ssuq amaynut?', 'What do you think about the new market?'], kw: [['maca']], model: ['Yelha, maca ilaq ad nxemmem ɣef yimsewqen.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Kra n medden qqaren yeɣla aṭas.', 'Some people say it’s very expensive.'], kw: [['ɣas akken', 'ghas akken', 'gas akken']], model: ['Ɣas akken yeɣla, ad iɛiwen taddart akk.', 'Although it’s expensive, it will help the whole village.'] },
      { bot: ['Ihi, d acu i d-tesumreḍ?', 'So what do you propose?'], kw: [['ihi', 'nmeslay']], model: ['Ihi, ad nmeslay qbel s yimsewqen.', 'So let’s first talk with the traders.'] },
    ] },
  ] },
  oc: { scenarios: [
    { ...B1, title: 'Lo telefòn fonciona pas', setting: 'A phone shop in Toulouse.', turns: [
      { bot: ['Cossí vos pòdi ajudar?', 'How can I help you?'], kw: [['crompat', 'crompèri', 'crompat'], ['fonciona pas', 'marcha pas']], model: ['Ai crompat aqueste telefòn ièr, mas fonciona pas.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Avètz lo tiquet?', 'Do you have the receipt?'], kw: [['òc', 'oc']], model: ['Òc, vaquí.', 'Yes, here it is.'] },
      { bot: ['Volètz un autre telefòn o vòstre argent?', 'Do you want another phone or your money?'], kw: [['autre', 'argent']], model: ['Voldriái un autre telefòn, se vos plai.', 'I’d like another phone, please.'] },
    ] },
    { ...B2, title: 'A la mar dissabte', setting: 'Two friends planning a day at the sea.', turns: [
      { bot: ['Anam a la mar dissabte?', 'Shall we go to the sea on Saturday?'], kw: [['se'], ['anarem']], model: ['Se plòu pas, anarem.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['E se plòu?', 'And if it rains?'], kw: [['demorarem', 'ostal']], model: ['Se plòu, demorarem a l’ostal per agachar un filme.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Qual menarà la veitura?', 'Who will drive the car?'], kw: [['menarai', 'menar'], ['pagaràs', 'pagaras', 'carburant']], model: ['Menarai ieu, mas tu pagaràs lo carburant.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Lo mercat nòu', setting: 'A town council meeting about a new market.', turns: [
      { bot: ['Qué ne pensatz del mercat nòu?', 'What do you think of the new market?'], kw: [['mas']], model: ['Es bon, mas nos cal pensar als mercadièrs.', 'It’s good, but we must think about the traders.'] },
      { bot: ['D’unes dison qu’es tròp car.', 'Some say it’s too expensive.'], kw: [['encara que']], model: ['Encara que siá car, ajudarà tota la vila.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Doncas, qué propausatz?', 'So what do you propose?'], kw: [['doncas', 'parlar', 'parlem']], model: ['Doncas, propausi que parlem d’en primièr amb los mercadièrs.', 'So I propose that we talk with the traders first.'] },
    ] },
  ] },
  nan: { scenarios: [
    { ...B1, title: '手機仔袂使用', setting: 'A phone shop in Taipei.', turns: [
      { bot: ['有啥物代誌？', 'ū siánn-mih tāi-tsì? — What can I do for you?'], kw: [['買', 'bé', 'be'], ['袂', 'bē', 'bue']], model: ['我昨昏買這支手機仔，毋過袂使用。', 'guá tsa-hng bé tsit ki tshiú-ki-á, m̄-koh bē sái-iōng. — I bought this mobile phone yesterday, but it doesn’t work.'] },
      { bot: ['你有發票無？', 'lí ū huat-phiò bô? — Do you have the receipt?'], kw: [['有', 'ū', 'u']], model: ['有，佇遮。', 'ū, tī tsia. — Yes, here.'] },
      { bot: ['你欲換一支新的，抑是欲退錢？', 'lí beh uānn tsi̍t ki sin--ê, ia̍h-sī beh thè-tsînn? — Do you want to swap it for a new one, or get your money back?'], kw: [['換', 'uānn', 'uann', '退錢', 'thè-tsînn', 'the-tsinn']], model: ['我欲換一支新的。', 'guá beh uānn tsi̍t ki sin--ê. — I’d like to swap it for a new one.'] },
    ] },
    { ...B2, title: '拜六去海邊', setting: 'Two friends planning a day at the seaside.', turns: [
      { bot: ['拜六咱來去海邊好無？', 'pài-la̍k lán lâi-khì hái-pinn hó bô? — Shall we go to the seaside on Saturday?'], kw: [['若', 'nā', 'na']], model: ['若無落雨，咱就去。', 'nā bô lo̍h-hōo, lán tō khì. — If it doesn’t rain, we’ll go.'] },
      { bot: ['若落雨咧？', 'nā lo̍h-hōo--leh? — And if it rains?'], kw: [['厝', 'tshù', 'tshu']], model: ['若落雨，咱就蹛厝看電影。', 'nā lo̍h-hōo, lán tō tuà tshù khuànn tiān-iánn. — If it rains, we’ll stay home and watch a film.'] },
      { bot: ['啥人欲駛車？', 'siánn-lâng beh sái-tshia? — Who will drive?'], kw: [['駛', 'sái', 'sai']], model: ['我來駛，毋過油錢你出。', 'guá lâi sái, m̄-koh iû-tsînn lí tshut. — I’ll drive, but you pay for the fuel.'] },
    ] },
    { ...C1, title: '新的市場', setting: 'A neighbourhood meeting about a new market.', turns: [
      { bot: ['你對新的市場有啥物看法？', 'lí tuì sin ê tshī-tiûnn ū siánn-mih khuànn-huat? — What’s your view of the new market?'], kw: [['毋過', 'm̄-koh', 'm-koh']], model: ['真好，毋過咱愛想著遐的頭家。', 'tsin hó, m̄-koh lán ài siūnn-tio̍h hia ê thâu-ke. — It’s good, but we must think of the stallholders.'] },
      { bot: ['有人講傷貴。', 'ū lâng kóng siunn kuì. — Some people say it’s too expensive.'], kw: [['雖然', 'sui-jiân', 'sui-jian']], model: ['雖然較貴，毋過對規个城市有幫助。', 'sui-jiân khah kuì, m̄-koh tuì kui-ê siânn-tshī ū pang-tsōo. — Although it’s more expensive, it helps the whole city.'] },
      { bot: ['所以你的建議是啥物？', 'sóo-í lí ê kiàn-gī sī siánn-mih? — So what is your suggestion?'], kw: [['所以', 'sóo-í', 'soo-i']], model: ['所以咱先佮頭家參詳。', 'sóo-í lán sing kah thâu-ke tsham-siông. — So let’s first discuss it with the stallholders.'] },
    ] },
  ] },
  hmn: { scenarios: [
    { ...B1, title: 'Xov tooj tsis ua haujlwm', setting: 'A phone shop in St Paul, Minnesota.', turns: [
      { bot: ['Kuv pab tau koj li cas?', 'How can I help you?'], kw: [['yuav'], ['tsis ua haujlwm', 'tsis siv tau']], model: ['Nag hmo kuv yuav lub xov tooj no, tiam sis nws tsis ua haujlwm.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Koj yuav thaum twg?', 'When did you buy it?'], kw: [['nag hmo']], model: ['Kuv yuav nag hmo.', 'I bought it yesterday.'] },
      { bot: ['Koj puas xav tau lub tshiab los yog koj cov nyiaj?', 'Do you want a new one or your money?'], kw: [['tshiab', 'nyiaj']], model: ['Kuv xav tau lub tshiab.', 'I want a new one.'] },
    ] },
    { ...B2, title: 'Mus nuv ntses', setting: 'Two friends planning a fishing trip.', turns: [
      { bot: ['Hnub rau peb mus nuv ntses puas tau?', 'Can we go fishing on Saturday?'], kw: [['yog tias'], ['yuav mus']], model: ['Yog tias tsis los nag, peb yuav mus.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Yog tias los nag ne?', 'And if it rains?'], kw: [['tsev']], model: ['Yog tias los nag, peb yuav nyob tsev saib yeeb yaj kiab.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Leej twg yuav tsav tsheb?', 'Who will drive?'], kw: [['tsav'], ['them', 'roj']], model: ['Kuv yuav tsav, tiam sis koj them nqi roj.', 'I’ll drive, but you pay for the gas.'] },
    ] },
    { ...C1, title: 'Lub khw tshiab', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Koj xav li cas txog lub khw tshiab?', 'What do you think about the new market?'], kw: [['tiam sis']], model: ['Zoo, tiam sis peb yuav tsum xav txog cov neeg muag khoom.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Ib txhia hais tias kim dhau.', 'Some say it’s too expensive.'], kw: [['txawm tias']], model: ['Txawm tias kim, nws yuav pab tag nrho lub zej zog.', 'Even though it’s expensive, it will help the whole community.'] },
      { bot: ['Yog li ntawd, koj xav kom peb ua li cas?', 'So what do you want us to do?'], kw: [['yog li ntawd', 'tham']], model: ['Yog li ntawd, peb cia li tham nrog cov neeg muag khoom ua ntej.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  min: { scenarios: [
    { ...B1, title: 'HP indak iduik', setting: 'A phone shop in Padang.', turns: [
      { bot: ['Baa ambo bisa manolong?', 'How can I help?'], kw: [['bali'], ['indak']], model: ['Patang ambo mambali HP ko, tapi indak iduik.', 'Yesterday I bought this phone, but it doesn’t turn on.'] },
      { bot: ['Bilo ang bali?', 'When did you buy it?'], kw: [['patang']], model: ['Ambo bali patang.', 'I bought it yesterday.'] },
      { bot: ['Ang nio HP baru atau pitih baliak?', 'Do you want a new phone or your money back?'], kw: [['baru', 'pitih']], model: ['Ambo nio HP baru.', 'I want a new phone.'] },
    ] },
    { ...B2, title: 'Ka pantai hari Sabtu', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Sabtu awak pai ka pantai?', 'Shall we go to the beach on Saturday?'], kw: [['kok'], ['ka pai']], model: ['Kok indak hujan, awak ka pai.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Kok hujan baa?', 'And if it rains?'], kw: [['rumah', 'tingga']], model: ['Kok hujan, awak tingga di rumah sambia manonton film.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Sia nan ka mambao oto?', 'Who will drive the car?'], kw: [['mambao'], ['bayia', 'minyak']], model: ['Ambo nan mambao, tapi ang nan mambayia minyak.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Pasa baru', setting: 'A village meeting about a new market.', turns: [
      { bot: ['Baa pandapek ang tantang pasa baru?', 'What’s your opinion on the new market?'], kw: [['tapi']], model: ['Rancak, tapi awak harus mamikiakan urang manggaleh.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Ado nan mangatoan maha bana.', 'Some say it’s very expensive.'], kw: [['walaupun']], model: ['Walaupun maha, pasa ko ka manolong saluruah kota.', 'Although it’s expensive, this market will help the whole town.'] },
      { bot: ['Jadi, baa usua ang?', 'So what’s your proposal?'], kw: [['jadi', 'baiyo', 'mupakaik']], model: ['Jadi, awak baiyo jo urang manggaleh dulu.', 'So let’s discuss it with the traders first.'] },
    ] },
  ] },
  ilo: { scenarios: [
    { ...B1, title: 'Saan nga agandar ti cellphone', setting: 'A phone shop in Laoag.', turns: [
      { bot: ['Ania ti maitulongko?', 'How can I help?'], kw: [['ginatangko', 'gatang'], ['saan', 'di']], model: ['Ginatangko daytoy a cellphone idi kalman, ngem saan nga agandar.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Adda resibom?', 'Do you have a receipt?'], kw: [['wen']], model: ['Wen, adtoy.', 'Yes, here it is.'] },
      { bot: ['Kayatmo ti baro wenno ti kuartam?', 'Do you want a new one or your money?'], kw: [['baro', 'kuarta']], model: ['Kayatko ti baro, pangngaasim.', 'I want a new one, please.'] },
    ] },
    { ...B2, title: 'Iti baybay inton Sabado', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Mapantayo iti baybay inton Sabado?', 'Shall we go to the beach on Saturday?'], kw: [['no'], ['mapan']], model: ['No saan nga agtudo, mapantayo.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ket no agtudo?', 'And if it rains?'], kw: [['balay', 'agtalinaed']], model: ['No agtudo, agtalinaedtayo iti balay ket agbuya iti pelikula.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Siasino ti agmaneho?', 'Who will drive?'], kw: [['agmaneho'], ['agbayad', 'gasolina']], model: ['Siak ti agmaneho, ngem sika ti agbayad iti gasolina.', 'I’ll drive, but you’ll pay for the gas.'] },
    ] },
    { ...C1, title: 'Ti baro a tiendaan', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Ania ti panagkunam maipapan iti baro a tiendaan?', 'What’s your view about the new market?'], kw: [['ngem']], model: ['Nasayaat, ngem masapul a panunotentayo dagiti aglaklako.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['Kuna ti dadduma a nangina unay.', 'Some say it’s very expensive.'], kw: [['uray no']], model: ['Uray no nangina, makatulong iti intero nga ili.', 'Even though it’s expensive, it will help the whole town.'] },
      { bot: ['Isu nga ania ti singasingmo?', 'So what is your suggestion?'], kw: [['isu nga', 'agsarita']], model: ['Isu nga agsaritatayo nga umuna kadagiti aglaklako.', 'So let’s first talk with the vendors.'] },
    ] },
  ] },
  hil: { scenarios: [
    { ...B1, title: 'Indi nagagamit ang cellphone', setting: 'A phone shop in Iloilo City.', turns: [
      { bot: ['Ano ang mabulig ko?', 'How can I help?'], kw: [['ginbakal', 'bakal'], ['indi']], model: ['Ginbakal ko ini nga cellphone kahapon, pero indi nagagamit.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['May resibo ka?', 'Do you have a receipt?'], kw: [['huo']], model: ['Huo, ari.', 'Yes, here.'] },
      { bot: ['Gusto mo bag-o ukon ang kuarta mo?', 'Do you want a new one or your money?'], kw: [['bag-o', 'kuarta']], model: ['Gusto ko bag-o, palihog.', 'I want a new one, please.'] },
    ] },
    { ...B2, title: 'Sa baybay sa Sabado', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Makadto kita sa baybay sa Sabado?', 'Shall we go to the beach on Saturday?'], kw: [['kon'], ['makadto']], model: ['Kon indi mag-ulan, makadto kita.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Kag kon mag-ulan?', 'And if it rains?'], kw: [['balay', 'puyo']], model: ['Kon mag-ulan, magapuyo lang kita sa balay kag magtan-aw sine.', 'If it rains, we’ll just stay home and watch a film.'] },
      { bot: ['Sin-o ang magmaneho?', 'Who will drive?'], kw: [['magmaneho'], ['magbayad', 'gasolina']], model: ['Ako ang magmaneho, pero ikaw ang magbayad sang gasolina.', 'I’ll drive, but you’ll pay for the gas.'] },
    ] },
    { ...C1, title: 'Ang bag-o nga merkado', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Ano ang imo panghunahuna parte sa bag-o nga merkado?', 'What do you think about the new market?'], kw: [['pero']], model: ['Maayo, pero dapat naton hunahunaon ang mga manugbaligya.', 'It’s good, but we should think about the vendors.'] },
      { bot: ['Ang iban nagasiling nga mahal gid.', 'Some say it’s very expensive.'], kw: [['bisan']], model: ['Bisan mahal, makabulig ini sa bug-os nga banwa.', 'Even though it’s expensive, it will help the whole town.'] },
      { bot: ['Gani, ano ang imo ginapanugyan?', 'So what do you propose?'], kw: [['gani', 'istoryahan']], model: ['Gani, istoryahan anay naton ang mga manugbaligya.', 'So let’s first talk to the vendors.'] },
    ] },
  ] },
  tet: { scenarios: [
    { ...B1, title: 'Telefone la funsiona', setting: 'A phone shop in Dili.', turns: [
      { bot: ['Ha\'u bele ajuda ita oinsá?', 'How can I help you?'], kw: [['sosa'], ['la funsiona', 'la serbisu']], model: ['Ha\'u sosa telefone ida-ne\'e horiseik, maibé nia la funsiona.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Ita iha resibu?', 'Do you have the receipt?'], kw: [['loos']], model: ['Loos, ne\'e.', 'Yes, here.'] },
      { bot: ['Ita hakarak telefone foun ka osan?', 'Do you want a new phone or the money?'], kw: [['foun', 'osan']], model: ['Ha\'u hakarak telefone foun.', 'I want a new phone.'] },
    ] },
    { ...B2, title: 'Bá tasi-ibun Sábadu', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Sábadu ita bá tasi-ibun?', 'Shall we go to the beach on Saturday?'], kw: [['se'], ['sei', 'bá', 'ba']], model: ['Se udan la tun, ita sei bá.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['No se udan tun?', 'And if it rains?'], kw: [['hela', 'uma']], model: ['Se udan tun, ita sei hela iha uma haree filme.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Sé mak sei lori karreta?', 'Who will drive the car?'], kw: [['lori'], ['selu', 'gazolina']], model: ['Ha\'u mak lori, maibé ita mak selu gazolina.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Merkadu foun', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Ita-nia hanoin kona-ba merkadu foun oinsá?', 'What is your view about the new market?'], kw: [['maibé', 'maibe']], model: ['Di\'ak, maibé ita tenke hanoin kona-ba fa\'an-na\'in sira.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Ema balu dehan karun liu.', 'Some people say it’s too expensive.'], kw: [['maske']], model: ['Maske karun, nia sei ajuda sidade tomak.', 'Even though it’s expensive, it will help the whole town.'] },
      { bot: ['Tan ne\'e, ita-nia proposta saida?', 'So what is your proposal?'], kw: [['tan ne\'e', 'tan nee', 'ko\'alia', 'koalia']], model: ['Tan ne\'e, ita ko\'alia uluk ho fa\'an-na\'in sira.', 'So let’s first talk with the sellers.'] },
    ] },
  ] },
};
