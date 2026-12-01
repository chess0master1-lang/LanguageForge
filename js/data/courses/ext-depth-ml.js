import { depthBlock } from './_depth.js';

// Malayalam B2 → C1 depth (connectors, argument, hedging with the hearsay suffix -atrē, disagreement) with a C1 opinion
// text. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_ML = depthBlock('ml', 21, {
  conn: { label: '-ഇട്ടും, -ആൻ, അതുകൊണ്ട്', can: ['Use -iṭṭuṁ for “despite, even though”', 'Use -ān (in order to) and -ātirikkān (so as not to)', 'Use atukoṇṭ, pakṣē, kūṭāte'],
    words: [['അതുകൊണ്ട്', 'therefore', 'conj', 'atukoṇṭ'], ['പക്ഷേ', 'but', 'conj', 'pakṣē'],],
    summary: 'മഴ പെയ്തിട്ടും ഞങ്ങൾ നടക്കാൻ പോയി (even though it rained, we went for a walk); വൈകാതിരിക്കാൻ ഞാൻ നേരത്തെ എഴുന്നേൽക്കും (I get up early so as not to be late).',
    body: ['**Even though / despite**: past stem + *-ഇട്ടും*: *പെയ്തിട്ടും*.', '**Purpose**: infinitive *-ആൻ* (*നടക്കാൻ*, to walk) and *-ആതിരിക്കാൻ* (so as not to).', '**Linking**: *അതുകൊണ്ട്* (therefore), *പക്ഷേ* (but), *കൂടാതെ* (moreover).'],
    ex: [['മഴ പെയ്തിട്ടും ഞങ്ങൾ നടക്കാൻ പോയി.', 'maḻa peytiṭṭuṁ ñaṅṅaḷ naṭakkān pōyi. — Even though it rained, we went for a walk.'], ['വൈകാതിരിക്കാൻ ഞാൻ നേരത്തെ എഴുന്നേൽക്കും.', 'vaikātirikkān ñān nēratte eḻunnēlkkuṁ. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['അതുകൊണ്ട്', 'atukoṇṭ', 'athukond']], ['but: ___', ['പക്ഷേ', 'pakṣē', 'pakshe']]] },
  arg: { can: ['Use oru vaśatt … maruvaśatt', 'Use enṟe abhiprāyattil, curukkattil'],
    words: [['ഒരു വശത്ത്', 'on the one hand', 'phrase', 'oru vaśatt'], ['മറുവശത്ത്', 'on the other hand', 'phrase', 'maruvaśatt'], ['എന്റെ അഭിപ്രായത്തിൽ', 'in my opinion', 'phrase', 'enṟe abhiprāyattil'], ['ചുരുക്കത്തിൽ', 'in short', 'adv', 'curukkattil']],
    summary: 'ഒന്നാമതായി, രണ്ടാമതായി; ഒരു വശത്ത് … മറുവശത്ത്; എന്റെ അഭിപ്രായത്തിൽ; അതുകൊണ്ട്; ചുരുക്കത്തിൽ.',
    body: ['**Ordering**: *ഒന്നാമതായി, രണ്ടാമതായി, കൂടാതെ, അവസാനമായി* (finally).', '**Balancing**: *ഒരു വശത്ത് …, മറുവശത്ത് …*.', '**Positioning**: *എന്റെ അഭിപ്രായത്തിൽ* (in my opinion), *ഉദാഹരണത്തിന്*, *അതുകൊണ്ട്* (therefore), *ചുരുക്കത്തിൽ* (in short).'],
    ex: [['ഒരു വശത്ത് വലിയ നഗരത്തിൽ ജോലിയുണ്ട്, മറുവശത്ത് അവിടെ ജീവിതം ചെലവേറിയതാണ്.', 'oru vaśatt valiya nagarattil jōliyuṇṭ, maruvaśatt aviṭe jīvitaṁ celavēṟiyatāṇ. — On the one hand the big city has work; on the other, life there is expensive.'], ['എന്റെ അഭിപ്രായത്തിൽ വിദ്യാഭ്യാസമാണ് ഏറ്റവും പ്രധാനം.', 'enṟe abhiprāyattil vidyābhyāsamāṇ ēṟṟavuṁ pradhānaṁ. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___', ['മറുവശത്ത്', 'maruvaśatt', 'maruvashath']], ['in short: ___', ['ചുരുക്കത്തിൽ', 'curukkattil', 'churukkathil']]] },
  hedge: { label: 'ഒരുപക്ഷേ, തോന്നുന്നു, -അത്രേ', can: ['Use orupakṣē and … tōnnunnu', 'Report hearsay with -atrē'],
    words: [['ഒരുപക്ഷേ', 'perhaps', 'adv', 'orupakṣē'], ['തോന്നുന്നു', 'it seems', 'v', 'tōnnunnu']],
    summary: 'ഒരുപക്ഷേ (perhaps); … എന്ന് തോന്നുന്നു (it seems that …); … -അത്രേ (reportedly).',
    body: ['**Probability**: *തീർച്ചയായും* (certainly), *ഒരുപക്ഷേ* (perhaps).', '**Seeming**: *… എന്ന് തോന്നുന്നു*.', '**Hearsay**: the suffix *-അത്രേ* (reportedly): *പഴക്കമുണ്ടത്രേ*; formal *എന്ന് പറയപ്പെടുന്നു*.'],
    ex: [['യോഗം മാറ്റിവയ്ക്കുമെന്ന് തോന്നുന്നു.', 'yōgaṁ māṟṟivaykkumenn tōnnunnu. — It seems the meeting will be postponed.'], ['ഈ ക്ഷേത്രത്തിന് ആയിരം വർഷം പഴക്കമുണ്ടത്രേ.', 'ī kṣētrattin āyiraṁ varṣaṁ paḻakkamuṇṭatrē. — This temple is reportedly a thousand years old.']],
    drills: [['perhaps: ___', ['ഒരുപക്ഷേ', 'orupakṣē', 'orupakshe']], ['it seems: ___', ['തോന്നുന്നു', 'tōnnunnu', 'thonnunnu']]] },
  dis: { label: 'ശരിയാണ് … പക്ഷേ', can: ['Concede with … śariyāṇ, pakṣē', 'Disagree with pūrṇṇamāyuṁ yōjikkunnilla'],
    words: [['യോജിക്കുക', 'to agree', 'v', 'yōjikkuka']],
    summary: 'വില കൂടുതലാണെന്നത് ശരിയാണ്, പക്ഷേ അത് മുതലാകും (it’s true it’s expensive, but it will pay off); ഞാൻ പൂർണ്ണമായും യോജിക്കുന്നില്ല (I don’t fully agree).',
    body: ['**Concede, then counter**: *… എന്നത് ശരിയാണ്, പക്ഷേ …*.', '**Disagree politely**: *ഞാൻ പൂർണ്ണമായും യോജിക്കുന്നില്ല*, *ഞാൻ ഇതിനെ അല്പം വ്യത്യസ്തമായി കാണുന്നു*.', '**Steer the discussion**: *പ്രധാന വിഷയത്തിലേക്ക് മടങ്ങാം* (let’s return to the main point).'],
    ex: [['വില കൂടുതലാണെന്നത് ശരിയാണ്, പക്ഷേ അത് മുതലാകും.', 'vila kūṭutalāṇennat śariyāṇ, pakṣē at mutalākuṁ. — It’s true it’s expensive, but it will pay off.'], ['ഞാൻ നിങ്ങളോട് പൂർണ്ണമായും യോജിക്കുന്നില്ല.', 'ñān niṅṅaḷōṭ pūrṇṇamāyuṁ yōjikkunnilla. — I don’t fully agree with you.']],
    drills: [['true, right: ___', ['ശരിയാണ്', 'śariyāṇ', 'shariyanu']], ['to agree: ___', ['യോജിക്കുക', 'yōjikkuka', 'yojikkuka']]] },
  text: { title: 'ഓൺലൈൻ പഠനം: ഒരു അഭിപ്രായം', paras: [
    ['ഒരു വശത്ത് ഓൺലൈൻ പഠനം ഗ്രാമങ്ങളിലെ വിദ്യാർത്ഥികൾക്ക് പഠിക്കാൻ അവസരം നൽകി, മറുവശത്ത് എല്ലാ വീട്ടിലും നല്ല ഇന്റർനെറ്റ് ഇല്ല.', 'oru vaśatt ōṇlain paṭhanaṁ grāmaṅṅaḷile vidyārthikaḷkk paṭhikkān avasaraṁ nalki, maruvaśatt ellā vīṭṭiluṁ nalla inṟarneṟṟ illa. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['വീഡിയോകളിൽ നിന്ന് ധാരാളം പഠിക്കാമെങ്കിലും, അധ്യാപകന്റെ സ്ഥാനം മറ്റൊന്നിനും എടുക്കാനാവില്ല.', 'vīḍiyōkaḷil ninn dhārāḷaṁ paṭhikkāmeṅkiluṁ, adhyāpakanṟe sthānaṁ maṟṟonninuṁ eṭukkānāvilla. — Although a lot can be learned from videos, nothing can take the teacher’s place.'],
    ['അതുകൊണ്ട് എന്റെ അഭിപ്രായത്തിൽ രണ്ടും ഒരുമിപ്പിക്കുന്നതാണ് നല്ലത്.', 'atukoṇṭ enṟe abhiprāyattil raṇṭuṁ orumippikkunnatāṇ nallat. — Therefore, in my opinion, combining both is best.']] },
});
