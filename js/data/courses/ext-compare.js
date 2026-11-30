// A comparison unit (comparatives, superlatives, “than”, “as … as”) for Catalan, Czech, Slovak, Croatian, Serbian,
// Bulgarian, Norwegian, Estonian, Lithuanian, Macedonian and Belarusian. Transliteration follows each course’s
// existing style. Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const A = (t, g, extra) => V(t, g, 'adj', 'grammar', 0, extra || {});
function mk(id, n, title, can, vocab, summary, body, examples, drills, mistakes) {
  return {
    units: [{ n, level: 'A2', title, goal: 'Compare people and things.', can }],
    vocab: vocab.map(v => ({ ...v, u: n })),
    grammar: [{ id, u: n, level: 'A2', title: 'Comparatives and superlatives', summary, body, examples, drills, ...(mistakes ? { mistakes } : {}) }],
    dialogues: [],
  };
}

const ca = mk('ca-comparison', 16, 'Més gran que, el millor', ['Compare with més / menys … que and tan … com', 'Use millor, pitjor, major, menor', 'Form superlatives: el més gran, -íssim'],
  [A('millor', 'better; best'), A('pitjor', 'worse; worst'), A('tan … com', 'as … as'), A('-íssim', 'very; extremely (suffix)')],
  'més / menys + adjective + que (més gran que); tan … com (as … as); irregular millor, pitjor, major, menor; superlative el / la més … de; -íssim = very (boníssim).',
  ['**More / less**: **més / menys** + adjective + **que**: *Barcelona és més gran que Girona.*', '**As … as**: **tan … com**: *És tan alt com el seu germà.*', 'Irregular: *bo → millor* (better), *dolent → pitjor* (worse), *gran → major* (older, greater), *petit → menor*.', '**Superlative**: *el / la més … de*: *el restaurant més bo* or *el millor restaurant de la ciutat*; **-íssim** = very: *boníssim, cansadíssim*.'],
  [['Barcelona és més gran que Girona.', 'Barcelona is bigger than Girona.'], ['Aquest és el millor restaurant de la ciutat.', 'This is the best restaurant in the city.'], ['El sopar era boníssim.', 'The dinner was delicious.']],
  [{ p: 'bigger than Girona: més gran ___ Girona', a: ['que'] }, { p: 'better: ___', a: ['millor'] }, { p: 'as tall as: ___ alt com', a: ['tan'] }],
  [{ wrong: 'més bo que (in careful style)', right: 'millor que', why: 'bo has the irregular comparative millor.' }]);

const cs = mk('cs-comparison', 16, 'Větší než, největší', ['Form comparatives in -ší / -ejší / -ější', 'Use než (than) and tak … jako (as … as)', 'Form superlatives with nej-'],
  [A('větší', 'bigger'), A('lepší', 'better'), A('horší', 'worse'), A('největší', 'the biggest'), A('než', 'than')],
  '-ší / -ejší / -ější (levnější, zajímavější); irregular větší, menší, lepší, horší; než = than (or než + nominative); tak … jako = as … as; superlative nej- (největší, nejlepší).',
  ['**Comparative**: **-ejší / -ější** for most adjectives: *levný → levnější, zajímavý → zajímavější*; **-ší** for some short ones: *mladý → mladší, starý → starší*.', 'Irregular: *velký → větší, malý → menší, dobrý → lepší, špatný → horší*.', '**Than**: **než**: *Praha je větší než Brno.* **As … as**: *tak … jako*.', '**Superlative**: **nej-** + comparative: *největší, nejlepší, nejlevnější*.'],
  [['Praha je větší než Brno.', 'Prague is bigger than Brno.'], ['To je nejlepší restaurace ve městě.', 'That’s the best restaurant in town.']],
  [{ p: 'better: ___', a: ['lepší', 'lepsi'] }, { p: 'than: větší ___ Brno', a: ['než', 'nez'] }, { p: 'the biggest: ___', a: ['největší', 'nejvetsi'] }],
  [{ wrong: 'víc dobrý', right: 'lepší', why: 'dobrý has the irregular comparative lepší.' }]);

