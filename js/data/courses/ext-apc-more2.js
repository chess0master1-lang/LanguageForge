// Levantine Arabic units 26–28: active participles; relative clauses with illi; the passive (n-) and passive
// participles. Transliteration follows the course’s existing style. Authored for LanguageForge (original examples);
// pending native-speaker review.
import { V } from './_make.js';

const apc = {
  units: [
    { n: 26, level: 'A2', title: 'Rāyeḥ, ʿāref, sāken: active participles', goal: 'Say where you are going, what you know and where you live.', can: ['Use rāyeḥ / rāyḥa / rāyḥīn for “going”', 'Use ʿāref, fāhem, sāken for states', 'Use mākel, nāyem for results'] },
    { n: 27, level: 'B1', title: 'Illi: the one who, the thing that', goal: 'Build relative clauses.', can: ['Use illi after a definite noun: il-bint illi shefta', 'Repeat the object as a suffix: illi shefta', 'Leave out illi after an indefinite noun'] },
    { n: 28, level: 'B1', title: 'Nsaraʾ, nkasar, msakkar: the passive', goal: 'Say what was done or happened without saying who did it.', can: ['Use n- for the passive: nsaraʾet, nkasar, nbaʿat', 'Describe states with participles: msakkar, maftūḥ, maksūr', 'Say “it is said” with byenʾāl'] },
  ],
  vocab: [
    V('رايح', 'going (m)', 'adj', 'grammar', 26, { tr: 'rāyeḥ', forms: ['رايحة', 'رايحين'] }), V('جاي', 'coming (m)', 'adj', 'grammar', 26, { tr: 'jāy', forms: ['جاية', 'جايين'] }),
    V('ساكن', 'living, residing (m)', 'adj', 'home', 26, { tr: 'sāken', forms: ['ساكنة'] }), V('عارف', 'knowing (m)', 'adj', 'grammar', 26, { tr: 'ʿāref', forms: ['عارفة'] }),
    V('فاهم', 'understanding (m)', 'adj', 'grammar', 26, { tr: 'fāhem', forms: ['فاهمة'] }), V('ماكل', 'having eaten (m)', 'adj', 'food', 26, { tr: 'mākel', forms: ['ماكلة'] }),
    V('صاحب', 'friend (m)', 'n', 'family', 27, { tr: 'ṣāḥeb', forms: ['صاحبة'] }),
    V('انسرق', 'was stolen', 'v', 'grammar', 28, { tr: 'nsaraʾ' }), V('انكسر', 'broke; got broken', 'v', 'grammar', 28, { tr: 'nkasar' }), V('انبعت', 'was sent', 'v', 'grammar', 28, { tr: 'nbaʿat' }),
    V('مسكّر', 'closed', 'adj', 'grammar', 28, { tr: 'msakkar' }), V('مفتوح', 'open', 'adj', 'grammar', 28, { tr: 'maftūḥ' }), V('مكسور', 'broken', 'adj', 'grammar', 28, { tr: 'maksūr' }),
  ],
  grammar: [
    { id: 'apc-active-participles', u: 26, level: 'A2', title: 'Active participles', summary: 'Participles describe a state or something under way and agree with the subject: ana rāyeḥ / hiyye rāyḥa / naḥna rāyḥīn; motion: rāyeḥ, jāy, nāzel; states: ʿāref, fāhem, sāken; results: mākel, nāyem.',
      body: ['**Participles** behave like adjectives and agree with the subject: masculine *rāyeḥ*, feminine *rāyḥa*, plural *rāyḥīn*. No “to be” is needed: *ana rāyeḥ ʿash-shughl* (I’m on my way to work).', 'With verbs of **motion** they describe what is happening now or about to happen: *rāyeḥ* (going), *jāy* (coming), *nāzel* (going down, going into town).', 'With verbs of **knowing and understanding** they describe a state: *ʿāref* (know), *fāhem* (understand), *sāken* (live), *shāyef* (see).', 'Some describe a **result** that still holds: *mākel* (have eaten), *nāyem* (asleep), *lābes* (wearing).'],
      examples: [['أنا رايح عالشغل هلّق.', 'ana rāyeḥ ʿash-shughl hallaʾ — I’m on my way to work now.'], ['إنت عارف وين ساكنة؟', 'inta ʿāref wēn sākne? — Do you know where she lives?'], ['لا شكرًا، أنا ماكل.', 'la shukran, ana mākel — No thanks, I’ve eaten.']],
      mistakes: [{ wrong: 'hiyye rāyeḥ', right: 'hiyye rāyḥa', why: 'Participles agree with the subject: feminine rāyḥa.' }],
      drills: [{ p: 'I’m going (m): ana ___', a: ['rāyeḥ', 'rayeh', 'rayih', 'رايح'] }, { p: 'She lives in Beirut: hiyye ___ b-bērūt', a: ['sākne', 'sakne', 'ساكنة'] }, { p: 'I’ve eaten (m): ana ___', a: ['mākel', 'makel', 'ماكل'] }, { p: 'Do you (m) understand? inta ___?', a: ['fāhem', 'fahem', 'فاهم'] }] },
    { id: 'apc-illi', u: 27, level: 'B1', title: 'Relative clauses with illi', summary: 'illi (who, which, that) follows a definite noun: il-bint illi sākne hōn; when the noun is the object inside the clause, repeat it as a suffix (il-bint illi shefta); after an indefinite noun, leave illi out (ʿandi ṣāḥeb byeshtaghel bil-bank); illi alone = the one who, whoever.',
      body: ['After a **definite** noun, use **illi**: *il-bint illi sākne hōn* (the girl who lives here), *is-sayyāra illi shtarēta* (the car I bought).', 'If the noun is the **object** or follows a preposition inside the clause, repeat it as a pronoun suffix: *il-bint illi shefta* (the girl I saw [her]), *il-ktāb illi ḥakeitlak ʿanno* (the book I told you about [it]).', 'After an **indefinite** noun, leave *illi* out: *ʿandi ṣāḥeb byeshtaghel bil-bank* (I have a friend who works at the bank).', '*illi* on its own means “the one who / whoever / what”: *illi baddo yeji ahla w sahla* (whoever wants to come is welcome).'],
      examples: [['البنت اللي شفتها مبارح أختي.', 'il-bint illi shefta mbāreḥ ukhti — The girl I saw yesterday is my sister.'], ['هيدا الكتاب اللي حكيتلك عنه.', 'hayda l-ktāb illi ḥakeitlak ʿanno — This is the book I told you about.'], ['عندي صاحب بيشتغل بالبنك.', 'ʿandi ṣāḥeb byeshtaghel bil-bank — I have a friend who works at the bank.']],
      mistakes: [{ wrong: 'ʿandi ṣāḥeb illi byeshtaghel bil-bank', right: 'ʿandi ṣāḥeb byeshtaghel bil-bank', why: 'After an indefinite noun, leave out illi.' }, { wrong: 'il-bint illi shefet mbāreḥ', right: 'il-bint illi shefta mbāreḥ', why: 'When the noun is the object in the relative clause, repeat it as a suffix: shefta (I saw her).' }],
      drills: [{ p: 'the girl who lives here: il-bint ___ sākne hōn', a: ['illi', 'اللي'] }, { p: 'whoever wants to come: ___ baddo yeji', a: ['illi', 'اللي'] }] },
    { id: 'apc-passive', u: 28, level: 'B1', title: 'The passive and passive participles', summary: 'n- gives a passive or “got …” verb: nsaraʾ (was stolen), nkasar (broke), nbaʿat (was sent), byenʾāl (it is said); for the resulting state use participles: msakkar (closed), maftūḥ (open), maksūr (broken).',
      body: ['**n-** + the verb gives a passive: *nsaraʾ* (was stolen), *nbaʿat* (was sent), *nkasar* (broke, got broken): *sayyārti nsaraʾet* (my car was stolen). Present: *byensaraʾ, byenkeser*.', 'Levantine rarely names the doer in a passive; to name it, use an active sentence.', 'A common impersonal form: *byenʾāl inno …* (it is said that …).', 'For the **resulting state**, use a participle: *msakkar* (closed), *maftūḥ* (open), *maksūr* (broken), *maktūb* (written): *il-maḥall msakkar* (the shop is closed).'],
      examples: [['سيارتي انسرقت مبارح.', 'sayyārti nsaraʾet mbāreḥ — My car was stolen yesterday.'], ['الكباية وقعت وانكسرت.', 'il-kubbāye weʾʿet w-nkasaret — The glass fell and broke.'], ['المحل مسكّر اليوم.', 'il-maḥall msakkar il-yōm — The shop is closed today.']],
      mistakes: [{ wrong: 'il-maḥall sakkar (meaning “the shop is closed”)', right: 'il-maḥall msakkar', why: 'sakkar means “(he) closed”; for the state use the participle msakkar.' }],
      drills: [{ p: 'It (f) was stolen: ___', a: ['nsaraʾet', 'nsaraet', 'insaraet', 'انسرقت'] }, { p: 'It (m) broke: ___', a: ['nkasar', 'inkasar', 'انكسر'] }, { p: 'closed (m, a state): ___', a: ['msakkar', 'مسكّر', 'مسكر'] }, { p: 'open (m): ___', a: ['maftūḥ', 'maftuh', 'مفتوح'] }] },
  ],
  dialogues: [
    { u: 26, level: 'A2', title: 'Where are you off to?', lines: [['A', 'لوين رايح؟', 'la-wēn rāyeḥ? — Where are you going?'], ['B', 'رايح عالجامعة. وإنت؟', 'rāyeḥ ʿal-jāmʿa. w-inta? — To the university. And you?'], ['A', 'أنا نازل عالسوق، بدي إشتري خضرة.', 'ana nāzel ʿas-sūʾ, biddi ishtri khudra — I’m going down to the market, I want to buy vegetables.']],
      qs: [{ q: 'Where is B going?', a: ['to the university', 'the university', 'university'] }, { q: 'What does A want to buy?', a: ['vegetables', 'veg', 'khudra'] }] },
  ],
};

export const EXT_APC_MORE2 = { apc };
