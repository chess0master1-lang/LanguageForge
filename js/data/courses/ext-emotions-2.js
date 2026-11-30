// “Feelings” units for twenty-one European courses: how you feel, what happened, afraid of / angry at, bored.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function feel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Say how you feel, ask what’s wrong and say what you are afraid of or angry about.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'adj', 'emotions', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-feelings`, u: n, level: 'A2', title: 'Saying how you feel', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const ro = feel('ro', 18, { title: 'Ce s-a întâmplat? Feelings', can: ['Say sunt obosit / obosită', 'Say mi-e frică de …', 'Ask Ce s-a întâmplat?'],
  words: [['fericit', 'happy'], ['trist', 'sad'], ['obosit', 'tired'], ['supărat', 'upset; angry'], ['îngrijorat', 'worried'], ['plictisit', 'bored'], ['emoționat', 'nervous; moved'], ['speriat', 'scared'], ['surprins', 'surprised'], ['calm', 'calm']],
  sum: 'adjectives agree: sunt obosit (m) / obosită (f); mi-e frică de (I’m afraid of); sunt supărat pe (angry at); Ce s-a întâmplat? (what happened?).',
  body: ['**Agreement**: *sunt obosit / obosită, trist / tristă, fericit / fericită*.', '**Fear** with the dative: *Mi-e frică de câini* (I’m afraid of dogs); angry at: *Sunt supărat pe fratele meu*.', '**What happened?** *Ce s-a întâmplat?* — *Sunt puțin obosită*.'],
  ex: [['Ce s-a întâmplat? — Sunt puțin obosită.', 'What happened? I’m (f) a bit tired.'], ['Mi-e frică de câini.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired (f): ___', a: ['obosită', 'obosita'] }, { p: 'I’m afraid of dogs: Mi-e frică ___ câini', a: ['de'] }, { p: 'angry at: supărat ___', a: ['pe'] }] });

const ca = feel('ca', 19, { title: 'Què et passa? Feelings', can: ['Say estic cansat / cansada', 'Say tinc por de …', 'Ask Què et passa?'],
  words: [['content', 'happy; pleased'], ['trist', 'sad'], ['cansat', 'tired'], ['enfadat', 'angry'], ['preocupat', 'worried'], ['avorrit', 'bored'], ['nerviós', 'nervous'], ['espantat', 'scared'], ['sorprès', 'surprised'], ['tranquil', 'calm']],
  sum: 'estar + adjective for feelings: estic cansat (m) / cansada (f); tenir por de (be afraid of): tinc por dels gossos; enfadat amb (angry with); Què et passa? (what’s wrong?).',
  body: ['**Feelings take estar**: *Estic cansat, estic content, estàs preocupada?*', '**Afraid of**: *tenir por de*: *Tinc por dels gossos*; angry with: *Està enfadat amb el seu germà*.', '**What’s wrong?** *Què et passa?* — *Estic una mica cansada*.'],
  ex: [['Què et passa? — Estic una mica cansada.', 'What’s wrong? I’m (f) a bit tired.'], ['Tinc por dels gossos.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___ cansat', a: ['estic', 'Estic'] }, { p: 'I’m afraid: Tinc ___', a: ['por'] }, { p: 'What’s wrong?: Què et ___?', a: ['passa'] }],
  mistakes: [{ wrong: 'Sóc cansat.', right: 'Estic cansat.', why: 'Feelings and temporary states use estar, not ser.' }] });

const gl = feel('gl', 17, { title: 'Que che pasa? Feelings', can: ['Say estou canso / cansa', 'Say teño medo de …', 'Ask Que che pasa?'],
  words: [['contento', 'happy; pleased'], ['triste', 'sad'], ['canso', 'tired'], ['enfadado', 'angry'], ['preocupado', 'worried'], ['aburrido', 'bored'], ['nervioso', 'nervous'], ['asustado', 'scared'], ['sorprendido', 'surprised'], ['tranquilo', 'calm']],
  sum: 'estar + adjective: estou canso (m) / cansa (f); ter medo de (be afraid of): teño medo dos cans; enfadado con (angry with); Que che pasa? (what’s wrong?).',
  body: ['**Feelings take estar**: *Estou canso, estou contenta, estás preocupado?*', '**Afraid of**: *ter medo de*: *Teño medo dos cans*; angry with: *Está enfadado co irmán*.', '**What’s wrong?** *Que che pasa?* — *Estou un pouco cansa*.'],
  ex: [['Que che pasa? — Estou un pouco cansa.', 'What’s wrong? I’m (f) a bit tired.'], ['Teño medo dos cans.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___ canso', a: ['estou', 'Estou'] }, { p: 'I’m afraid: Teño ___', a: ['medo'] }, { p: 'angry with: enfadado ___', a: ['con'] }] });

