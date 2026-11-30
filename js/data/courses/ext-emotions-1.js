// “Feelings” units for twelve courses: how you feel, what’s wrong, afraid of / angry at.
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

const zh = feel('zh', 27, { title: '你怎么了? Feelings', can: ['Say 我很高兴 / 我有点儿累', 'Ask 你怎么了？', 'Say 这让我很高兴'],
  words: [['高兴', 'happy; glad', 'gāoxìng'], ['难过', 'sad', 'nánguò'], ['累', 'tired', 'lèi'], ['生气', 'angry', 'shēngqì'], ['无聊', 'bored; boring', 'wúliáo'], ['紧张', 'nervous', 'jǐnzhāng'], ['害怕', 'afraid; scared', 'hàipà'], ['惊讶', 'surprised', 'jīngyà'], ['放心', 'at ease; relieved', 'fàngxīn']],
  sum: 'adjectives need 很 (or another adverb) in plain statements: 我很高兴; 有点儿 + adjective = a bit (我有点儿累); 你怎么了？ = what’s wrong?; 让 = make someone feel (这让我很高兴).',
  body: ['**No 是 with adjectives**: *我很高兴*, *他很生气*; *有点儿* adds “a bit”: *我有点儿累*.', '**What’s wrong?** *你怎么了？* — *我有点儿难过*. Fear: *我害怕狗* (I’m afraid of dogs).', '**Make someone feel** with *让*: *这个消息让我很高兴* (this news makes me very happy).'],
  ex: [['你怎么了？— 我有点儿累。', 'Nǐ zěnme le? — Wǒ yǒudiǎnr lèi. — What’s wrong? I’m a bit tired.'], ['这个消息让我很高兴。', 'Zhège xiāoxi ràng wǒ hěn gāoxìng. — This news makes me very happy.']],
  drills: [{ p: 'I’m very happy: 我很___', a: ['高兴', 'gāoxìng', 'gaoxing'] }, { p: 'What’s wrong?: 你怎么___？', a: ['了', 'le'] }, { p: 'makes me happy: 这___我很高兴', a: ['让', 'ràng', 'rang'] }],
  mistakes: [{ wrong: '我是高兴。', right: '我很高兴。', why: 'Adjectives don’t take 是; use 很 or another adverb.' }] });

const arb = feel('arb', 24, { title: 'ما بك؟ Feelings', can: ['Say أنا سعيد / سعيدة, أنا متعب', 'Say أشعر بالتعب / بالملل', 'Ask ما بك؟'],
  words: [['سعيد', 'happy', 'saʿīd'], ['حزين', 'sad', 'ḥazīn'], ['متعب', 'tired', 'mutʿab'], ['غاضب', 'angry', 'ghāḍib'], ['قلق', 'worried', 'qaliq'], ['متوتر', 'nervous; tense', 'mutawattir'], ['خائف', 'afraid', 'khāʾif'], ['مندهش', 'surprised', 'mundahish'], ['هادئ', 'calm', 'hādiʾ'], ['الملل', 'boredom', 'al-malal', 'n']],
  sum: 'adjectives agree with the speaker: أنا سعيد (m) / سعيدة (f); أشعر بـ + noun (أشعر بالتعب I feel tired, أشعر بالملل I’m bored); ما بك؟ (what’s wrong?); خائف من (afraid of), غاضب من (angry at).',
  body: ['**Agreement**: add *ة* for a woman: *أنا سعيد / سعيدة*, *أنا متعب / متعبة*.', '**I feel …** with *أشعر بـ* + noun: *أشعر بالتعب*, *أشعر بالملل*, *أشعر بالقلق*.', '**What’s wrong?** *ما بك؟* (to a man), *ما بكِ؟* (to a woman). Prepositions: *خائف من الكلاب* (afraid of dogs), *غاضب منه* (angry at him).'],
  ex: [['أنا سعيدة جدًا اليوم.', 'ana saʿīda jiddan al-yawm — I’m (f) very happy today.'], ['أشعر بالتعب بعد العمل.', 'ashʿuru bit-taʿab baʿda l-ʿamal — I feel tired after work.']],
  drills: [{ p: 'happy (f): ___', a: ['سعيدة', 'saʿīda', 'saida'] }, { p: 'I’m bored: أشعر ___', a: ['بالملل', 'bil-malal', 'bilmalal'] }, { p: 'sad (m): ___', a: ['حزين', 'ḥazīn', 'hazin'] }] });

