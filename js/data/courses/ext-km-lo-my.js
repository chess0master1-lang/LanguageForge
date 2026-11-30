// Questions, commands and time (units 11–13) for Khmer, Lao and Burmese.
// Romanisation follows each course’s existing style. Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const G = (id, u, level, title, summary, body, examples, drills, mistakes) => ({ id, u, level, title, summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) });
const U3 = (q, c, t) => [
  { n: 11, level: 'A1', title: q[0], goal: 'Ask and answer everyday questions.', can: q[1] },
  { n: 12, level: 'A2', title: c[0], goal: 'Invite, instruct and suggest.', can: c[1] },
  { n: 13, level: 'A1', title: t[0], goal: 'Tell the time and name the days.', can: t[1] },
];

const km = {
  units: U3(['សំណួរ: ណា, ពេលណា, ហេតុអ្វី', ['Ask yes / no questions with ទេ at the end', 'Use អ្វី, អ្នកណា, នៅឯណា, ពេលណា, ហេតុអ្វី, យ៉ាងម៉េច, ប៉ុន្មាន', 'Answer why with ព្រោះ']],
    ['អញ្ជើញ, កុំ, តោះ', ['Invite with អញ្ជើញ: អញ្ជើញអង្គុយ', 'Say don’t with កុំ: កុំបារម្ភ', 'Say let’s with តោះ: តោះទៅ']],
    ['ម៉ោងប៉ុន្មានហើយ? Time and days', ['Say ម៉ោងបី and ម៉ោងបីកន្លះ (3:30)', 'Add ព្រឹក, រសៀល, ល្ងាច, យប់', 'Name the days: ថ្ងៃច័ន្ទ …']]),
  vocab: [
    V('នៅឯណា', 'where', 'phrase', 'grammar', 11, { tr: 'nov ae na' }), V('ពេលណា', 'when', 'phrase', 'grammar', 11, { tr: 'pel na' }), V('ហេតុអ្វី', 'why', 'phrase', 'grammar', 11, { tr: 'haet avei' }), V('យ៉ាងម៉េច', 'how', 'phrase', 'grammar', 11, { tr: 'yang mech' }), V('អ្នកណា', 'who', 'pron', 'grammar', 11, { tr: 'neak na' }), V('ព្រោះ', 'because', 'conj', 'grammar', 11, { tr: 'pruoh' }),
    V('អញ្ជើញ', 'please (inviting); to invite', 'v', 'grammar', 12, { tr: 'anhcheunh' }), V('អង្គុយ', 'to sit', 'v', 'grammar', 12, { tr: 'angkuy' }), V('កុំ', 'don’t', 'adv', 'grammar', 12, { tr: 'kom' }), V('កុំបារម្ភ', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'kom baramm' }), V('តោះ', 'let’s; come on', 'part', 'grammar', 12, { tr: 'tos' }),
    V('ម៉ោង', 'hour; o’clock', 'n', 'time', 13, { tr: 'maong' }), V('កន្លះ', 'half', 'n', 'time', 13, { tr: 'kanlah' }), V('នាទី', 'minute', 'n', 'time', 13, { tr: 'neati' }), V('ថ្ងៃច័ន្ទ', 'Monday', 'n', 'time', 13, { tr: 'thngai chan' }), V('ព្រឹក', 'morning', 'n', 'time', 13, { tr: 'pruek' }),
  ],
  grammar: [
    G('km-questions', 11, 'A1', 'Questions', 'Yes / no: add ទេ at the end (អ្នកនិយាយភាសាខ្មែរទេ?); question words usually stand where the answer would be: អ្វី (what), អ្នកណា (who), នៅឯណា (where), ពេលណា (when), ហេតុអ្វី (why), យ៉ាងម៉េច (how), ប៉ុន្មាន (how much); because = ព្រោះ.',
      ['**Yes / no**: add **ទេ** at the end: *អ្នកនិយាយភាសាខ្មែរទេ?* (do you speak Khmer?). Answer *បាទ* (men) / *ចាស* (women) or *ទេ*.', '**Question words** usually stand where the answer would be, often at the end: *អ្នករស់នៅឯណា?* (where do you live?). Others: *អ្វី* (what), *អ្នកណា* (who), *ពេលណា* (when), *ហេតុអ្វី* (why; at the start), *យ៉ាងម៉េច* (how), *ប៉ុន្មាន* (how much, how many).', 'Answer *ហេតុអ្វី?* with **ព្រោះ** (because).'],
      [['អ្នករស់នៅឯណា? ខ្ញុំរស់នៅភ្នំពេញ។', 'neak rous nov ae na? khnhom rous nov phnom penh. — Where do you live? I live in Phnom Penh.'], ['ហេតុអ្វីម្សិលមិញអ្នកមិនមក? ព្រោះខ្ញុំឈឺ។', 'haet avei msel minh neak min mok? pruoh khnhom chheu. — Why didn’t you come yesterday? Because I was ill.']],
      [{ p: 'Where? នៅឯ___', a: ['ណា', 'na'] }, { p: 'Why? ហេតុ___', a: ['អ្វី', 'avei'] }, { p: 'because: ___', a: ['ព្រោះ', 'pruoh'] }, { p: 'Who? ___', a: ['អ្នកណា', 'neak na'] }]),
    G('km-commands', 12, 'A2', 'Inviting, “don’t” and “let’s”', 'អញ្ជើញ + verb invites politely (អញ្ជើញអង្គុយ); សូម = please (formal); កុំ + verb = don’t (កុំបារម្ភ); let’s = តោះ (តោះទៅ).',
      ['**អញ្ជើញ** + verb is a warm, polite invitation: *អញ្ជើញចូល* (please come in), *អញ្ជើញអង្គុយ* (please sit). **សូម** is “please” in requests and on signs.', '**Don’t**: **កុំ** + verb: *កុំបារម្ភ* (don’t worry), *កុំភ្លេច* (don’t forget).', '**Let’s**: **តោះ** (come on, let’s): *តោះទៅ* (let’s go), *តោះញ៉ាំបាយ* (let’s eat).'],
      [['អញ្ជើញចូល អញ្ជើញអង្គុយ!', 'anhcheunh chaul, anhcheunh angkuy! — Please come in and sit down!'], ['កុំបារម្ភ អ្វីៗនឹងល្អ។', 'kom baramm, avei avei nueng laor. — Don’t worry, everything will be fine.'], ['តោះ ទៅញ៉ាំបាយ!', 'tos, tov nham baay! — Let’s go and eat!']],
      [{ p: 'Don’t worry: ___បារម្ភ', a: ['កុំ', 'kom'] }, { p: 'Let’s go: ___ទៅ', a: ['តោះ', 'tos'] }, { p: 'Please sit: ___អង្គុយ', a: ['អញ្ជើញ', 'anhcheunh'] }]),
    G('km-time', 13, 'A1', 'Time and days', 'ម៉ោងប៉ុន្មានហើយ? — ម៉ោងបី; ម៉ោងបីកន្លះ (3:30); ម៉ោងបីដប់ប្រាំនាទី (3:15); ព្រឹក, រសៀល, ល្ងាច, យប់ follow the time; days: ថ្ងៃច័ន្ទ (Monday) … ថ្ងៃអាទិត្យ (Sunday).',
      ['**ម៉ោងប៉ុន្មានហើយ?** — *ម៉ោងបី* (three o’clock).', '**កន្លះ** = half past: *ម៉ោងបីកន្លះ* (3:30). Minutes with *នាទី*: *ម៉ោងបីដប់ប្រាំនាទី* (3:15).', 'Part of the day follows: *ម៉ោងដប់ព្រឹក* (10 a.m.), *ម៉ោងបីរសៀល* (3 p.m.), *ម៉ោងប្រាំបីយប់* (8 p.m.).', '**Days**: *ថ្ងៃច័ន្ទ, ថ្ងៃអង្គារ, ថ្ងៃពុធ, ថ្ងៃព្រហស្បតិ៍, ថ្ងៃសុក្រ, ថ្ងៃសៅរ៍, ថ្ងៃអាទិត្យ*.'],
      [['ម៉ោងប៉ុន្មានហើយ? ម៉ោងបីកន្លះ។', 'maong ponman haey? maong bei kanlah. — What time is it? Half past three.'], ['ការប្រជុំនៅថ្ងៃច័ន្ទ ម៉ោងដប់ព្រឹក។', 'kar prochum nov thngai chan maong dop pruek. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ម៉ោងបី___', a: ['កន្លះ', 'kanlah'] }, { p: 'What time is it? ម៉ោង___ហើយ?', a: ['ប៉ុន្មាន', 'ponman'] }, { p: 'Monday: ថ្ងៃ___', a: ['ច័ន្ទ', 'chan'] }]),
  ],
  dialogues: [],
};

