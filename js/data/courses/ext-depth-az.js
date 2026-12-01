import { depthBlock } from './_depth.js';

// Azerbaijani B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_AZ = depthBlock('az', 23, {
  conn: { label: 'Baxmayaraq, üçün, əksinə', can: ['Use -masına baxmayaraq and + dative baxmayaraq', 'Use -maq üçün for purpose', 'Use buna görə də, əksinə, bundan əlavə'],
    words: [['baxmayaraq', 'despite; although', 'postp'], ['əksinə', 'on the contrary', 'adv'], ['bundan əlavə', 'besides; moreover', 'phrase']],
    summary: 'Yağış yağmasına baxmayaraq, gəzintiyə çıxdıq (although it was raining, we went for a walk); Yağışa baxmayaraq, oyun keçirildi (despite the rain the match was held).',
    body: ['**Although / despite**: verb + *-masına baxmayaraq*, or noun + dative + *baxmayaraq* (*yağışa baxmayaraq*); also *baxmayaraq ki* + clause.', '**Purpose**: *-maq üçün*: *Gecikməmək üçün tez dururam*.', '**Linking**: *buna görə də* (that is why), *əksinə* (on the contrary), *bundan əlavə* (moreover).'],
    ex: [['Yağış yağmasına baxmayaraq, gəzintiyə çıxdıq.', 'Although it was raining, we went for a walk.'], ['Yağışa baxmayaraq, oyun keçirildi.', 'Despite the rain, the match was held.'], ['Gecikməmək üçün tez dururam.', 'I get up early so as not to be late.']],
    drills: [['despite the rain: yağışa ___', ['baxmayaraq']], ['so as not to be late: gecikməmək ___', ['üçün']]],
    mistake: ['Yağış baxmayaraq, oyun keçirildi.', 'Yağışa baxmayaraq, oyun keçirildi.', 'A noun before baxmayaraq takes the dative: yağışa.'] },
  arg: { can: ['Use bir tərəfdən … digər tərəfdən', 'Use mənim fikrimcə, deməli, qısası'],
    words: [ ['mənim fikrimcə', 'in my opinion', 'phrase'], ['deməli', 'so; therefore', 'adv'], ['qısası', 'in short', 'adv']],
    summary: 'Birincisi, ikincisi; bir tərəfdən … digər tərəfdən; mənim fikrimcə; deməli; qısası.',
    body: ['**Ordering**: *birincisi, ikincisi, bundan əlavə, nəhayət* (finally).', '**Balancing**: *bir tərəfdən …, digər tərəfdən …*.', '**Positioning**: *mənim fikrimcə* (in my opinion), *məsələn*, *deməli* (so), *qısası* (in short).'],
    ex: [['Bir tərəfdən böyük şəhər iş təklif edir, digər tərəfdən orada həyat bahadır.', 'On the one hand the big city offers work; on the other, life there is expensive.'], ['Mənim fikrimcə, təhsil ən vacibdir.', 'In my opinion, education matters most.']],
    drills: [['on the other hand: ___ tərəfdən', ['digər']], ['in short: ___', ['qısası']]] },
  hedge: { label: 'Yəqin, deyəsən, güman edilir', can: ['Use yəqin ki, bəlkə', 'Use deyəsən and güman edilir ki'],
    words: [['yəqin ki', 'probably', 'phrase'], ['bəlkə', 'perhaps', 'adv'], ['güman edilir', 'it is assumed', 'phrase']],
    summary: 'Yəqin ki (probably), bəlkə (perhaps), deyəsən (it seems); Güman edilir ki … (it is assumed that …).',
    body: ['**Probability**: *şübhəsiz* (undoubtedly), *yəqin ki* (probably), *bəlkə* (perhaps).', '**Seeming**: *deyəsən* (it seems, apparently).', '**Distance and hearsay**: *güman edilir ki …*, *deyilənə görə* (according to what is said), and the reported *-mış* from unit 9.'],
    ex: [['Deyəsən, iclas təxirə salınacaq.', 'It seems the meeting will be postponed.'], ['Güman edilir ki, bu məscid min yaşındadır.', 'This mosque is assumed to be a thousand years old.']],
    drills: [['probably: yəqin ___', ['ki']], ['it seems: ___', ['deyəsən']]] },
  dis: { label: 'Düzdür … amma', can: ['Concede with düzdür … amma', 'Disagree with sizinlə tam razı deyiləm'],
    words: [['razı', 'in agreement; content', 'adj'], ['etiraz', 'objection', 'n']],
    summary: 'Düzdür, bahadır, amma dəyər (true, it’s expensive, but it’s worth it); Sizinlə tam razı deyiləm (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Düzdür, …, amma …*, *Haqlısınız, lakin …*.', '**Disagree politely**: *Sizinlə tam razı deyiləm*, *Mən buna bir az fərqli baxıram*.', '**Steer the discussion**: *Əsas mövzuya qayıdaq* (let’s get back to the main topic).'],
    ex: [['Düzdür, bahadır, amma dəyər.', 'True, it’s expensive, but it’s worth it.'], ['Sizinlə tam razı deyiləm.', 'I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['razı']], ['objection: ___', ['etiraz']]] },
  text: { title: 'Distant təhsil: bir fikir', paras: [
    ['Bir tərəfdən distant təhsil kənd şagirdlərinə yeni imkanlar verdi, digər tərəfdən hər evdə yaxşı internet yoxdur.', 'On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Videolardan çox şey öyrənmək mümkün olsa da, heç nə müəllimi əvəz edə bilməz.', 'Although you can learn a lot from videos, nothing can replace a teacher.'],
    ['Deməli, mənim fikrimcə, ikisini birləşdirmək ən yaxşısıdır.', 'So, in my opinion, combining the two is best.']] },
});