const sk = mk('sk-comparison', 16, 'Väčší ako, najväčší', ['Form comparatives in -ší / -ejší', 'Use ako / než (than)', 'Form superlatives with naj-'],
  [A('väčší', 'bigger'), A('lepší', 'better'), A('horší', 'worse'), A('najväčší', 'the biggest')],
  '-ší / -ejší (lacnejší, zaujímavejší); irregular väčší, menší, lepší, horší; than = ako / než; superlative naj- (najväčší, najlepší).',
  ['**Comparative**: **-ejší** for most adjectives: *lacný → lacnejší, zaujímavý → zaujímavejší*; **-ší** for some short ones: *mladý → mladší, starý → starší*.', 'Irregular: *veľký → väčší, malý → menší, dobrý → lepší, zlý → horší*.', '**Than**: **ako** or **než**: *Bratislava je väčšia ako Košice.*', '**Superlative**: **naj-** + comparative: *najväčší, najlepší*.'],
  [['Bratislava je väčšia ako Košice.', 'Bratislava is bigger than Košice.'], ['To je najlepšia reštaurácia v meste.', 'That’s the best restaurant in town.']],
  [{ p: 'better: ___', a: ['lepší', 'lepsi'] }, { p: 'than: väčší ___ Košice', a: ['ako', 'než'] }, { p: 'the biggest: ___', a: ['najväčší', 'najvacsi'] }]);

const hr = mk('hr-comparison', 16, 'Veći od, najveći', ['Form comparatives in -iji / -ji / -ši', 'Use od + genitive or nego (than)', 'Form superlatives with naj-'],
  [A('veći', 'bigger'), A('bolji', 'better'), A('gori', 'worse'), A('najbolji', 'the best'), A('nego', 'than')],
  '-iji / -ji / -ši (jeftiniji, ljepši); irregular veći, manji, bolji, gori; than = od + genitive (veći od Splita) or nego; superlative naj- (najveći, najbolji).',
  ['**Comparative**: **-iji** for many adjectives: *jeftin → jeftiniji, star → stariji*; others **-ji / -ši** with sound changes: *lijep → ljepši, mlad → mlađi*.', 'Irregular: *velik → veći, malen → manji, dobar → bolji, loš / zao → gori*.', '**Than**: **od** + genitive: *Zagreb je veći od Splita*, or **nego**: *veći nego Split*.', '**Superlative**: **naj-** + comparative: *najveći, najbolji*.'],
  [['Zagreb je veći od Splita.', 'Zagreb is bigger than Split.'], ['To je najbolji restoran u gradu.', 'That’s the best restaurant in town.']],
  [{ p: 'better: ___', a: ['bolji'] }, { p: 'bigger than Split: veći ___ Splita', a: ['od'] }, { p: 'the best: ___', a: ['najbolji'] }]);

const sr = mk('sr-comparison', 16, 'Veći od, najveći', ['Form comparatives in -iji / -ji / -ši', 'Use od + genitive or nego (than)', 'Form superlatives with naj-'],
  [A('veći', 'bigger'), A('bolji', 'better'), A('gori', 'worse'), A('najbolji', 'the best'), A('nego', 'than')],
  '-iji / -ji / -ši (jeftiniji, lepši); irregular veći, manji, bolji, gori; than = od + genitive (veći od Novog Sada) or nego; superlative naj- (najveći, najbolji).',
  ['**Comparative**: **-iji** for many adjectives: *jeftin → jeftiniji, star → stariji*; others **-ji / -ši** with sound changes: *lep → lepši, mlad → mlađi*.', 'Irregular: *velik → veći, mali → manji, dobar → bolji, loš / zao → gori*.', '**Than**: **od** + genitive: *Beograd je veći od Novog Sada*, or **nego**.', '**Superlative**: **naj-** + comparative: *najveći, najbolji*.'],
  [['Beograd je veći od Novog Sada.', 'Belgrade is bigger than Novi Sad.'], ['To je najbolji restoran u gradu.', 'That’s the best restaurant in town.']],
  [{ p: 'better: ___', a: ['bolji'] }, { p: 'bigger than Novi Sad: veći ___ Novog Sada', a: ['od'] }, { p: 'the best: ___', a: ['najbolji'] }]);