const sk = feel('sk', 19, { title: 'Čo sa stalo? Feelings', can: ['Say som unavený / unavená', 'Say bojím sa + genitive', 'Ask Čo sa stalo?'],
  words: [['šťastný', 'happy'], ['smutný', 'sad'], ['unavený', 'tired'], ['nahnevaný', 'angry'], ['ustarostený', 'worried'], ['znudený', 'bored'], ['nervózny', 'nervous'], ['vystrašený', 'scared'], ['prekvapený', 'surprised'], ['pokojný', 'calm']],
  sum: 'adjectives agree: som unavený (m) / unavená (f); báť sa + genitive (bojím sa psov); hnevať sa na (be angry at); Čo sa stalo? (what happened?).',
  body: ['**Agreement**: *som unavený / unavená, smutný / smutná*.', '**Afraid of**: *báť sa* + genitive: *Bojím sa psov*; angry at: *Hnevá sa na brata*.', '**What happened?** *Čo sa stalo?* — *Som trochu unavená*.'],
  ex: [['Čo sa stalo? — Som trochu unavená.', 'What happened? I’m (f) a bit tired.'], ['Bojím sa psov.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired (f): ___', a: ['unavená', 'unavena'] }, { p: 'I’m afraid of dogs: Bojím ___ psov', a: ['sa'] }, { p: 'What happened?: Čo sa ___?', a: ['stalo'] }] });

const hr = feel('hr', 19, { title: 'Što se dogodilo? Feelings', can: ['Say umoran sam / umorna sam', 'Say dosadno mi je, bojim se …', 'Ask Što se dogodilo?'],
  words: [['sretan', 'happy'], ['tužan', 'sad'], ['umoran', 'tired'], ['ljut', 'angry'], ['zabrinut', 'worried'], ['nervozan', 'nervous'], ['uplašen', 'scared'], ['iznenađen', 'surprised'], ['miran', 'calm'], ['dosadno', 'boring; (I’m) bored', null, 'adv']],
  sum: 'adjectives agree: umoran sam (m) / umorna sam (f); dosadno mi je (I’m bored: dative); bojim se + genitive (bojim se pasa); ljut na (angry at); Što se dogodilo? (what happened?).',
  body: ['**Agreement**: *umoran / umorna, tužan / tužna, sretan / sretna*.', '**Dative states**: *Dosadno mi je* (I’m bored), *Hladno mi je* (I’m cold). Afraid of: *Bojim se pasa*; angry at: *ljut na brata*.', '**What happened?** *Što se dogodilo?* — *Malo sam umorna*.'],
  ex: [['Što se dogodilo? — Malo sam umorna.', 'What happened? I’m (f) a bit tired.'], ['Bojim se pasa.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Dosadno ___ je', a: ['mi'] }, { p: 'I’m tired (f): umorna ___', a: ['sam'] }, { p: 'angry at: ljut ___', a: ['na'] }] });