const lo = {
  units: U3(['ຄຳຖາມ: ຢູ່ໃສ, ເມື່ອໃດ, ເປັນຫຍັງ', ['Ask yes / no questions with ບໍ່ at the end', 'Use ຫຍັງ, ໃຜ, ຢູ່ໃສ, ເມື່ອໃດ, ເປັນຫຍັງ, ແນວໃດ, ເທົ່າໃດ', 'Answer why with ເພາະວ່າ']],
    ['ເຊີນ, ຢ່າ, … ກັນເທາະ', ['Invite with ເຊີນ: ເຊີນນັ່ງ', 'Say don’t with ຢ່າ and no need with ບໍ່ຕ້ອງ', 'Say let’s with … ກັນເທາະ']],
    ['ຈັກໂມງແລ້ວ? Time and days', ['Say ສາມໂມງ and ສາມໂມງເຄິ່ງ (3:30)', 'Add ຕອນເຊົ້າ, ຕອນແລງ', 'Name the days: ວັນຈັນ …']]),
  vocab: [
    V('ຢູ່ໃສ', 'where', 'phrase', 'grammar', 11, { tr: 'yu sai' }), V('ເມື່ອໃດ', 'when', 'phrase', 'grammar', 11, { tr: 'muea dai' }), V('ເປັນຫຍັງ', 'why', 'phrase', 'grammar', 11, { tr: 'pen nyang' }), V('ແນວໃດ', 'how', 'phrase', 'grammar', 11, { tr: 'naeo dai' }), V('ໃຜ', 'who', 'pron', 'grammar', 11, { tr: 'phai' }), V('ເພາະວ່າ', 'because', 'conj', 'grammar', 11, { tr: 'pho va' }),
    V('ເຊີນ', 'please (inviting); to invite', 'v', 'grammar', 12, { tr: 'soen' }), V('ນັ່ງ', 'to sit', 'v', 'grammar', 12, { tr: 'nang' }), V('ຢ່າ', 'don’t', 'adv', 'grammar', 12, { tr: 'ya' }), V('ບໍ່ຕ້ອງເປັນຫ່ວງ', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'bo tong pen huang' }), V('ກັນເທາະ', 'let’s (after the verb)', 'part', 'grammar', 12, { tr: 'kan thoe' }),
    V('ໂມງ', 'o’clock; hour', 'n', 'time', 13, { tr: 'mong' }), V('ເຄິ່ງ', 'half', 'n', 'time', 13, { tr: 'kheung' }), V('ນາທີ', 'minute', 'n', 'time', 13, { tr: 'nathi' }), V('ວັນຈັນ', 'Monday', 'n', 'time', 13, { tr: 'van chan' }), V('ຕອນເຊົ້າ', 'in the morning', 'phrase', 'time', 13, { tr: 'ton sao' }),
  ],
  grammar: [
    G('lo-questions', 11, 'A1', 'Questions', 'Yes / no: ບໍ່ (or ບໍ) at the end (ເຈົ້າເວົ້າລາວໄດ້ບໍ່?); question words often come at the end: ຫຍັງ (what), ໃຜ (who), ຢູ່ໃສ / ໃສ (where), ເມື່ອໃດ (when), ເປັນຫຍັງ (why), ແນວໃດ (how), ເທົ່າໃດ (how much); because = ເພາະວ່າ.',
      ['**Yes / no**: add **ບໍ່** (or *ບໍ*) at the end: *ເຈົ້າເວົ້າລາວໄດ້ບໍ່?* (can you speak Lao?).', '**Question words** usually stand where the answer would be, often at the end: *ເຈົ້າຢູ່ໃສ?* (where do you live?). Others: *ຫຍັງ* (what), *ໃຜ* (who), *ເມື່ອໃດ* (when), *ເປັນຫຍັງ* (why), *ແນວໃດ* (how), *ເທົ່າໃດ* (how much).', 'Answer *ເປັນຫຍັງ?* with **ເພາະວ່າ** (because).'],
      [['ເຈົ້າຢູ່ໃສ? ຂ້ອຍຢູ່ວຽງຈັນ.', 'chao yu sai? khoy yu viang chan. — Where do you live? I live in Vientiane.'], ['ມື້ວານນີ້ ເປັນຫຍັງບໍ່ມາ? ເພາະວ່າຂ້ອຍບໍ່ສະບາຍ.', 'mu van ni pen nyang bo ma? pho va khoy bo sabai. — Why didn’t you come yesterday? Because I wasn’t well.']],
      [{ p: 'Where? ຢູ່___', a: ['ໃສ', 'sai'] }, { p: 'Why? ເປັນ___', a: ['ຫຍັງ', 'nyang'] }, { p: 'When? ___', a: ['ເມື່ອໃດ', 'muea dai'] }, { p: 'because: ___', a: ['ເພາະວ່າ', 'pho va'] }]),
    G('lo-commands', 12, 'A2', 'Inviting, “don’t” and “let’s”', 'ເຊີນ + verb invites (ເຊີນນັ່ງ); ກະລຸນາ = please (formal); ຢ່າ + verb = don’t (ຢ່າລືມ); ບໍ່ຕ້ອງ … = there’s no need (ບໍ່ຕ້ອງເປັນຫ່ວງ); let’s = verb + ກັນເທາະ (ໄປກັນເທາະ).',
      ['**ເຊີນ** + verb is a polite invitation: *ເຊີນເຂົ້າມາ* (please come in), *ເຊີນນັ່ງ* (please sit). **ກະລຸນາ** is the formal “please” of requests and signs.', '**Don’t**: **ຢ່າ** + verb: *ຢ່າລືມ* (don’t forget). **ບໍ່ຕ້ອງ** = there’s no need: *ບໍ່ຕ້ອງເປັນຫ່ວງ* (don’t worry).', '**Let’s**: verb + **ກັນເທາະ** (or *ກັນ*): *ໄປກັນເທາະ* (let’s go), *ກິນເຂົ້າກັນ* (let’s eat).'],
      [['ເຊີນເຂົ້າມາ ເຊີນນັ່ງ!', 'soen khao ma, soen nang! — Please come in and sit down!'], ['ບໍ່ຕ້ອງເປັນຫ່ວງ ທຸກຢ່າງຈະດີ.', 'bo tong pen huang, thuk yang cha di. — Don’t worry, everything will be fine.'], ['ໄປກິນເຂົ້າກັນເທາະ!', 'pai kin khao kan thoe! — Let’s go and eat!']],
      [{ p: 'Please sit: ___ນັ່ງ', a: ['ເຊີນ', 'soen'] }, { p: 'Don’t forget: ___ລືມ', a: ['ຢ່າ', 'ya'] }, { p: 'Let’s go: ໄປ___ເທາະ', a: ['ກັນ', 'kan'] }]),
    G('lo-time', 13, 'A1', 'Time and days', 'ຈັກໂມງແລ້ວ? — ສາມໂມງ; ສາມໂມງເຄິ່ງ (3:30); ສາມໂມງສິບຫ້ານາທີ (3:15); ຕອນເຊົ້າ (morning), ຕອນບ່າຍ (afternoon), ຕອນແລງ (evening); days: ວັນຈັນ (Monday) … ວັນອາທິດ (Sunday).',
      ['**ຈັກໂມງແລ້ວ?** — *ສາມໂມງ* (three o’clock).', '**ເຄິ່ງ** = half past: *ສາມໂມງເຄິ່ງ* (3:30). Minutes with *ນາທີ*: *ສາມໂມງສິບຫ້ານາທີ* (3:15). Afternoon hours are also said on a 24-hour pattern: *ສິບຫ້າໂມງ* (15:00).', 'Part of the day: *ຕອນເຊົ້າ* (morning), *ຕອນສວາຍ* (late morning), *ຕອນບ່າຍ* (afternoon), *ຕອນແລງ* (evening).', '**Days**: *ວັນຈັນ, ວັນອັງຄານ, ວັນພຸດ, ວັນພະຫັດ, ວັນສຸກ, ວັນເສົາ, ວັນອາທິດ*.'],
      [['ຈັກໂມງແລ້ວ? ສາມໂມງເຄິ່ງ.', 'chak mong laeo? sam mong kheung. — What time is it? Half past three.'], ['ກອງປະຊຸມວັນຈັນ ສິບໂມງເຊົ້າ.', 'kong pasum van chan sip mong sao. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: ສາມໂມງ___', a: ['ເຄິ່ງ', 'kheung'] }, { p: 'What time is it? ___ໂມງແລ້ວ?', a: ['ຈັກ', 'chak'] }, { p: 'Monday: ວັນ___', a: ['ຈັນ', 'chan'] }]),
  ],
  dialogues: [],
};