const bg = mk('bg-comparison', 16, 'По-голям от, най-голям', ['Form comparatives with по-', 'Form superlatives with най-', 'Use от / отколкото (than)'],
  [A('по-голям', 'bigger', { tr: 'po-golyam' }), A('по-добър', 'better', { tr: 'po-dobar' }), A('най-добър', 'the best', { tr: 'nay-dobar' }), A('отколкото', 'than (before a clause or adverb)', { tr: 'otkolkoto' })],
  'по- + adjective = comparative (по-голям, по-добър); най- = superlative (най-голям, най-добрият); than = от (+ noun) or отколкото; adverbs too: по-бързо, най-добре.',
  ['**Comparative**: **по-** + the adjective, written with a hyphen: *голям → по-голям*, *добър → по-добър*. There are no irregular forms.', '**Superlative**: **най-** + the adjective: *най-голям, най-добрият ресторант*.', '**Than**: **от** before a noun or pronoun: *по-голям от Пловдив*; **отколкото** before a clause or adverb: *по-добре, отколкото очаквах*.', 'Adverbs work the same way: *по-бързо, най-добре*.'],
  [['София е по-голяма от Пловдив.', 'Sofiya e po-golyama ot Plovdiv. — Sofia is bigger than Plovdiv.'], ['Това е най-добрият ресторант в града.', 'Tova e nay-dobriyat restorant v grada. — This is the best restaurant in town.']],
  [{ p: 'bigger: ___голям', a: ['по-', 'po-'] }, { p: 'the biggest: ___голям', a: ['най-', 'nay-'] }, { p: 'than Plovdiv: ___ Пловдив', a: ['от', 'ot'] }]);

const nb = mk('nb-comparison', 16, 'Større enn, størst', ['Form comparatives in -ere and superlatives in -est', 'Use enn (than) and så … som (as … as)', 'Use irregular større, bedre, eldre and mer / mest'],
  [A('større', 'bigger'), A('størst', 'biggest'), A('bedre', 'better'), A('best', 'best'), A('enn', 'than')],
  '-ere / -est (billigere, billigst); irregular stor → større → størst, god → bedre → best, gammel → eldre → eldst, liten → mindre → minst; long adjectives use mer / mest; than = enn; as … as = så … som.',
  ['**Comparative / superlative**: **-ere / -est**: *billig → billigere → billigst*.', 'Irregular: *stor → større → størst, god → bedre → best, gammel → eldre → eldst, liten → mindre → minst, ung → yngre → yngst*.', 'Long adjectives and participles use **mer / mest**: *mer interessant, mest interessant*.', '**Than**: **enn**: *Oslo er større enn Bergen.* **As … as**: *så … som*. Before a definite noun: *den beste restauranten*.'],
  [['Oslo er større enn Bergen.', 'Oslo is bigger than Bergen.'], ['Det er den beste restauranten i byen.', 'That’s the best restaurant in town.']],
  [{ p: 'bigger: ___', a: ['større', 'storre'] }, { p: 'better: ___', a: ['bedre'] }, { p: 'than: større ___ Bergen', a: ['enn'] }],
  [{ wrong: 'godere', right: 'bedre', why: 'god has the irregular comparative bedre.' }]);

const et = mk('et-comparison', 16, 'Suurem kui, kõige suurem', ['Form comparatives in -m', 'Use kui (than) or the elative (minust pikem)', 'Form superlatives with kõige'],
  [A('suurem', 'bigger'), A('parem', 'better'), A('halvem', 'worse'), A('kõige', 'most (+ comparative)')],
  'Comparative -m (suur → suurem, ilus → ilusam); irregular hea → parem, halb → halvem; than = kui, or the elative (minust pikem); superlative kõige + comparative (kõige suurem) or -im (suurim).',
  ['**Comparative**: **-m**: *suur → suurem, ilus → ilusam, odav → odavam*.', 'Irregular: *hea → parem* (better), *halb → halvem* (worse).', '**Than**: **kui** + nominative (*suurem kui Tartu*) or the **elative** (*Tartust suurem, minust pikem*).', '**Superlative**: **kõige** + comparative: *kõige suurem, kõige parem*; written style also *-im*: *suurim, parim*.'],
  [['Tallinn on suurem kui Tartu.', 'Tallinn is bigger than Tartu.'], ['See on linna kõige parem restoran.', 'This is the best restaurant in town.']],
  [{ p: 'better: ___', a: ['parem'] }, { p: 'than: suurem ___ Tartu', a: ['kui'] }, { p: 'the best: ___ parem', a: ['kõige', 'koige'] }]);