const sr = feel('sr', 19, { title: 'Šta se desilo? Feelings', can: ['Say umoran sam / umorna sam', 'Say dosadno mi je, bojim se …', 'Ask Šta se desilo?'],
  words: [['srećan', 'happy'], ['tužan', 'sad'], ['umoran', 'tired'], ['ljut', 'angry'], ['zabrinut', 'worried'], ['nervozan', 'nervous'], ['uplašen', 'scared'], ['iznenađen', 'surprised'], ['miran', 'calm'], ['dosadno', 'boring; (I’m) bored', null, 'adv']],
  sum: 'adjectives agree: umoran sam (m) / umorna sam (f); dosadno mi je (I’m bored: dative); bojim se + genitive (bojim se pasa); ljut na (angry at); Šta se desilo? (what happened?).',
  body: ['**Agreement**: *umoran / umorna, tužan / tužna, srećan / srećna*.', '**Dative states**: *Dosadno mi je* (I’m bored), *Hladno mi je* (I’m cold). Afraid of: *Bojim se pasa*; angry at: *ljut na brata*.', '**What happened?** *Šta se desilo?* — *Malo sam umorna*.'],
  ex: [['Šta se desilo? — Malo sam umorna.', 'What happened? I’m (f) a bit tired.'], ['Bojim se pasa.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Dosadno ___ je', a: ['mi'] }, { p: 'I’m tired (f): umorna ___', a: ['sam'] }, { p: 'angry at: ljut ___', a: ['na'] }] });

const sl = feel('sl', 18, { title: 'Kaj se je zgodilo? Feelings', can: ['Say utrujen sem / utrujena sem', 'Say dolgčas mi je, bojim se …', 'Ask Kaj se je zgodilo?'],
  words: [['srečen', 'happy'], ['žalosten', 'sad'], ['utrujen', 'tired'], ['jezen', 'angry'], ['zaskrbljen', 'worried'], ['živčen', 'nervous'], ['prestrašen', 'scared'], ['presenečen', 'surprised'], ['miren', 'calm'], ['dolgčas', 'boredom', null, 'n']],
  sum: 'adjectives agree: utrujen sem (m) / utrujena sem (f); dolgčas mi je (I’m bored); bojim se + genitive (bojim se psov); jezen na (angry at); Kaj se je zgodilo? (what happened?).',
  body: ['**Agreement**: *utrujen / utrujena, žalosten / žalostna*.', '**Bored**: *Dolgčas mi je*. Afraid of: *Bojim se psov*; angry at: *jezen na brata*.', '**What happened?** *Kaj se je zgodilo?* — *Malo sem utrujena*.'],
  ex: [['Kaj se je zgodilo? — Malo sem utrujena.', 'What happened? I’m (f) a bit tired.'], ['Bojim se psov.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired (f): utrujena ___', a: ['sem'] }, { p: 'I’m afraid of dogs: Bojim ___ psov', a: ['se'] }, { p: 'angry at: jezen ___', a: ['na'] }] });

const bg = feel('bg', 19, { title: 'Какво стана? Feelings', can: ['Say уморен съм / уморена съм', 'Say скучно ми е, страх ме е от …', 'Ask Какво стана?'],
  words: [['щастлив', 'happy', 'shtastliv'], ['тъжен', 'sad', 'tazhen'], ['уморен', 'tired', 'umoren'], ['ядосан', 'angry', 'yadosan'], ['притеснен', 'worried', 'pritesnen'], ['нервен', 'nervous', 'nerven'], ['уплашен', 'scared', 'uplashen'], ['изненадан', 'surprised', 'iznenadan'], ['спокоен', 'calm', 'spokoen'], ['скучно', 'boring; (I’m) bored', 'skuchno', 'adv']],
  sum: 'adjectives agree: уморен съм (m) / уморена съм (f); скучно ми е (I’m bored); страх ме е от (I’m afraid of); ядосан на (angry at); Какво стана? (what happened?).',
  body: ['**Agreement**: *уморен / уморена, тъжен / тъжна*.', '**Bored / afraid**: *Скучно ми е*; *Страх ме е от кучета* (I’m afraid of dogs); angry at: *ядосан на брат си*.', '**What happened?** *Какво стана?* — *Малко съм уморена*.'],
  ex: [['Какво стана? — Малко съм уморена.', 'Kakvo stana? — Malko sam umorena. — What happened? I’m (f) a bit tired.'], ['Страх ме е от кучета.', 'Strah me e ot kucheta. — I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Скучно ___ е', a: ['ми', 'mi'] }, { p: 'tired (f): ___', a: ['уморена', 'umorena'] }, { p: 'What happened?: Какво ___?', a: ['стана', 'stana'] }] });

