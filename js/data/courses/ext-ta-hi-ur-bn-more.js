// Tamil units 13–14 (questions; polite commands, “don’t” and “let’s”), Hindi unit 16, Urdu unit 16 and Bengali
// unit 15 (questions). Transliteration follows each course’s existing style. Authored for LanguageForge (original
// examples); pending native-speaker review.
import { V } from './_make.js';

const ta = {
  units: [
    { n: 13, level: 'A1', title: 'Questions: எங்கே, எப்போது, ஏன்', goal: 'Ask and answer everyday questions.', can: ['Add -ā for yes / no questions: பேசுவீர்களா?', 'Use என்ன, யார், எங்கே, எப்போது, ஏன், எப்படி, எத்தனை, எந்த', 'Answer why with ஏனென்றால்'] },
    { n: 14, level: 'A2', title: 'வாருங்கள், உட்காருங்கள்: polite commands', goal: 'Invite, instruct and suggest with the right politeness.', can: ['Use the familiar stem (வா, உட்கார்) and the polite -ங்கள் (வாருங்கள், உட்காருங்கள்)', 'Say don’t with -ஆதே / -ஆதீர்கள்', 'Say let’s with -லாம்: போகலாம்'] },
  ],
  vocab: [
    V('எங்கே', 'where', 'adv', 'grammar', 13, { tr: 'eṅkē' }), V('எப்போது', 'when', 'adv', 'grammar', 13, { tr: 'eppōtu' }), V('ஏன்', 'why', 'adv', 'grammar', 13, { tr: 'ēṉ' }),
    V('யார்', 'who', 'pron', 'grammar', 13, { tr: 'yār' }), V('எத்தனை', 'how many', 'adv', 'grammar', 13, { tr: 'ettaṉai' }), V('ஏனென்றால்', 'because', 'conj', 'grammar', 13, { tr: 'ēṉeṉṟāl' }),
    V('வாருங்கள்', 'please come (polite)', 'phrase', 'grammar', 14, { tr: 'vāruṅkaḷ', forms: ['வா'] }), V('உட்காருங்கள்', 'please sit (polite)', 'phrase', 'grammar', 14, { tr: 'uṭkāruṅkaḷ', forms: ['உட்கார்'] }),
    V('போகாதீர்கள்', 'please don’t go', 'phrase', 'grammar', 14, { tr: 'pōkātīrkaḷ', forms: ['போகாதே'] }), V('கவலைப்படாதீர்கள்', 'don’t worry', 'phrase', 'emotions', 14, { tr: 'kavalaippaṭātīrkaḷ' }), V('போகலாம்', 'let’s go; (we) may go', 'phrase', 'grammar', 14, { tr: 'pōkalām' }),
  ],
  grammar: [
    { id: 'ta-questions', u: 13, level: 'A1', title: 'Questions', summary: 'Yes / no: add -ā to the last word (பேசுவீர்களா?); question words: என்ன, யார், எங்கே, எப்போது, ஏன், எப்படி, எத்தனை, எந்த; because = ஏனென்றால் …',
      body: ['**Yes / no**: add **-ā** to the last word, usually the verb: *நீங்கள் தமிழ் பேசுவீர்களா?* (do you speak Tamil?), *இது உங்கள் புத்தகமா?* (is this your book?).', '**Question words** stand where the answer would be: *நீங்கள் எங்கே வசிக்கிறீர்கள்?* (where do you live?). Others: *என்ன* (what), *யார்* (who), *எப்போது* (when), *ஏன்* (why), *எப்படி* (how), *எத்தனை* (how many), *எந்த* (which).', 'Answer *ஏன்?* with **ஏனென்றால் …** (because …).'],
      examples: [['நீங்கள் எங்கே வசிக்கிறீர்கள்? நான் சென்னையில் வசிக்கிறேன்.', 'nīṅkaḷ eṅkē vacikkiṟīrkaḷ? nāṉ ceṉṉaiyil vacikkiṟēṉ. — Where do you live? I live in Chennai.'], ['நேற்று ஏன் வரவில்லை? ஏனென்றால் எனக்குக் காய்ச்சல்.', 'nēṟṟu ēṉ varavillai? ēṉeṉṟāl eṉakkuk kāyccal. — Why didn’t you come yesterday? Because I had a fever.']],
      drills: [{ p: 'Where? ___', a: ['எங்கே', 'eṅkē', 'enge', 'engke'] }, { p: 'Why? ___', a: ['ஏன்', 'ēṉ', 'en', 'een'] }, { p: 'because: ___', a: ['ஏனென்றால்', 'ēṉeṉṟāl', 'enendral'] }, { p: 'When? ___', a: ['எப்போது', 'eppōtu', 'eppodhu', 'eppothu'] }] },
    { id: 'ta-imperative', u: 14, level: 'A2', title: 'Commands, “don’t” and “let’s”', summary: 'Familiar: the stem (வா, போ, உட்கார், சொல்); polite / plural: -(உ)ங்கள் (வாருங்கள், போங்கள், உட்காருங்கள், சொல்லுங்கள்); don’t: -ஆதே (familiar), -ஆதீர்கள் (polite): போகாதீர்கள், கவலைப்படாதீர்கள்; let’s: -லாம் (போகலாம்).',
      body: ['**Familiar** (to friends, children): the stem: *வா* (come), *போ* (go), *உட்கார்* (sit), *சொல்* (say).', '**Polite or plural**: **-(உ)ங்கள்**: *வாருங்கள், போங்கள், உட்காருங்கள், சொல்லுங்கள்*. Use it with *நீங்கள்* and with anyone older.', '**Don’t**: **-ஆதே** (familiar), **-ஆதீர்கள்** (polite): *போகாதே, போகாதீர்கள்*; *கவலைப்படாதீர்கள்* (don’t worry).', '**Let’s**: **-லாம்**: *போகலாம்* (let’s go), *சாப்பிடலாம்* (let’s eat). The same form also means “may”: *நீங்கள் போகலாம்* (you may go).'],
      examples: [['வாருங்கள், உட்காருங்கள்!', 'vāruṅkaḷ, uṭkāruṅkaḷ! — Please come in and sit down!'], ['கவலைப்படாதீர்கள், எல்லாம் சரியாகிவிடும்.', 'kavalaippaṭātīrkaḷ, ellām cariyākiviṭum. — Don’t worry, everything will be fine.'], ['வாருங்கள், சினிமாவுக்குப் போகலாம்!', 'vāruṅkaḷ, ciṉimāvukkup pōkalām! — Come on, let’s go to the cinema!']],
      mistakes: [{ wrong: 'நீங்கள் வா', right: 'நீங்கள் வாருங்கள்', why: 'With நீங்கள், use the polite -ங்கள் form.' }],
      drills: [{ p: 'Come (polite): ___', a: ['வாருங்கள்', 'vāruṅkaḷ', 'vaarungal', 'varungal'] }, { p: 'Sit (polite): ___', a: ['உட்காருங்கள்', 'uṭkāruṅkaḷ', 'utkarungal'] }, { p: 'Let’s go: ___', a: ['போகலாம்', 'pōkalām', 'pokalam', 'pogalam'] }, { p: 'Don’t worry: ___', a: ['கவலைப்படாதீர்கள்', 'kavalaippaṭātīrkaḷ', 'kavalaippadatheergal'] }] },
  ],
  dialogues: [],
};

