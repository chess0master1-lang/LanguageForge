// Danish, Norwegian (Bokmål) and Bulgarian units 12–13: possessives (with reflexive sin / свой) and the imperative.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const da = {
  units: [
    { n: 12, level: 'A1', title: 'Min, din, sin: possessives', goal: 'Say whose something is, including sin.', can: ['Use min / mit / mine, din / dit / dine', 'Use hans, hendes, vores, jeres, deres', 'Use sin / sit / sine when the owner is the subject'] },
    { n: 13, level: 'A2', title: 'The imperative and “let’s”', goal: 'Give instructions and suggestions politely.', can: ['Form kom!, vent!, gå!', 'Say lad os … and lad være med at …', 'Soften with bare, lige and venligst'] },
  ],
  vocab: [
    V('min', 'my; mine (en-words)', 'det', 'grammar', 12, { forms: ['mit', 'mine'] }), V('din', 'your; yours (en-words)', 'det', 'grammar', 12, { forms: ['dit', 'dine'] }),
    V('sin', 'his / her / its own (refers to the subject)', 'det', 'grammar', 12, { forms: ['sit', 'sine'] }), V('hans', 'his', 'det', 'grammar', 12, {}), V('hendes', 'her; hers', 'det', 'grammar', 12, {}),
    V('vores', 'our; ours', 'det', 'grammar', 12, {}), V('deres', 'their; theirs', 'det', 'grammar', 12, {}),
    V('kom', 'come!', 'phrase', 'grammar', 13, {}), V('vent', 'wait!', 'phrase', 'grammar', 13, {}), V('lad os', 'let’s', 'phrase', 'grammar', 13, {}),
    V('lad være med at', 'don’t; stop …ing', 'phrase', 'grammar', 13, {}), V('bare rolig', 'don’t worry; take it easy', 'phrase', 'emotions', 13, {}), V('venligst', 'please (written, formal)', 'adv', 'essentials', 13, {}),
  ],
  grammar: [
    { id: 'da-possessives', u: 12, level: 'A1', title: 'Possessives and sin', summary: 'min / mit / mine and din / dit / dine agree with the noun (min bil, mit hus, mine børn); hans, hendes, vores, jeres, deres never change; sin / sit / sine = his / her own, referring to the subject.',
      body: ['**min, din** agree with the thing owned: *min bil* (en-word), *mit hus* (et-word), *mine børn* (plural); *din / dit / dine* in the same way.', '**hans** (his), **hendes** (her), **vores** (our), **jeres** (your, plural), **deres** (their) never change: *hans bil, hendes hus, vores børn*.', '**sin / sit / sine** mean *his / her / their own* and refer back to the subject of the same clause: *Peter vasker sin bil* (his own car); *Peter vasker hans bil* is someone else’s car. *sin* is never part of the subject itself.', 'The genitive adds **-s** with no apostrophe: *Peters bil, Danmarks hovedstad* (after s: *Lars’ bil*).'],
      examples: [['Min søster bor i Aarhus med sin mand.', 'My sister lives in Aarhus with her husband.'], ['Er det dit hus? Nej, det er mine forældres.', 'Is that your house? No, it’s my parents’.']],
      mistakes: [{ wrong: 'Peter elsker hans kone. (meaning his own wife)', right: 'Peter elsker sin kone.', why: 'When the owner is the subject, use sin / sit / sine.' }],
      drills: [{ p: 'my house: ___ hus', a: ['mit'] }, { p: 'my children: ___ børn', a: ['mine'] }, { p: 'She loves her own job: Hun elsker ___ arbejde', a: ['sit'] }, { p: 'our car: ___ bil', a: ['vores'] }] },
    { id: 'da-imperative', u: 13, level: 'A2', title: 'The imperative, lad os and politeness', summary: 'Imperative = the infinitive without its final -e (komme → kom!, vente → vent!); gå!, se! stay the same; let’s = lad os + infinitive; don’t = lad være med at … or … ikke; soften with bare, lige, venligst.',
      body: ['Drop the final unstressed **-e** of the infinitive: *komme → Kom!*, *spise → Spis!*, *vente → Vent!*, *læse → Læs!*, *høre → Hør!* Infinitives without -e stay the same: *Gå! Se! Stå!*', '**Let’s**: *lad os* + infinitive: *Lad os gå! Lad os spise nu.*', '**Don’t**: *Glem det ikke!* or *Lad være med at* + infinitive: *Lad være med at råbe!* (stop shouting).', 'Bare commands sound brusque. Soften them: *Kom bare ind!* (do come in), *Vent lige lidt!* (wait a moment), in writing *Ring venligst på klokken*; or ask: *Vil du ikke lige lukke døren?*'],
      examples: [['Kom bare ind og sæt dig!', 'Do come in and sit down!'], ['Bare rolig, det skal nok gå.', 'Don’t worry, it’ll be fine.'], ['Lad os tage toget i stedet.', 'Let’s take the train instead.']],
      mistakes: [{ wrong: 'Komme her!', right: 'Kom her!', why: 'The imperative drops the final -e of the infinitive.' }],
      drills: [{ p: 'Come! ___', a: ['kom', 'Kom'] }, { p: 'Wait! ___', a: ['vent', 'Vent'] }, { p: 'Let’s go: ___ os gå', a: ['lad', 'Lad'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Undskyld, hvordan kommer jeg til stationen?', 'Excuse me, how do I get to the station?'], ['B', 'Gå ligeud og drej til venstre ved kirken.', 'Go straight on and turn left at the church.'], ['A', 'Er det langt?', 'Is it far?'], ['B', 'Nej, kun fem minutter.', 'No, only five minutes.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the church', 'the church', 'church'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'only five minutes'] }] },
  ],
};

const nb = {
  units: [
    { n: 12, level: 'A1', title: 'Bilen min, huset mitt: possessives', goal: 'Say whose something is, the everyday Norwegian way.', can: ['Put the possessive after the definite noun: bilen min, boka mi, huset mitt, barna mine', 'Use hans, hennes, vår, deres', 'Use sin / si / sitt / sine when the owner is the subject'] },
    { n: 13, level: 'A2', title: 'The imperative and “let’s”', goal: 'Give instructions and suggestions politely.', can: ['Form kom!, vent!, gå!', 'Say la oss … and ikke …!', 'Use vær så snill and ta det med ro'] },
  ],
  vocab: [
    V('min', 'my; mine (masculine)', 'det', 'grammar', 12, { forms: ['mi', 'mitt', 'mine'] }), V('din', 'your; yours (masculine)', 'det', 'grammar', 12, { forms: ['di', 'ditt', 'dine'] }),
    V('sin', 'his / her / its own (refers to the subject)', 'det', 'grammar', 12, { forms: ['si', 'sitt', 'sine'] }), V('hennes', 'her; hers', 'det', 'grammar', 12, {}),
    V('vår', 'our; ours', 'det', 'grammar', 12, { forms: ['vårt', 'våre'] }), V('deres', 'their; your (plural)', 'det', 'grammar', 12, {}),
    V('kom', 'come!', 'phrase', 'grammar', 13, {}), V('vent', 'wait!', 'phrase', 'grammar', 13, {}), V('la oss', 'let’s', 'phrase', 'grammar', 13, {}),
    V('vær så snill', 'please (asking a favour)', 'phrase', 'essentials', 13, {}), V('ta det med ro', 'take it easy; don’t worry', 'phrase', 'emotions', 13, {}), V('ikke vær redd', 'don’t be afraid', 'phrase', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'nb-possessives', u: 12, level: 'A1', title: 'Possessives and sin', summary: 'Usually after the definite noun: bilen min, boka mi, huset mitt, barna mine; before the noun is more formal or emphatic (min bil); hans, hennes, deres never change; sin / si / sitt / sine refer back to the subject.',
      body: ['In everyday Norwegian the possessive follows the **definite** noun: *bilen min* (my car), *boka mi* (my book), *huset mitt* (my house), *barna mine* (my children). Before an indefinite noun it is more formal or emphatic: *min bil, mitt hus*.', 'Forms: *min / mi / mitt / mine*, *din / di / ditt / dine*, *vår / vårt / våre*; **hans, hennes, deres** never change.', '**sin / si / sitt / sine** (his / her / their own) refer back to the subject: *Kari elsker jobben sin* (her own job); *Kari elsker jobben hennes* means another woman’s job.', 'Possession with names: *Karis bil*; in speech also *Kari sin bil*.'],
      examples: [['Søsteren min bor i Bergen med mannen sin.', 'My sister lives in Bergen with her husband.'], ['Er dette boka di? Ja, takk!', 'Is this your book? Yes, thanks!']],
      mistakes: [{ wrong: 'bilen mitt', right: 'bilen min', why: 'The possessive agrees with the noun: bil is masculine, so min.' }],
      drills: [{ p: 'my car: bilen ___', a: ['min'] }, { p: 'my house: huset ___', a: ['mitt'] }, { p: 'my children: barna ___', a: ['mine'] }, { p: 'She loves her own job: Hun elsker jobben ___', a: ['sin'] }] },
    { id: 'nb-imperative', u: 13, level: 'A2', title: 'The imperative, la oss and politeness', summary: 'Imperative = the infinitive without its final -e (komme → kom!, vente → vent!); gå!, se! stay the same; let’s = la oss + infinitive; don’t = ikke + imperative (Ikke gjør det!); soften with bare, litt, vær så snill.',
      body: ['Drop the final unstressed **-e**: *komme → Kom!*, *spise → Spis!*, *vente → Vent!*, *lese → Les!*, *høre → Hør!* Infinitives without -e stay the same: *Gå! Se! Stå!*', '**Let’s**: *la oss* + infinitive: *La oss gå! La oss ta en kaffe.*', '**Don’t**: *ikke* before the imperative: *Ikke gjør det! Ikke vær redd!*, or after it: *Glem det ikke!*', 'Soften with *bare* (just), *litt* (a little) or *vær så snill* (please): *Bare kom inn! Vent litt! Kan du hjelpe meg, vær så snill?*'],
      examples: [['Kom inn og sett deg!', 'Come in and sit down!'], ['Ta det med ro, det ordner seg.', 'Take it easy, it’ll sort itself out.'], ['La oss ta en kaffe!', 'Let’s have a coffee!']],
      mistakes: [{ wrong: 'Komme her!', right: 'Kom hit!', why: 'The imperative drops the final -e; with movement towards the speaker, use hit.' }],
      drills: [{ p: 'Come! ___', a: ['kom', 'Kom'] }, { p: 'Wait! ___', a: ['vent', 'Vent'] }, { p: 'Let’s go: ___ oss gå', a: ['la', 'La'] }, { p: 'Don’t be afraid: ___ vær redd', a: ['ikke', 'Ikke'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose jacket?', lines: [['A', 'Er dette jakka di?', 'Is this your jacket?'], ['B', 'Nei, den er ikke min. Kanskje den er Olas?', 'No, it isn’t mine. Maybe it’s Ola’s?'], ['A', 'Ja, det er jakka hans.', 'Yes, it’s his jacket.']],
      qs: [{ q: 'Whose jacket is it?', a: ['ola’s', 'ola\'s', 'ola', 'olas'] }] },
  ],
};

const bg = {
  units: [
    { n: 12, level: 'A1', title: 'Майка ми, моят приятел: possessives', goal: 'Say whose something is with long and short possessives.', can: ['Use мой / моя / мое / мои and моят приятел', 'Use the short forms ми, ти, му, ѝ, ни, ви, им after the noun: колата ми', 'Use свой and си for one’s own: Той обича жена си'] },
    { n: 13, level: 'A2', title: 'The imperative', goal: 'Give instructions and suggestions.', can: ['Form чети!, пиши!, чакай!, ела!', 'Add -те for вие: четете!, чакайте!', 'Say don’t with не or недей да, and let’s with хайде да'] },
  ],
  vocab: [
    V('мой', 'my (m)', 'det', 'grammar', 12, { tr: 'moy', forms: ['моя', 'мое', 'мои'] }), V('твой', 'your (m, informal)', 'det', 'grammar', 12, { tr: 'tvoy', forms: ['твоя', 'твое', 'твои'] }),
    V('негов', 'his', 'det', 'grammar', 12, { tr: 'negov', forms: ['негова', 'негово', 'негови'] }), V('неин', 'her', 'det', 'grammar', 12, { tr: 'neyn', forms: ['нейна', 'нейно', 'нейни'] }),
    V('наш', 'our', 'det', 'grammar', 12, { tr: 'nash', forms: ['наша', 'наше', 'наши'] }), V('свой', 'one’s own (refers to the subject)', 'det', 'grammar', 12, { tr: 'svoy', forms: ['своя', 'свое', 'свои'] }),
    V('ела', 'come! (ти)', 'phrase', 'grammar', 13, { tr: 'ela', forms: ['елате'] }), V('кажи', 'say! tell! (ти)', 'phrase', 'grammar', 13, { tr: 'kazhi', forms: ['кажете'] }),
    V('чакай', 'wait! (ти)', 'phrase', 'grammar', 13, { tr: 'chakay', forms: ['чакайте'] }), V('недей', 'don’t (+ да)', 'phrase', 'grammar', 13, { tr: 'nedey', forms: ['недейте'] }),
    V('не се притеснявай', 'don’t worry (ти)', 'phrase', 'emotions', 13, { tr: 'ne se pritesnyavay' }),
  ],
  grammar: [
    { id: 'bg-possessives', u: 12, level: 'A1', title: 'Long and short possessives', summary: 'Long forms agree with the noun (мой / моя / мое / мои) and take the article: моят приятел; short forms follow the noun with its article: колата ми, книгата му; singular family words drop the article: майка ми; свой / си = one’s own.',
      body: ['**Long forms** agree with the noun: *мой* (m), *моя* (f), *мое* (n), *мои* (pl); likewise *твой, негов, неин, наш, ваш, техен*. With the article they mean *my* (definite): *моят приятел, моята къща*; without it, *a … of mine*: *Това е мой приятел.*', '**Short forms** are the everyday choice: *ми, ти, му, ѝ, ни, ви, им* after the noun with its article: *колата ми* (my car), *книгата му* (his book), *домът ни* (our home).', 'Singular family words take **no article**: *майка ми, баща ми, брат ми, сестра ми*; in the plural they do: *братята ми*.', '**свой** and the short **си** mean *one’s own*, referring to the subject: *Той обича жена си* (he loves his wife).'],
      examples: [['Майка ми и баща ми живеят във Варна.', 'Mayka mi i bashta mi zhiveyat vav Varna. — My mother and father live in Varna.'], ['Тя взе чантата си и излезе.', 'Tya vze chantata si i izleze. — She took her bag and went out.']],
      mistakes: [{ wrong: 'майката ми', right: 'майка ми', why: 'Singular family words like майка, баща and брат take the short possessive without the article.' }],
      drills: [{ p: 'my car: колата ___', a: ['ми', 'mi'] }, { p: 'my mother: ___ ми', a: ['майка', 'mayka'] }, { p: 'He loves his (own) wife: Той обича жена ___', a: ['си', 'si'] }] },
    { id: 'bg-imperative', u: 13, level: 'A2', title: 'The imperative', summary: 'ти: чета → чети!, пиша → пиши!, работя → работи!, чакам → чакай!; вие: -ете / -йте (четете!, чакайте!); irregular ела!, дай!, виж!, яж!; don’t: не + imperfective (не пиши!) or недей да …; let’s: хайде да + we-form.',
      body: ['**ти**: verbs whose stem ends in a consonant add **-и**: *чета → чети!, пиша → пиши!, работя → работи!*; stems ending in a vowel add **-й**: *чакам → чакай!, стоя → стой!*', '**вие** (plural and polite): **-ете** or **-йте**: *четете!, пишете!, работете!, чакайте!*', 'Irregular: *ела / елате* (come), *дай / дайте* (give), *виж / вижте* (look), *яж / яжте* (eat).', '**Don’t**: *не* + an imperfective imperative: *Не пиши! Не се притеснявай!*, or *недей / недейте да* + present: *Недей да плачеш.* **Let’s**: *хайде да* + we-form: *Хайде да отидем на кино!* Short pronouns follow a positive command and precede a negative one: *Кажи ми!* but *Не ми казвай!*'],
      examples: [['Ела тук и седни!', 'Ela tuk i sedni! — Come here and sit down!'], ['Не се притеснявай, всичко ще бъде наред.', 'Ne se pritesnyavay, vsichko shte bade nared. — Don’t worry, everything will be fine.'], ['Хайде да отидем на кино!', 'Hayde da otidem na kino! — Let’s go to the cinema!']],
      drills: [{ p: 'Come! (ти): ___', a: ['ела', 'ela'] }, { p: 'Wait! (вие): ___', a: ['чакайте', 'chakayte'] }, { p: 'Let’s go to the cinema: ___ да отидем на кино', a: ['хайде', 'hayde'] }] },
  ],
  dialogues: [
    { u: 13, level: 'A2', title: 'Directions', lines: [['A', 'Извинете, как да стигна до гарата?', 'Izvinete, kak da stigna do garata? — Excuse me, how do I get to the station?'], ['B', 'Вървете направо и завийте наляво при светофара.', 'Varvete napravo i zaviyte nalyavo pri svetofara. — Go straight on and turn left at the traffic lights.'], ['A', 'Далеч ли е?', 'Dalech li e? — Is it far?'], ['B', 'Не, на пет минути пеша.', 'Ne, na pet minuti pesha. — No, five minutes on foot.']],
      qs: [{ q: 'Where should A turn left?', a: ['at the traffic lights', 'traffic lights', 'the traffic lights'] }, { q: 'How far is it?', a: ['five minutes', '5 minutes', 'five minutes on foot'] }] },
  ],
};

export const EXT_DA_NB_BG_MORE = { da, nb, bg };
