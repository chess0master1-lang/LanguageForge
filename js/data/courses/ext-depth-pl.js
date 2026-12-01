import { V } from './_make.js';

// Polish B2 → C1 depth: connectors, verbal nouns, argument structure, hedging and polite disagreement, with a C1
// opinion text. Authored for LanguageForge (original examples); awaiting native-speaker review.
export const EXT_DEPTH_PL = {
  pl: {
    units: [
      { n: 28, level: 'B2', title: 'Chociaż, mimo, natomiast: connectors', goal: 'Link ideas: concession, result and contrast.', can: ['Use chociaż / mimo że and mimo + genitive', 'Use więc, dlatego and natomiast'] },
      { n: 29, level: 'B2', title: 'Czytanie, rozwój: verbal nouns', goal: 'Turn actions into nouns for formal writing.', can: ['Form -anie / -enie nouns', 'Recognise nouns like rozwój, wzrost'] },
      { n: 30, level: 'C1', title: 'Argument and essay structure', goal: 'Structure an argument in speech and writing.', can: ['Use z jednej strony … z drugiej strony', 'Use moim zdaniem, zatem, podsumowując'] },
      { n: 31, level: 'C1', title: 'Chyba, podobno, uważa się: hedging', goal: 'Express degrees of certainty and report hearsay.', can: ['Use chyba, prawdopodobnie, podobno', 'Use wydaje się, że and uważa się, że'] },
      { n: 32, level: 'C1', title: 'Owszem, ale…: disagreeing politely', goal: 'Concede a point, disagree and steer a discussion.', can: ['Concede with owszem … ale', 'Disagree with pozwolę sobie się nie zgodzić'] },
    ],
    vocab: [
      V('chociaż', 'although', 'conj', 'academic', 28), V('mimo', 'despite (+ genitive)', 'prep', 'academic', 28), V('natomiast', 'whereas; on the other hand', 'conj', 'academic', 28), V('dlatego', 'that is why; therefore', 'adv', 'academic', 28),
      V('czytanie', 'reading (the activity)', 'n', 'academic', 29), V('rozwój', 'development', 'n', 'academic', 29), V('wzrost', 'growth; rise', 'n', 'academic', 29), V('zwiększenie', 'increase (making bigger)', 'n', 'academic', 29),
      V('po pierwsze', 'firstly', 'phrase', 'academic', 30), V('z jednej strony', 'on the one hand', 'phrase', 'academic', 30), V('z drugiej strony', 'on the other hand', 'phrase', 'academic', 30), V('podsumowując', 'to sum up', 'adv', 'academic', 30),
      V('prawdopodobnie', 'probably', 'adv', 'academic', 31), V('podobno', 'reportedly; supposedly', 'adv', 'academic', 31), V('uważa się', 'it is believed', 'phrase', 'academic', 31),
      V('owszem', 'indeed; admittedly', 'part', 'academic', 32), V('zgadzać się', 'to agree', 'v', 'academic', 32), V('zastrzeżenie', 'reservation; objection', 'n', 'academic', 32),
    ],
    grammar: [
      { id: 'pl-depth-connectors', u: 28, level: 'B2', title: 'Concession, result and contrast', summary: 'Chociaż padało, poszliśmy na spacer (although it rained, we went for a walk); Mimo deszczu mecz się odbył (despite the rain the match took place).',
        body: ['**Although**: *chociaż / choć / mimo że* + clause; **despite**: *mimo* + genitive (*mimo deszczu*).', '**Result**: *więc* (so), *dlatego* (that is why), *zatem* (therefore, formal).', '**Contrast**: *natomiast* (whereas) compares two subjects: *Ja lubię kawę, natomiast mój brat woli herbatę*.'],
        examples: [['Chociaż padało, poszliśmy na spacer.', 'Although it was raining, we went for a walk.'], ['Mimo deszczu mecz się odbył.', 'Despite the rain, the match took place.'], ['Ja lubię kawę, natomiast mój brat woli herbatę.', 'I like coffee, whereas my brother prefers tea.']],
        drills: [{ p: 'although: ___', a: ['chociaż', 'choć', 'mimo że'] }, { p: 'despite the rain: mimo ___', a: ['deszczu'] }],
        mistakes: [{ wrong: 'Mimo deszcz mecz się odbył.', right: 'Mimo deszczu mecz się odbył.', why: 'Mimo takes the genitive: deszczu.' }] },
      { id: 'pl-depth-verbalnouns', u: 29, level: 'B2', title: 'Verbal nouns: -anie, -enie', summary: 'czytać → czytanie, palić → palenie, zwiększyć → zwiększenie; Palenie szkodzi zdrowiu (smoking harms health).',
        body: ['**Form** from the past-participle stem: *czytać → czytanie*, *pisać → pisanie*, *palić → palenie*, *zwiększyć → zwiększenie*. They are neuter and keep the verb’s aspect.', '**Other abstract nouns** come from the root: *rozwijać się → rozwój*, *rosnąć → wzrost*.', '**Formal Polish** packs actions into nouns: *Zwiększenie liczby autobusów poprawiło komunikację*.'],
        examples: [['Palenie szkodzi zdrowiu.', 'Smoking harms your health.'], ['Zwiększenie liczby autobusów poprawiło komunikację.', 'Increasing the number of buses improved transport.']],
        drills: [{ p: 'czytać → (noun) ___', a: ['czytanie'] }, { p: 'palić → (noun) ___', a: ['palenie'] }] },
      { id: 'pl-depth-argument', u: 30, level: 'C1', title: 'Structuring an argument', summary: 'Po pierwsze, po drugie; z jednej strony … z drugiej strony; moim zdaniem; zatem; podsumowując.',
        body: ['**Ordering**: *po pierwsze, po drugie, ponadto* (moreover), *wreszcie* (finally).', '**Balancing**: *z jednej strony …, z drugiej strony …*.', '**Positioning**: *moim zdaniem* (in my view), *na przykład*, *zatem* (therefore), *podsumowując* (to sum up).'],
        examples: [['Z jednej strony duże miasto daje pracę, z drugiej strony życie tam jest drogie.', 'On the one hand a big city gives work; on the other, life there is expensive.'], ['Moim zdaniem edukacja jest najważniejsza.', 'In my view, education matters most.']],
        drills: [{ p: 'firstly: po ___', a: ['pierwsze'] }, { p: 'to sum up: ___', a: ['podsumowując'] }] },
      { id: 'pl-depth-hedging', u: 31, level: 'C1', title: 'Hedging and hearsay', summary: 'Chyba będzie padać (it’ll probably rain); Podobno on jest bogaty (he is supposedly rich); Uważa się, że … (it is believed that …).',
        body: ['**Probability**: *na pewno* (surely), *prawdopodobnie* (probably), *chyba* (I suppose, probably), *może* (maybe), *raczej nie* (probably not).', '**Hearsay**: *podobno* (reportedly, so they say), *ponoć* (colloquial).', '**Formal distance**: *wydaje się, że …*, *uważa się, że …*, *według szacunków* (according to estimates).'],
        examples: [['Chyba będzie padać.', 'It’s probably going to rain.'], ['Podobno on jest bogaty.', 'He is supposedly rich.'], ['Uważa się, że ten kościół ma tysiąc lat.', 'This church is believed to be a thousand years old.']],
        drills: [{ p: 'reportedly: ___', a: ['podobno', 'ponoć'] }, { p: 'it is believed that: ___ się, że', a: ['uważa'] }] },
      { id: 'pl-depth-disagree', u: 32, level: 'C1', title: 'Conceding and disagreeing politely', summary: 'Owszem, to drogie, ale się opłaci (admittedly it’s expensive, but it will pay off); Pozwolę sobie się nie zgodzić (allow me to disagree).',
        body: ['**Concede, then counter**: *Owszem …, ale …*, *Ma pan / pani rację, jednak …*.', '**Disagree politely**: *Pozwolę sobie się nie zgodzić*, *Nie do końca się zgadzam* (I don’t entirely agree), *Widzę to trochę inaczej*.', '**Steer the discussion**: *Wróćmy do tematu* (let’s get back to the topic).'],
        examples: [['Owszem, to drogie, ale się opłaci.', 'Admittedly it’s expensive, but it will pay off.'], ['Nie do końca się z panem zgadzam.', 'I don’t entirely agree with you, sir.']],
        drills: [{ p: 'admittedly: ___', a: ['owszem'] }, { p: 'let’s get back to the topic: ___ do tematu', a: ['wróćmy'] }] },
    ],
    texts: [
      { title: 'Nauka zdalna: opinia', level: 'C1', kind: 'Opinion', source: 'Original (LanguageForge)', license: 'Original work',
        paras: [['Z jednej strony nauka zdalna dała uczniom na wsi dostęp do edukacji, z drugiej strony nie w każdym domu jest dobry internet.', 'On the one hand, remote learning gave pupils in the countryside access to education; on the other, not every home has good internet.'], ['Chociaż z filmów można się wiele nauczyć, nauczyciela nic nie zastąpi.', 'Although you can learn a lot from videos, nothing will replace a teacher.'], ['Moim zdaniem najlepiej zatem łączyć oba sposoby.', 'In my view, it is therefore best to combine both approaches.']],
        qs: [{ q: 'What does the writer think is best?', a: ['combine both', 'combining both approaches', 'both', 'a mix'] }] },
    ],
  },
};