const et = feel('et', 19, { title: 'Mis juhtus? Feelings', can: ['Say ma olen väsinud', 'Say mul on igav, ma kardan …', 'Ask Mis juhtus?'],
  words: [['õnnelik', 'happy'], ['kurb', 'sad'], ['väsinud', 'tired'], ['vihane', 'angry'], ['mures', 'worried'], ['igav', 'boring; (I’m) bored'], ['närviline', 'nervous'], ['hirmul', 'scared'], ['üllatunud', 'surprised'], ['rahulik', 'calm']],
  sum: 'ma olen väsinud (I’m tired); mul on igav (I’m bored: “at me it is boring”); ma kardan + partitive (ma kardan koeri); Mis juhtus? (what happened?).',
  body: ['**I am …**: *Ma olen väsinud, ma olen kurb, ma olen õnnelik*.', '**Bored**: *Mul on igav*. Afraid of: *kartma* + partitive: *Ma kardan koeri*; angry at: *ta on minu peale vihane*.', '**What happened?** *Mis juhtus?* — *Ma olen natuke väsinud*.'],
  ex: [['Mis juhtus? — Ma olen natuke väsinud.', 'What happened? I’m a bit tired.'], ['Ma kardan koeri.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Mul on ___', a: ['igav'] }, { p: 'What happened?: Mis ___?', a: ['juhtus'] }, { p: 'I’m afraid of dogs: Ma ___ koeri', a: ['kardan'] }] });

const lv = feel('lv', 18, { title: 'Kas noticis? Feelings', can: ['Say esmu noguris / nogurusi', 'Say man ir garlaicīgi, es baidos no …', 'Ask Kas noticis?'],
  words: [['laimīgs', 'happy'], ['bēdīgs', 'sad'], ['noguris', 'tired'], ['dusmīgs', 'angry'], ['noraizējies', 'worried'], ['nervozs', 'nervous'], ['nobijies', 'scared'], ['pārsteigts', 'surprised'], ['mierīgs', 'calm'], ['garlaicīgi', 'boring; (I’m) bored', null, 'adv']],
  sum: 'adjectives agree: esmu noguris (m) / nogurusi (f); man ir garlaicīgi (I’m bored: dative); es baidos no (I’m afraid of): baidos no suņiem; Kas noticis? (what happened?).',
  body: ['**Agreement**: *noguris / nogurusi, laimīgs / laimīga*.', '**Dative states**: *Man ir garlaicīgi* (I’m bored), *man ir auksti* (I’m cold). Afraid of: *Es baidos no suņiem*.', '**What happened?** *Kas noticis?* — *Esmu mazliet nogurusi*.'],
  ex: [['Kas noticis? — Esmu mazliet nogurusi.', 'What happened? I’m (f) a bit tired.'], ['Es baidos no suņiem.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Man ir ___', a: ['garlaicīgi', 'garlaicigi'] }, { p: 'I’m afraid of dogs: Es ___ no suņiem', a: ['baidos'] }, { p: 'tired (f): ___', a: ['nogurusi'] }] });

const lt = feel('lt', 19, { title: 'Kas atsitiko? Feelings', can: ['Say esu pavargęs / pavargusi', 'Say man nuobodu, bijau …', 'Ask Kas atsitiko?'],
  words: [['laimingas', 'happy'], ['liūdnas', 'sad'], ['pavargęs', 'tired'], ['piktas', 'angry'], ['susirūpinęs', 'worried'], ['nervingas', 'nervous'], ['išsigandęs', 'scared'], ['nustebęs', 'surprised'], ['ramus', 'calm'], ['nuobodu', 'boring; (I’m) bored', null, 'adv']],
  sum: 'adjectives agree: esu pavargęs (m) / pavargusi (f); man nuobodu (I’m bored: dative); bijau + genitive (bijau šunų); pykti ant (be angry at); Kas atsitiko? (what happened?).',
  body: ['**Agreement**: *pavargęs / pavargusi, laimingas / laiminga*.', '**Bored**: *Man nuobodu*. Afraid of: *bijoti* + genitive: *Bijau šunų*; angry at: *pyksta ant brolio*.', '**What happened?** *Kas atsitiko?* — *Esu truputį pavargusi*.'],
  ex: [['Kas atsitiko? — Esu truputį pavargusi.', 'What happened? I’m (f) a bit tired.'], ['Bijau šunų.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Man ___', a: ['nuobodu'] }, { p: 'I’m afraid of dogs: ___ šunų', a: ['bijau', 'Bijau'] }, { p: 'What happened?: Kas ___?', a: ['atsitiko'] }] });