const nl = feel('nl', 23, { title: 'Hoe voel je je? Feelings', can: ['Say ik ben blij / moe / boos', 'Ask Hoe voel je je?', 'Use boos op, bang voor, ik verveel me'],
  words: [['blij', 'happy; glad'], ['verdrietig', 'sad'], ['moe', 'tired'], ['boos', 'angry'], ['bezorgd', 'worried'], ['zenuwachtig', 'nervous'], ['bang', 'afraid'], ['verrast', 'surprised'], ['rustig', 'calm'], ['zich vervelen', 'to be bored', null, 'v']],
  sum: 'Hoe voel je je? — Ik voel me goed / ik ben moe; boos op (angry at), bang voor (afraid of), blij met (happy with); ik verveel me (I’m bored).',
  body: ['**Hoe voel je je?** — *Ik voel me goed / niet zo goed*; *Ik ben blij, moe, boos*.', '**Prepositions**: *boos op iemand* (angry at), *bang voor honden* (afraid of dogs), *blij met een cadeau* (happy with).', '**Bored** is a reflexive verb: *Ik verveel me*, *Verveel je je?*'],
  ex: [['Hoe voel je je vandaag? — Ik ben een beetje moe.', 'How do you feel today? I’m a bit tired.'], ['Ze is boos op haar broer.', 'She’s angry at her brother.']],
  drills: [{ p: 'angry at: boos ___', a: ['op'] }, { p: 'afraid of: bang ___', a: ['voor'] }, { p: 'I’m bored: Ik verveel ___', a: ['me', 'mij'] }],
  mistakes: [{ wrong: 'Ik ben verveeld.', right: 'Ik verveel me.', why: 'Being bored is the reflexive verb zich vervelen.' }] });

const sv = feel('sv', 20, { title: 'Hur mår du? Feelings', can: ['Say jag är glad / trött / arg', 'Ask Hur mår du?', 'Use arg på, rädd för, orolig för'],
  words: [['glad', 'happy; glad'], ['ledsen', 'sad'], ['trött', 'tired'], ['arg', 'angry'], ['orolig', 'worried'], ['uttråkad', 'bored'], ['nervös', 'nervous'], ['rädd', 'afraid'], ['förvånad', 'surprised'], ['lugn', 'calm']],
  sum: 'Hur mår du? — Jag mår bra / Jag är trött; arg på (angry at), rädd för (afraid of), orolig för (worried about); adjectives agree: vi är glada (plural).',
  body: ['**Hur mår du?** — *Jag mår bra*, *Jag är lite trött*, *Jag är ledsen*.', '**Prepositions**: *arg på någon* (angry at), *rädd för hundar* (afraid of dogs), *orolig för* (worried about).', '**Agreement**: adjectives take *-a* in the plural: *Vi är glada, de är trötta*.'],
  ex: [['Hur mår du? — Jag är lite trött.', 'How are you? I’m a bit tired.'], ['Hon är arg på sin bror.', 'She’s angry at her brother.']],
  drills: [{ p: 'angry at: arg ___', a: ['på', 'pa'] }, { p: 'afraid of: rädd ___', a: ['för', 'for'] }, { p: 'We are happy: Vi är ___', a: ['glada'] }] });

const pl = feel('pl', 24, { title: 'Jak się czujesz? Feelings', can: ['Say jestem zmęczony / zmęczona', 'Say czuję się dobrze / źle', 'Say boję się + genitive'],
  words: [['szczęśliwy', 'happy'], ['smutny', 'sad'], ['zmęczony', 'tired'], ['zły', 'angry; bad'], ['zmartwiony', 'worried'], ['znudzony', 'bored'], ['zdenerwowany', 'nervous; upset'], ['przestraszony', 'scared'], ['zaskoczony', 'surprised'], ['spokojny', 'calm']],
  sum: 'adjectives agree: jestem zmęczony (m) / zmęczona (f); czuję się dobrze / źle (I feel good / bad); boję się + genitive (boję się psów = I’m afraid of dogs); Co się stało? (what happened?).',
  body: ['**Agreement**: *jestem zmęczony / zmęczona, smutny / smutna*.', '**I feel**: *Czuję się dobrze / źle / lepiej* (better). **Afraid of**: *boję się* + genitive: *Boję się psów*.', '**What happened?** *Co się stało?*; angry at: *jestem zły na brata*.'],
  ex: [['Co się stało? — Jestem trochę zmęczona.', 'What happened? I’m (f) a bit tired.'], ['Boję się psów.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired (m): ___', a: ['zmęczony', 'zmeczony'] }, { p: 'tired (f): ___', a: ['zmęczona', 'zmeczona'] }, { p: 'I feel good: Czuję ___ dobrze', a: ['się', 'sie'] }] });

