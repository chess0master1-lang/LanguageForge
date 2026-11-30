// Thai, Malay and Tagalog units 12–13: possession and family words; requests, commands and “let’s”.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const th = {
  units: [
    { n: 12, level: 'A1', title: 'Whose? ของ and family words', goal: 'Say whose something is and talk about your family.', can: ['Say บ้านของฉัน (my house) and ask ของใคร (whose?)', 'Drop ของ with family: แม่ผม (my mum)', 'Use พี่ / น้อง (older / younger sibling) + ชาย / สาว'] },
    { n: 13, level: 'A2', title: 'Requests, “don’t” and “let’s”', goal: 'Ask for help, tell people what (not) to do, and suggest things.', can: ['Ask politely with ช่วย … หน่อย', 'Say don’t with อย่า and no need with ไม่ต้อง', 'Say let’s with … กันเถอะ, and soften with นะ'] },
  ],
  vocab: [
    V('ของ', 'of; belonging to; thing', 'prep', 'grammar', 12, { tr: 'khǒng' }), V('ใคร', 'who', 'pron', 'grammar', 12, { tr: 'khrai' }), V('พ่อ', 'father', 'n', 'family', 12, { tr: 'phôr' }),
    V('แม่', 'mother', 'n', 'family', 12, { tr: 'mâe' }), V('พี่', 'older sibling; (also) you, to someone a bit older', 'n', 'family', 12, { tr: 'phîi' }), V('น้อง', 'younger sibling', 'n', 'family', 12, { tr: 'nóng' }),
    V('ลูก', 'child (son or daughter)', 'n', 'family', 12, { tr: 'lûuk' }), V('เพื่อน', 'friend', 'n', 'family', 12, { tr: 'phûean' }), V('ฉัน', 'I; me (informal; often female speakers)', 'pron', 'essentials', 12, { tr: 'chǎn' }), V('ผม', 'I; me (male speaker)', 'pron', 'essentials', 12, { tr: 'phǒm' }),
    V('ช่วย', 'to help; please (before a request)', 'v', 'grammar', 13, { tr: 'chûay' }), V('หน่อย', 'a little (softens a request)', 'part', 'grammar', 13, { tr: 'nòi' }), V('อย่า', 'don’t', 'adv', 'grammar', 13, { tr: 'yàa' }),
    V('ไม่ต้องห่วง', 'don’t worry (lit. no need to worry)', 'phrase', 'emotions', 13, { tr: 'mâi tông hùang' }), V('กันเถอะ', 'let’s (after the verb)', 'part', 'grammar', 13, { tr: 'gan thòe' }),
    V('นะ', 'friendly softener (… OK?)', 'part', 'grammar', 13, { tr: 'ná' }), V('เชิญ', 'please (go ahead); to invite', 'v', 'grammar', 13, { tr: 'choen' }), V('กรุณา', 'please (formal, notices)', 'adv', 'grammar', 13, { tr: 'gà-rú-naa' }),
  ],
  grammar: [
    { id: 'th-possession', u: 12, level: 'A1', title: 'Possession with ของ; family words', summary: 'Thing + ของ + owner: บ้านของฉัน (my house); with family and friends ของ is usually dropped: แม่ผม (my mum); whose? = ของใคร; พี่ / น้อง mark older / younger, + ชาย (male) / สาว (female).',
      body: ['Put the owner **after** the thing, joined by **ของ** (khǒng): *บ้านของฉัน* (my house), *รถของเขา* (his / her car).', 'With family members and friends **ของ** is usually dropped: *แม่ผม* (my mum), *เพื่อนฉัน* (my friend).', 'Whose? **ของใคร**: *นี่ของใคร* (whose is this?) — *ของฉัน* (mine).', 'Thai siblings are named by **age**, not sex: *พี่* (older), *น้อง* (younger). Add *ชาย* (male) or *สาว* (female) when needed: *พี่สาว* (older sister), *น้องชาย* (younger brother). *พี่* and *น้อง* are also used as friendly words for “you” with people a little older or younger.'],
      examples: [['นี่หนังสือของใครครับ', 'nîi nǎng-sǔe khǒng khrai khráp? — Whose book is this?'], ['ของพี่สาวผมครับ', 'khǒng phîi-sǎao phǒm khráp — It’s my older sister’s.'], ['แม่ฉันทำงานที่โรงพยาบาล', 'mâe chǎn tham-ngaan thîi rohng-phá-yaa-baan — My mother works at a hospital.']],
      drills: [{ p: 'Whose? ของ___', a: ['ใคร', 'khrai'] }, { p: 'my house: บ้าน___ฉัน', a: ['ของ', 'khǒng', 'khong'] }, { p: 'older sister: พี่___', a: ['สาว', 'sǎao', 'saao'] }] },
    { id: 'th-requests', u: 13, level: 'A2', title: 'Requests, “don’t” and “let’s”', summary: 'ช่วย + verb + หน่อย = please do … (for me); อย่า + verb = don’t; ไม่ต้อง + verb = no need to; verb + กันเถอะ = let’s; นะ softens, เชิญ invites, กรุณา is formal.',
      body: ['**ช่วย** … **หน่อย** turns a verb into a polite request: *ช่วยปิดประตูหน่อย* (please close the door). Add *ได้ไหม* for a question: *ช่วยพูดช้าๆ หน่อยได้ไหม* (could you speak slowly?).', '**อย่า** + verb = don’t: *อย่าลืม* (don’t forget). **ไม่ต้อง** + verb = there’s no need to: *ไม่ต้องห่วง* (don’t worry).', '**Let’s**: verb + **กันเถอะ** (or just **กัน**): *ไปกันเถอะ* (let’s go).', '**นะ** at the end makes it friendly: *อย่าลืมนะ* (don’t forget, OK?). **เชิญ** invites: *เชิญนั่ง* (please sit down). **กรุณา** is formal, for notices and announcements.'],
      examples: [['ช่วยพูดช้าๆ หน่อยได้ไหมครับ', 'chûay phûut cháa-cháa nòi dâai mái khráp? — Could you speak slowly, please?'], ['อย่าลืมโทรหาแม่นะ', 'yàa luem thoh hǎa mâe ná — Don’t forget to call Mum, OK?'], ['ไม่ต้องห่วงนะ ทุกอย่างจะเรียบร้อย', 'mâi tông hùang ná, thúk yàang jà rîap-rói — Don’t worry, everything will be fine.'], ['ไปกินข้าวกันเถอะ', 'pai gin khâao gan thòe — Let’s go and eat.']],
      drills: [{ p: 'Don’t forget: ___ลืม', a: ['อย่า', 'yàa', 'yaa'] }, { p: 'Let’s go: ไป___เถอะ', a: ['กัน', 'gan'] }, { p: 'Please help close the door: ___ปิดประตูหน่อย', a: ['ช่วย', 'chûay', 'chuay'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Taking a photo', lines: [['A', 'ช่วยถ่ายรูปให้หน่อยได้ไหมคะ', 'chûay thàai rûup hâi nòi dâai mái khá? — Could you take a photo for me, please?'], ['B', 'ได้ครับ ยิ้มนะครับ', 'dâai khráp, yím ná khráp — Sure. Smile!'], ['A', 'ขอบคุณมากค่ะ', 'khòp-khun mâak khâ — Thank you very much.']],
      qs: [{ q: 'What does A ask for?', a: ['a photo', 'photo', 'to take a photo', 'take a photo', 'a picture'] }] },
  ],
};

const ms = {
  units: [
    { n: 12, level: 'A2', title: 'Sila, tolong, jangan, jom', goal: 'Invite, ask for help, forbid and suggest.', can: ['Invite with sila: Sila duduk', 'Ask for help with tolong: Tolong tutup pintu', 'Say jangan (don’t) and jom / mari (let’s), and soften with -lah'] },
    { n: 13, level: 'A2', title: '-ku, -mu, -nya and family words', goal: 'Say whose something is, briefly and politely.', can: ['Use the suffixes -ku, -mu, -nya: bukunya', 'Ask Ini siapa punya? / Ini buku siapa?', 'Use abang, kakak, adik'] },
  ],
  vocab: [
    V('sila', 'please (inviting): sila duduk', 'adv', 'grammar', 12, {}), V('tolong', 'please (asking for help); help', 'v', 'grammar', 12, {}), V('jangan', 'don’t', 'adv', 'grammar', 12, {}),
    V('jom', 'let’s (informal)', 'part', 'grammar', 12, {}), V('mari', 'let’s; come', 'part', 'grammar', 12, {}), V('jangan risau', 'don’t worry', 'phrase', 'emotions', 12, {}), V('cuba', 'try; please try', 'v', 'grammar', 12, {}),
    V('-nya', 'his; her; its; their (suffix); the', 'part', 'grammar', 13, {}), V('-ku', 'my (suffix, informal)', 'part', 'grammar', 13, {}), V('-mu', 'your (suffix, informal)', 'part', 'grammar', 13, {}),
    V('siapa punya', 'whose (informal)', 'phrase', 'grammar', 13, {}), V('abang', 'older brother', 'n', 'family', 13, {}), V('kakak', 'older sister', 'n', 'family', 13, {}), V('adik', 'younger sibling', 'n', 'family', 13, {}),
  ],
  grammar: [
    { id: 'ms-commands', u: 12, level: 'A2', title: 'Commands, requests and “let’s”', summary: 'sila + verb invites (Sila duduk); tolong + verb asks for help (Tolong tutup pintu); jangan + verb forbids (Jangan risau); jom / mari (kita) = let’s; -lah softens or urges (Duduklah).',
      body: ['**sila** invites the listener to do something for their own benefit: *Sila duduk* (please sit down), *Sila masuk* (please come in).', '**tolong** asks a favour: *Tolong tutup pintu* (please close the door), *Tolong ulang sekali lagi* (please say it again).', '**jangan** = don’t: *Jangan risau* (don’t worry), *Jangan lupa* (don’t forget).', '**Let’s**: *Jom makan!* (informal), *Mari kita pergi* (let’s go). **-lah** softens or urges: *Duduklah!*, *Cubalah!* (go on, try it).'],
      examples: [['Sila masuk dan duduk.', 'Please come in and sit down.'], ['Jangan risau, semuanya akan baik.', 'Don’t worry, everything will be fine.'], ['Jom minum kopi!', 'Let’s have a coffee!']],
      drills: [{ p: 'Please sit down (invitation): ___ duduk', a: ['sila', 'Sila'] }, { p: 'Don’t worry: ___ risau', a: ['jangan', 'Jangan'] }, { p: 'Please close the door (favour): ___ tutup pintu', a: ['tolong', 'Tolong'] }, { p: 'Let’s eat (informal): ___ makan', a: ['jom', 'Jom'] }] },
    { id: 'ms-possessive-suffixes', u: 13, level: 'A2', title: 'Possessive suffixes and family words', summary: 'Owner after the noun (rumah saya); short suffixes -ku (my), -mu (your), -nya (his / her / their): rumahnya; whose? = siapa punya / … siapa; siblings: abang, kakak, adik.',
      body: ['The owner follows the noun: *rumah saya, kereta dia, buku Ali*.', 'Short suffixes: **-ku** (my) and **-mu** (your) are informal or poetic: *bukuku, rumahmu*. **-nya** (his, her, their) is everyday: *rumahnya* (his / her house), *Siapa namanya?* (what is his / her name?).', 'Whose? *Ini buku siapa?* or informally *Ini siapa punya?* — *Saya punya* (mine).', 'Siblings by age: **abang** (older brother), **kakak** (older sister), **adik** (younger brother or sister). They are also used as polite words for “you”.'],
      examples: [['Kakak saya tinggal di Pulau Pinang bersama suaminya.', 'My older sister lives in Penang with her husband.'], ['Ini beg siapa? Itu beg adik saya.', 'Whose bag is this? That’s my younger brother’s bag.']],
      drills: [{ p: 'his house: rumah___', a: ['nya'] }, { p: 'Whose book is this? Ini buku ___?', a: ['siapa'] }, { p: 'older sister: ___', a: ['kakak'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'A visitor', lines: [['A', 'Assalamualaikum! Sila masuk.', 'Peace be upon you! Please come in.'], ['B', 'Waalaikumussalam. Terima kasih.', 'And upon you be peace. Thank you.'], ['A', 'Duduklah dulu. Jom minum teh!', 'Sit down for a moment. Let’s have some tea!']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'teh', 'some tea'] }] },
  ],
};

const tl = {
  units: [
    { n: 12, level: 'A2', title: 'Commands, paki- and huwag', goal: 'Tell people what (not) to do, politely.', can: ['Give commands with ka / kayo: Umupo ka', 'Ask politely with paki-: Pakisara ang pinto', 'Say huwag (don’t) and let’s with tayo: Kain tayo!'] },
    { n: 13, level: 'A2', title: 'Ko, akin, kanino: possession', goal: 'Say whose something is.', can: ['Use bahay ko, bahay mo, bahay niya', 'Use akin / iyo / kanya (mine, yours, his / hers)', 'Ask Kanino ito? and answer Kay Ana'] },
  ],
  vocab: [
    V('halika', 'come here (to one person)', 'phrase', 'grammar', 12, { forms: ['halikayo'] }), V('paki-', 'please (prefix for requests)', 'part', 'grammar', 12, {}), V('huwag', 'don’t', 'adv', 'grammar', 12, {}),
    V('huwag kang mag-alala', 'don’t worry', 'phrase', 'emotions', 12, {}), V('tayo na', 'let’s go', 'phrase', 'grammar', 12, {}), V('pakiulit', 'please repeat', 'phrase', 'grammar', 12, {}),
    V('akin', 'mine; my (before a noun with -ng)', 'pron', 'grammar', 13, { forms: ['aking'] }), V('iyo', 'yours; your (before a noun with -ng)', 'pron', 'grammar', 13, { forms: ['iyong'] }),
    V('kanya', 'his; hers; his / her (before a noun with -ng)', 'pron', 'grammar', 13, { forms: ['kanyang'] }), V('kanino', 'whose; to whom', 'pron', 'grammar', 13, {}),
  ],
  grammar: [
    { id: 'tl-commands', u: 12, level: 'A2', title: 'Commands, paki- and huwag', summary: 'Verb (infinitive) + ka / kayo: Umupo ka (sit down), Kainin mo ito (eat this); polite paki- + root: Pakisara ang pinto; don’t: huwag + linker (Huwag kang mag-alala); let’s: verb + tayo (Kain tayo!), Tayo na!',
      body: ['Commands use the **infinitive** (the plain verb form) with *ka* (you), *kayo* (you, plural or polite): *Umupo ka* (sit down), *Pumasok kayo* (come in). With object focus: *Kainin mo ito* (eat this). Add *po* to be respectful: *Umupo po kayo.*', '**paki-** + root asks politely: *Pakisara ang pinto* (please close the door), *Pakiulit po* (please repeat).', '**huwag** (don’t) + linker *-ng / na*: *Huwag kang mag-alala* (don’t worry), *Huwag mong kalimutan* (don’t forget it).', '**Let’s**: verb + **tayo**: *Kain tayo!* (let’s eat), *Tayo na!* (let’s go). *Halika* (come here), *Halikayo* (plural).'],
      examples: [['Pasok po kayo, umupo po kayo.', 'Please come in and sit down.'], ['Huwag kang mag-alala, magiging maayos ang lahat.', 'Don’t worry, everything will be fine.'], ['Kain tayo!', 'Let’s eat!']],
      mistakes: [{ wrong: 'Huwag ka mag-alala', right: 'Huwag kang mag-alala', why: 'After huwag + pronoun, add the linker -ng.' }],
      drills: [{ p: 'Please close the door: ___sara ang pinto', a: ['paki', 'Paki'] }, { p: 'Don’t worry: ___ kang mag-alala', a: ['huwag', 'Huwag'] }, { p: 'Let’s eat: Kain ___', a: ['tayo'] }] },
    { id: 'tl-possession', u: 13, level: 'A2', title: 'Possession', summary: 'After the noun: bahay ko / mo / niya / namin / natin / ninyo / nila; before the noun with a linker: aking bahay, iyong bahay, kanyang bahay; names: bahay ni Ana; mine: akin; whose? = kanino — Kay Ana.',
      body: ['After the noun, use the *ng* pronouns: *bahay ko* (my house), *bahay mo, bahay niya, bahay namin* (ours, not yours), *bahay natin* (ours, including you), *bahay ninyo, bahay nila*.', 'Before the noun, use the *sa* forms with a linker: *aking bahay, iyong bahay, kanyang bahay* (more formal or emphatic).', 'Names take **ni**: *bahay ni Ana* (Ana’s house). Standing alone: *Akin ito* (this is mine).', 'Whose? **Kanino ito?** — **Kay Ana** (Ana’s) / *Sa akin* (mine).'],
      examples: [['Kanino ang payong na ito? Kay Ana iyan.', 'Whose umbrella is this? That’s Ana’s.'], ['Nakatira ang ate ko sa Cebu kasama ang asawa niya.', 'My older sister lives in Cebu with her husband.']],
      drills: [{ p: 'my house: bahay ___', a: ['ko'] }, { p: 'Whose is this? ___ ito?', a: ['kanino', 'Kanino'] }, { p: 'Ana’s house: bahay ___ Ana', a: ['ni'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Whose umbrella?', lines: [['A', 'Kanino itong payong?', 'Whose umbrella is this?'], ['B', 'Kay Miguel yata. Naiwan niya kanina.', 'Miguel’s, I think. He left it earlier.']],
      qs: [{ q: 'Whose umbrella is it?', a: ['miguel’s', 'miguel\'s', 'miguel', 'miguels'] }] },
  ],
};

export const EXT_TH_MS_TL_MORE = { th, ms, tl };