const fi = feel('fi', 18, { title: 'Mikä hätänä? Feelings', can: ['Say olen väsynyt', 'Say minulla on tylsää, pelkään …', 'Ask Mikä hätänä?'],
  words: [['iloinen', 'happy; cheerful'], ['surullinen', 'sad'], ['väsynyt', 'tired'], ['vihainen', 'angry'], ['huolissaan', 'worried', null, 'adv'], ['tylsä', 'boring'], ['hermostunut', 'nervous'], ['peloissaan', 'scared', null, 'adv'], ['yllättynyt', 'surprised'], ['rauhallinen', 'calm']],
  sum: 'olen väsynyt (I’m tired); minulla on tylsää (I’m bored); pelätä + partitive (pelkään koiria); vihainen + allative (olen vihainen veljelle = angry at my brother); Mikä hätänä? (what’s wrong?).',
  body: ['**I am …**: *Olen väsynyt, olen iloinen, olen huolissaan*.', '**Bored**: *Minulla on tylsää*. Afraid of: *pelätä* + partitive: *Pelkään koiria*; angry at: *olen vihainen veljelle*.', '**What’s wrong?** *Mikä hätänä?* — *Olen vähän väsynyt*.'],
  ex: [['Mikä hätänä? — Olen vähän väsynyt.', 'What’s wrong? I’m a bit tired.'], ['Pelkään koiria.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m afraid of dogs: ___ koiria', a: ['pelkään', 'pelkaan', 'Pelkään'] }, { p: 'I’m bored: Minulla on ___', a: ['tylsää', 'tylsaa'] }, { p: 'tired: ___', a: ['väsynyt', 'vasynyt'] }] });

const da = feel('da', 18, { title: 'Hvad er der galt? Feelings', can: ['Say jeg er træt / glad', 'Use vred på, bange for, jeg keder mig', 'Ask Hvad er der galt?'],
  words: [['glad', 'happy; glad'], ['ked af det', 'sad'], ['træt', 'tired'], ['vred', 'angry'], ['bekymret', 'worried'], ['nervøs', 'nervous'], ['bange', 'afraid'], ['overrasket', 'surprised'], ['rolig', 'calm'], ['kede sig', 'to be bored', null, 'v']],
  sum: 'Jeg er træt / glad; vred på (angry at), bange for (afraid of); jeg keder mig (I’m bored, reflexive); Hvad er der galt? (what’s wrong?).',
  body: ['**I am …**: *Jeg er træt, jeg er glad, jeg er ked af det* (sad).', '**Prepositions**: *vred på nogen* (angry at), *bange for hunde* (afraid of dogs). **Bored** is reflexive: *Jeg keder mig*.', '**What’s wrong?** *Hvad er der galt?* — *Jeg er lidt træt*.'],
  ex: [['Hvad er der galt? — Jeg er lidt træt.', 'What’s wrong? I’m a bit tired.'], ['Hun er vred på sin bror.', 'She’s angry at her brother.']],
  drills: [{ p: 'angry at: vred ___', a: ['på', 'pa'] }, { p: 'afraid of: bange ___', a: ['for'] }, { p: 'I’m bored: Jeg keder ___', a: ['mig'] }] });

