import { depthBlock } from './_depth.js';

// Malagasy B2 → C1 depth (connectors, argument, hedging with hono, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MG = depthBlock('mg', 21, {
  conn: { label: 'Na dia … aza, mba, noho izany', can: ['Use na dia … aza (even though)', 'Use mba for purpose', 'Use noho izany, fa, ankoatra izany'],
    words: [['na dia … aza', 'even though; even if', 'conj'], ['mba', 'so that; in order to', 'conj'],],
    summary: 'Na dia nilatsaka aza ny orana dia nandeha nitsangatsangana izahay (even though it was raining, we went for a walk); Mifoha maraina aho mba tsy ho tara (I get up early so as not to be late).',
    body: ['**Even though**: *na dia … aza (dia) …*.', '**Purpose**: *mba* + clause or *mba tsy* (so as not to): *mba tsy ho tara*.', '**Linking**: *noho izany* (therefore), *fa* (but), *ankoatra izany* (moreover).'],
    ex: [['Na dia nilatsaka aza ny orana dia nandeha nitsangatsangana izahay.', 'Even though it was raining, we went for a walk.'], ['Mifoha maraina aho mba tsy ho tara.', 'I get up early so as not to be late.']],
    drills: [['so that: ___', ['mba']], ['therefore: noho ___', ['izany']]] },
  arg: { can: ['Use amin’ny lafiny iray … amin’ny lafiny hafa', 'Use raha ny hevitro, raha fintinina'],
    words: [['amin’ny lafiny iray', 'on the one hand', 'phrase'], ['amin’ny lafiny hafa', 'on the other hand', 'phrase'], ['raha ny hevitro', 'in my opinion', 'phrase']],
    summary: 'Voalohany, faharoa; amin’ny lafiny iray … amin’ny lafiny hafa; raha ny hevitro; noho izany; raha fintinina.',
    body: ['**Ordering**: *voalohany, faharoa, ankoatra izany, farany* (finally).', '**Balancing**: *amin’ny lafiny iray …, amin’ny lafiny hafa …*.', '**Positioning**: *raha ny hevitro* (in my opinion), *ohatra*, *noho izany* (therefore), *raha fintinina* (in short).'],
    ex: [['Amin’ny lafiny iray, manome asa ny tanàna lehibe; amin’ny lafiny hafa, lafo ny fiainana any.', 'On the one hand the big city gives work; on the other, life there is expensive.'], ['Raha ny hevitro, ny fanabeazana no zava-dehibe indrindra.', 'In my opinion, education is the most important thing.']],
    drills: [['in my opinion: raha ny ___', ['hevitro']], ['finally: ___', ['farany']]] },
  hedge: { label: 'Angamba, toa, hono', can: ['Use angamba and toa', 'Report hearsay with the particle hono'],
    words: [['angamba', 'perhaps', 'adv'], ['toa', 'seems; as if', 'adv'], ['hono', 'reportedly (particle)', 'part']],
    summary: 'Angamba (perhaps); Toa … (it seems …); … hono (reportedly).',
    body: ['**Probability**: *azo antoka* (certainly), *angamba* (perhaps).', '**Seeming**: *toa …*.', '**Hearsay**: the particle *hono* marks reported information.'],
    ex: [['Toa hahemotra ny fivoriana.', 'It seems the meeting will be postponed.'], ['Arivo taona hono ity fiangonana ity.', 'This church is reportedly a thousand years old.']],
    drills: [['perhaps: ___', ['angamba']], ['reportedly (particle): ___', ['hono']]] },
  dis: { label: 'Marina … saingy', can: ['Concede with marina fa … saingy', 'Disagree with tsy dia mitovy hevitra aho'],
    words: [['mitovy hevitra', 'to agree; to be of one mind', 'v']],
    summary: 'Marina fa lafo, saingy mendrika (it’s true it’s expensive, but worth it); Tsy dia mitovy hevitra aminao tanteraka aho (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Marina fa …, saingy …*.', '**Disagree politely**: *Tsy dia mitovy hevitra aminao tanteraka aho*, *Hafa kely ny fahitako azy*.', '**Steer the discussion**: *Andeha hiverina amin’ny lohahevitra isika* (let’s return to the topic).'],
    ex: [['Marina fa lafo, saingy mendrika.', 'It’s true it’s expensive, but worth it.'], ['Tsy dia mitovy hevitra aminao tanteraka aho.', 'I don’t entirely agree with you.']],
    drills: [['but: ___', ['saingy', 'fa']], ['it’s true that: ___ fa', ['marina']]] },
  text: { title: 'Fianarana amin’ny aterineto: hevitra iray', paras: [
    ['Amin’ny lafiny iray, nanome fahafahana ho an’ny mpianatra any ambanivohitra ny fianarana amin’ny aterineto; amin’ny lafiny hafa, tsy ny trano rehetra no manana aterineto tsara.', 'On the one hand, online learning gave students in the countryside a chance; on the other, not every house has good internet.'],
    ['Na dia maro aza no azo ianarana avy amin’ny horonantsary, tsy misy afaka manolo ny mpampianatra.', 'Even though a lot can be learned from videos, nothing can replace the teacher.'],
    ['Noho izany, raha ny hevitro, ny tsara indrindra dia ny manambatra azy roa.', 'Therefore, in my opinion, the best is to combine the two.']] },
});
