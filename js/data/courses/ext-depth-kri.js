import { depthBlock } from './_depth.js';

// Krio B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text, in the common ɛ / ɔ spelling.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_KRI = depthBlock('kri', 21, {
  conn: { label: 'Ivin if, mek, pantap dat', can: ['Use ivin if / ivin tu so … stil', 'Use mek for purpose', 'Use so, bɔt, pantap dat'],
    words: [['ivin if', 'even if; even though', 'conj'], ['pantap dat', 'moreover; on top of that', 'phrase']],
    summary: 'Ivin if ren bin de kam, wi go waka (even though it was raining, we went for a walk); A de wek ali mek a nɔ let (I get up early so I won’t be late).',
    body: ['**Even though**: *ivin if / ivin tu so …, (stil) …*.', '**Purpose**: *mek* + clause: *A de wek ali mek a nɔ let*.', '**Linking**: *so* (so), *bɔt* (but), *pantap dat* (moreover).'],
    ex: [['Ivin if ren bin de kam, wi go waka.', 'Even though it was raining, we went for a walk.'], ['Ivin tu so ren bin de kam, dɛn stil ple di bɔl.', 'Even though it was raining, they still played the match.'], ['A de wek ali mek a nɔ let.', 'I get up early so that I won’t be late.']],
    drills: [['so that: ___ a nɔ let', ['mek']], ['moreover: pantap ___', ['dat']]] },
  arg: { can: ['Use na wan sayd … na di ɔda sayd', 'Use to mi and so'],
    words: [['na wan sayd', 'on the one hand', 'phrase'], ['na di ɔda sayd', 'on the other hand', 'phrase'], ['to mi', 'in my view', 'phrase']],
    summary: 'Fɔs; na wan sayd … na di ɔda sayd; to mi; so; fɔ mek a tɔk shɔt.',
    body: ['**Ordering**: *fɔs, sɛkɔn, pantap dat, las*.', '**Balancing**: *na wan sayd …, na di ɔda sayd …*.', '**Positioning**: *to mi* (in my view), *lɛk*, *so*, *fɔ mek a tɔk shɔt* (to put it briefly).'],
    ex: [['Na wan sayd, di big siti gɛt wok; na di ɔda sayd, layf na de pre.', 'On the one hand the big city has work; on the other, life there is expensive.'], ['To mi, ɛdyukeshɔn na di men tin.', 'In my view, education is the main thing.']],
    drills: [['in my view: to ___', ['mi']], ['on the one hand: na wan ___', ['sayd']]] },
  hedge: { label: 'Sɔntɛm, i lɛk se, dɛn se', can: ['Use sɔntɛm (maybe)', 'Use i lɛk se and dɛn se'],
    words: [['sɔntɛm', 'maybe; perhaps', 'adv'], ['i lɛk se', 'it seems that', 'phrase'], ['dɛn se', 'they say', 'phrase']],
    summary: 'Sɔntɛm (maybe); I lɛk se … (it seems that …); Dɛn se … (they say …).',
    body: ['**Probability**: *fɔ shɔ* (for sure), *sɔntɛm* (maybe).', '**Seeming**: *i lɛk se …*.', '**Hearsay**: *dɛn se …*, *a yɛri se …* (I heard that).'],
    ex: [['I lɛk se dɛn go pul di mitin pan ɔda de.', 'It seems they will move the meeting to another day.'], ['Dɛn se dis chɔch dɔn ol wan tawzin ia.', 'They say this church is a thousand years old.']],
    drills: [['maybe: ___', ['sɔntɛm', 'sontem']], ['they say: dɛn ___', ['se']]] },
  dis: { label: 'Na tru … bɔt', can: ['Concede with na tru se … bɔt', 'Disagree with a nɔ gri ɔltogɛda'],
    words: [['gri', 'to agree', 'v']],
    summary: 'Na tru se i dia, bɔt i wɔt am (it’s true it’s expensive, but it’s worth it); A nɔ gri wit yu ɔltogɛda (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Na tru se …, bɔt …*.', '**Disagree politely**: *A nɔ gri wit yu ɔltogɛda*, *A si am ɔda we*.', '**Steer the discussion**: *Lɛ wi go bak to di men tin*.'],
    ex: [['Na tru se i dia, bɔt i wɔt am.', 'It’s true it’s expensive, but it’s worth it.'], ['A nɔ gri wit yu ɔltogɛda.', 'I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['gri']], ['but: ___', ['bɔt', 'bot']]] },
  text: { title: 'Skul na intanɛt: wetin a tink', paras: [
    ['Na wan sayd, skul na intanɛt gi pikin dɛn na provins chans fɔ lan; na di ɔda sayd, nɔto ɔl os gɛt gud intanɛt.', 'On the one hand, school over the internet gave children in the provinces a chance to learn; on the other, not every house has good internet.'],
    ['Ivin tu so yu kin lan bɔku tin frɔm vidio, natin nɔ kin tek ticha in ples.', 'Even though you can learn many things from videos, nothing can take a teacher’s place.'],
    ['So, to mi, di bɛst na fɔ join di tu.', 'So, in my view, the best thing is to combine the two.']] },
});