const uk = feel('uk', 19, { title: 'Як ти почуваєшся? Feelings', can: ['Say я втомлений / втомлена', 'Say мені сумно / нудно', 'Ask Що сталося?'],
  words: [['щасливий', 'happy', 'shchaslyvyi'], ['сумний', 'sad', 'sumnyi'], ['втомлений', 'tired', 'vtomlenyi'], ['сердитий', 'angry', 'serdytyi'], ['стурбований', 'worried', 'sturbovanyi'], ['знервований', 'nervous; upset', 'znervovanyi'], ['наляканий', 'scared', 'naliakanyi'], ['здивований', 'surprised', 'zdyvovanyi'], ['спокійний', 'calm', 'spokiinyi'], ['нудно', 'boring; (I’m) bored', 'nudno', 'adv']],
  sum: 'adjectives agree: я втомлений (m) / втомлена (f); dative + -о for states: мені сумно (I feel sad), мені нудно (I’m bored); боятися + genitive; Що сталося? (what happened?).',
  body: ['**Agreement**: *я втомлений / втомлена, я щасливий / щаслива*.', '**States with the dative**: *мені сумно* (I feel sad), *мені нудно* (I’m bored), *мені страшно* (I’m scared).', '**What happened?** *Що сталося?* Afraid of: *я боюся собак* (genitive).'],
  ex: [['Що сталося? — Я трохи втомлена.', 'Shcho stalosia? — Ya trokhy vtomlena. — What happened? I’m (f) a bit tired.'], ['Мені нудно.', 'Meni nudno. — I’m bored.']],
  drills: [{ p: 'I’m bored: Мені ___', a: ['нудно', 'nudno'] }, { p: 'tired (f): ___', a: ['втомлена', 'vtomlena'] }, { p: 'What happened?: Що ___?', a: ['сталося', 'stalosia', 'stalosya'] }] });

const tr = feel('tr', 19, { title: 'Neyin var? Feelings', can: ['Say mutluyum, yorgunum, üzgünüm', 'Ask Neyin var?', 'Say köpeklerden korkarım'],
  words: [['mutlu', 'happy'], ['üzgün', 'sad; sorry'], ['yorgun', 'tired'], ['kızgın', 'angry'], ['endişeli', 'worried'], ['sıkılmış', 'bored'], ['heyecanlı', 'excited; nervous'], ['korkmuş', 'scared'], ['şaşırmış', 'surprised'], ['sakin', 'calm']],
  sum: 'personal endings: mutluyum (I’m happy), yorgunum, üzgünüm; Neyin var? (what’s wrong?); korkmak + -dan (köpeklerden korkarım = I’m afraid of dogs); canım sıkıldı (I’m bored / fed up).',
  body: ['**I am …** with the ending *-(y)Im*: *mutluyum, yorgunum, üzgünüm, sakinim*.', '**What’s wrong?** *Neyin var?* — *Biraz yorgunum*. Bored: *Canım sıkıldı*.', '**Afraid of** takes the ablative *-dan / -den*: *Köpeklerden korkarım*; angry at: *ona kızgınım*.'],
  ex: [['Neyin var? — Biraz yorgunum.', 'What’s wrong? I’m a bit tired.'], ['Köpeklerden korkarım.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m tired: ___', a: ['yorgunum'] }, { p: 'I’m happy: ___', a: ['mutluyum'] }, { p: 'afraid of dogs: köpekler___ korkarım', a: ['den'] }] });

