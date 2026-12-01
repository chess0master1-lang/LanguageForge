import { depthBlock } from './_depth.js';

// Lithuanian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_LT = depthBlock('lt', 25, {
  conn: { label: 'Nors, nepaisant, kad', can: ['Use nors and nepaisant + genitive', 'Use kad + conditional for purpose', 'Use todėl, kita vertus, be to'],
    words: [ ['be to', 'besides; moreover', 'phrase']],
    summary: 'Nors lijo, ėjome pasivaikščioti (although it rained, we went for a walk); Nepaisant lietaus, rungtynės įvyko (despite the rain the match took place).',
    body: ['**Although**: *nors* + clause; **despite**: *nepaisant* + genitive (*nepaisant lietaus*).', '**Purpose**: *kad* + conditional: *Keliuosi anksti, kad nepavėluočiau*.', '**Linking**: *todėl* (that is why), *kita vertus* (on the other hand), *be to* (moreover).'],
    ex: [['Nors lijo, ėjome pasivaikščioti.', 'Although it was raining, we went for a walk.'], ['Nepaisant lietaus, rungtynės įvyko.', 'Despite the rain, the match took place.'], ['Keliuosi anksti, kad nepavėluočiau.', 'I get up early so as not to be late.']],
    drills: [['although: ___', ['nors']], ['despite the rain: nepaisant ___', ['lietaus']]],
    mistake: ['Nepaisant lietus, rungtynės įvyko.', 'Nepaisant lietaus, rungtynės įvyko.', 'Nepaisant takes the genitive: lietaus.'] },
  arg: { can: ['Use viena vertus … kita vertus', 'Use mano nuomone, taigi, trumpai tariant'],
    words: [ ['kita vertus', 'on the other hand', 'phrase'], ['mano nuomone', 'in my opinion', 'phrase'], ['taigi', 'so; therefore', 'conj'], ['trumpai tariant', 'in short', 'phrase']],
    summary: 'Pirma, antra; viena vertus … kita vertus; mano nuomone; taigi; trumpai tariant.',
    body: ['**Ordering**: *pirma, antra, be to, galiausiai* (finally).', '**Balancing**: *viena vertus …, kita vertus …*.', '**Positioning**: *mano nuomone* (in my opinion), *pavyzdžiui*, *taigi* (so), *trumpai tariant* (in short).'],
    ex: [['Viena vertus, didelis miestas siūlo darbą, kita vertus, gyvenimas ten brangus.', 'On the one hand a big city offers work; on the other, life there is expensive.'], ['Mano nuomone, išsilavinimas yra svarbiausias.', 'In my opinion, education matters most.']],
    drills: [['on the other hand: ___ vertus', ['kita']], ['so, therefore: ___', ['taigi']]] },
  hedge: { label: 'Tikriausiai, atrodo, manoma', can: ['Use tikriausiai, galbūt', 'Use atrodo, kad; manoma, kad and neva'],
    words: [['tikriausiai', 'probably', 'adv'], ['galbūt', 'perhaps', 'adv'], ['manoma', 'it is believed', 'v'], ['neva', 'supposedly; allegedly', 'part']],
    summary: 'Tikriausiai (probably), galbūt (perhaps); Atrodo, kad … (it seems that …); Manoma, kad … (it is believed that …); neva (supposedly).',
    body: ['**Probability**: *tikrai* (surely), *tikriausiai* (probably), *galbūt* (perhaps), *vargu ar* (hardly).', '**Seeming**: *atrodo, kad …*.', '**Distance and hearsay**: *manoma, kad …* (it is believed that), *neva* (supposedly). Lithuanian can also report hearsay with participles, as in unit 11.'],
    ex: [['Atrodo, kad susitikimas bus atidėtas.', 'It seems the meeting will be postponed.'], ['Manoma, kad šiai bažnyčiai tūkstantis metų.', 'This church is believed to be a thousand years old.']],
    drills: [['probably: ___', ['tikriausiai']], ['it seems that: ___, kad', ['atrodo']]] },
  dis: { label: 'Tiesa … bet', can: ['Concede with tiesa … bet', 'Disagree with aš ne visai sutinku'],
    words: [['tiesa', 'true; admittedly', 'adv'], ['sutikti', 'to agree', 'v'], ['prieštaravimas', 'objection', 'n']],
    summary: 'Tiesa, tai brangu, bet atsipirks (admittedly it’s expensive, but it will pay off); Aš ne visai sutinku su jumis (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Tiesa, …, bet …*, *Jūs teisus, tačiau …*.', '**Disagree politely**: *Aš ne visai sutinku*, *Aš į tai žiūriu kiek kitaip*.', '**Steer the discussion**: *Grįžkime prie temos* (let’s get back to the topic).'],
    ex: [['Tiesa, tai brangu, bet atsipirks.', 'Admittedly it’s expensive, but it will pay off.'], ['Aš ne visai sutinku su jumis.', 'I don’t entirely agree with you.']],
    drills: [['I agree: aš ___', ['sutinku']], ['admittedly: ___', ['tiesa']]] },
  text: { title: 'Nuotolinis mokymas: nuomonė', paras: [
    ['Viena vertus, nuotolinis mokymas suteikė kaimo mokiniams naujų galimybių, kita vertus, ne kiekvienuose namuose yra geras internetas.', 'On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Nors iš vaizdo įrašų galima daug išmokti, mokytojo niekas nepakeis.', 'Although you can learn a lot from videos, nothing will replace a teacher.'],
    ['Taigi, mano nuomone, geriausia derinti abu būdus.', 'So, in my opinion, it is best to combine both approaches.']] },
});
