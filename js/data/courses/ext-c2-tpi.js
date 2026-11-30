// C2 for Tok Pisin (unit 11): aspect in depth (save, pinis, i stap and their combinations), feelings and figurative
// speech (bel idioms, tok piksa, tok bokis), reported talk with olsem, and formal notices. Authored for LanguageForge
// (original examples and texts); pending native-speaker review.
import { V } from './_make.js';

const tpi = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: aspect, feelings and reported talk', goal: 'Mark exactly how actions unfold, talk about feelings and hard topics with idiom and indirection, report what people say, and write formal notices.', can: ['Use save, pinis and i stap, alone and together: Taim yu kam, bai mi kaikai pinis', 'Talk about feelings with bel idioms (bel hevi, bel isi, bel hat) and recognise tok piksa and tok bokis', 'Report talk with Ol i tok olsem … and write a formal toksave'] },
  ],
  vocab: [
    V('save', 'usually (habitual, before a verb); to know', 'v', 'academic', 11), V('bel hevi', 'sad (lit. heavy belly)', 'phrase', 'idiom', 11),
    V('bel isi', 'at peace; content (lit. easy belly)', 'phrase', 'idiom', 11), V('bel hat', 'angry (lit. hot belly)', 'phrase', 'idiom', 11),
    V('het strong', 'stubborn (lit. strong head)', 'phrase', 'idiom', 11), V('maus wara', 'a chatterbox (lit. water mouth)', 'phrase', 'idiom', 11, { reg: 'informal' }),
    V('tok baksait', 'gossip behind someone’s back', 'phrase', 'idiom', 11), V('tok piksa', 'a parable; figurative speech', 'phrase', 'academic', 11),
    V('tok bokis', 'veiled speech, with the meaning hidden in an image', 'phrase', 'academic', 11), V('ol i tok olsem', 'they say that …', 'phrase', 'academic', 11),
    V('long tingting bilong mi', 'in my opinion', 'phrase', 'academic', 11), V('long wanpela sait', 'on the one hand', 'phrase', 'academic', 11),
    V('long narapela sait', 'on the other hand', 'phrase', 'academic', 11), V('toksave', 'a notice; to inform', 'n', 'academic', 11, { reg: 'formal' }),
  ],
  grammar: [
    { id: 'tpi-c2-aspect', u: 11, level: 'C2', title: 'Aspect in depth: save, pinis, i stap and their combinations', summary: 'Tok Pisin marks how an action unfolds with small words: save (habitual: Mi save go long maket = I usually go to the market), pinis (completed: Em i kaikai pinis = he has eaten), verb + i stap (ongoing state: Em i sindaun i stap = she is sitting there). They combine: Taim yu kam, bai mi kaikai pinis (when you come, I will have eaten).',
      body: ['**save** + verb = habit: *Mi save dring kopi long moning* (I usually drink coffee in the morning). Without another verb it means “know”: *Mi save* (I know).',
        '**pinis** after the verb (and its object) = completed: *Mi ritim buk pinis* (I have finished reading the book), *Em i go pinis* (she has gone).',
        '**i stap** after the verb = a state or ongoing action: *Em i slip i stap* (he is asleep), *Ol i wet i stap* (they are waiting).',
        '**Combinations**: *bai … pinis* = future perfect: *Taim yu kam, bai mi kaikai pinis* (when you come, I will have eaten); *bin … pinis* = already done before another past event: *Mi bin kaikai pinis* (I had already eaten).'],
      examples: [['Mi save dring kopi long moning.', 'I usually drink coffee in the morning.'], ['Taim yu kam, bai mi kaikai pinis.', 'When you come, I will have eaten.'], ['Ol i wet i stap long ples balus.', 'They are waiting at the airport.']],
      drills: [{ p: 'Habit, “I usually go”: Mi ___ go long maket', a: ['save'] }, { p: 'Completed, “she has gone”: Em i go ___', a: ['pinis'] }, { p: 'Future perfect: Taim yu kam, ___ mi kaikai pinis', a: ['bai'] }],
      mistakes: [{ wrong: 'Mi pinis kaikai.', right: 'Mi kaikai pinis.', why: 'pinis marking a completed action follows the verb (and its object).' }] },
    { id: 'tpi-c2-figurative', u: 11, level: 'C2', title: 'Feelings, figurative speech and reported talk', summary: 'Tok Pisin talks about feelings through the belly (bel): bel hevi (sad), bel isi (at peace), bel hat (angry). Figurative speech (tok piksa) and veiled speech (tok bokis) let speakers say hard things indirectly. Hearsay is reported with Ol i tok olsem … (they say that …).',
      body: ['**bel** idioms: *Mi bel hevi* (I am sad), *Bel bilong mi i isi nau* (I feel at peace now), *Em i bel hat long mi* (he is angry with me). Other body idioms: *het strong* (stubborn), *maus wara* (a chatterbox).',
        '**tok piksa** (a parable or figurative story) and **tok bokis** (veiled speech, where the real meaning is hidden in an image) are used to advise or criticise without giving offence; listeners are expected to work out the meaning themselves.',
        '**Reported talk**: *Ol i tok olsem gavman bai wokim nupela rot* (they say the government will build a new road). *Tok baksait* is gossip behind someone’s back.'],
      examples: [['Mi bel hevi long wanem pren bilong mi i go pinis.', 'I am sad because my friend has left.'], ['Em i het strong tumas, em i no save harim tok.', 'He is too stubborn; he never listens.'], ['Ol i tok olsem skul bai op gen long Mande.', 'They say the school will open again on Monday.']],
      drills: [{ p: 'Sad (lit. heavy belly): Mi bel ___', a: ['hevi'] }, { p: 'Angry: Em i bel ___ long mi', a: ['hat'] }, { p: '“They say that …”: Ol i tok ___ …', a: ['olsem'] }],
      mistakes: [{ wrong: 'Mi hevi bel.', right: 'Mi bel hevi.', why: 'In bel idioms the word bel comes first: bel hevi, bel isi, bel hat.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'Tisa bai lusim ples?', lines: [
      ['A', 'Yu harim pinis? Ol i tok olsem tisa bilong skul bai lusim ples.', 'Have you heard? They say the school teacher is going to leave the village.'],
      ['B', 'Husat i tok? Mi ting em i tok baksait tasol.', 'Who said so? I think it’s just gossip.'],
      ['A', 'Meri bilong em yet i tok. Em i bel hevi tru.', 'His own wife said so. She is really sad.'],
      ['B', 'Sapos em i go, husat bai skulim ol pikinini? Yumi mas toktok wantaim em.', 'If he goes, who will teach the children? We must talk with him.'],
      ['A', 'Tru. Tasol yumi no ken bel hat long em. Em i gat as bilong en.', 'True. But we mustn’t be angry with him. He has his reasons.'],
      ['B', 'Orait. Long apinun bai yumi go lukim em wantaim.', 'All right. This afternoon we’ll go and see him together.']],
      qs: [{ q: 'What is the rumour?', a: ['the teacher is going to leave the village'] }, { q: 'Who is the source?', a: ['the teacher’s own wife'] }, { q: 'What worries B?', a: ['who will teach the children'] }, { q: 'What does A warn against?', a: ['being angry with the teacher'] }] },
  ],
  scenarios: [
    { title: 'Miting long ples: nupela rot', level: 'C2', setting: 'A village meeting in Papua New Guinea about a new road the government plans to build through the gardens.', goal: 'Weigh both sides, question a promise, propose a compromise and close warmly.',
      turns: [
        { bot: ['Gavman i laik wokim nupela rot long ples bilong yumi. Yu ting wanem?', 'The government wants to build a new road in our village. What do you think?'], kw: [['long wanpela sait', 'long narapela sait', 'rot']], model: ['Long wanpela sait, rot bai helpim yumi long kisim kaikai i go long maket. Long narapela sait, ol i laik bagarapim sampela gaden.', 'On the one hand, a road will help us take our produce to market. On the other hand, they want to destroy some gardens.'] },
        { bot: ['Ol i tok olsem gavman bai baim ol gaden.', 'They say the government will pay for the gardens.'], kw: [['mi no save', 'pepa', 'tok tasol']], model: ['Mi no save sapos em i tru. Mipela i mas lukim pepa pastaim, i no tok tasol.', 'I don’t know if that’s true. We must see it on paper first, not just words.'] },
        { bot: ['Orait, wanem tingting bilong yu?', 'All right, what is your idea?'], kw: [['long tingting bilong mi', 'arere', 'namel']], model: ['Long tingting bilong mi, rot i ken go long arere bilong ol gaden, i no long namel.', 'In my view, the road could run along the edge of the gardens, not through the middle.'] },
        { bot: ['Gutpela tingting. Bai mipela i toksave long gavman.', 'Good idea. We will let the government know.'], kw: [['tenkyu', 'wantaim']], model: ['Tenkyu tru. Sapos yumi wok wantaim, bai yumi winim dispela hevi.', 'Thank you very much. If we work together, we will overcome this problem.'] },
      ] },
  ],
  texts: [
    { title: 'Tok Pisin long skul?', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Long Papua Niugini i gat moa long 800 tokples. Planti pikinini i save toktok long tokples long haus na long Tok Pisin long taun.', 'In Papua New Guinea there are more than 800 languages. Many children speak their local language at home and Tok Pisin in town.'],
        ['Tasol long skul, ol tisa i save skulim ol long Inglis. Planti pikinini i no save gut long Inglis, olsem na ol i bel hevi na sampela i lusim skul.', 'But at school the teachers usually teach them in English. Many children don’t know English well, so they lose heart and some leave school.'],
        ['Long wanpela sait, Inglis i opim dua bilong wok na bilong univesiti. Long narapela sait, pikinini i mas save gut long ol tingting pastaim, na tingting i kam isi long tokples bilong em yet.', 'On the one hand, English opens the door to jobs and university. On the other hand, a child must first understand ideas well, and ideas come easily in the child’s own language.'],
        ['Long tingting bilong mi, ol liklik pikinini i ken stat long Tok Pisin o tokples, na bihain ol i ken lainim Inglis gut.', 'In my view, young children could start in Tok Pisin or their local language, and learn English well later.'],
        ['Maski sampela i tok Tok Pisin i no gat strong, em i tok bilong planti milion manmeri. Yumi no ken sem long en.', 'Even if some say Tok Pisin carries no weight, it is the language of millions of people. We must not be ashamed of it.']],
      qs: [{ q: 'How many languages are there in Papua New Guinea?', a: ['more than 800'] }, { q: 'Which language do schools usually teach in?', a: ['English'] }, { q: 'What does the writer propose for young children?', a: ['to start in Tok Pisin or their local language and learn English later'] }, { q: 'What attitude does the writer reject?', a: ['being ashamed of Tok Pisin'] }] },
    { title: 'Balus i kam', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['Long liklik ples bilong mi long maunten, balus i save kam wanpela taim tasol long wik.', 'In my little village in the mountains, the plane only comes once a week.'],
        ['Long Fraide, olgeta manmeri i save sanap i stap long arere bilong ples balus na lukluk long skai.', 'On Fridays everyone stands at the edge of the airstrip looking at the sky.'],
        ['Wanpela Fraide, balus i no kam. Bubu meri bilong mi i bel hevi tru, long wanem pikinini bilong em i stap long en.', 'One Friday the plane didn’t come. My grandmother was very sad, because her son was on it.'],
        ['Long Sarere moning, mipela i harim nois long skai. Balus i kam! Bubu i krai na lap wantaim, na olgeta ples i amamas.', 'On Saturday morning we heard a noise in the sky. The plane was coming! Grandma cried and laughed at once, and the whole village rejoiced.']],
      qs: [{ q: 'How often does the plane come?', a: ['once a week'] }, { q: 'What do people do on Fridays?', a: ['stand at the edge of the airstrip and watch the sky'] }, { q: 'Why was the grandmother sad?', a: ['the plane didn’t come and her son was on it'] }, { q: 'How does the story end?', a: ['the plane came on Saturday and everyone rejoiced'] }] },
  ],
  writing: [
    { id: 'tpi-c2-stori', level: 'C2', prompt: 'Write a short column (150–200 words): should young people move to Port Moresby for work?', sub: 'Weigh both sides (long wanpela sait / long narapela sait), report a claim with Ol i tok olsem, give your view with long tingting bilong mi, and end with a clear position.', use: ['long wanpela sait', 'long narapela sait', 'long tingting bilong mi', 'ol i tok olsem'],
      model: ['Long nau, planti yangpela i lusim ples na go long Pot Mosbi long painim wok. Ol i tok olsem long taun i gat planti mani. Long wanpela sait, dispela i tru liklik: long taun i gat ol kampani, ol stoa na ol ofis. Long narapela sait, laip long taun i hat tumas. Ol haus i dia, planti man i no gat wok, na sampela yangpela i bung wantaim ol raskol. Long tingting bilong mi, gavman i mas helpim ol ples long kirap bisnis, olsem kopi, kakao na turis. Sapos i gat wok long ples, ol yangpela bai i stap long graun bilong ol tumbuna na lukautim famili. Taun i no samting nogut, tasol ples em i as bilong yumi.',
        'Nowadays many young people leave their villages and go to Port Moresby to look for work. They say there is plenty of money in town. On the one hand, this is partly true: in town there are companies, shops and offices. On the other hand, life in town is very hard. Houses are expensive, many people have no work, and some young people join criminal gangs. In my view, the government must help the villages to start businesses, such as coffee, cocoa and tourism. If there is work in the village, young people will stay on the land of their ancestors and look after their families. The town is not a bad thing, but the village is our root.'] },
    { id: 'tpi-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the health centre, then a message to a friend.', sub: 'Vaccinations for children under five on Tuesday 9 December from 8 a.m. to 2 p.m.; bring the child’s clinic book. Version 1 is a formal toksave; version 2 is informal, with Ol i tok olsem. Keep the facts identical.', use: ['toksave', 'ol i tok olsem'],
      model: ['1) TOKSAVE: Haus sik bilong ples i laik toksave olsem long Tunde, 9 Disemba, long 8 klok moning i go inap 2 klok apinun, ol nes bai givim sut long ol pikinini aninit long 5 krismas. Plis kisim klinik buk bilong pikinini i kam. Tenkyu. Bos bilong haus sik  2) Susa, yu harim pinis? Long Tunde moning ol nes bai givim sut long ol liklik pikinini aninit long 5 krismas. No ken lusim tingting long kisim klinik buk! Ol i tok olsem sapos yu no gat buk, ol bai salim yu go bek. Bai yumi go wantaim, orait?',
        '1) NOTICE: The village health centre wishes to announce that on Tuesday 9 December, from 8 in the morning until 2 in the afternoon, the nurses will vaccinate children under five. Please bring the child’s clinic book. Thank you. The Head of the Health Centre  2) Sister, have you heard? On Tuesday morning the nurses are vaccinating little children under five. Don’t forget to bring the clinic book! They say that if you don’t have the book, they’ll send you back. Shall we go together?'] },
  ],
};

export const EXT_C2_TPI = { tpi };