const lt = mk('lt-comparison', 16, 'Didesnis už, didžiausias', ['Form comparatives in -esnis / -esnė', 'Use už + accusative or negu (than)', 'Form superlatives in -iausias / -iausia'],
  [A('didesnis', 'bigger', { forms: ['didesnė'] }), A('geresnis', 'better', { forms: ['geresnė'] }), A('didžiausias', 'the biggest', { forms: ['didžiausia'] }), A('geriausias', 'the best', { forms: ['geriausia'] }), A('negu', 'than')],
  'Comparative -esnis / -esnė (didesnis, gražesnė); superlative -iausias / -iausia (didžiausias, geriausias); than = už + accusative (didesnis už Kauną) or negu / nei + nominative.',
  ['**Comparative**: **-esnis** (m) / **-esnė** (f): *didelis → didesnis, gražus → gražesnis, geras → geresnis*.', '**Superlative**: **-iausias / -iausia**: *didžiausias, gražiausias, geriausias*.', '**Than**: **už** + accusative: *didesnis už Kauną*, or **negu / nei** + nominative: *didesnis negu Kaunas*.'],
  [['Vilnius didesnis už Kauną.', 'Vilnius is bigger than Kaunas.'], ['Tai geriausias restoranas mieste.', 'This is the best restaurant in town.']],
  [{ p: 'better (m): ___', a: ['geresnis'] }, { p: 'bigger than Kaunas: didesnis ___ Kauną', a: ['už', 'uz'] }, { p: 'the best (m): ___', a: ['geriausias'] }]);

const mk_ = mk('mk-comparison', 15, 'Поголем од, најголем', ['Form comparatives with по-', 'Form superlatives with нај-', 'Use од / отколку (than)'],
  [A('поголем', 'bigger', { tr: 'pogolem' }), A('подобар', 'better', { tr: 'podobar' }), A('најдобар', 'the best', { tr: 'najdobar' }), A('отколку', 'than (before a clause)', { tr: 'otkolku' })],
  'по- + adjective = comparative (поголем, подобар), written as one word; нај- = superlative (најголем, најдобриот); than = од (+ noun) or отколку.',
  ['**Comparative**: **по-** joined to the adjective: *голем → поголем, добар → подобар*.', '**Superlative**: **нај-**: *најголем, најдобриот ресторан*.', '**Than**: **од** before a noun or pronoun: *поголемо од Битола*; **отколку** before a clause or adverb.', 'Adverbs: *побрзо, најдобро*.'],
  [['Скопје е поголемо од Битола.', 'Skopje e pogolemo od Bitola. — Skopje is bigger than Bitola.'], ['Ова е најдобриот ресторан во градот.', 'Ova e najdobriot restoran vo gradot. — This is the best restaurant in town.']],
  [{ p: 'better: ___добар', a: ['по', 'po'] }, { p: 'the best: ___добар', a: ['нај', 'naj'] }, { p: 'bigger than Bitola: поголемо ___ Битола', a: ['од', 'od'] }]);

const be = mk('be-comparison', 15, 'Большы за, найлепшы', ['Form comparatives in -ейшы / -шы', 'Use чым or за + accusative (than)', 'Form superlatives with най-'],
  [A('большы', 'bigger', { tr: 'bolšy' }), A('лепшы', 'better', { tr: 'liepšy' }), A('найлепшы', 'the best', { tr: 'najliepšy' }), A('чым', 'than', { tr: 'čym' })],
  'Comparative -ейшы / -шы (цікавейшы); irregular большы, меншы, лепшы, горшы; than = чым or за + accusative; superlative най- (найлепшы) or самы + adjective.',
  ['**Comparative**: **-ейшы** for many adjectives: *цікавы → цікавейшы*; irregular *вялікі → большы, малы → меншы, добры → лепшы, дрэнны → горшы*.', 'Also **больш / менш** + adjective: *больш цікавы*.', '**Than**: **чым** + nominative (*большы, чым Гомель*) or **за** + accusative (*большы за Гомель*).', '**Superlative**: **най-** + comparative: *найлепшы, найбольшы*; or *самы* + adjective: *самы вялікі*.'],
  [['Мінск большы, чым Гомель.', 'Minsk bolšy, čym Homieĺ. — Minsk is bigger than Homiel.'], ['Гэта найлепшы рэстаран у горадзе.', 'Heta najliepšy restaran u horadzie. — This is the best restaurant in town.']],
  [{ p: 'better: ___', a: ['лепшы', 'liepšy', 'lepshy'] }, { p: 'than: большы, ___ Гомель', a: ['чым', 'čym', 'chym'] }, { p: 'the best: ___', a: ['найлепшы', 'najliepšy', 'nailepshy'] }]);

export const EXT_COMPARE = { ca, cs, sk, hr, sr, bg, nb, et, lt, mk: mk_, be };
