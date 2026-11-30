// “Getting around” units for twenty-one courses: transport, tickets, asking the way, left / right / straight on.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function travel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Buy a ticket, use public transport and ask for and follow directions.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'travel', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-travel`, u: n, level: 'A2', title: 'Asking the way and buying tickets', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const ro = travel('ro', 23, { title: 'Cum ajung la gară? Getting around', can: ['Ask Cum ajung la …?', 'Follow drept înainte, la stânga, la dreapta', 'Buy un bilet până la …'],
  words: [['bilet', 'ticket'], ['tren', 'train'], ['autobuz', 'bus'], ['gară', 'railway station'], ['stație', 'stop'], ['aeroport', 'airport'], ['avion', 'plane'], ['la stânga', 'to the left; on the left', null, 'adv'], ['la dreapta', 'to the right; on the right', null, 'adv'], ['drept înainte', 'straight on', null, 'adv'], ['departe', 'far', null, 'adv'], ['aproape', 'near', null, 'adv']],
  sum: 'Cum ajung la …? (how do I get to …?); Mergeți drept înainte, apoi la stânga / la dreapta; Luați autobuzul 5; Un bilet până la Cluj, vă rog.',
  body: ['**Asking**: *Scuzați-mă, cum ajung la gară / la aeroport?* *Este departe?*', '**Directions**: *Mergeți drept înainte*, *Luați-o la stânga / la dreapta*, *Este aproape*.', '**Tickets and transport**: *Un bilet până la Cluj, vă rog*, *Luați autobuzul 5*, *Coborâți la a doua stație* (get off at the second stop).'],
  ex: [['Scuzați-mă, cum ajung la gară?', 'Excuse me, how do I get to the station?'], ['Mergeți drept înainte și apoi la dreapta.', 'Go straight on and then right.']],
  drills: [{ p: 'left: la ___', a: ['stânga', 'stanga'] }, { p: 'How do I get to the station?: Cum ___ la gară?', a: ['ajung'] }, { p: 'ticket: ___', a: ['bilet'] }] });

const ca = travel('ca', 24, { title: 'Com puc anar a l’estació? Getting around', can: ['Ask Com puc anar a …?', 'Follow tot recte, a l’esquerra, a la dreta', 'Buy un bitllet per a …'],
  words: [['el bitllet', 'ticket'], ['el tren', 'train'], ['l’autobús', 'bus'], ['l’estació', 'station'], ['la parada', 'stop'], ['l’aeroport', 'airport'], ['l’avió', 'plane'], ['a l’esquerra', 'to the left', null, 'adv'], ['a la dreta', 'to the right', null, 'adv'], ['tot recte', 'straight on', null, 'adv'], ['lluny', 'far', null, 'adv'], ['a prop', 'near', null, 'adv']],
  sum: 'Com puc anar a …? (how can I get to …?); Vagi tot recte i giri a l’esquerra / a la dreta; Agafi l’autobús 7; Un bitllet per a Girona, si us plau.',
  body: ['**Asking**: *Perdoni, com puc anar a l’estació?* *És lluny?*', '**Directions**: *Vagi tot recte*, *Giri a l’esquerra / a la dreta*, *És a prop*.', '**Tickets and transport**: *Un bitllet per a Girona, si us plau*, *Agafi l’autobús 7*, *Baixi a la segona parada*.'],
  ex: [['Perdoni, com puc anar a l’estació?', 'Excuse me, how can I get to the station?'], ['Vagi tot recte i giri a l’esquerra.', 'Go straight on and turn left.']],
  drills: [{ p: 'left: a l’___', a: ['esquerra'] }, { p: 'straight on: tot ___', a: ['recte'] }, { p: 'ticket: el ___', a: ['bitllet'] }] });

const sk = travel('sk', 24, { title: 'Ako sa dostanem na stanicu? Getting around', can: ['Ask Ako sa dostanem na …?', 'Follow rovno, doľava, doprava', 'Buy lístok do …'],
  words: [['lístok', 'ticket'], ['vlak', 'train'], ['autobus', 'bus'], ['stanica', 'station'], ['zastávka', 'stop'], ['letisko', 'airport'], ['lietadlo', 'plane'], ['doľava', 'to the left', null, 'adv'], ['doprava', 'to the right', null, 'adv'], ['rovno', 'straight on', null, 'adv'], ['ďaleko', 'far', null, 'adv'], ['blízko', 'near', null, 'adv']],
  sum: 'Ako sa dostanem na / do …? (how do I get to …?); Choďte rovno a potom doľava / doprava; Jeden lístok do Košíc, prosím (do + genitive).',
  body: ['**Asking**: *Prepáčte, ako sa dostanem na stanicu?* *Je to ďaleko?*', '**Directions**: *Choďte rovno*, *Odbočte doľava / doprava*, *Je to blízko*.', '**Tickets and transport**: *Jeden lístok do Košíc, prosím*, *Choďte autobusom číslo 5*, *Vystúpte na druhej zastávke*.'],
  ex: [['Prepáčte, ako sa dostanem na stanicu?', 'Excuse me, how do I get to the station?'], ['Choďte rovno a potom doprava.', 'Go straight on and then right.']],
  drills: [{ p: 'to the left: ___', a: ['doľava', 'dolava'] }, { p: 'straight on: ___', a: ['rovno'] }, { p: 'ticket: ___', a: ['lístok', 'listok'] }] });

