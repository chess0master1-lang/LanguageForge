// Authentic C2 reading, fourth set: national poems by authors who died before 1940, quoted exactly, with original
// LanguageForge translations and questions.
const PD = 'Public domain text; original translation';
const T = (title, kind, source, paras, qs) => ({ title, level: 'C2', kind, source: `${source}; translation by LanguageForge`, license: PD, paras, qs });

export const EXT_C2_CLASSICS4 = {
  lt: { texts: [T('Vincas Kudirka, Tautiška giesmė', 'Poem (Vincas Kudirka, 1898)', 'Vincas Kudirka, Tautiška giesmė, first lines (1898; public domain)', [
    ['Lietuva, Tėvyne mūsų, / Tu didvyrių žeme, / Iš praeities Tavo sūnūs / Te stiprybę semia.', 'Lithuania, our homeland, / you land of heroes, / may your sons draw strength / from the past.']],
    [{ q: 'How is Lithuania described?', a: ['as the land of heroes'] }, { q: 'From where should its sons draw strength?', a: ['from the past'] }, { q: 'What form is “te … semia”?', a: ['a wish: may they draw'] }, { q: 'What role does the poem have today?', a: ['it is Lithuania’s national anthem'] }])] },
  lv: { texts: [T('Kārlis Baumanis, Dievs, svētī Latviju!', 'Song (Kārlis Baumanis, 1873)', 'Kārlis Baumanis, Dievs, svētī Latviju!, first verse (1873; public domain)', [
    ['Dievs, svētī Latviju, / Mūs’ dārgo tēviju, / Svētī jel Latviju, / Ak, svētī jel to!', 'God, bless Latvia, / our dear fatherland, / do bless Latvia, / oh, do bless it!']],
    [{ q: 'What does the song ask of God?', a: ['to bless Latvia'] }, { q: 'How is Latvia described?', a: ['our dear fatherland'] }, { q: 'What does the particle “jel” add?', a: ['emphasis and pleading: do, please'] }, { q: 'What is “mūs’ dārgo tēviju” in everyday Latvian?', a: ['mūsu dārgo tēvzemi'] }])] },
  sk: { texts: [T('Janko Matúška, Nad Tatrou sa blýska', 'Song (Janko Matúška, 1844)', 'Janko Matúška, Nad Tatrou sa blýska, first verse (1844; public domain)', [
    ['Nad Tatrou sa blýska, / hromy divo bijú. / Zastavme ich, bratia, / veď sa ony stratia, / Slováci ožijú.', 'Lightning flashes over the Tatras, / thunder pounds wildly. / Let us stop them, brothers: / they will pass, / and the Slovaks will come back to life.']],
    [{ q: 'What is happening over the Tatras?', a: ['a thunderstorm: lightning and thunder'] }, { q: 'What does the poet urge his brothers to do?', a: ['to stop the storm'] }, { q: 'What will happen to the Slovaks?', a: ['they will come back to life'] }, { q: 'What might the storm stand for?', a: ['danger and oppression facing the nation'] }])] },
  yue: { texts: [T('李白《靜夜思》', 'Poem (Li Bai, 8th century)', 'Li Bai, Jing ye si (8th century; public domain), in the common modern version, read in Cantonese', [
    ['床前明月光，疑是地上霜。', 'cong4 cin4 ming4 jyut6 gwong1, ji4 si6 dei6 soeng6 soeng1. — Before my bed the bright moonlight: I wonder if it is frost on the ground.'],
    ['舉頭望明月，低頭思故鄉。', 'geoi2 tau4 mong6 ming4 jyut6, dai1 tau4 si1 gu3 hoeng1. — I raise my head and gaze at the bright moon; I lower my head and think of home.']],
    [{ q: 'What does the poet mistake the moonlight for?', a: ['frost on the ground'] }, { q: 'What does he do when he looks at the moon?', a: ['he raises his head, then lowers it and thinks of home'] }, { q: 'Which three words rhyme?', a: ['光, 霜, 鄉 (gwong1, soeng1, hoeng1)'] }, { q: 'What is 故鄉?', a: ['one’s home town; homeland'] }])] },
  mk: { texts: [T('Константин Миладинов, „Т’га за југ“ (почеток)', 'Poem (Konstantin Miladinov, 1861)', 'Konstantin Miladinov, T’ga za jug, opening lines (1861; public domain)', [
    ['Орлови крила как да имам / и ја би летнал на наши страни,', 'If only I had an eagle’s wings, / I would fly away to our lands,']],
    [{ q: 'What does the poet wish he had?', a: ['an eagle’s wings'] }, { q: 'Where would he fly?', a: ['to his homeland, “our lands”'] }, { q: 'What do “как” and “ја” correspond to in standard Macedonian today?', a: ['како and јас'] }, { q: 'What feeling does the title “Т’га за југ” name?', a: ['longing for the south, homesickness'] }])] },
  az: { texts: [T('Əhməd Cavad, Azərbaycan Marşı', 'Song (Ahmad Javad, 1919)', 'Ahmad Javad, Azərbaycan Marşı, opening lines (1919; public domain)', [
    ['Azərbaycan! Azərbaycan! / Ey qəhrəman övladın şanlı Vətəni!', 'Azerbaijan! Azerbaijan! / O glorious homeland of heroic children!'],
    ['Səndən ötrü can verməyə cümlə hazırız! / Səndən ötrü qan tökməyə cümlə qadiriz!', 'For you we are all ready to give our lives! / For you we are all able to shed our blood!']],
    [{ q: 'How is Azerbaijan addressed?', a: ['as the glorious homeland of heroic children'] }, { q: 'What are its people ready to do?', a: ['give their lives and shed their blood for it'] }, { q: 'What is “cümlə” in everyday Azerbaijani?', a: ['hamı, all of us'] }, { q: 'What role does the poem have today?', a: ['it is the national anthem of Azerbaijan'] }])] },
};