const he = feel('he', 19, { title: 'מה קרה? Feelings', can: ['Say אני שמח / שמחה, אני עייף / עייפה', 'Ask מה קרה?', 'Use כועס על, מפחד מ-'],
  words: [['שמח', 'happy', 'sameakh'], ['עצוב', 'sad', 'atsuv'], ['עייף', 'tired', 'ayef'], ['כועס', 'angry', 'ko’es'], ['מודאג', 'worried', 'mud’ag'], ['משועמם', 'bored', 'meshu’amam'], ['לחוץ', 'stressed', 'lakhuts'], ['מפחד', 'afraid', 'mefakhed'], ['מופתע', 'surprised', 'mufta'], ['רגוע', 'calm', 'ragu’a']],
  sum: 'adjectives agree: אני שמח (m) / שמחה (f), עייף / עייפה; מה קרה? (what happened?); כועס על (angry at), מפחד מ- (afraid of).',
  body: ['**Agreement**: feminine adds *-ה* or *-ת*: *שמח / שמחה, עייף / עייפה, לחוץ / לחוצה*.', '**What happened?** *מה קרה?* — *אני קצת עייף*.', '**Prepositions**: *כועס על* (angry at), *מפחד מכלבים* (afraid of dogs).'],
  ex: [['מה קרה? — אני קצת עייפה.', 'ma kara? — ani ktsat ayefa. — What happened? I’m (f) a bit tired.'], ['הוא כועס על אחיו.', 'hu ko’es al akhiv. — He’s angry at his brother.']],
  drills: [{ p: 'angry at: כועס ___', a: ['על', 'al'] }, { p: 'tired (f): ___', a: ['עייפה', 'ayefa'] }, { p: 'What happened?: מה ___?', a: ['קרה', 'kara'] }] });