const my = {
  units: U3(['မေးခွန်းများ: ဘယ်မှာ, ဘယ်တော့, ဘာဖြစ်လို့', ['End yes / no questions with -လား and question-word questions with -လဲ', 'Use ဘာ, ဘယ်သူ, ဘယ်မှာ, ဘယ်တော့, ဘာဖြစ်လို့, ဘယ်လို, ဘယ်လောက်', 'Give reasons with … လို့']],
    ['ထိုင်ပါ, မ…ပါနဲ့, …ကြစို့', ['Make polite commands with ပါ: ထိုင်ပါ', 'Say don’t with မ … ပါနဲ့', 'Say let’s with … ကြစို့']],
    ['ဘယ်နှစ်နာရီလဲ? Time and days', ['Say သုံးနာရီ and သုံးနာရီခွဲ (3:30)', 'Say သုံးနာရီမှာ for “at three”', 'Name the days: တနင်္လာနေ့ …']]),
  vocab: [
    V('ဘယ်မှာ', 'where', 'phrase', 'grammar', 11, { tr: 'beh hma' }), V('ဘယ်တော့', 'when (future)', 'phrase', 'grammar', 11, { tr: 'beh dau' }), V('ဘာဖြစ်လို့', 'why', 'phrase', 'grammar', 11, { tr: 'ba hpyit lo' }), V('ဘယ်လို', 'how', 'phrase', 'grammar', 11, { tr: 'beh lo' }), V('ဘယ်သူ', 'who', 'pron', 'grammar', 11, { tr: 'beh thu' }), V('လို့', 'because (after a clause)', 'part', 'grammar', 11, { tr: 'lo' }),
    V('ထိုင်', 'to sit', 'v', 'grammar', 12, { tr: 'htaing' }), V('ပါ', 'polite particle; please', 'part', 'grammar', 12, { tr: 'ba' }), V('မစိုးရိမ်ပါနဲ့', 'don’t worry', 'phrase', 'emotions', 12, { tr: 'ma soe yein ba neh' }), V('ကြစို့', 'let’s (after the verb)', 'part', 'grammar', 12, { tr: 'gya zo' }),
    V('နာရီ', 'hour; o’clock; clock', 'n', 'time', 13, { tr: 'na yi' }), V('ခွဲ', 'half (after the hour)', 'n', 'time', 13, { tr: 'khwe' }), V('မိနစ်', 'minute', 'n', 'time', 13, { tr: 'mi nit' }), V('တနင်္လာနေ့', 'Monday', 'n', 'time', 13, { tr: 'ta nin la nay' }), V('မနက်', 'morning', 'n', 'time', 13, { tr: 'ma net' }),
  ],
  grammar: [
    G('my-questions', 11, 'A1', 'Question words and reasons', 'Yes / no questions end in -လား; questions with a question word end in -လဲ: ဘာ (what), ဘယ်သူ (who), ဘယ်မှာ (where), ဘယ်တော့ (when, future) / ဘယ်တုန်းက (when, past), ဘာဖြစ်လို့ (why), ဘယ်လို (how), ဘယ်လောက် (how much); a clause + လို့ gives the reason.',
      ['**Yes / no** questions end in **-လား**: *ကော်ဖီ သောက်မလား?* (will you have coffee?).', 'Questions with a **question word** end in **-လဲ**: *ဘယ်မှာ နေလဲ?* (where do you live?). Question words: *ဘာ* (what), *ဘယ်သူ* (who), *ဘယ်မှာ* (where), *ဘယ်တော့* (when, future), *ဘယ်တုန်းက* (when, past), *ဘာဖြစ်လို့* (why), *ဘယ်လို* (how), *ဘယ်လောက်* (how much).', '**Reasons**: a clause + **လို့** (because): *နေမကောင်းလို့* (because I’m not well).'],
      [['ဘယ်မှာ နေလဲ? ရန်ကုန်မှာ နေတယ်။', 'beh hma nay leh? yangon hma nay deh. — Where do you live? I live in Yangon.'], ['မနေ့က ဘာဖြစ်လို့ မလာတာလဲ? နေမကောင်းလို့ပါ။', 'ma nay ga ba hpyit lo ma la da leh? nay ma kaung lo ba. — Why didn’t you come yesterday? Because I wasn’t well.']],
      [{ p: 'Where? ဘယ်___', a: ['မှာ', 'hma'] }, { p: 'Who? ___', a: ['ဘယ်သူ', 'beh thu'] }, { p: 'How? ___', a: ['ဘယ်လို', 'beh lo'] }, { p: 'Why? ___ဖြစ်လို့', a: ['ဘာ', 'ba'] }]),
    G('my-commands', 12, 'A2', 'Polite commands, “don’t” and “let’s”', 'Polite command = verb + ပါ (ထိုင်ပါ, လာပါ); don’t = မ + verb + ပါနဲ့ (မစိုးရိမ်ပါနဲ့); let’s = verb + ကြစို့ or ရအောင် (သွားကြစို့).',
      ['**Please do**: verb + **ပါ**: *လာပါ* (please come), *ထိုင်ပါ* (please sit).', '**Don’t**: **မ** + verb + **ပါနဲ့** (or *နဲ့*): *မသွားပါနဲ့* (please don’t go), *မစိုးရိမ်ပါနဲ့* (don’t worry).', '**Let’s**: verb + **ကြစို့** or **ရအောင်**: *သွားကြစို့* (let’s go), *စားကြရအောင်* (let’s eat).'],
      [['လာပါ၊ ထိုင်ပါ။', 'la ba, htaing ba. — Please come in and sit down.'], ['မစိုးရိမ်ပါနဲ့၊ အားလုံး အဆင်ပြေမှာပါ။', 'ma soe yein ba neh, a loun a hsin pyay hma ba. — Don’t worry, everything will be fine.'], ['ထမင်းစားကြစို့!', 'htamin sa gya zo! — Let’s eat!']],
      [{ p: 'Please sit: ထိုင်___', a: ['ပါ', 'ba'] }, { p: 'Don’t worry: ___စိုးရိမ်ပါနဲ့', a: ['မ', 'ma'] }, { p: 'Let’s go: သွား___', a: ['ကြစို့', 'gya zo', 'kya so'] }]),
    G('my-time', 13, 'A1', 'Time and days', 'ဘယ်နှစ်နာရီ ရှိပြီလဲ? — သုံးနာရီ; သုံးနာရီခွဲ (3:30); သုံးနာရီ ဆယ့်ငါးမိနစ် (3:15); at = သုံးနာရီမှာ; မနက် / နေ့လယ် / ညနေ / ည come first; days: တနင်္လာနေ့ (Monday) …',
      ['**ဘယ်နှစ်နာရီ ရှိပြီလဲ?** — *သုံးနာရီ ရှိပြီ* (it’s three).', '**ခွဲ** after the hour = half past: *သုံးနာရီခွဲ* (3:30). Minutes with *မိနစ်*: *သုံးနာရီ ဆယ့်ငါးမိနစ်* (3:15).', '**At** a time: *-မှာ*: *သုံးနာရီမှာ*. Part of the day comes first: *မနက် ဆယ်နာရီ* (10 a.m.), *ညနေ ငါးနာရီ* (5 p.m.).', '**Days**: *တနင်္လာနေ့, အင်္ဂါနေ့, ဗုဒ္ဓဟူးနေ့, ကြာသပတေးနေ့, သောကြာနေ့, စနေနေ့, တနင်္ဂနွေနေ့*.'],
      [['ဘယ်နှစ်နာရီ ရှိပြီလဲ? သုံးနာရီခွဲ ရှိပြီ။', 'beh hna na yi shi byi leh? thoun na yi khwe shi byi. — What time is it? Half past three.'], ['အစည်းအဝေးက တနင်္လာနေ့ မနက် ဆယ်နာရီမှာပါ။', 'a si a way ga ta nin la nay ma net hseh na yi hma ba. — The meeting is on Monday at ten in the morning.']],
      [{ p: '3:30: သုံးနာရီ___', a: ['ခွဲ', 'khwe'] }, { p: 'at three: သုံးနာရီ___', a: ['မှာ', 'hma'] }, { p: 'Monday: ___နေ့', a: ['တနင်္လာ', 'ta nin la'] }]),
  ],
  dialogues: [],
};

export const EXT_KM_LO_MY = { km, lo, my };
