// B1–C1 speaking role-plays for Māori, Hawaiian, Samoan, Tongan and Fijian (only the levels each course was missing).
// B1: return a faulty purchase · B2: plan around a condition · C1: argue a position at a public meeting.
// Built on each course’s own B1–C1 grammar; authored for LanguageForge (original); pending native-speaker review.

const B1 = { level: 'B1', goal: 'Explain a problem with something you bought and choose a solution.' };
const B2 = { level: 'B2', goal: 'Make a plan that depends on conditions and share out the tasks.' };
const C1 = { level: 'C1', goal: 'Give a balanced opinion, answer an objection and propose a way forward.' };

export const EXT_ROLEPLAY_2 = {
  mi: { scenarios: [
    { ...B2, title: 'Ki te tātahi', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Ka haere tātou ki te tātahi ā te Rāhoroi?', 'Shall we go to the beach on Saturday?'], kw: [['ki te'], ['ka']], model: ['Ki te kore e ua, ka haere tātou.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ā, ki te ua?', 'And if it rains?'], kw: [['noho', 'kāinga', 'kainga', 'mātakitaki']], model: ['Ki te ua, ka noho tātou ki te kāinga ki te mātakitaki kiriata.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Mā wai e taraiwa?', 'Who will drive?'], kw: [['māku', 'maku', 'taraiwa'], ['utu', 'penehīni', 'penehini']], model: ['Māku e taraiwa, engari māu e utu te penehīni.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Te mākete hou', setting: 'A community meeting on the marae about a new market.', turns: [
      { bot: ['He aha ō whakaaro mō te mākete hou?', 'What do you think of the new market?'], kw: [['engari']], model: ['He pai, engari me whakaaro tātou ki ngā kaihokohoko.', 'It’s good, but we should think about the traders.'] },
      { bot: ['E ai ki ētahi, he nui rawa te utu.', 'Some say it costs too much.'], kw: [['ahakoa']], model: ['Ahakoa he nui te utu, ka āwhina i te hapori katoa.', 'Although it costs a lot, it will help the whole community.'] },
      { bot: ['Nō reira, he aha tō whakaaro?', 'So what do you suggest?'], kw: [['nō reira', 'no reira', 'kōrero', 'korero']], model: ['Nō reira me kōrero tātou ki ngā kaihokohoko i te tuatahi.', 'So we should talk with the traders first.'] },
    ] },
  ] },
  haw: { scenarios: [
    { ...B2, title: 'I kahakai i ka Pōʻaono', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['E hele ana kāua i kahakai i ka Pōʻaono?', 'Shall we two go to the beach on Saturday?'], kw: [['inā', 'ina'], ['hele']], model: ['Inā ʻaʻole e ua ana, e hele ana kāua.', 'If it isn’t raining, we’ll go.'] },
      { bot: ['A inā e ua ana?', 'And if it rains?'], kw: [['noho', 'hale']], model: ['Inā e ua ana, e noho ana kāua ma ka hale e nānā i kekahi kiʻiʻoniʻoni.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Na wai e kalaiwa?', 'Who will drive?'], kw: [['naʻu', 'nau', 'kalaiwa'], ['uku', 'ʻaila', 'aila']], model: ['Naʻu e kalaiwa, akā nāu e uku i ka ʻaila.', 'I’ll drive, but you’ll pay for the gas.'] },
    ] },
    { ...C1, title: 'Ka mākeke hou', setting: 'A community meeting about a new market.', turns: [
      { bot: ['He aha kou manaʻo no ka mākeke hou?', 'What do you think of the new market?'], kw: [['akā', 'aka']], model: ['Maikaʻi, akā pono kākou e noʻonoʻo i ka poʻe kūʻai aku.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Wahi a kekahi poʻe, pipiʻi loa.', 'Some people say it’s very expensive.'], kw: [['ʻoiai', 'oiai']], model: ['ʻOiai pipiʻi, e kōkua ana ia i ke kaiāulu holoʻokoʻa.', 'Although it’s expensive, it will help the whole community.'] },
      { bot: ['No laila, he aha kou manaʻo e hana ai?', 'So what do you suggest we do?'], kw: [['no laila', 'kamaʻilio', 'kamailio']], model: ['No laila, e kamaʻilio mua kākou me ka poʻe kūʻai aku.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  sm: { scenarios: [
    { ...B1, title: 'E lē galue le telefoni', setting: 'A phone shop in Apia.', turns: [
      { bot: ['E fa\'apefea ona ou fesoasoani ia te oe?', 'How can I help you?'], kw: [['fa\'atau', 'faatau'], ['lē galue', 'le galue']], model: ['Sa ou fa\'atauina lenei telefoni ananafi, ae e lē galue.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['E iai sau lisiti?', 'Do you have a receipt?'], kw: [['ioe']], model: ['Ioe, o lenei.', 'Yes, here it is.'] },
      { bot: ['E te mana\'o i se telefoni fou po\'o lau tupe?', 'Do you want a new phone or your money?'], kw: [['fou', 'tupe']], model: ['Ou te mana\'o i se telefoni fou, fa\'amolemole.', 'I’d like a new phone, please.'] },
    ] },
    { ...B2, title: 'I le matāfaga', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Tatou ō i le matāfaga i le Aso To\'ona\'i?', 'Shall we go to the beach on Saturday?'], kw: [['afai'], ['lē timu', 'le timu']], model: ['Afai e lē timu, o le a tatou ō.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ae afai e timu?', 'And if it rains?'], kw: [['nonofo', 'nofo', 'fale']], model: ['Afai e timu, o le a tatou nonofo i le fale ma matamata i se tifaga.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['O ai e ave le ta\'avale?', 'Who will drive the car?'], kw: [['a\'u', 'au', 'ave'], ['totogi', 'penisini']], model: ['O a\'u e ave, ae o oe e totogi le penisini.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'O le maketi fou', setting: 'A village meeting about a new market.', turns: [
      { bot: ['O le ā sou manatu i le maketi fou?', 'What is your opinion of the new market?'], kw: [['ae']], model: ['E lelei, ae e tatau ona tatou mafaufau i le au fa\'atau.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['O nisi e fai mai e taugatā tele.', 'Some say it’s too expensive.'], kw: [['e ui lava']], model: ['E ui lava e taugatā, ae o le a fesoasoani i le nu\'u atoa.', 'Although it’s expensive, it will help the whole village.'] },
      { bot: ['O lea, o le ā sau fautuaga?', 'So what is your suggestion?'], kw: [['o lea', 'talanoa']], model: ['O lea, ia tatou talanoa muamua ma le au fa\'atau.', 'So let’s talk with the vendors first.'] },
    ] },
  ] },
  to: { scenarios: [
    { ...B1, title: '\'Oku \'ikai ngāue \'a e telefoni', setting: 'A phone shop in Nuku\'alofa.', turns: [
      { bot: ['Ko e hā te u lava \'o tokoni atu ai?', 'How can I help you?'], kw: [['fakatau'], ['\'ikai', 'ikai']], model: ['Na\'a ku fakatau \'a e telefoni ko \'eni \'aneafi, ka \'oku \'ikai ke ngāue.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['\'Oku \'i ai ho\'o lisiti?', 'Do you have a receipt?'], kw: [['\'io', 'io']], model: ['\'Io, ko \'eni.', 'Yes, here it is.'] },
      { bot: ['\'Oku ke fiema\'u ha telefoni fo\'ou pe ko ho\'o pa\'anga?', 'Do you want a new phone or your money?'], kw: [['fo\'ou', 'foou', 'pa\'anga', 'paanga']], model: ['\'Oku ou fiema\'u ha telefoni fo\'ou, kātaki.', 'I’d like a new phone, please.'] },
    ] },
    { ...B2, title: 'Ki he matātahi', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Te tau \'alu ki he matātahi \'i he Tokonaki?', 'Shall we go to the beach on Saturday?'], kw: [['kapau']], model: ['Kapau \'e \'ikai \'uha, te tau \'alu.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Pea kapau \'e \'uha?', 'And if it rains?'], kw: [['nofo', '\'api', 'api']], model: ['Kapau \'e \'uha, te tau nofo \'i \'api \'o mamata faiva.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ko hai te ne faka\'uli?', 'Who will drive?'], kw: [['faka\'uli', 'fakauli'], ['totongi', 'penisini']], model: ['Ko au te u faka\'uli, ka ko koe te ke totongi \'a e penisini.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Ko e maketi fo\'ou', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Ko e hā ho\'o fakakaukau ki he maketi fo\'ou?', 'What do you think about the new market?'], kw: [['ka']], model: ['\'Oku lelei, ka kuo pau ke tau fakakaukau ki he kau fakatau.', 'It’s good, but we must think about the vendors.'] },
      { bot: ['\'Oku pehē \'e he ni\'ihi \'oku mamafa \'aupito.', 'Some say it’s very expensive.'], kw: [['neongo']], model: ['Neongo \'oku mamafa, te ne tokoni ki he kolo kotoa.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Ko ia ai, ko e hā ho\'o fokotu\'u?', 'So what do you propose?'], kw: [['ko ia ai', 'talanoa']], model: ['Ko ia ai, tau talanoa \'uluaki mo e kau fakatau.', 'So let’s talk with the vendors first.'] },
    ] },
  ] },
  fj: { scenarios: [
    { ...B1, title: 'E sega ni cakacaka na talevoni', setting: 'A phone shop in Suva.', turns: [
      { bot: ['Au na vukei iko vakacava?', 'How can I help you?'], kw: [['volia'], ['sega']], model: ['Au a volia na talevoni oqo nanoa, ia e sega ni cakacaka.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['E tiko na nomu risiti?', 'Do you have a receipt?'], kw: [['io']], model: ['Io, oqo.', 'Yes, here it is.'] },
      { bot: ['O via taura e dua na talevoni vou se nomu ilavo?', 'Do you want a new phone or your money?'], kw: [['vou', 'ilavo']], model: ['Au via taura e dua na talevoni vou, kerekere.', 'I’d like a new phone, please.'] },
    ] },
    { ...B2, title: 'I matasawa', setting: 'Two friends planning a day at the beach.', turns: [
      { bot: ['Eda na lako i matasawa ena Vakarauwai?', 'Shall we go to the beach on Saturday?'], kw: [['kevaka'], ['sega']], model: ['Kevaka e sega ni tau na uca, eda na lako.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Ia kevaka e tau na uca?', 'And if it rains?'], kw: [['tiko', 'vale']], model: ['Kevaka e tau na uca, eda na tiko ga e vale ka sarava e dua na iyaloyalo.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['O cei ena draiva?', 'Who will drive?'], kw: [['draiva'], ['saumi', 'benisini']], model: ['Au na draiva, ia o iko na saumi na benisini.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Na makete vou', setting: 'A town meeting about a new market.', turns: [
      { bot: ['Na cava na nomu nanuma me baleta na makete vou?', 'What is your view about the new market?'], kw: [['ia']], model: ['E vinaka, ia me da nanumi ira na dau volivoli.', 'It’s good, but we should think about the vendors.'] },
      { bot: ['E so era kaya ni saulevu sara.', 'Some say it’s very expensive.'], kw: [['dina ga ni']], model: ['Dina ga ni e saulevu, ena veivuke vua na koro taucoko.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['O koya gona, na cava o vakatututa?', 'So what do you propose?'], kw: [['o koya gona', 'veivosaki']], model: ['O koya gona, me da veivosaki taumada kei ira na dau volivoli.', 'So let’s talk with the vendors first.'] },
    ] },
  ] },
};