const hi = {
  units: [{ n: 16, level: 'A1', title: 'Questions: कहाँ, कब, क्यों', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with क्या', 'Use क्या, कौन, कहाँ, कब, क्यों, कैसे, कितना, कौन-सा', 'Answer why with क्योंकि'] }],
  vocab: [V('कहाँ', 'where', 'adv', 'grammar', 16, { tr: 'kahā̃' }), V('कब', 'when', 'adv', 'grammar', 16, { tr: 'kab' }), V('क्यों', 'why', 'adv', 'grammar', 16, { tr: 'kyoṁ' }), V('कैसे', 'how', 'adv', 'grammar', 16, { tr: 'kaise' }), V('कौन', 'who', 'pron', 'grammar', 16, { tr: 'kaun' }), V('क्योंकि', 'because', 'conj', 'grammar', 16, { tr: 'kyoṁki' })],
  grammar: [{ id: 'hi-questions', u: 16, level: 'A1', title: 'Questions', summary: 'Yes / no: क्या at the start (क्या आप हिंदी बोलते हैं?) or intonation; question words usually go just before the verb: क्या, कौन, कहाँ, कब, क्यों, कैसे, कितना, कौन-सा; because = क्योंकि.',
    body: ['**Yes / no**: put **क्या** at the start, or just raise your voice: *क्या आप हिंदी बोलते हैं?* (do you speak Hindi?).', '**Question words** usually stand just before the verb: *आप कहाँ रहते हैं?* (where do you live?). Others: *क्या* (what), *कौन* (who), *कब* (when), *क्यों* (why), *कैसे* (how), *कितना / कितनी / कितने* (how much / many), *कौन-सा* (which).', 'Answer *क्यों?* with **क्योंकि** (because).'],
    examples: [['आप कहाँ रहते हैं? मैं दिल्ली में रहता हूँ।', 'āp kahā̃ rahte haiṁ? maiṁ dillī meṁ rahtā hū̃. — Where do you live? I live in Delhi.'], ['तुम कल क्यों नहीं आए? क्योंकि मैं बीमार था।', 'tum kal kyoṁ nahīṁ āe? kyoṁki maiṁ bīmār thā. — Why didn’t you come yesterday? Because I was ill.']],
    drills: [{ p: 'Where? ___', a: ['कहाँ', 'kahā̃', 'kahan', 'kaha'] }, { p: 'Why? ___', a: ['क्यों', 'kyoṁ', 'kyon', 'kyo'] }, { p: 'because: ___', a: ['क्योंकि', 'kyoṁki', 'kyonki'] }, { p: 'When? ___', a: ['कब', 'kab'] }] }],
  dialogues: [],
};

const ur = {
  units: [{ n: 16, level: 'A1', title: 'Questions: کہاں، کب، کیوں', goal: 'Ask and answer everyday questions.', can: ['Start yes / no questions with کیا', 'Use کیا، کون، کہاں، کب، کیوں، کیسے، کتنا، کون سا', 'Answer why with کیونکہ'] }],
  vocab: [V('کہاں', 'where', 'adv', 'grammar', 16, { tr: 'kahā̃' }), V('کب', 'when', 'adv', 'grammar', 16, { tr: 'kab' }), V('کیوں', 'why', 'adv', 'grammar', 16, { tr: 'kyū̃' }), V('کیسے', 'how', 'adv', 'grammar', 16, { tr: 'kaise' }), V('کون', 'who', 'pron', 'grammar', 16, { tr: 'kaun' }), V('کیونکہ', 'because', 'conj', 'grammar', 16, { tr: 'kyū̃ke' })],
  grammar: [{ id: 'ur-questions', u: 16, level: 'A1', title: 'Questions', summary: 'Yes / no: کیا at the start (کیا آپ اردو بولتے ہیں؟) or intonation; question words usually go just before the verb: کیا، کون، کہاں، کب، کیوں، کیسے، کتنا، کون سا; because = کیونکہ.',
    body: ['**Yes / no**: put **کیا** at the start, or just raise your voice: *کیا آپ اردو بولتے ہیں؟* (do you speak Urdu?).', '**Question words** usually stand just before the verb: *آپ کہاں رہتے ہیں؟* (where do you live?). Others: *کیا* (what), *کون* (who), *کب* (when), *کیوں* (why), *کیسے* (how), *کتنا / کتنی / کتنے* (how much / many), *کون سا* (which).', 'Answer *کیوں؟* with **کیونکہ** (because).'],
    examples: [['آپ کہاں رہتے ہیں؟ میں لاہور میں رہتا ہوں۔', 'āp kahā̃ rehte ha͠i? maĩ lāhaur mẽ rehtā hū̃. — Where do you live? I live in Lahore.'], ['تم کل کیوں نہیں آئے؟ کیونکہ میں بیمار تھا۔', 'tum kal kyū̃ nahī̃ āe? kyū̃ke maĩ bīmār thā. — Why didn’t you come yesterday? Because I was ill.']],
    drills: [{ p: 'Where? ___', a: ['کہاں', 'kahā̃', 'kahan', 'kaha'] }, { p: 'Why? ___', a: ['کیوں', 'kyū̃', 'kyun', 'kyon'] }, { p: 'because: ___', a: ['کیونکہ', 'kyū̃ke', 'kyunke', 'kyunki'] }, { p: 'When? ___', a: ['کب', 'kab'] }] }],
  dialogues: [],
};

const bn = {
  units: [{ n: 15, level: 'A1', title: 'Questions: কোথায়, কখন, কেন', goal: 'Ask and answer everyday questions.', can: ['Ask yes / no questions with কি', 'Use কী, কে, কোথায়, কখন, কেন, কীভাবে, কত, কোন', 'Answer why with কারণ'] }],
  vocab: [V('কোথায়', 'where', 'adv', 'grammar', 15, { tr: 'kothay' }), V('কখন', 'when', 'adv', 'grammar', 15, { tr: 'kôkhon' }), V('কেন', 'why', 'adv', 'grammar', 15, { tr: 'kæno' }), V('কীভাবে', 'how', 'adv', 'grammar', 15, { tr: 'kibhabe' }), V('কে', 'who', 'pron', 'grammar', 15, { tr: 'ke' }), V('কারণ', 'because; reason', 'conj', 'grammar', 15, { tr: 'karôn' })],
  grammar: [{ id: 'bn-questions', u: 15, level: 'A1', title: 'Questions', summary: 'Yes / no: কি after the subject or at the end (আপনি কি বাংলা বলেন?); question words: কী, কে, কোথায়, কখন, কেন, কীভাবে, কত, কোন; because = কারণ.',
    body: ['**Yes / no**: add **কি** (short i) after the subject or at the end: *আপনি কি বাংলা বলেন?* (do you speak Bengali?). Do not confuse it with **কী** (long ī), “what”.', '**Question words** usually stand just before the verb: *আপনি কোথায় থাকেন?* (where do you live?). Others: *কী* (what), *কে* (who), *কখন* (when), *কেন* (why), *কীভাবে* (how), *কত* (how much), *কোন* (which).', 'Answer *কেন?* with **কারণ** (because).'],
    examples: [['আপনি কোথায় থাকেন? আমি ঢাকায় থাকি।', 'apni kothay thaken? ami ḍhakay thaki. — Where do you live? I live in Dhaka.'], ['তুমি কাল কেন আসোনি? কারণ আমার জ্বর ছিল।', 'tumi kal kæno asoni? karôn amar jôr chilo. — Why didn’t you come yesterday? Because I had a fever.']],
    mistakes: [{ wrong: 'আপনি কী বাংলা বলেন? (as a yes / no question)', right: 'আপনি কি বাংলা বলেন?', why: 'The yes / no particle is কি (short i); কী (long ī) means “what”.' }],
    drills: [{ p: 'Where? ___', a: ['কোথায়', 'kothay', 'kothae'] }, { p: 'Why? ___', a: ['কেন', 'kæno', 'keno'] }, { p: 'Do you speak Bengali? আপনি ___ বাংলা বলেন?', a: ['কি', 'ki'] }, { p: 'because: ___', a: ['কারণ', 'karôn', 'karon'] }] }],
  dialogues: [],
};

export const EXT_TA_HI_UR_BN_MORE = { ta, hi, ur, bn };