const hr = travel('hr', 24, { title: 'Kako mogu doći do kolodvora? Getting around', can: ['Ask Kako mogu doći do …?', 'Follow ravno, lijevo, desno', 'Buy kartu za …'],
  words: [['karta', 'ticket'], ['autobus', 'bus'], ['kolodvor', 'railway / bus station'], ['stanica', 'stop'], ['zračna luka', 'airport'], ['avion', 'plane'], ['lijevo', 'left', null, 'adv'], ['desno', 'right', null, 'adv'], ['ravno', 'straight on', null, 'adv'], ['daleko', 'far', null, 'adv'], ['blizu', 'near', null, 'adv']],
  sum: 'Kako mogu doći do …? (do + genitive); Idite ravno pa skrenite lijevo / desno; Jednu kartu za Zagreb, molim (za + accusative).',
  body: ['**Asking**: *Oprostite, kako mogu doći do kolodvora?* *Je li daleko?*', '**Directions**: *Idite ravno*, *Skrenite lijevo / desno*, *Blizu je*.', '**Tickets and transport**: *Jednu kartu za Zagreb, molim*, *Uzmite autobus broj 5*, *Siđite na drugoj stanici*.'],
  ex: [['Oprostite, kako mogu doći do kolodvora?', 'Excuse me, how do I get to the station?'], ['Idite ravno pa skrenite desno.', 'Go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['lijevo'] }, { p: 'straight on: ___', a: ['ravno'] }, { p: 'One ticket to Zagreb: Jednu ___ za Zagreb', a: ['kartu'] }] });

const sr = travel('sr', 24, { title: 'Kako da stignem do stanice? Getting around', can: ['Ask Kako da stignem do …?', 'Follow pravo, levo, desno', 'Buy kartu za …'],
  words: [['karta', 'ticket'], ['voz', 'train'], ['autobus', 'bus'], ['železnička stanica', 'railway station'], ['stanica', 'stop; station'], ['aerodrom', 'airport'], ['avion', 'plane'], ['levo', 'left', null, 'adv'], ['desno', 'right', null, 'adv'], ['pravo', 'straight on', null, 'adv'], ['daleko', 'far', null, 'adv'], ['blizu', 'near', null, 'adv']],
  sum: 'Kako da stignem do …? (do + genitive); Idite pravo pa skrenite levo / desno; Jednu kartu za Novi Sad, molim.',
  body: ['**Asking**: *Izvinite, kako da stignem do železničke stanice?* *Da li je daleko?*', '**Directions**: *Idite pravo*, *Skrenite levo / desno*, *Blizu je*.', '**Tickets and transport**: *Jednu kartu za Novi Sad, molim*, *Uzmite autobus broj 5*, *Siđite na drugoj stanici*.'],
  ex: [['Izvinite, kako da stignem do železničke stanice?', 'Excuse me, how do I get to the railway station?'], ['Idite pravo pa skrenite desno.', 'Go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['levo'] }, { p: 'straight on: ___', a: ['pravo'] }, { p: 'train: ___', a: ['voz'] }] });

const bg = travel('bg', 24, { title: 'Как да стигна до гарата? Getting around', can: ['Ask Как да стигна до …?', 'Follow направо, наляво, надясно', 'Buy билет за …'],
  words: [['билет', 'ticket', 'bilet'], ['влак', 'train', 'vlak'], ['автобус', 'bus', 'avtobus'], ['гара', 'railway station', 'gara'], ['спирка', 'stop', 'spirka'], ['летище', 'airport', 'letishte'], ['самолет', 'plane', 'samolet'], ['наляво', 'to the left', 'nalyavo', 'adv'], ['надясно', 'to the right', 'nadyasno', 'adv'], ['направо', 'straight on', 'napravo', 'adv'], ['далече', 'far', 'daleche', 'adv'], ['близо', 'near', 'blizo', 'adv']],
  sum: 'Как да стигна до …? (how do I get to …?); Вървете направо, после завийте наляво / надясно; Един билет за Пловдив, моля.',
  body: ['**Asking**: *Извинете, как да стигна до гарата?* *Далече ли е?*', '**Directions**: *Вървете направо*, *Завийте наляво / надясно*, *Близо е*.', '**Tickets and transport**: *Един билет за Пловдив, моля*, *Хванете автобус номер 5*, *Слезте на втората спирка*.'],
  ex: [['Извинете, как да стигна до гарата?', 'Izvinete, kak da stigna do garata? — Excuse me, how do I get to the station?'], ['Вървете направо и после завийте надясно.', 'Varvete napravo i posle zaviyte nadyasno. — Go straight on and then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['наляво', 'nalyavo'] }, { p: 'straight on: ___', a: ['направо', 'napravo'] }, { p: 'railway station: ___', a: ['гара', 'gara'] }] });

const et = travel('et', 24, { title: 'Kuidas ma jaama saan? Getting around', can: ['Ask Kuidas ma … saan?', 'Follow otse, vasakule, paremale', 'Buy pilet …-sse'],
  words: [['pilet', 'ticket'], ['rong', 'train'], ['buss', 'bus'], ['jaam', 'station'], ['peatus', 'stop'], ['lennujaam', 'airport'], ['lennuk', 'plane'], ['vasakule', 'to the left', null, 'adv'], ['paremale', 'to the right', null, 'adv'], ['otse', 'straight on', null, 'adv'], ['kaugel', 'far', null, 'adv'], ['lähedal', 'near', null, 'adv']],
  sum: 'Kuidas ma … saan? (Kuidas ma jaama saan? = how do I get to the station?); Minge otse ja siis vasakule / paremale; Üks pilet Tartusse, palun (illative).',
  body: ['**Asking**: *Vabandage, kuidas ma jaama saan?* *Kas see on kaugel?*', '**Directions**: *Minge otse*, *Keerake vasakule / paremale*, *See on lähedal*.', '**Tickets and transport**: *Üks pilet Tartusse, palun*, *Sõitke bussiga number 5*, *Väljuge teises peatuses*.'],
  ex: [['Vabandage, kuidas ma jaama saan?', 'Excuse me, how do I get to the station?'], ['Minge otse ja siis paremale.', 'Go straight on and then right.']],
  drills: [{ p: 'to the left: ___', a: ['vasakule'] }, { p: 'straight on: ___', a: ['otse'] }, { p: 'ticket: ___', a: ['pilet'] }] });

const lv = travel('lv', 23, { title: 'Kā nokļūt līdz stacijai? Getting around', can: ['Ask Kā es varu nokļūt līdz …?', 'Follow taisni, pa kreisi, pa labi', 'Buy biļeti uz …'],
  words: [['biļete', 'ticket'], ['vilciens', 'train'], ['autobuss', 'bus'], ['stacija', 'station'], ['pietura', 'stop'], ['lidosta', 'airport'], ['lidmašīna', 'plane'], ['pa kreisi', 'to the left', null, 'adv'], ['pa labi', 'to the right', null, 'adv'], ['taisni', 'straight on', null, 'adv'], ['tālu', 'far', null, 'adv'], ['tuvu', 'near', null, 'adv']],
  sum: 'Kā es varu nokļūt līdz …? (līdz + dative); Ejiet taisni, tad pa kreisi / pa labi; Vienu biļeti uz Liepāju, lūdzu (uz + accusative).',
  body: ['**Asking**: *Atvainojiet, kā es varu nokļūt līdz stacijai?* *Vai tas ir tālu?*', '**Directions**: *Ejiet taisni*, *Pagriezieties pa kreisi / pa labi*, *Tas ir tuvu*.', '**Tickets and transport**: *Vienu biļeti uz Liepāju, lūdzu*, *Brauciet ar autobusu numur 5*, *Izkāpiet otrajā pieturā*.'],
  ex: [['Atvainojiet, kā es varu nokļūt līdz stacijai?', 'Excuse me, how can I get to the station?'], ['Ejiet taisni un tad pa labi.', 'Go straight on and then right.']],
  drills: [{ p: 'to the left: pa ___', a: ['kreisi'] }, { p: 'straight on: ___', a: ['taisni'] }, { p: 'ticket: ___', a: ['biļete', 'bilete'] }] });

const lt = travel('lt', 24, { title: 'Kaip nueiti iki stoties? Getting around', can: ['Ask Kaip nueiti / nuvažiuoti iki …?', 'Follow tiesiai, į kairę, į dešinę', 'Buy bilietą į …'],
  words: [['bilietas', 'ticket'], ['traukinys', 'train'], ['autobusas', 'bus'], ['stotis', 'station'], ['stotelė', 'stop'], ['oro uostas', 'airport'], ['lėktuvas', 'plane'], ['į kairę', 'to the left', null, 'adv'], ['į dešinę', 'to the right', null, 'adv'], ['tiesiai', 'straight on', null, 'adv'], ['toli', 'far', null, 'adv'], ['arti', 'near', null, 'adv']],
  sum: 'Kaip nueiti iki …? (on foot) / Kaip nuvažiuoti iki …? (by transport) — iki + genitive; Eikite tiesiai, paskui pasukite į kairę / į dešinę; Vieną bilietą į Kauną, prašom.',
  body: ['**Asking**: *Atsiprašau, kaip nueiti iki stoties?* (walking), *kaip nuvažiuoti iki oro uosto?* (by transport).', '**Directions**: *Eikite tiesiai*, *Pasukite į kairę / į dešinę*, *Tai arti*.', '**Tickets and transport**: *Vieną bilietą į Kauną, prašom*, *Važiuokite penktu autobusu*, *Išlipkite antroje stotelėje*.'],
  ex: [['Atsiprašau, kaip nueiti iki stoties?', 'Excuse me, how do I get to the station (on foot)?'], ['Eikite tiesiai, paskui pasukite į dešinę.', 'Go straight on, then turn right.']],
  drills: [{ p: 'to the left: į ___', a: ['kairę', 'kaire'] }, { p: 'straight on: ___', a: ['tiesiai'] }, { p: 'ticket: ___', a: ['bilietas'] }] });

const fi = travel('fi', 23, { title: 'Miten pääsen asemalle? Getting around', can: ['Ask Miten pääsen …?', 'Follow suoraan, vasemmalle, oikealle', 'Buy lippu …-lle'],
  words: [['lippu', 'ticket'], ['juna', 'train'], ['bussi', 'bus'], ['asema', 'station'], ['pysäkki', 'stop'], ['lentokenttä', 'airport'], ['lentokone', 'plane'], ['vasemmalle', 'to the left', null, 'adv'], ['oikealle', 'to the right', null, 'adv'], ['suoraan', 'straight on', null, 'adv'], ['kaukana', 'far', null, 'adv'], ['lähellä', 'near', null, 'adv']],
  sum: 'Miten pääsen + allative / illative (asemalle, keskustaan)? Menkää suoraan ja sitten vasemmalle / oikealle; Yksi lippu Tampereelle, kiitos.',
  body: ['**Asking**: *Anteeksi, miten pääsen asemalle / keskustaan?* *Onko se kaukana?*', '**Directions**: *Menkää suoraan*, *Kääntykää vasemmalle / oikealle*, *Se on lähellä*.', '**Tickets and transport**: *Yksi lippu Tampereelle, kiitos*, *Ottakaa bussi numero 5*, *Jääkää pois toisella pysäkillä*.'],
  ex: [['Anteeksi, miten pääsen asemalle?', 'Excuse me, how do I get to the station?'], ['Menkää suoraan ja sitten oikealle.', 'Go straight on and then right.']],
  drills: [{ p: 'to the left: ___', a: ['vasemmalle'] }, { p: 'straight on: ___', a: ['suoraan'] }, { p: 'ticket: ___', a: ['lippu'] }] });

const da = travel('da', 23, { title: 'Hvordan kommer jeg til stationen? Getting around', can: ['Ask Hvordan kommer jeg til …?', 'Follow lige ud, til venstre, til højre', 'Buy en billet til …'],
  words: [['billet', 'ticket'], ['tog', 'train'], ['bus', 'bus'], ['station', 'station'], ['stoppested', 'stop'], ['lufthavn', 'airport'], ['fly', 'plane'], ['til venstre', 'to the left', null, 'adv'], ['til højre', 'to the right', null, 'adv'], ['lige ud', 'straight on', null, 'adv'], ['langt væk', 'far away', null, 'adv'], ['tæt på', 'near; close by', null, 'adv']],
  sum: 'Hvordan kommer jeg til …? Gå lige ud og drej så til venstre / til højre; En billet til Aarhus, tak; Tag bus nummer 5.',
  body: ['**Asking**: *Undskyld, hvordan kommer jeg til stationen?* *Er det langt væk?*', '**Directions**: *Gå lige ud*, *Drej til venstre / til højre*, *Det er tæt på*.', '**Tickets and transport**: *En billet til Aarhus, tak*, *Tag bus nummer 5*, *Stå af ved andet stoppested*.'],
  ex: [['Undskyld, hvordan kommer jeg til stationen?', 'Excuse me, how do I get to the station?'], ['Gå lige ud og drej så til højre.', 'Go straight on and then turn right.']],
  drills: [{ p: 'to the left: til ___', a: ['venstre'] }, { p: 'straight on: lige ___', a: ['ud'] }, { p: 'ticket: ___', a: ['billet'] }] });

const nb = travel('nb', 24, { title: 'Hvordan kommer jeg til stasjonen? Getting around', can: ['Ask Hvordan kommer jeg til …?', 'Follow rett fram, til venstre, til høyre', 'Buy en billett til …'],
  words: [['billett', 'ticket'], ['tog', 'train'], ['buss', 'bus'], ['stasjon', 'station'], ['holdeplass', 'stop'], ['flyplass', 'airport'], ['fly', 'plane'], ['til venstre', 'to the left', null, 'adv'], ['til høyre', 'to the right', null, 'adv'], ['rett fram', 'straight on', null, 'adv'], ['langt unna', 'far away', null, 'adv'], ['i nærheten', 'nearby', null, 'adv']],
  sum: 'Hvordan kommer jeg til …? Gå rett fram og ta til venstre / til høyre; En billett til Bergen, takk; Ta buss nummer 5.',
  body: ['**Asking**: *Unnskyld, hvordan kommer jeg til stasjonen?* *Er det langt unna?*', '**Directions**: *Gå rett fram*, *Ta til venstre / til høyre*, *Det er i nærheten*.', '**Tickets and transport**: *En billett til Bergen, takk*, *Ta buss nummer 5*, *Gå av på andre holdeplass*.'],
  ex: [['Unnskyld, hvordan kommer jeg til stasjonen?', 'Excuse me, how do I get to the station?'], ['Gå rett fram og ta til høyre.', 'Go straight on and turn right.']],
  drills: [{ p: 'to the left: til ___', a: ['venstre'] }, { p: 'straight on: rett ___', a: ['fram'] }, { p: 'ticket: ___', a: ['billett'] }] });

const is = travel('is', 23, { title: 'Hvernig kemst ég á flugvöllinn? Getting around', can: ['Ask Hvernig kemst ég til / á …?', 'Follow beint áfram, til vinstri, til hægri', 'Take strætó'],
  words: [['miði', 'ticket'], ['strætó', 'bus (city)'], ['rúta', 'coach; long-distance bus'], ['stoppistöð', 'stop'], ['flugvöllur', 'airport'], ['flugvél', 'plane'], ['til vinstri', 'to the left', null, 'adv'], ['til hægri', 'to the right', null, 'adv'], ['beint áfram', 'straight on', null, 'adv'], ['langt', 'far', null, 'adv'], ['nálægt', 'near', null, 'adv']],
  sum: 'Hvernig kemst ég til / á …? (how do I get to …?); Farðu beint áfram og svo til vinstri / til hægri; Iceland has no railways: you travel by strætó (city bus), rúta (coach) or plane.',
  body: ['**Asking**: *Afsakið, hvernig kemst ég á flugvöllinn?* *Er það langt?*', '**Directions**: *Farðu beint áfram*, *Beygðu til vinstri / til hægri*, *Það er nálægt*.', '**Transport**: no trains in Iceland — take *strætó* in town or a *rúta* between towns: *Einn miða til Akureyrar, takk*.'],
  ex: [['Afsakið, hvernig kemst ég á flugvöllinn?', 'Excuse me, how do I get to the airport?'], ['Farðu beint áfram og svo til hægri.', 'Go straight on and then right.']],
  drills: [{ p: 'to the left: til ___', a: ['vinstri'] }, { p: 'straight on: beint ___', a: ['áfram', 'afram'] }, { p: 'city bus: ___', a: ['strætó', 'straeto', 'strato'] }] });

const af = travel('af', 23, { title: 'Hoe kom ek by die stasie? Getting around', can: ['Ask Hoe kom ek by …?', 'Follow reguit, links, regs', 'Buy ’n kaartjie na …'],
  words: [['kaartjie', 'ticket'], ['trein', 'train'], ['bus', 'bus'], ['stasie', 'station'], ['bushalte', 'bus stop'], ['lughawe', 'airport'], ['vliegtuig', 'plane'], ['links', 'left', null, 'adv'], ['regs', 'right', null, 'adv'], ['reguit', 'straight on', null, 'adv'], ['ver', 'far', null, 'adv'], ['naby', 'near', null, 'adv']],
  sum: 'Hoe kom ek by …? Gaan reguit aan en draai dan links / regs; Een kaartjie na Kaapstad, asseblief.',
  body: ['**Asking**: *Verskoon my, hoe kom ek by die stasie?* *Is dit ver?*', '**Directions**: *Gaan reguit aan*, *Draai links / regs*, *Dit is naby*.', '**Tickets and transport**: *Een kaartjie na Kaapstad, asseblief*, *Neem bus nommer 5*, *Klim by die tweede halte af*.'],
  ex: [['Verskoon my, hoe kom ek by die stasie?', 'Excuse me, how do I get to the station?'], ['Gaan reguit aan en draai dan regs.', 'Go straight on and then turn right.']],
  drills: [{ p: 'left: ___', a: ['links'] }, { p: 'straight on: ___', a: ['reguit'] }, { p: 'ticket: ___', a: ['kaartjie'] }] });

const mk = travel('mk', 23, { title: 'Како да стигнам до станицата? Getting around', can: ['Ask Како да стигнам до …?', 'Follow право, лево, десно', 'Buy билет за …'],
  words: [['билет', 'ticket', 'bilet'], ['воз', 'train', 'voz'], ['автобус', 'bus', 'avtobus'], ['станица', 'station', 'stanica'], ['постојка', 'stop', 'postojka'], ['аеродром', 'airport', 'aerodrom'], ['авион', 'plane', 'avion'], ['лево', 'left', 'levo', 'adv'], ['десно', 'right', 'desno', 'adv'], ['право', 'straight on', 'pravo', 'adv'], ['далеку', 'far', 'daleku', 'adv'], ['близу', 'near', 'blizu', 'adv']],
  sum: 'Како да стигнам до …? Одете право, па свртете лево / десно; Еден билет за Битола, ве молам.',
  body: ['**Asking**: *Извинете, како да стигнам до станицата?* *Далеку ли е?*', '**Directions**: *Одете право*, *Свртете лево / десно*, *Блиску е*.', '**Tickets and transport**: *Еден билет за Битола, ве молам*, *Земете го автобусот број 5*, *Симнете се на втората постојка*.'],
  ex: [['Извинете, како да стигнам до станицата?', 'Izvinete, kako da stignam do stanicata? — Excuse me, how do I get to the station?'], ['Одете право, па свртете десно.', 'Odete pravo, pa svrtete desno. — Go straight on, then turn right.']],
  drills: [{ p: 'left: ___', a: ['лево', 'levo'] }, { p: 'straight on: ___', a: ['право', 'pravo'] }, { p: 'ticket: ___', a: ['билет', 'bilet'] }] });

const be = travel('be', 23, { title: 'Як прайсці да вакзала? Getting around', can: ['Ask Як прайсці / праехаць да …?', 'Follow прама, налева, направа', 'Buy квіток да …'],
  words: [['квіток', 'ticket', 'kvitok'], ['цягнік', 'train', 'ciahnik'], ['аўтобус', 'bus', 'aŭtobus'], ['вакзал', 'railway station', 'vakzal'], ['прыпынак', 'stop', 'prypynak'], ['аэрапорт', 'airport', 'aeraport'], ['самалёт', 'plane', 'samaliot'], ['налева', 'to the left', 'naleva', 'adv'], ['направа', 'to the right', 'naprava', 'adv'], ['прама', 'straight on', 'prama', 'adv'], ['далёка', 'far', 'dalioka', 'adv'], ['блізка', 'near', 'blizka', 'adv']],
  sum: 'Як прайсці да …? (on foot) / Як праехаць да …? (by transport) — да + genitive; Ідзіце прама, потым паверніце налева / направа; Адзін квіток да Гродна, калі ласка.',
  body: ['**Asking**: *Прабачце, як прайсці да вакзала?* *Гэта далёка?*', '**Directions**: *Ідзіце прама*, *Паверніце налева / направа*, *Гэта блізка*.', '**Tickets and transport**: *Адзін квіток да Гродна, калі ласка*, *Сядайце на аўтобус нумар 5*.'],
  ex: [['Прабачце, як прайсці да вакзала?', 'Prabačcie, jak prajsci da vakzala? — Excuse me, how do I get to the station?'], ['Ідзіце прама, потым направа.', 'Idzicie prama, potym naprava. — Go straight on, then right.']],
  drills: [{ p: 'to the left: ___', a: ['налева', 'naleva'] }, { p: 'straight on: ___', a: ['прама', 'prama'] }, { p: 'ticket: ___', a: ['квіток', 'kvitok'] }] });

const sv = travel('sv', 24, { title: 'Hur kommer jag till stationen? Getting around', can: ['Ask Hur kommer jag till …?', 'Follow rakt fram, till vänster, till höger', 'Buy en biljett till …'],
  words: [['biljett', 'ticket'], ['tåg', 'train'], ['buss', 'bus'], ['station', 'station'], ['hållplats', 'stop'], ['flygplats', 'airport'], ['flygplan', 'plane'], ['till vänster', 'to the left', null, 'adv'], ['till höger', 'to the right', null, 'adv'], ['rakt fram', 'straight on', null, 'adv'], ['långt bort', 'far away', null, 'adv'], ['nära', 'near', null, 'adv']],
  sum: 'Hur kommer jag till …? Gå rakt fram och sväng sedan till vänster / till höger; En biljett till Uppsala, tack; Ta buss nummer 5.',
  body: ['**Asking**: *Ursäkta, hur kommer jag till stationen?* *Är det långt?*', '**Directions**: *Gå rakt fram*, *Sväng vänster / höger*, *Det är nära*.', '**Tickets and transport**: *En biljett till Uppsala, tack*, *Ta buss nummer 5*, *Gå av vid andra hållplatsen*.'],
  ex: [['Ursäkta, hur kommer jag till stationen?', 'Excuse me, how do I get to the station?'], ['Gå rakt fram och sväng sedan höger.', 'Go straight on and then turn right.']],
  drills: [{ p: 'to the left: till ___', a: ['vänster', 'vanster'] }, { p: 'straight on: rakt ___', a: ['fram'] }, { p: 'ticket: ___', a: ['biljett'] }] });

const uk = travel('uk', 24, { title: 'Як дістатися до вокзалу? Getting around', can: ['Ask Як дістатися до …?', 'Follow прямо, ліворуч, праворуч', 'Buy квиток до …'],
  words: [['квиток', 'ticket', 'kvytok'], ['потяг', 'train', 'potiah'], ['автобус', 'bus', 'avtobus'], ['вокзал', 'railway station', 'vokzal'], ['зупинка', 'stop', 'zupynka'], ['аеропорт', 'airport', 'aeroport'], ['літак', 'plane', 'litak'], ['ліворуч', 'to the left', 'livoruch', 'adv'], ['праворуч', 'to the right', 'pravoruch', 'adv'], ['прямо', 'straight on', 'priamo', 'adv'], ['далеко', 'far', 'daleko', 'adv'], ['близько', 'near', 'blyzko', 'adv']],
  sum: 'Як дістатися до …? (до + genitive); Ідіть прямо, потім поверніть ліворуч / праворуч; Один квиток до Львова, будь ласка.',
  body: ['**Asking**: *Вибачте, як дістатися до вокзалу?* *Це далеко?*', '**Directions**: *Ідіть прямо*, *Поверніть ліворуч / праворуч*, *Це близько*.', '**Tickets and transport**: *Один квиток до Львова, будь ласка*, *Сідайте на автобус номер 5*, *Виходьте на другій зупинці*.'],
  ex: [['Вибачте, як дістатися до вокзалу?', 'Vybachte, yak distatysia do vokzalu? — Excuse me, how do I get to the station?'], ['Ідіть прямо, потім праворуч.', 'Idit priamo, potim pravoruch. — Go straight on, then right.']],
  drills: [{ p: 'to the left: ___', a: ['ліворуч', 'livoruch'] }, { p: 'straight on: ___', a: ['прямо', 'priamo'] }, { p: 'ticket: ___', a: ['квиток', 'kvytok'] }] });

const el = travel('el', 24, { title: 'Πώς πάω στον σταθμό; Getting around', can: ['Ask Πώς πάω στο …;', 'Follow ευθεία, αριστερά, δεξιά', 'Buy ένα εισιτήριο για …'],
  words: [['εισιτήριο', 'ticket', 'isitírio'], ['τρένο', 'train', 'tréno'], ['λεωφορείο', 'bus', 'leoforío'], ['σταθμός', 'station', 'stathmós'], ['στάση', 'stop', 'stási'], ['αεροδρόμιο', 'airport', 'aerodrómio'], ['αεροπλάνο', 'plane', 'aeropláno'], ['αριστερά', 'left', 'aristerá', 'adv'], ['δεξιά', 'right', 'dexiá', 'adv'], ['ευθεία', 'straight on', 'efthía', 'adv'], ['μακριά', 'far', 'makriá', 'adv'], ['κοντά', 'near', 'kontá', 'adv']],
  sum: 'Πώς πάω στο / στη / στον …; (how do I get to …?); Πηγαίνετε ευθεία και μετά στρίψτε αριστερά / δεξιά; Ένα εισιτήριο για Θεσσαλονίκη, παρακαλώ.',
  body: ['**Asking**: *Συγγνώμη, πώς πάω στον σταθμό;* *Είναι μακριά;*', '**Directions**: *Πηγαίνετε ευθεία*, *Στρίψτε αριστερά / δεξιά*, *Είναι κοντά*.', '**Tickets and transport**: *Ένα εισιτήριο για Θεσσαλονίκη, παρακαλώ*, *Πάρτε το λεωφορείο 5*, *Κατεβείτε στη δεύτερη στάση*.'],
  ex: [['Συγγνώμη, πώς πάω στον σταθμό;', 'Signómi, pos páo ston stathmó? — Excuse me, how do I get to the station?'], ['Πηγαίνετε ευθεία και μετά στρίψτε δεξιά.', 'Pigénete efthía ke metá strípste dexiá. — Go straight on and then turn right.']],
  drills: [{ p: 'left: ___', a: ['αριστερά', 'aristerá', 'aristera'] }, { p: 'straight on: ___', a: ['ευθεία', 'efthía', 'efthia'] }, { p: 'ticket: ___', a: ['εισιτήριο', 'isitírio', 'isitirio'] }] });

const tr = travel('tr', 24, { title: 'İstasyona nasıl gidebilirim? Getting around', can: ['Ask …-e nasıl gidebilirim?', 'Follow düz, sola, sağa', 'Buy …-e bir bilet'],
  words: [['bilet', 'ticket'], ['tren', 'train'], ['otobüs', 'bus'], ['istasyon', 'station'], ['durak', 'stop'], ['havalimanı', 'airport'], ['uçak', 'plane'], ['sola', 'to the left', null, 'adv'], ['sağa', 'to the right', null, 'adv'], ['düz', 'straight on', null, 'adv'], ['uzak', 'far', null, 'adj'], ['yakın', 'near', null, 'adj']],
  sum: 'place + -(y)a / -(y)e + nasıl gidebilirim? (İstasyona nasıl gidebilirim?); Düz gidin, sonra sola / sağa dönün; İzmir’e bir bilet, lütfen (dative).',
  body: ['**Asking**: *Affedersiniz, istasyona nasıl gidebilirim?* *Uzak mı?*', '**Directions**: *Düz gidin*, *Sola / sağa dönün*, *Yakın*.', '**Tickets and transport**: *İzmir’e bir bilet, lütfen*, *5 numaralı otobüse binin*, *İkinci durakta inin*.'],
  ex: [['Affedersiniz, istasyona nasıl gidebilirim?', 'Excuse me, how can I get to the station?'], ['Düz gidin, sonra sağa dönün.', 'Go straight on, then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['sola'] }, { p: 'straight on: ___', a: ['düz', 'duz'] }, { p: 'a ticket to İzmir: İzmir’___ bir bilet', a: ['e'] }] });

const hu = travel('hu', 22, { title: 'Hogy jutok el a pályaudvarhoz? Getting around', can: ['Ask Hogy jutok el a …-hoz?', 'Follow egyenesen, balra, jobbra', 'Buy egy jegyet …-ba'],
  words: [['jegy', 'ticket'], ['vonat', 'train'], ['busz', 'bus'], ['pályaudvar', 'railway station'], ['megálló', 'stop'], ['repülőtér', 'airport'], ['repülő', 'plane'], ['balra', 'to the left', null, 'adv'], ['jobbra', 'to the right', null, 'adv'], ['egyenesen', 'straight on', null, 'adv'], ['messze', 'far', null, 'adv'], ['közel', 'near', null, 'adv']],
  sum: 'Hogy jutok el a … -hoz / -hez / -höz? (Hogy jutok el a pályaudvarhoz?); Menjen egyenesen, aztán forduljon balra / jobbra; Egy jegyet kérek Debrecenbe.',
  body: ['**Asking**: *Elnézést, hogy jutok el a pályaudvarhoz?* *Messze van?*', '**Directions**: *Menjen egyenesen*, *Forduljon balra / jobbra*, *Közel van*.', '**Tickets and transport**: *Egy jegyet kérek Debrecenbe*, *Szálljon fel az 5-ös buszra*, *A második megállónál szálljon le*.'],
  ex: [['Elnézést, hogy jutok el a pályaudvarhoz?', 'Excuse me, how do I get to the railway station?'], ['Menjen egyenesen, aztán forduljon jobbra.', 'Go straight on, then turn right.']],
  drills: [{ p: 'to the left: ___', a: ['balra'] }, { p: 'straight on: ___', a: ['egyenesen'] }, { p: 'ticket: ___', a: ['jegy'] }] });

export const EXT_TRAVEL_1 = { ro, ca, sk, hr, sr, bg, et, lv, lt, fi, da, nb, is, af, mk, be, sv, uk, el, tr, hu };
