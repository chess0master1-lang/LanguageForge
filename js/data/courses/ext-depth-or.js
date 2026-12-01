import { depthBlock } from './_depth.js';

// Odia B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples authored
// for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_OR = depthBlock('or', 21, {
  conn: { label: 'ଯଦିଓ … ତଥାପି, ସତ୍ତ୍ୱେ, ପାଇଁ', can: ['Use yadio … tathāpi and sattve', 'Use -bā pāiṃ for purpose', 'Use teṇu, kintu, ehā byatīta'],
    words: [ ['ତଥାପି', 'still; nevertheless', 'adv', 'tathāpi'], ['ଏହା ବ୍ୟତୀତ', 'besides this', 'phrase', 'ehā byatīta']],
    summary: 'ଯଦିଓ ବର୍ଷା ହେଉଥିଲା, ତଥାପି ଆମେ ବୁଲିବାକୁ ଗଲୁ (although it was raining, we still went for a walk); ବର୍ଷା ସତ୍ତ୍ୱେ ଖେଳ ହେଲା (despite the rain the match took place).',
    body: ['**Although**: *ଯଦିଓ …, ତଥାପି …*; **despite**: noun + *ସତ୍ତ୍ୱେ*.', '**Purpose**: verbal noun + *ପାଇଁ*: *ଡେରି ନ ହେବା ପାଇଁ* (so as not to be late).', '**Linking**: *ତେଣୁ* (therefore), *କିନ୍ତୁ* (but), *ଏହା ବ୍ୟତୀତ* (besides).'],
    ex: [['ଯଦିଓ ବର୍ଷା ହେଉଥିଲା, ତଥାପି ଆମେ ବୁଲିବାକୁ ଗଲୁ।', 'yadio barṣā heuthilā, tathāpi āme bulibāku galu. — Although it was raining, we still went for a walk.'], ['ବର୍ଷା ସତ୍ତ୍ୱେ ଖେଳ ହେଲା।', 'barṣā sattve kheḷa helā. — Despite the rain, the match took place.'], ['ଡେରି ନ ହେବା ପାଇଁ ମୁଁ ସକାଳୁ ଉଠେ।', 'ḍeri na hebā pāiṃ muṃ sakāḷu uṭhe. — I get up early so as not to be late.']],
    drills: [['although: ___', ['ଯଦିଓ', 'yadio']], ['therefore: ___', ['ତେଣୁ', 'teṇu', 'tenu']]] },
  arg: { can: ['Use goṭie paṭe … anya paṭe', 'Use mo matare, saṃkṣepare'],
    words: [['ଗୋଟିଏ ପଟେ', 'on the one hand', 'phrase', 'goṭie paṭe'], ['ଅନ୍ୟ ପଟେ', 'on the other hand', 'phrase', 'anya paṭe'], ['ମୋ ମତରେ', 'in my opinion', 'phrase', 'mo matare'], ['ସଂକ୍ଷେପରେ', 'in short', 'adv', 'saṃkṣepare']],
    summary: 'ପ୍ରଥମତଃ, ଦ୍ୱିତୀୟତଃ; ଗୋଟିଏ ପଟେ … ଅନ୍ୟ ପଟେ; ମୋ ମତରେ; ତେଣୁ; ସଂକ୍ଷେପରେ.',
    body: ['**Ordering**: *ପ୍ରଥମତଃ, ଦ୍ୱିତୀୟତଃ, ଏହା ବ୍ୟତୀତ, ଶେଷରେ* (finally).', '**Balancing**: *ଗୋଟିଏ ପଟେ …, ଅନ୍ୟ ପଟେ …*.', '**Positioning**: *ମୋ ମତରେ* (in my opinion), *ଉଦାହରଣ ସ୍ୱରୂପ*, *ତେଣୁ* (therefore), *ସଂକ୍ଷେପରେ* (in short).'],
    ex: [['ଗୋଟିଏ ପଟେ ବଡ଼ ସହରରେ କାମ ଅଛି, ଅନ୍ୟ ପଟେ ସେଠାରେ ରହିବା ମହଙ୍ଗା।', 'goṭie paṭe baṛa saharare kāma achi, anya paṭe seṭhāre rahibā mahaṅgā. — On the one hand the big city has work; on the other, living there is expensive.'], ['ମୋ ମତରେ ଶିକ୍ଷା ସବୁଠାରୁ ଗୁରୁତ୍ୱପୂର୍ଣ୍ଣ।', 'mo matare śikṣā sabuṭhāru gurutvapūrṇa. — In my opinion, education matters most.']],
    drills: [['in my opinion: ମୋ ___', ['ମତରେ', 'matare']], ['in short: ___', ['ସଂକ୍ଷେପରେ', 'saṃkṣepare', 'sankshepare']]] },
  hedge: { label: 'ବୋଧହୁଏ, ଲାଗୁଛି, କୁହାଯାଏ', can: ['Use bodhahue (probably, perhaps)', 'Use lāguchi and kuhājāe'],
    words: [['ବୋଧହୁଏ', 'probably; perhaps', 'adv', 'bodhahue'], ['ଲାଗୁଛି', 'it seems', 'v', 'lāguchi'], ['କୁହାଯାଏ', 'it is said', 'v', 'kuhājāe']],
    summary: 'ବୋଧହୁଏ (probably); ଲାଗୁଛି … (it seems …); କୁହାଯାଏ … (it is said …).',
    body: ['**Probability**: *ନିଶ୍ଚୟ* (surely), *ବୋଧହୁଏ* (probably, perhaps).', '**Seeming**: *ଲାଗୁଛି …*.', '**Hearsay**: *କୁହାଯାଏ …* (it is said), *ଲୋକେ କୁହନ୍ତି* (people say).'],
    ex: [['ଲାଗୁଛି ସଭା ସ୍ଥଗିତ ହେବ।', 'lāguchi sabhā sthagita heba. — It seems the meeting will be postponed.'], ['କୁହାଯାଏ ଏହି ମନ୍ଦିର ହଜାର ବର୍ଷ ପୁରୁଣା।', 'kuhājāe ehi mandira hajāra barṣa puruṇā. — It is said this temple is a thousand years old.']],
    drills: [['probably: ___', ['ବୋଧହୁଏ', 'bodhahue']], ['it is said: ___', ['କୁହାଯାଏ', 'kuhājāe', 'kuhajae']]] },
  dis: { label: 'ଏହା ସତ … କିନ୍ତୁ', can: ['Concede with ehā sata ye … kintu', 'Disagree with sampūrṇa sahamata nuheṃ'],
    words: [['ସହମତ', 'in agreement', 'adj', 'sahamata']],
    summary: 'ଏହା ସତ ଯେ ଦାମ ବେଶି, କିନ୍ତୁ ଲାଭ ହେବ (it’s true the price is high, but it will pay off); ମୁଁ ଆପଣଙ୍କ ସହ ସମ୍ପୂର୍ଣ୍ଣ ସହମତ ନୁହେଁ (I don’t fully agree with you).',
    body: ['**Concede, then counter**: *ଏହା ସତ ଯେ …, କିନ୍ତୁ …*.', '**Disagree politely**: *ମୁଁ ସମ୍ପୂର୍ଣ୍ଣ ସହମତ ନୁହେଁ*, *ମୁଁ ଏହାକୁ ଟିକେ ଅଲଗା ଭାବେ ଦେଖେ*.', '**Steer the discussion**: *ମୂଳ କଥାକୁ ଫେରିବା* (let’s return to the main point).'],
    ex: [['ଏହା ସତ ଯେ ଦାମ ବେଶି, କିନ୍ତୁ ଲାଭ ହେବ।', 'ehā sata ye dāma beśi, kintu lābha heba. — It’s true the price is high, but it will pay off.'], ['ମୁଁ ଆପଣଙ୍କ ସହ ସମ୍ପୂର୍ଣ୍ଣ ସହମତ ନୁହେଁ।', 'muṃ āpaṇaṅka saha sampūrṇa sahamata nuheṃ. — I don’t fully agree with you.']],
    drills: [['in agreement: ___', ['ସହମତ', 'sahamata']], ['but: ___', ['କିନ୍ତୁ', 'kintu']]] },
  text: { title: 'ଅନଲାଇନ ଶିକ୍ଷା: ଏକ ମତ', paras: [
    ['ଗୋଟିଏ ପଟେ ଅନଲାଇନ ଶିକ୍ଷା ଗାଁର ଛାତ୍ରଛାତ୍ରୀଙ୍କୁ ପଢ଼ିବାର ସୁଯୋଗ ଦେଲା, ଅନ୍ୟ ପଟେ ସବୁ ଘରେ ଭଲ ଇଣ୍ଟରନେଟ ନାହିଁ।', 'goṭie paṭe analāina śikṣā gā̃ra chātrachātrīṅku paṛhibāra suyoga delā, anya paṭe sabu ghare bhala iṇṭaraneṭa nāhĩ. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['ଯଦିଓ ଭିଡିଓରୁ ଅନେକ କିଛି ଶିଖିହୁଏ, ତଥାପି ଶିକ୍ଷକଙ୍କ ସ୍ଥାନ କେହି ନେଇପାରିବେ ନାହିଁ।', 'yadio bhiḍioru aneka kichi śikhihue, tathāpi śikṣakaṅka sthāna kehi neipāribe nāhĩ. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['ତେଣୁ ମୋ ମତରେ ଦୁଇଟିକୁ ମିଶାଇ ଚାଲିବା ସବୁଠାରୁ ଭଲ।', 'teṇu mo matare duiṭiku miśāi cālibā sabuṭhāru bhala. — Therefore, in my opinion, combining both is best.']] },
});
