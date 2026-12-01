import { depthBlock } from './_depth.js';

// Papiamento (Curaçao spelling) B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_PAP = depthBlock('pap', 28, {
  conn: { label: 'Maske, apesar di, pa', can: ['Use maske and apesar di', 'Use pa + clause for purpose', 'Use p’esei, al kontrario, ademas'],
    words: [ ['apesar di', 'despite', 'prep'], ['p’esei', 'that is why', 'adv'],],
    summary: 'Maske tabata yobe, nos a bai kana (although it was raining, we went for a walk); Apesar di e awa, e wega a tuma lugá (despite the rain the match took place).',
    body: ['**Although**: *maske* + clause; **despite**: *apesar di* + noun.', '**Purpose**: *pa* + clause or infinitive: *Mi ta lanta trempan pa mi no yega lat*.', '**Linking**: *p’esei* (that is why), *al kontrario* (on the contrary), *ademas* (moreover).'],
    ex: [['Maske tabata yobe, nos a bai kana.', 'Although it was raining, we went for a walk.'], ['Apesar di e awa, e wega a tuma lugá.', 'Despite the rain, the match took place.'], ['Mi ta lanta trempan pa mi no yega lat.', 'I get up early so that I won’t arrive late.']],
    drills: [['although: ___', ['maske']], ['despite: apesar ___', ['di']]] },
  arg: { can: ['Use na un banda … na otro banda', 'Use segun mi, resumiendo'],
    words: [['na un banda', 'on the one hand', 'phrase'], ['na otro banda', 'on the other hand', 'phrase'], ['segun mi', 'in my opinion', 'phrase']],
    summary: 'Promé; na un banda … na otro banda; segun mi; p’esei; resumiendo.',
    body: ['**Ordering**: *promé, di dos, ademas, finalmente*.', '**Balancing**: *na un banda …, na otro banda …*.', '**Positioning**: *segun mi* (in my opinion), *por ehempel*, *p’esei* (that is why), *resumiendo* (to sum up).'],
    ex: [['Na un banda, e stat grandi ta ofresé trabou; na otro banda, bida einan ta karu.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Segun mi, edukashon ta e kos di mas importante.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: segun ___', ['mi']], ['on the other hand: na otro ___', ['banda']]] },
  hedge: { label: 'Kisas, ta parse, nan ta bisa', can: ['Use kisas and probablemente', 'Use ta parse ku and nan ta bisa ku'],
    words: [['kisas', 'perhaps', 'adv'], ['ta parse ku', 'it seems that', 'phrase']],
    summary: 'Kisas (perhaps), probablemente (probably); Ta parse ku … (it seems that …); Nan ta bisa ku … (they say that …).',
    body: ['**Probability**: *sigur* (surely), *probablemente* (probably), *kisas* (perhaps).', '**Seeming**: *ta parse ku …*.', '**Hearsay**: *nan ta bisa ku …* (they say that).'],
    ex: [['Ta parse ku nan lo pospone e reunion.', 'It seems they will postpone the meeting.'], ['Nan ta bisa ku e iglesia akí tin mil aña.', 'They say this church is a thousand years old.']],
    drills: [['perhaps: ___', ['kisas']], ['it seems that: ta ___ ku', ['parse']]] },
  dis: { label: 'Ta bèrdat … pero', can: ['Concede with ta bèrdat ku … pero', 'Disagree with mi no ta di akuerdo kompletamente'],
    words: [['di akuerdo', 'in agreement', 'phrase']],
    summary: 'Ta bèrdat ku e ta karu, pero e ta bal la pena (it’s true it’s expensive, but it’s worth it); Mi no ta di akuerdo kompletamente (I don’t entirely agree).',
    body: ['**Concede, then counter**: *Ta bèrdat ku …, pero …*, *Bo tin rason, sinembargo …*.', '**Disagree politely**: *Mi no ta di akuerdo kompletamente*, *Mi ta mir’é un tiki diferente*.', '**Steer the discussion**: *Laga nos bolbe na e tema* (let’s get back to the topic).'],
    ex: [['Ta bèrdat ku e ta karu, pero e ta bal la pena.', 'It’s true it’s expensive, but it’s worth it.'], ['Mi no ta di akuerdo kompletamente ku bo.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: di ___', ['akuerdo']], ['it’s true: ta ___', ['bèrdat', 'berdat']]] },
  text: { title: 'Enseñansa na distansia: un opinion', paras: [
    ['Na un banda, enseñansa na distansia a duna studiantenan den bario nobo oportunidat; na otro banda, no tur kas tin bon konekshon.', 'On the one hand, distance teaching gave students in the neighbourhoods new opportunities; on the other, not every house has a good connection.'],
    ['Maske bo por siña hopi for di vidio, nada no por reemplasá un maestro.', 'Although you can learn a lot from videos, nothing can replace a teacher.'],
    ['P’esei, segun mi, e mihó ta pa kombiná e dos.', 'That is why, in my opinion, the best thing is to combine the two.']] },
});