const nb = feel('nb', 19, { title: 'Hva er galt? Feelings', can: ['Say jeg er sliten / glad', 'Use sint på, redd for, jeg kjeder meg', 'Ask Hva er galt?'],
  words: [['glad', 'happy; glad'], ['lei seg', 'sad'], ['sliten', 'tired'], ['sint', 'angry'], ['bekymret', 'worried'], ['nervøs', 'nervous'], ['redd', 'afraid'], ['overrasket', 'surprised'], ['rolig', 'calm'], ['kjede seg', 'to be bored', null, 'v']],
  sum: 'Jeg er sliten / glad; sint på (angry at), redd for (afraid of); jeg kjeder meg (I’m bored, reflexive); Hva er galt? (what’s wrong?).',
  body: ['**I am …**: *Jeg er sliten, jeg er glad, jeg er lei meg* (I’m sad).', '**Prepositions**: *sint på noen* (angry at), *redd for hunder* (afraid of dogs). **Bored** is reflexive: *Jeg kjeder meg*.', '**What’s wrong?** *Hva er galt?* — *Jeg er litt sliten*.'],
  ex: [['Hva er galt? — Jeg er litt sliten.', 'What’s wrong? I’m a bit tired.'], ['Hun er sint på broren sin.', 'She’s angry at her brother.']],
  drills: [{ p: 'angry at: sint ___', a: ['på', 'pa'] }, { p: 'afraid of: redd ___', a: ['for'] }, { p: 'I’m bored: Jeg kjeder ___', a: ['meg'] }] });

const is = feel('is', 18, { title: 'Hvað er að? Feelings', can: ['Say ég er þreyttur / þreytt', 'Say mér leiðist, ég er hræddur við …', 'Ask Hvað er að?'],
  words: [['glaður', 'happy; glad'], ['leiður', 'sad'], ['þreyttur', 'tired'], ['reiður', 'angry'], ['áhyggjufullur', 'worried'], ['stressaður', 'stressed'], ['hræddur', 'afraid'], ['hissa', 'surprised'], ['rólegur', 'calm']],
  sum: 'adjectives agree: ég er þreyttur (m) / þreytt (f); mér leiðist (I’m bored: dative); hræddur við (afraid of); reiður við (angry at); Hvað er að? (what’s wrong?).',
  body: ['**Agreement**: *þreyttur / þreytt, glaður / glöð, reiður / reið*.', '**Bored** with the dative: *Mér leiðist*. Afraid of: *Ég er hræddur við hunda*; angry at: *reiður við bróður sinn*.', '**What’s wrong?** *Hvað er að?* — *Ég er svolítið þreytt*.'],
  ex: [['Hvað er að? — Ég er svolítið þreytt.', 'What’s wrong? I’m (f) a bit tired.'], ['Ég er hræddur við hunda.', 'I’m (m) afraid of dogs.']],
  drills: [{ p: 'I’m bored: Mér ___', a: ['leiðist', 'leidist'] }, { p: 'afraid of: hræddur ___', a: ['við', 'vid'] }, { p: 'What’s wrong?: Hvað er ___?', a: ['að', 'ad'] }] });

const af = feel('af', 18, { title: 'Wat is fout? Feelings', can: ['Say ek is moeg / gelukkig', 'Use bang vir, kwaad vir', 'Ask Wat is fout?'],
  words: [['gelukkig', 'happy'], ['hartseer', 'sad'], ['moeg', 'tired'], ['kwaad', 'angry'], ['bekommerd', 'worried'], ['verveeld', 'bored'], ['senuweeagtig', 'nervous'], ['bang', 'afraid'], ['verbaas', 'surprised'], ['kalm', 'calm']],
  sum: 'Ek is moeg / gelukkig; bang vir (afraid of), kwaad vir (angry at); Wat is fout? (what’s wrong?).',
  body: ['**I am …**: *Ek is moeg, ek is hartseer, ek is gelukkig*.', '**Prepositions**: *bang vir honde* (afraid of dogs), *kwaad vir haar broer* (angry at her brother).', '**What’s wrong?** *Wat is fout?* — *Ek is bietjie moeg*.'],
  ex: [['Wat is fout? — Ek is bietjie moeg.', 'What’s wrong? I’m a bit tired.'], ['Ek is bang vir honde.', 'I’m afraid of dogs.']],
  drills: [{ p: 'afraid of: bang ___', a: ['vir'] }, { p: 'angry at: kwaad ___', a: ['vir'] }, { p: 'tired: ___', a: ['moeg'] }] });

