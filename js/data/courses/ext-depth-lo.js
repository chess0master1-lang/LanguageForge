import { depthBlock } from './_depth.js';

// Lao B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples authored
// for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_LO = depthBlock('lo', 21, {
  conn: { label: 'ເຖິງວ່າ, ເພື່ອ, ດັ່ງນັ້ນ', can: ['Use thueng va … ko nyang', 'Use phuea for purpose', 'Use dang nan, tae, nok chak nan'],
    words: [ ['ເພື່ອ', 'in order to', 'conj', 'phuea'], ['ດັ່ງນັ້ນ', 'therefore', 'conj', 'dang nan'], ['ນອກຈາກນັ້ນ', 'besides that', 'phrase', 'nok chak nan']],
    summary: 'ເຖິງວ່າຝົນຕົກ ພວກເຮົາກໍຍັງໄປຍ່າງຫຼິ້ນ (even though it was raining, we still went for a walk); ຂ້ອຍຕື່ນແຕ່ເຊົ້າ ເພື່ອບໍ່ໃຫ້ຊ້າ (I get up early so as not to be late).',
    body: ['**Although**: *ເຖິງວ່າ … ກໍຍັງ …*.', '**Purpose**: *ເພື່ອ* + verb; *ເພື່ອບໍ່ໃຫ້* (so as not to).', '**Linking**: *ດັ່ງນັ້ນ* (therefore), *ແຕ່* (but), *ນອກຈາກນັ້ນ* (besides).'],
    ex: [['ເຖິງວ່າຝົນຕົກ ພວກເຮົາກໍຍັງໄປຍ່າງຫຼິ້ນ.', 'thueng va fon tok, phuak hao ko nyang pai nyang lin. — Even though it was raining, we still went for a walk.'], ['ຂ້ອຍຕື່ນແຕ່ເຊົ້າ ເພື່ອບໍ່ໃຫ້ຊ້າ.', 'khoy tuen tae sao phuea bo hai sa. — I get up early so as not to be late.']],
    drills: [['in order to: ___', ['ເພື່ອ', 'phuea']], ['therefore: ___', ['ດັ່ງນັ້ນ', 'dang nan']]] },
  arg: { can: ['Use dan nueng … ik dan nueng', 'Use tam khuam khit khong khoy, saloup laeo'],
    words: [['ດ້ານໜຶ່ງ', 'on the one hand', 'phrase', 'dan nueng'], ['ອີກດ້ານໜຶ່ງ', 'on the other hand', 'phrase', 'ik dan nueng'], ['ສະຫຼຸບແລ້ວ', 'in conclusion', 'phrase', 'saloup laeo']],
    summary: 'ທຳອິດ, ທີສອງ; ດ້ານໜຶ່ງ … ອີກດ້ານໜຶ່ງ; ຕາມຄວາມຄິດຂອງຂ້ອຍ; ດັ່ງນັ້ນ; ສະຫຼຸບແລ້ວ.',
    body: ['**Ordering**: *ທຳອິດ, ທີສອງ, ນອກຈາກນັ້ນ, ສຸດທ້າຍ* (finally).', '**Balancing**: *ດ້ານໜຶ່ງ …, ອີກດ້ານໜຶ່ງ …*.', '**Positioning**: *ຕາມຄວາມຄິດຂອງຂ້ອຍ* (in my opinion), *ຕົວຢ່າງ*, *ດັ່ງນັ້ນ* (therefore), *ສະຫຼຸບແລ້ວ* (in conclusion).'],
    ex: [['ດ້ານໜຶ່ງ ເມືອງໃຫຍ່ມີວຽກເຮັດ, ອີກດ້ານໜຶ່ງ ຊີວິດຢູ່ທີ່ນັ້ນແພງ.', 'dan nueng mueang nyai mi viak het, ik dan nueng sivit yu thi nan phaeng. — On the one hand the big city has work; on the other, life there is expensive.'], ['ຕາມຄວາມຄິດຂອງຂ້ອຍ ການສຶກສາສຳຄັນທີ່ສຸດ.', 'tam khuam khit khong khoy kan sueksa samkhan thi sut. — In my opinion, education matters most.']],
    drills: [['in conclusion: ___', ['ສະຫຼຸບແລ້ວ', 'saloup laeo']], ['on the other hand: ___ດ້ານໜຶ່ງ', ['ອີກ', 'ik']]] },
  hedge: { label: 'ບາງທີ, ຄືວ່າ, ເຂົາເວົ້າວ່າ', can: ['Use bang thi (maybe)', 'Use khue va and khao vao va'],
    words: [['ບາງທີ', 'maybe; perhaps', 'adv', 'bang thi'], ['ຄືວ່າ', 'it seems', 'phrase', 'khue va'], ['ເຂົາເວົ້າວ່າ', 'they say', 'phrase', 'khao vao va']],
    summary: 'ບາງທີ (maybe); ຄືວ່າ … (it seems …); ເຂົາເວົ້າວ່າ … (they say …).',
    body: ['**Probability**: *ແນ່ນອນ* (certainly), *ບາງທີ* (maybe).', '**Seeming**: *ຄືວ່າ …*.', '**Hearsay**: *ເຂົາເວົ້າວ່າ …* (they say).'],
    ex: [['ຄືວ່າກອງປະຊຸມຈະຖືກເລື່ອນ.', 'khue va kong pasum cha thuek luean. — It seems the meeting will be postponed.'], ['ເຂົາເວົ້າວ່າວັດນີ້ມີອາຍຸພັນປີ.', 'khao vao va vat ni mi ayu phan pi. — They say this temple is a thousand years old.']],
    drills: [['maybe: ___', ['ບາງທີ', 'bang thi']], ['it seems: ___', ['ຄືວ່າ', 'khue va']]] },
  dis: { label: 'ແທ້ວ່າ … ແຕ່', can: ['Concede with thae va … tae', 'Disagree with bo hen di nam thang mot'],
    words: [['ເຫັນດີ', 'to agree', 'v', 'hen di']],
    summary: 'ແທ້ວ່າມັນແພງ ແຕ່ກໍຄຸ້ມຄ່າ (true, it’s expensive, but it’s worth it); ຂ້ອຍບໍ່ເຫັນດີນຳທັງໝົດ (I don’t entirely agree).',
    body: ['**Concede, then counter**: *ແທ້ວ່າ …, ແຕ່ …*.', '**Disagree politely**: *ຂ້ອຍບໍ່ເຫັນດີນຳທັງໝົດ*, *ຂ້ອຍເບິ່ງຕ່າງອອກໄປໜ້ອຍໜຶ່ງ*.', '**Steer the discussion**: *ກັບມາເວົ້າເລື່ອງຫຼັກ* (let’s come back to the main point).'],
    ex: [['ແທ້ວ່າມັນແພງ ແຕ່ກໍຄຸ້ມຄ່າ.', 'thae va man phaeng, tae ko khum kha. — True, it’s expensive, but it’s worth it.'], ['ຂ້ອຍບໍ່ເຫັນດີນຳທັງໝົດ.', 'khoy bo hen di nam thang mot. — I don’t entirely agree.']],
    drills: [['to agree: ___', ['ເຫັນດີ', 'hen di']], ['but: ___', ['ແຕ່', 'tae']]] },
  text: { title: 'ການຮຽນອອນລາຍ: ຄວາມຄິດເຫັນ', paras: [
    ['ດ້ານໜຶ່ງ ການຮຽນອອນລາຍໃຫ້ໂອກາດນັກຮຽນໃນຊົນນະບົດ, ອີກດ້ານໜຶ່ງ ບໍ່ແມ່ນທຸກເຮືອນມີອິນເຕີເນັດດີ.', 'dan nueng kan hian online hai okat nak hian nai sonnabot, ik dan nueng bo mae thuk huean mi internet di. — On the one hand, online learning gave rural students an opportunity; on the other, not every home has good internet.'],
    ['ເຖິງວ່າເຮົາຈະຮຽນໄດ້ຫຼາຍຈາກວິດີໂອ, ກໍບໍ່ມີຫຍັງແທນຄູໄດ້.', 'thueng va hao cha hian dai lai chak video, ko bo mi nyang thaen khu dai. — Even though we can learn a lot from videos, nothing can replace a teacher.'],
    ['ດັ່ງນັ້ນ ຕາມຄວາມຄິດຂອງຂ້ອຍ ການປະສົມທັງສອງດີທີ່ສຸດ.', 'dang nan tam khuam khit khong khoy kan pasom thang song di thi sut. — Therefore, in my opinion, combining both is best.']] },
});