const hi = feel('hi', 19, { title: 'क्या हुआ? Feelings', can: ['Say मैं खुश हूँ, मैं थका हुआ हूँ', 'Say मुझे डर लगता है', 'Ask क्या हुआ?'],
  words: [['खुश', 'happy', 'khuś'], ['उदास', 'sad', 'udās'], ['थका हुआ', 'tired', 'thakā huā'], ['नाराज़', 'angry; upset', 'nārāz'], ['परेशान', 'worried; troubled', 'pareśān'], ['बोर', 'bored', 'bor'], ['हैरान', 'surprised', 'hairān'], ['शांत', 'calm', 'śānt']],
  sum: 'मैं खुश हूँ (I’m happy); -ā adjectives agree: मैं थका हुआ हूँ (m) / थकी हुई हूँ (f); मुझे डर लगता है (I’m scared: “fear strikes me”); क्या हुआ? (what happened?).',
  body: ['**I am …**: *मैं खुश हूँ, मैं उदास हूँ*; *-ā* adjectives agree: *थका हुआ / थकी हुई*.', '**Fear** “strikes” you: *मुझे डर लगता है*; afraid of: *मुझे कुत्तों से डर लगता है*.', '**What happened?** *क्या हुआ?*; angry with: *वह मुझसे नाराज़ है* (he’s upset with me).'],
  ex: [['क्या हुआ? — मैं थोड़ा थका हुआ हूँ।', 'kyā huā? — maiṃ thoṛā thakā huā hūṃ. — What happened? I’m a bit tired.'], ['मुझे कुत्तों से डर लगता है।', 'mujhe kuttoṃ se ḍar lagtā hai. — I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['खुश', 'khuś', 'khush'] }, { p: 'What happened?: क्या ___?', a: ['हुआ', 'huā', 'hua'] }, { p: 'fear: ___', a: ['डर', 'ḍar', 'dar'] }] });

const vi = feel('vi', 17, { title: 'Bạn sao vậy? Feelings', can: ['Say tôi vui, tôi mệt, tôi buồn', 'Ask Bạn sao vậy?', 'Say tôi sợ chó'],
  words: [['vui', 'happy; fun'], ['buồn', 'sad'], ['mệt', 'tired'], ['tức giận', 'angry'], ['lo lắng', 'worried'], ['chán', 'bored; boring'], ['hồi hộp', 'nervous'], ['sợ', 'afraid'], ['ngạc nhiên', 'surprised'], ['bình tĩnh', 'calm']],
  sum: 'subject + adjective, no “to be”: tôi mệt (I’m tired); hơi + adjective = a bit (tôi hơi mệt); Bạn sao vậy? (what’s wrong?); sợ + noun (tôi sợ chó).',
  body: ['**No “to be” with adjectives**: *Tôi vui, tôi buồn, tôi mệt*; *hơi* = a bit, *rất* = very.', '**What’s wrong?** *Bạn sao vậy?* — *Tôi hơi mệt*.', '**Afraid of**: *sợ* + noun: *Tôi sợ chó*; bored: *Tôi chán*.'],
  ex: [['Bạn sao vậy? — Tôi hơi mệt.', 'What’s wrong? I’m a bit tired.'], ['Em sợ chó.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['mệt', 'met'] }, { p: 'sad: ___', a: ['buồn', 'buon'] }, { p: 'afraid: ___', a: ['sợ', 'so'] }] });

const th = feel('th', 17, { title: 'เป็นอะไร: feelings', can: ['Say ผมเหนื่อย / ฉันดีใจ', 'Ask เป็นอะไร', 'Say ฉันกลัวหมา'],
  words: [['ดีใจ', 'glad; happy', 'dii-jai'], ['เศร้า', 'sad', 'sâo'], ['เหนื่อย', 'tired', 'nùeai'], ['โกรธ', 'angry', 'gròht'], ['กังวล', 'worried', 'gang-won'], ['เบื่อ', 'bored', 'bùea'], ['ตื่นเต้น', 'excited; nervous', 'tùen-tên'], ['กลัว', 'afraid', 'glua'], ['ตกใจ', 'startled; shocked', 'tòk-jai'], ['สบายใจ', 'at ease', 'sà-baai-jai']],
  sum: 'subject + adjective, no “to be”: ผมเหนื่อย (I’m tired); many feelings use ใจ (heart): ดีใจ, เสียใจ (sorry, sad), สบายใจ; เป็นอะไร (what’s wrong?); กลัว + noun.',
  body: ['**No “to be”**: *ผมเหนื่อย, ฉันดีใจ*; *นิดหน่อย* = a bit, *มาก* = very.', '**Heart words** with *ใจ*: *ดีใจ* (glad), *เสียใจ* (sorry, sad), *สบายใจ* (at ease), *ตกใจ* (startled).', '**What’s wrong?** *เป็นอะไร* — afraid of: *กลัว* + noun: *ฉันกลัวหมา*.'],
  ex: [['เป็นอะไรครับ — ผมเหนื่อยนิดหน่อย', 'pen à-rai khráp? — phǒm nùeai nít-nòi — What’s wrong? I’m a bit tired.'], ['ฉันกลัวหมา', 'chǎn glua mǎa — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['เหนื่อย', 'nùeai', 'nueai', 'nuay'] }, { p: 'afraid: ___', a: ['กลัว', 'glua', 'klua'] }, { p: 'bored: ___', a: ['เบื่อ', 'bùea', 'buea', 'bua'] }] });

const id = feel('id', 18, { title: 'Kenapa? Feelings', can: ['Say saya senang, saya capek', 'Ask Kenapa?', 'Use marah pada, takut pada, merasa'],
  words: [['senang', 'happy; glad'], ['sedih', 'sad'], ['capek', 'tired'], ['marah', 'angry'], ['khawatir', 'worried'], ['bosan', 'bored'], ['gugup', 'nervous'], ['takut', 'afraid'], ['kaget', 'surprised; startled'], ['tenang', 'calm']],
  sum: 'subject + adjective, no “to be”: saya capek (I’m tired); agak + adjective = a bit; Kenapa? (what’s wrong?); marah pada (angry at), takut pada / takut + noun (afraid of); merasa = to feel (saya merasa senang).',
  body: ['**No “to be”**: *Saya senang, saya sedih, saya capek*; *agak* = a bit, *sangat* = very.', '**What’s wrong?** *Kenapa?* — *Saya agak capek*. Feel: *Saya merasa bosan*.', '**Prepositions**: *marah pada / sama* (angry at), *takut pada anjing* or *takut anjing* (afraid of dogs).'],
  ex: [['Kenapa? — Saya agak capek.', 'What’s wrong? I’m a bit tired.'], ['Dia marah pada adiknya.', 'He’s angry at his younger sibling.']],
  drills: [{ p: 'tired: ___', a: ['capek', 'capai'] }, { p: 'angry at: marah ___', a: ['pada', 'sama'] }, { p: 'afraid: ___', a: ['takut'] }] });

export const EXT_EMOTIONS_1 = { zh, arb, nl, sv, pl, uk, tr, he, hi, vi, th, id };
