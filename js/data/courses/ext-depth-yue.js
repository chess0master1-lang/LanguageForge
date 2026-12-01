import { depthBlock } from './_depth.js';

// Cantonese B2 → C1 depth (connectors, argument, hedging with 聽講, disagreement) with a C1 opinion text, in spoken
// Cantonese with Jyutping. Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_YUE = depthBlock('yue', 22, {
  conn: { label: '雖然、盡管、費事', can: ['Use 雖然 … 但係 and 盡管', 'Use 費事 (so as not to) and 為咗 (in order to)', 'Use 所以、不過、仲有'],
    words: [['盡管', 'even though; despite', 'conj', 'zeon6 gun2'], ['費事', 'so as not to; to avoid', 'conj', 'fai3 si6'], ['仲有', 'moreover; also', 'adv', 'zung6 jau5']],
    summary: '雖然落緊雨，但係我哋都係出去行街 (although it was raining, we still went out); 我早啲起身，費事遲到 (I get up early so as not to be late).',
    body: ['**Although**: *雖然 …，但係 / 都 …*; *盡管* (even though) is slightly more formal.', '**Purpose**: *為咗* + verb (in order to); *費事* + clause (so as not to): *費事遲到*.', '**Linking**: *所以* (so), *不過* (but), *仲有* (moreover).'],
    ex: [['雖然落緊雨，但係我哋都係出去行街。', 'seoi1 jin4 lok6 gan2 jyu5, daan6 hai6 ngo5 dei6 dou1 hai6 ceot1 heoi3 haang4 gaai1. — Although it was raining, we still went out.'], ['盡管落雨，場波照踢。', 'zeon6 gun2 lok6 jyu5, coeng4 bo1 ziu3 tek3. — Even though it was raining, the match went ahead.'], ['我早啲起身，費事遲到。', 'ngo5 zou2 di1 hei2 san1, fai3 si6 ci4 dou3. — I get up early so as not to be late.']],
    drills: [['so as not to: ___遲到', ['費事', 'fai3 si6', 'faisi']], ['but: ___', ['不過', 'bat1 gwo3', 'batgwo']]] },
  arg: { can: ['Use 一方面……另一方面', 'Use 我覺得、總之'],
    words: [['一方面', 'on the one hand', 'phrase', 'jat1 fong1 min6'], ['另一方面', 'on the other hand', 'phrase', 'ling6 jat1 fong1 min6'], ['總之', 'in short; anyway', 'adv', 'zung2 zi1']],
    summary: '首先、其次；一方面……另一方面；我覺得；所以；總之。',
    body: ['**Ordering**: *首先、其次、仲有、最後* (finally).', '**Balancing**: *一方面……，另一方面……*.', '**Positioning**: *我覺得* (I think), *例如*, *所以* (so), *總之* (in short).'],
    ex: [['一方面大城市搵工容易啲，另一方面嗰度生活好貴。', 'jat1 fong1 min6 daai6 sing4 si5 wan2 gung1 jung4 ji6 di1, ling6 jat1 fong1 min6 go2 dou6 sang1 wut6 hou2 gwai3. — On the one hand it’s easier to find work in a big city; on the other, life there is very expensive.'], ['我覺得教育最重要。', 'ngo5 gok3 dak1 gaau3 juk6 zeoi3 zung6 jiu3. — I think education matters most.']],
    drills: [['in short: ___', ['總之', 'zung2 zi1', 'zungzi']], ['first of all: ___', ['首先', 'sau2 sin1', 'sausin']]] },
  hedge: { label: '可能、好似、聽講', can: ['Use 可能 and 應該', 'Use 好似 and 聽講'],
    words: [['好似', 'it seems; as if', 'adv', 'hou2 ci5'], ['聽講', 'I hear that; reportedly', 'phrase', 'teng1 gong2'], ['應該', 'should; probably', 'adv', 'jing1 goi1']],
    summary: '可能 (maybe), 應該 (probably); 好似 … (it seems …); 聽講 … (I hear that …).',
    body: ['**Probability**: *一定* (certainly), *應該* (probably, should be), *可能* (maybe).', '**Seeming**: *好似 …*.', '**Hearsay**: *聽講 …* (I hear that), *話說* (they say).'],
    ex: [['好似個會要改期喎。', 'hou2 ci5 go3 wui2 jiu3 goi2 kei4 wo5. — It seems the meeting has to be rescheduled.'], ['聽講呢間廟有成千年歷史。', 'teng1 gong2 ni1 gaan1 miu2 jau5 seng4 cin1 nin4 lik6 si2. — I hear this temple is a whole thousand years old.']],
    drills: [['I hear that: ___', ['聽講', 'teng1 gong2', 'tenggong']], ['it seems: ___', ['好似', 'hou2 ci5', 'houci']]] },
  dis: { label: '係……不過', can: ['Concede with 係 … 不過', 'Disagree with 我唔係好同意'],
    words: [['同意', 'to agree', 'v', 'tung4 ji3']],
    summary: '係貴啲，不過值得 (it is pricier, but it’s worth it); 我唔係好同意 (I don’t really agree).',
    body: ['**Concede, then counter**: *係 …，不過 …*, *你講得啱，但係 …*.', '**Disagree politely**: *我唔係好同意*, *我睇法有啲唔同*.', '**Steer the discussion**: *我哋返返去正題啦* (let’s get back to the main point).'],
    ex: [['係貴啲，不過值得。', 'hai6 gwai3 di1, bat1 gwo3 zik6 dak1. — It is pricier, but it’s worth it.'], ['我唔係好同意。', 'ngo5 m4 hai6 hou2 tung4 ji3. — I don’t really agree.']],
    drills: [['to agree: ___', ['同意', 'tung4 ji3', 'tungji']], ['worth it: ___', ['值得', 'zik6 dak1', 'zikdak']]] },
  text: { title: '網上學習：我嘅睇法', paras: [
    ['一方面，網上學習令鄉下嘅學生都有機會讀書；另一方面，唔係間間屋都有好嘅網絡。', 'jat1 fong1 min6, mong5 soeng6 hok6 zaap6 ling6 hoeng1 haa2 ge3 hok6 saang1 dou1 jau5 gei1 wui6 duk6 syu1; ling6 jat1 fong1 min6, m4 hai6 gaan1 gaan1 uk1 dou1 jau5 hou2 ge3 mong5 lok6. — On the one hand, online learning gave rural students a chance to study; on the other, not every home has a good connection.'],
    ['雖然睇片都可以學到好多嘢，但係冇嘢可以代替老師。', 'seoi1 jin4 tai2 pin2 dou1 ho2 ji5 hok6 dou2 hou2 do1 je5, daan6 hai6 mou5 je5 ho2 ji5 doi6 tai3 lou5 si1. — Although you can learn a lot from videos, nothing can replace a teacher.'],
    ['總之，我覺得兩樣結合最好。', 'zung2 zi1, ngo5 gok3 dak1 loeng5 joeng6 git3 hap6 zeoi3 hou2. — In short, I think combining the two is best.']] },
});