const sq = feel('sq', 16, { title: 'Çfarë ndodhi? Feelings', can: ['Say jam i lodhur / e lodhur', 'Say kam frikë nga …', 'Ask Çfarë ndodhi?'],
  words: [['i lumtur', 'happy'], ['i trishtuar', 'sad'], ['i lodhur', 'tired'], ['i zemëruar', 'angry'], ['i shqetësuar', 'worried'], ['nervoz', 'nervous'], ['i frikësuar', 'scared'], ['i habitur', 'surprised'], ['i qetë', 'calm'], ['mërzitem', 'I get bored', null, 'v']],
  sum: 'adjectives with an article agree: jam i lodhur (m) / e lodhur (f); kam frikë nga (I’m afraid of); mërzitem (I get bored); Çfarë ndodhi? (what happened?).',
  body: ['**Agreement**: the little article changes: *jam i lodhur* (m), *jam e lodhur* (f); *i lumtur / e lumtur*.', '**Afraid of**: *Kam frikë nga qentë*. Bored: *Mërzitem*.', '**What happened?** *Çfarë ndodhi?* — *Jam pak e lodhur*.'],
  ex: [['Çfarë ndodhi? — Jam pak e lodhur.', 'What happened? I’m (f) a bit tired.'], ['Kam frikë nga qentë.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired (f): jam ___ lodhur', a: ['e'] }, { p: 'I’m afraid: Kam ___ nga qentë', a: ['frikë', 'frike'] }, { p: 'What happened?: Çfarë ___?', a: ['ndodhi'] }] });

const mk = feel('mk', 18, { title: 'Што се случи? Feelings', can: ['Say уморен сум / уморна сум', 'Say досадно ми е, се плашам од …', 'Ask Што се случи?'],
  words: [['среќен', 'happy', 'srekjen'], ['тажен', 'sad', 'tažen'], ['уморен', 'tired', 'umoren'], ['лут', 'angry', 'lut'], ['загрижен', 'worried', 'zagrižen'], ['нервозен', 'nervous', 'nervozen'], ['исплашен', 'scared', 'isplašen'], ['изненаден', 'surprised', 'iznenaden'], ['смирен', 'calm', 'smiren'], ['досадно', 'boring; (I’m) bored', 'dosadno', 'adv']],
  sum: 'adjectives agree: уморен сум (m) / уморна сум (f); досадно ми е (I’m bored); се плашам од (I’m afraid of); лут на (angry at); Што се случи? (what happened?).',
  body: ['**Agreement**: *уморен / уморна, тажен / тажна*.', '**Bored / afraid**: *Досадно ми е*; *Се плашам од кучиња* (I’m afraid of dogs); angry at: *лут на брат си*.', '**What happened?** *Што се случи?* — *Малку сум уморна*.'],
  ex: [['Што се случи? — Малку сум уморна.', 'Što se sluči? — Malku sum umorna. — What happened? I’m (f) a bit tired.'], ['Се плашам од кучиња.', 'Se plašam od kučinja. — I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: Досадно ___ е', a: ['ми', 'mi'] }, { p: 'tired (f): ___', a: ['уморна', 'umorna'] }, { p: 'What happened?: Што се ___?', a: ['случи', 'sluči', 'sluci'] }] });

const be = feel('be', 18, { title: 'Што здарылася? Feelings', can: ['Say я стомлены / стомленая', 'Say мне нудна, я баюся …', 'Ask Што здарылася?'],
  words: [['шчаслівы', 'happy', 'ščaslivy'], ['сумны', 'sad', 'sumny'], ['стомлены', 'tired', 'stomleny'], ['злы', 'angry', 'zly'], ['устрывожаны', 'worried', 'ustryvožany'], ['нервовы', 'nervous', 'nervovy'], ['спалоханы', 'scared', 'spalochany'], ['здзіўлены', 'surprised', 'zdziŭleny'], ['спакойны', 'calm', 'spakojny'], ['нудна', 'boring; (I’m) bored', 'nudna', 'adv']],
  sum: 'adjectives agree: я стомлены (m) / стомленая (f); мне нудна (I’m bored: dative); баяцца + genitive (я баюся сабак); Што здарылася? (what happened?).',
  body: ['**Agreement**: *стомлены / стомленая, шчаслівы / шчаслівая*.', '**Dative states**: *Мне нудна* (I’m bored), *мне сумна* (I feel sad). Afraid of: *Я баюся сабак*.', '**What happened?** *Што здарылася?* — *Я крыху стомленая*.'],
  ex: [['Што здарылася? — Я крыху стомленая.', 'Što zdarylasia? — Ja krychu stomlenaja. — What happened? I’m (f) a bit tired.'], ['Мне нудна.', 'Mnie nudna. — I’m bored.']],
  drills: [{ p: 'I’m bored: Мне ___', a: ['нудна', 'nudna'] }, { p: 'tired (f): ___', a: ['стомленая', 'stomlenaja', 'stomlenaya'] }, { p: 'What happened?: Што ___?', a: ['здарылася', 'zdarylasia', 'zdarylasya'] }] });

