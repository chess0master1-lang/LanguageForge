// B1–C1 speaking role-plays for Setswana, Sesotho, Sepedi, siSwati, Kinyarwanda, Kirundi and Luganda.
// B1: return a faulty purchase · B2: plan around a condition · C1: argue a position at a public meeting.
// Built on each course’s own B1–C1 grammar; authored for LanguageForge (original); pending native-speaker review.

const B1 = { level: 'B1', goal: 'Explain a problem with something you bought and choose a solution.' };
const B2 = { level: 'B2', goal: 'Make a plan that depends on conditions and share out the tasks.' };
const C1 = { level: 'C1', goal: 'Give a balanced opinion, answer an objection and propose a way forward.' };

export const EXT_ROLEPLAY_3 = {
  tn: { scenarios: [
    { ...B1, title: 'Mogala ga o bereke', setting: 'A phone shop in Gaborone.', turns: [
      { bot: ['Nka go thusa jang?', 'How can I help you?'], kw: [['rekile', 'reka'], ['ga o', 'bereke']], model: ['Ke rekile mogala o maabane, mme ga o bereke.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['A o na le rasiti?', 'Do you have a receipt?'], kw: [['ee']], model: ['Ee, ke e.', 'Yes, here it is.'] },
      { bot: ['A o batla mogala o mosha kgotsa madi a gago?', 'Do you want a new phone or your money?'], kw: [['mosha', 'madi']], model: ['Ke batla mogala o mosha, tsweetswee.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Pikiniki ka Matlhatso', setting: 'Two friends planning a picnic.', turns: [
      { bot: ['A re ye go pikiniki ka Matlhatso?', 'Shall we go for a picnic on Saturday?'], kw: [['fa'], ['tla']], model: ['Fa pula e sa ne, re tla ya.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Mme fa pula e na?', 'And if it rains?'], kw: [['nna', 'gae', 'lebelela']], model: ['Fa pula e na, re tla nna mo gae re lebelela filimi.', 'If it rains, we’ll stay at home watching a film.'] },
      { bot: ['Ke mang yo o tla kgweetsang?', 'Who will drive?'], kw: [['kgweetsa'], ['duela', 'peterole']], model: ['Ke tla kgweetsa, mme wena o tla duela peterole.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Mmaraka o mosha', setting: 'A kgotla meeting about a new market.', turns: [
      { bot: ['O akanya eng ka mmaraka o mosha?', 'What do you think of the new market?'], kw: [['fela', 'mme']], model: ['O siame, fela re tshwanetse go akanya ka barekisi.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Bangwe ba re o tura thata.', 'Some say it’s very expensive.'], kw: [['le fa']], model: ['Le fa o tura, o tla thusa motse otlhe.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Ka jalo, o akantsha eng?', 'So what do you suggest?'], kw: [['ka jalo', 'bua']], model: ['Ka jalo, a re bueng le barekisi pele.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  st: { scenarios: [
    { ...B1, title: 'Mohala ha o sebetse', setting: 'A phone shop in Maseru.', turns: [
      { bot: ['Nka o thusa jwang?', 'How can I help you?'], kw: [['rekile', 'reka'], ['ha o', 'sebetse']], model: ['Ke rekile mohala ona maobane, empa ha o sebetse.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Na o na le rasiti?', 'Do you have a receipt?'], kw: [['e', 'ee']], model: ['E, ke ena.', 'Yes, here it is.'] },
      { bot: ['Na o batla mohala o motjha kapa tjhelete ya hao?', 'Do you want a new phone or your money?'], kw: [['motjha', 'tjhelete']], model: ['Ke batla mohala o motjha, ke a kopa.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Pikiniki ka Moqebelo', setting: 'Two friends planning a picnic.', turns: [
      { bot: ['Re ye pikiniking ka Moqebelo?', 'Shall we go for a picnic on Saturday?'], kw: [['haeba'], ['tla']], model: ['Haeba pula e sa ne, re tla ya.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Mme haeba pula e na?', 'And if it rains?'], kw: [['dula', 'hae', 'shebella']], model: ['Haeba pula e na, re tla dula hae re shebella filimi.', 'If it rains, we’ll stay home watching a film.'] },
      { bot: ['Ke mang ya tla kganna?', 'Who will drive?'], kw: [['kganna'], ['lefa', 'peterole']], model: ['Ke tla kganna, empa wena o tla lefa peterole.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Mmaraka o motjha', setting: 'A community meeting about a new market.', turns: [
      { bot: ['O nahana eng ka mmaraka o motjha?', 'What do you think of the new market?'], kw: [['empa']], model: ['O motle, empa re tlameha ho nahana ka barekisi.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Ba bang ba re o a bitsa haholo.', 'Some say it’s very expensive.'], kw: [['le hoja']], model: ['Le hoja o a bitsa, o tla thusa motse kaofela.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Ka hona, o sisinya eng?', 'So what do you suggest?'], kw: [['ka hona', 'bue']], model: ['Ka hona, a re bue le barekisi pele.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  nso: { scenarios: [
    { ...B1, title: 'Mogala ga o šome', setting: 'A phone shop in Polokwane.', turns: [
      { bot: ['Nka go thuša bjang?', 'How can I help you?'], kw: [['rekile', 'reka'], ['ga o', 'šome', 'some']], model: ['Ke rekile mogala wo maabane, eupša ga o šome.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Na o na le rasiti?', 'Do you have a receipt?'], kw: [['ee']], model: ['Ee, ke ye.', 'Yes, here it is.'] },
      { bot: ['Na o nyaka mogala wo mofsa goba tšhelete ya gago?', 'Do you want a new phone or your money?'], kw: [['mofsa', 'tšhelete', 'tshelete']], model: ['Ke nyaka mogala wo mofsa, hle.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Pikiniki ka Mokibelo', setting: 'Two friends planning a picnic.', turns: [
      { bot: ['A re ye pikiniking ka Mokibelo?', 'Shall we go for a picnic on Saturday?'], kw: [['ge'], ['tla']], model: ['Ge pula e sa ne, re tla ya.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Gomme ge pula e ka na?', 'And if it rains?'], kw: [['dula', 'gae', 'bogela']], model: ['Ge pula e ka na, re tla dula gae re bogela filimi.', 'If it rains, we’ll stay home watching a film.'] },
      { bot: ['Ke mang yo a tlago go otlela?', 'Who will drive?'], kw: [['otlela'], ['lefa', 'peterole']], model: ['Ke tla otlela, eupša wena o tla lefa peterole.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Mmaraka wo mofsa', setting: 'A community meeting about a new market.', turns: [
      { bot: ['O nagana eng ka mmaraka wo mofsa?', 'What do you think of the new market?'], kw: [['eupša', 'eupsa']], model: ['O botse, eupša re swanetše go nagana ka barekiši.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Ba bangwe ba re o a tura kudu.', 'Some say it’s very expensive.'], kw: [['le ge']], model: ['Le ge o tura, o tla thuša motse ka moka.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Ka gona, o šišinya eng?', 'So what do you suggest?'], kw: [['ka gona', 'bolela']], model: ['Ka gona, a re boleleng le barekiši pele.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  ss: { scenarios: [
    { ...B1, title: 'Lucingo alusebenti', setting: 'A phone shop in Manzini.', turns: [
      { bot: ['Ngingakusita njani?', 'How can I help you?'], kw: [['tsenge', 'tsenga'], ['alusebenti', 'sebenti']], model: ['Ngitsenge lucingo itolo, kodvwa alusebenti.', 'I bought a phone yesterday, but it doesn’t work.'] },
      { bot: ['Une risidi?', 'Do you have a receipt?'], kw: [['yebo']], model: ['Yebo, nangu.', 'Yes, here it is.'] },
      { bot: ['Ufuna lucingo lolusha noma imali yakho?', 'Do you want a new phone or your money?'], kw: [['lolusha', 'imali']], model: ['Ngifuna lucingo lolusha, ngicela.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Iphikinikhi ngeMgcibelo', setting: 'Two friends planning a picnic.', turns: [
      { bot: ['Asiye epikinikini ngeMgcibelo?', 'Shall we go for a picnic on Saturday?'], kw: [['nangabe'], ['tawu']], model: ['Nangabe lina alini, sitawuhamba.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Futsi nangabe liyana?', 'And if it rains?'], kw: [['hlala', 'ekhaya', 'buke']], model: ['Nangabe liyana, sitawuhlala ekhaya sibuke ifilimu.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ngubani lotawushayela?', 'Who will drive?'], kw: [['shayela'], ['bhadala', 'phethroli']], model: ['Mine ngitawushayela, kodvwa wena utawubhadala liphethroli.', 'I’ll drive, but you’ll pay for the petrol.'] },
    ] },
    { ...C1, title: 'Imakethe lensha', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Ucabangani ngemakethe lensha?', 'What do you think of the new market?'], kw: [['kodvwa']], model: ['Kuhle, kodvwa kufanele sicabange ngebatsengisi.', 'It’s good, but we must think about the sellers.'] },
      { bot: ['Labanye batsi idulile kakhulu.', 'Some say it’s very expensive.'], kw: [['nanobe']], model: ['Nanobe idulile, itawusita lidolobha lonkhe.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Ngako-ke, uphakamisani?', 'So what do you propose?'], kw: [['ngako', 'khulume']], model: ['Ngako-ke, asikhulume nebatsengisi kucala.', 'So let’s talk with the sellers first.'] },
    ] },
  ] },
  rw: { scenarios: [
    { ...B2, title: 'Ku Kivu ku wa Gatandatu', setting: 'Two friends planning a day at Lake Kivu.', turns: [
      { bot: ['Tujye gusura Ikiyaga cya Kivu ku wa Gatandatu?', 'Shall we visit Lake Kivu on Saturday?'], kw: [['niba'], ['tuza']], model: ['Niba imvura itaguye, tuzajya.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['None niba imvura iguye?', 'And if it rains?'], kw: [['guma', 'rugo', 'reb']], model: ['Niba imvura iguye, tuzaguma mu rugo turebe filime.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ni nde uzatwara imodoka?', 'Who will drive the car?'], kw: [['twara'], ['ishyura', 'lisansi']], model: ['Nzatwara imodoka, ariko wowe uzishyura lisansi.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Isoko rishya', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Utekereza iki ku isoko rishya?', 'What do you think of the new market?'], kw: [['ariko']], model: ['Ni byiza, ariko tugomba gutekereza ku bacuruzi.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Bamwe bavuga ko rihenze cyane.', 'Some say it’s very expensive.'], kw: [['nubwo']], model: ['Nubwo rihenze, rizafasha umujyi wose.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Rero, urasaba iki?', 'So what do you propose?'], kw: [['rero', 'tuvugane']], model: ['Rero, tubanze tuvugane n’abacuruzi.', 'So let’s first talk with the traders.'] },
    ] },
  ] },
  rn: { scenarios: [
    { ...B1, title: 'Terefone ntikora', setting: 'A phone shop in Bujumbura.', turns: [
      { bot: ['Nogufasha gute?', 'How can I help you?'], kw: [['naguze', 'gura'], ['ntikora']], model: ['Naguze iyi terefone ejo, ariko ntikora.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Wayiguze ryari?', 'When did you buy it?'], kw: [['ejo']], model: ['Nayiguze ejo.', 'I bought it yesterday.'] },
      { bot: ['Urashaka iyindi terefone canke amahera yawe?', 'Do you want another phone or your money?'], kw: [['iyindi', 'amahera']], model: ['Ndashaka iyindi terefone, ndakwinginze.', 'I want another phone, please.'] },
    ] },
    { ...B2, title: 'Ku kiyaga ku wa gatandatu', setting: 'Two friends planning a day at Lake Tanganyika.', turns: [
      { bot: ['Tuje ku kiyaga ku wa gatandatu?', 'Shall we go to the lake on Saturday?'], kw: [['nimba'], ['tuzo']], model: ['Nimba imvura itaguye, tuzogenda.', 'If it doesn’t rain, we’ll go.'] },
      { bot: ['Na nimba iguye?', 'And if it rains?'], kw: [['guma', 'muhira', 'rab']], model: ['Nimba iguye, tuzoguma muhira turabe filime.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ni nde azotwara imodoka?', 'Who will drive the car?'], kw: [['twara'], ['riha', 'esanse']], model: ['Nzotwara imodoka, ariko wewe uzoriha esanse.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Isoko rishasha', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Uriyumvira iki ku bijanye n’isoko rishasha?', 'What do you think about the new market?'], kw: [['ariko']], model: ['Ni ryiza, ariko dutegerezwa kwiyumvira abadandaza.', 'It’s good, but we must think of the traders.'] },
      { bot: ['Bamwe bavuga ko rihenda cane.', 'Some say it’s very expensive.'], kw: [['naho']], model: ['Naho rihenda, rizofasha igisagara cose.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['Rero, uratanga iciyumviro gihe?', 'So what idea do you put forward?'], kw: [['rero', 'tuyage']], model: ['Rero, tubanze tuyage n’abadandaza.', 'So let’s first talk with the traders.'] },
    ] },
  ] },
  lg: { scenarios: [
    { ...B1, title: 'Essimu tekola', setting: 'A phone shop in Kampala.', turns: [
      { bot: ['Nnyinza kukuyamba ntya?', 'How can I help you?'], kw: [['nnagula', 'gula'], ['tekola']], model: ['Nnagula essimu eno jjo, naye tekola.', 'I bought this phone yesterday, but it doesn’t work.'] },
      { bot: ['Wagigula ddi?', 'When did you buy it?'], kw: [['jjo']], model: ['Nnagigula jjo.', 'I bought it yesterday.'] },
      { bot: ['Oyagala essimu empya oba ssente zo?', 'Do you want a new phone or your money?'], kw: [['empya', 'ssente']], model: ['Njagala essimu empya, mwattu.', 'I want a new phone, please.'] },
    ] },
    { ...B2, title: 'Ku nnyanja ku Lwomukaaga', setting: 'Two friends planning a day at Lake Victoria.', turns: [
      { bot: ['Tugende ku nnyanja ku Lwomukaaga?', 'Shall we go to the lake on Saturday?'], kw: [['bwe'], ['tujja', 'kugenda']], model: ['Bwe wanaabaawo omusana, tujja kugenda.', 'If it’s sunny, we’ll go.'] },
      { bot: ['Ate bwe kunaatonnya?', 'And if it rains?'], kw: [['sigala', 'waka', 'labe']], model: ['Bwe kunaatonnya, tujja kusigala awaka tulabe firimu.', 'If it rains, we’ll stay home and watch a film.'] },
      { bot: ['Ani anaavuga emmotoka?', 'Who will drive the car?'], kw: [['vuga'], ['sasula', 'mafuta']], model: ['Nze nja kuvuga, naye ggwe ojja kusasula amafuta.', 'I’ll drive, but you’ll pay for the fuel.'] },
    ] },
    { ...C1, title: 'Akatale akapya', setting: 'A community meeting about a new market.', turns: [
      { bot: ['Olowooza ki ku katale akapya?', 'What do you think of the new market?'], kw: [['naye']], model: ['Kalungi, naye tulina okulowooza ku basuubuzi.', 'It’s good, but we must think about the traders.'] },
      { bot: ['Abamu bagamba nti kya bbeeyi nnyo.', 'Some say it’s very expensive.'], kw: [['wadde']], model: ['Wadde kya bbeeyi, kijja kuyamba ekibuga kyonna.', 'Although it’s expensive, it will help the whole town.'] },
      { bot: ['N’olwekyo, oteesa ki?', 'So what do you propose?'], kw: [['olwekyo', 'twogere']], model: ['N’olwekyo, tusooke twogere n’abasuubuzi.', 'So let’s first talk with the traders.'] },
    ] },
  ] },
};