const cs = feel('cs', 19, { title: 'Co se stalo? Feelings', can: ['Say jsem unavený / unavená', 'Say nudím se, bojím se …', 'Ask Co se stalo?'],
  words: [['šťastný', 'happy'], ['smutný', 'sad'], ['unavený', 'tired'], ['naštvaný', 'angry; annoyed'], ['ustaraný', 'worried'], ['nervózní', 'nervous'], ['vystrašený', 'scared'], ['překvapený', 'surprised'], ['klidný', 'calm'], ['nudit se', 'to be bored', null, 'v']],
  sum: 'adjectives agree: jsem unavený (m) / unavená (f); nudím se (I’m bored, reflexive); bojím se + genitive (bojím se psů); zlobit se na (be angry at); Co se stalo? (what happened?).',
  body: ['**Agreement**: *unavený / unavená, smutný / smutná*.', '**Bored** is reflexive: *Nudím se*. Afraid of: *Bojím se psů*; angry at: *Zlobí se na bratra*.', '**What happened?** *Co se stalo?* — *Jsem trochu unavená*.'],
  ex: [['Co se stalo? — Jsem trochu unavená.', 'What happened? I’m (f) a bit tired.'], ['Bojím se psů.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired (f): ___', a: ['unavená', 'unavena'] }, { p: 'I’m bored: Nudím ___', a: ['se'] }, { p: 'I’m afraid of dogs: Bojím ___ psů', a: ['se'] }] });

const hu = feel('hu', 17, { title: 'Mi a baj? Feelings', can: ['Say fáradt vagyok, boldog vagyok', 'Say unatkozom, félek a …-tól', 'Ask Mi a baj?'],
  words: [['boldog', 'happy'], ['szomorú', 'sad'], ['fáradt', 'tired'], ['mérges', 'angry'], ['aggódó', 'worried'], ['ideges', 'nervous'], ['ijedt', 'scared'], ['meglepett', 'surprised'], ['nyugodt', 'calm'], ['unatkozik', 'to be bored', null, 'v']],
  sum: 'fáradt vagyok (I’m tired); unatkozom (I’m bored: a verb); félek + -tól/-től (félek a kutyáktól = I’m afraid of dogs); mérges + -ra/-re (mérges vagyok rád = I’m angry at you); Mi a baj? (what’s wrong?).',
  body: ['**I am …**: adjective + *vagyok*: *Fáradt vagyok, boldog vagyok, szomorú vagyok*.', '**Bored** is a verb: *Unatkozom*. Afraid of: *Félek a kutyáktól* (-tól/-től); angry at: *Mérges vagyok rád* (-ra/-re).', '**What’s wrong?** *Mi a baj?* — *Kicsit fáradt vagyok*.'],
  ex: [['Mi a baj? — Kicsit fáradt vagyok.', 'What’s wrong? I’m a bit tired.'], ['Félek a kutyáktól.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m bored: ___', a: ['unatkozom', 'Unatkozom'] }, { p: 'What’s wrong?: Mi a ___?', a: ['baj'] }, { p: 'I’m tired: ___ vagyok', a: ['fáradt', 'faradt'] }] });

export const EXT_EMOTIONS_2 = { ro, ca, gl, sk, hr, sr, sl, bg, et, lv, lt, fi, da, nb, is, af, sq, mk, be, cs, hu };
