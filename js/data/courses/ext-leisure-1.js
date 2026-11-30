// “Free time and hobbies” units for twelve major courses: the right “play” verb, likes + infinitive, and how often.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function leisure(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Talk about hobbies, what you like doing and how often you do it.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'n', 'leisure', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-leisure`, u: n, level: 'A2', title: 'Hobbies: play, like, how often', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills, ...(s.mistakes ? { mistakes: s.mistakes } : {}) }],
    dialogues: [],
  };
}

const es = leisure('es', 35, { title: '¿Qué haces en tu tiempo libre? Hobbies', can: ['Say what you do in your free time', 'Choose jugar a or tocar', 'Say how often: a menudo, a veces, una vez a la semana'],
  words: [['el tiempo libre', 'free time'], ['el pasatiempo', 'hobby; pastime'], ['hacer senderismo', 'to go hiking', null, 'v'], ['montar en bici', 'to ride a bike', null, 'v'], ['sacar fotos', 'to take photos', null, 'v'], ['tocar la guitarra', 'to play the guitar', null, 'v'], ['quedar con amigos', 'to meet up with friends', null, 'v'], ['el ajedrez', 'chess'], ['el gimnasio', 'gym'], ['la exposición', 'exhibition']],
  sum: 'jugar a + sport or game (juego al fútbol, al ajedrez) but tocar + instrument (toco la guitarra); me gusta / me encanta + infinitive; frequency: a menudo, a veces, casi nunca, una vez a la semana.',
  body: ['**¿Qué haces en tu tiempo libre?** — *Hago senderismo, monto en bici, quedo con amigos*.', '**Two kinds of “play”**: *jugar a* for sports and games (*juego al tenis, juego al ajedrez*), *tocar* for instruments (*toco el piano*).', '**How often**: *a menudo, a veces, casi nunca, nunca; una vez / dos veces a la semana*.'],
  ex: [['¿Qué haces en tu tiempo libre? — Toco la guitarra y hago senderismo.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Quedo con mis amigos una vez a la semana.', 'I meet up with my friends once a week.']],
  drills: [{ p: 'I play the guitar: ___ la guitarra', a: ['toco', 'Toco'] }, { p: 'I play football: ___ al fútbol', a: ['juego', 'Juego'] }, { p: 'once a week: una vez a la ___', a: ['semana'] }],
  mistakes: [{ wrong: 'Juego la guitarra.', right: 'Toco la guitarra.', why: 'Instruments take tocar; jugar is for sports and games.' }] });

const fr = leisure('fr', 31, { title: 'Le temps libre: hobbies', can: ['Say what you do in your free time', 'Choose jouer à, jouer de or faire de', 'Say how often: souvent, parfois, une fois par semaine'],
  words: [['le temps libre', 'free time'], ['le loisir', 'leisure activity'], ['faire de la randonnée', 'to go hiking', null, 'v'], ['faire du vélo', 'to cycle', null, 'v'], ['jouer aux échecs', 'to play chess', null, 'v'], ['prendre des photos', 'to take photos', null, 'v'], ['jouer de la guitare', 'to play the guitar', null, 'v'], ['sortir avec des amis', 'to go out with friends', null, 'v'], ['la salle de sport', 'gym'], ['l’exposition', 'exhibition']],
  sum: 'jouer à + sport or game (je joue au foot, aux échecs); jouer de + instrument (je joue de la guitare, du piano); faire de + activity (je fais du vélo, de la randonnée); frequency: souvent, parfois, rarement, une fois par semaine.',
  body: ['**Qu’est-ce que tu fais pendant ton temps libre ?** — *Je fais du vélo, je sors avec des amis*.', '**Three patterns**: *jouer à* + sport or game (*au tennis, aux cartes*), *jouer de* + instrument (*du violon, de la guitare*), *faire de* + activity (*du ski, de la natation*). *à* and *de* merge with *le / les*: *au, aux, du, des*.', '**How often**: *souvent, parfois, rarement, ne … jamais; une fois / deux fois par semaine*.'],
  ex: [['Qu’est-ce que tu fais pendant ton temps libre ? — Je joue de la guitare et je fais de la randonnée.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Je joue au foot une fois par semaine.', 'I play football once a week.']],
  drills: [{ p: 'I play the piano: Je joue ___ piano', a: ['du'] }, { p: 'I play football: Je joue ___ foot', a: ['au'] }, { p: 'I go cycling: Je fais ___ vélo', a: ['du'] }],
  mistakes: [{ wrong: 'Je joue la guitare.', right: 'Je joue de la guitare.', why: 'Instruments take jouer de; sports and games take jouer à.' }] });

const de = leisure('de', 29, { title: 'Was machst du in deiner Freizeit? Hobbies', can: ['Say what you do in your free time', 'Use gern, lieber, am liebsten', 'Say how often: oft, manchmal, einmal pro Woche'],
  words: [['die Freizeit', 'free time'], ['das Hobby', 'hobby'], ['wandern', 'to hike', null, 'v'], ['Rad fahren', 'to cycle', null, 'v'], ['Schach spielen', 'to play chess', null, 'v'], ['fotografieren', 'to take photos', null, 'v'], ['Gitarre spielen', 'to play the guitar', null, 'v'], ['sich mit Freunden treffen', 'to meet up with friends', null, 'v'], ['das Fitnessstudio', 'gym'], ['die Ausstellung', 'exhibition']],
  sum: 'verb + gern (ich lese gern = I like reading), lieber (prefer), am liebsten (most of all); frequency: oft, manchmal, selten, nie, einmal pro Woche.',
  body: ['**Was machst du in deiner Freizeit?** — *Ich wandere, ich fahre Rad, ich treffe mich mit Freunden*.', '**Liking an activity**: verb + *gern*: *Ich lese gern*; comparison: *Ich schwimme lieber* (I prefer swimming), *Am liebsten fahre ich Rad* (most of all I like cycling).', '**How often**: *oft, manchmal, selten, nie; einmal / zweimal pro Woche*.'],
  ex: [['Was machst du in deiner Freizeit? – Ich spiele Gitarre und wandere gern.', 'What do you do in your free time? I play the guitar and like hiking.'], ['Am liebsten fahre ich Rad.', 'Most of all I like cycling.']],
  drills: [{ p: 'I like reading: Ich lese ___', a: ['gern', 'gerne'] }, { p: 'I prefer swimming: Ich schwimme ___', a: ['lieber'] }, { p: 'Most of all I like cycling: Am ___ fahre ich Rad', a: ['liebsten'] }],
  mistakes: [{ wrong: 'Ich mag lesen.', right: 'Ich lese gern.', why: 'For liking an activity German normally uses the verb + gern; mögen is mostly used with nouns.' }] });

const it = leisure('it', 27, { title: 'Il tempo libero: hobbies', can: ['Say what you do in your free time', 'Choose giocare a or suonare', 'Say how often: spesso, a volte, una volta alla settimana'],
  words: [['il tempo libero', 'free time'], ['l’hobby', 'hobby'], ['fare escursioni', 'to go hiking', null, 'v'], ['andare in bici', 'to cycle', null, 'v'], ['giocare a scacchi', 'to play chess', null, 'v'], ['fare foto', 'to take photos', null, 'v'], ['suonare la chitarra', 'to play the guitar', null, 'v'], ['uscire con gli amici', 'to go out with friends', null, 'v'], ['la palestra', 'gym'], ['la mostra', 'exhibition']],
  sum: 'giocare a + sport or game (gioco a calcio, a scacchi) but suonare + instrument (suono la chitarra); mi piace + infinitive (mi piace leggere); frequency: spesso, a volte, raramente, una volta alla settimana.',
  body: ['**Cosa fai nel tempo libero?** — *Vado in bici, faccio escursioni, esco con gli amici*.', '**Two kinds of “play”**: *giocare a* for sports and games (*gioco a tennis*), *suonare* for instruments (*suono il pianoforte*).', '**How often**: *spesso, a volte, raramente, mai; una volta / due volte alla settimana*.'],
  ex: [['Cosa fai nel tempo libero? — Suono la chitarra e faccio escursioni.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Gioco a calcio una volta alla settimana.', 'I play football once a week.']],
  drills: [{ p: 'I play the guitar: ___ la chitarra', a: ['suono', 'Suono'] }, { p: 'I play football: Gioco ___ calcio', a: ['a'] }, { p: 'I like reading: Mi ___ leggere', a: ['piace'] }],
  mistakes: [{ wrong: 'Gioco la chitarra.', right: 'Suono la chitarra.', why: 'Instruments take suonare; giocare is for sports and games.' }] });

const pt = leisure('pt', 26, { title: 'O tempo livre: hobbies', can: ['Say what you do in your free time', 'Use gostar de + infinitive', 'Say how often: às vezes, uma vez por semana'],
  words: [['o tempo livre', 'free time'], ['o passatempo', 'hobby; pastime'], ['fazer trilha', 'to go hiking (Brazil)', null, 'v'], ['andar de bicicleta', 'to ride a bike', null, 'v'], ['jogar xadrez', 'to play chess', null, 'v'], ['tirar fotos', 'to take photos', null, 'v'], ['tocar violão', 'to play the guitar (Brazil)', null, 'v'], ['sair com os amigos', 'to go out with friends', null, 'v'], ['a academia', 'gym (Brazil)'], ['a exposição', 'exhibition']],
  sum: 'gostar de + infinitive (gosto de ler); jogar for sports and games, tocar for instruments (toco violão / guitarra); frequency: muitas vezes, às vezes, raramente, nunca, uma vez por semana.',
  body: ['**O que você faz no tempo livre?** — *Ando de bicicleta, tiro fotos, saio com os amigos*.', '**Liking**: *gostar de* + infinitive: *Gosto de ler, gosto de nadar*. **Play**: *jogar* for sports and games, *tocar* for instruments; the guitar is *violão* in Brazil, *guitarra* in Portugal.', '**How often**: *muitas vezes, às vezes, raramente, nunca; uma vez por semana*. Gym: *academia* (Brazil), *ginásio* (Portugal).'],
  ex: [['O que você faz no tempo livre? — Toco violão e ando de bicicleta.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Jogo futebol uma vez por semana.', 'I play football once a week.']],
  drills: [{ p: 'I like reading: Gosto ___ ler', a: ['de'] }, { p: 'I play the guitar (Brazil): ___ violão', a: ['toco', 'Toco'] }, { p: 'once a week: uma vez por ___', a: ['semana'] }],
  mistakes: [{ wrong: 'Gosto ler.', right: 'Gosto de ler.', why: 'gostar always takes de before what you like.' }] });

const ru = leisure('ru', 26, { title: 'Свободное время: hobbies', can: ['Say what you do in your free time', 'Choose играть в or играть на', 'Say how often: часто, иногда, раз в неделю'],
  words: [['свободное время', 'free time', 'svobodnoye vremya'], ['хобби', 'hobby', 'khobbi'], ['ходить в походы', 'to go hiking', 'khodit’ v pokhody', 'v'], ['кататься на велосипеде', 'to ride a bike', 'katat’sya na velosipede', 'v'], ['играть в шахматы', 'to play chess', 'igrat’ v shakhmaty', 'v'], ['фотографировать', 'to take photos', 'fotografirovat’', 'v'], ['играть на гитаре', 'to play the guitar', 'igrat’ na gitare', 'v'], ['встречаться с друзьями', 'to meet up with friends', 'vstrechat’sya s druz’yami', 'v'], ['спортзал', 'gym', 'sportzal'], ['выставка', 'exhibition', 'vystavka']],
  sum: 'играть в + accusative for sports and games (играть в футбол, в шахматы) but играть на + prepositional for instruments (играть на гитаре); любить + infinitive (я люблю читать); frequency: часто, иногда, редко, никогда не, раз в неделю.',
  body: ['**Что ты делаешь в свободное время?** — *Катаюсь на велосипеде, встречаюсь с друзьями*.', '**Two kinds of “play”**: *играть в* + accusative for games and sports (*в теннис, в карты*), *играть на* + prepositional for instruments (*на пианино, на скрипке*).', '**How often**: *часто, иногда, редко, никогда не …; раз в неделю, два раза в неделю*.'],
  ex: [['Что ты делаешь в свободное время? — Играю на гитаре и катаюсь на велосипеде.', 'Chto ty delayesh’ v svobodnoye vremya? — Igrayu na gitare i katayus’ na velosipede — What do you do in your free time? I play the guitar and ride my bike.'], ['Я играю в футбол раз в неделю.', 'Ya igrayu v futbol raz v nedelyu — I play football once a week.']],
  drills: [{ p: 'play the guitar: играть ___ гитаре', a: ['на', 'na'] }, { p: 'play chess: играть ___ шахматы', a: ['в', 'v'] }, { p: 'once a week: раз в ___', a: ['неделю', 'nedelyu'] }],
  mistakes: [{ wrong: 'играть на футбол', right: 'играть в футбол', why: 'Games and sports take в + accusative; на + prepositional is for instruments.' }] });

const nl = leisure('nl', 22, { title: 'Wat doe je in je vrije tijd? Hobbies', can: ['Say what you do in your free time', 'Use graag, liever, het liefst', 'Say how often: vaak, soms, een keer per week'],
  words: [['de vrije tijd', 'free time'], ['de hobby', 'hobby'], ['wandelen', 'to walk; to hike', null, 'v'], ['schaken', 'to play chess', null, 'v'], ['fotograferen', 'to take photos', null, 'v'], ['gitaar spelen', 'to play the guitar', null, 'v'], ['afspreken met vrienden', 'to meet up with friends', null, 'v'], ['de sportschool', 'gym'], ['de tentoonstelling', 'exhibition']],
  sum: 'verb + graag (ik lees graag = I like reading), liever (prefer), het liefst (most of all); frequency: vaak, soms, zelden, nooit, een keer per week.',
  body: ['**Wat doe je in je vrije tijd?** — *Ik fiets, ik wandel, ik spreek af met vrienden*.', '**Liking an activity**: verb + *graag*: *Ik lees graag*; *Ik fiets liever* (I prefer cycling); *Het liefst ga ik wandelen* (most of all I like walking).', '**How often**: *vaak, soms, zelden, nooit; een keer / twee keer per week*.'],
  ex: [['Wat doe je in je vrije tijd? — Ik speel gitaar en ik fiets graag.', 'What do you do in your free time? I play the guitar and I like cycling.'], ['Het liefst ga ik wandelen.', 'Most of all I like going walking.']],
  drills: [{ p: 'I like reading: Ik lees ___', a: ['graag'] }, { p: 'I prefer cycling: Ik fiets ___', a: ['liever'] }, { p: 'once a week: een keer per ___', a: ['week'] }] });

const sv = leisure('sv', 19, { title: 'Vad gör du på fritiden? Hobbies', can: ['Say what you do in your free time', 'Use tycker om att / gillar att', 'Say how often: ofta, ibland, en gång i veckan'],
  words: [['fritid', 'free time'], ['hobby', 'hobby'], ['vandra', 'to hike', null, 'v'], ['cykla', 'to cycle', null, 'v'], ['spela schack', 'to play chess', null, 'v'], ['fotografera', 'to take photos', null, 'v'], ['spela gitarr', 'to play the guitar', null, 'v'], ['träffa kompisar', 'to meet friends', null, 'v'], ['gym', 'gym'], ['utställning', 'exhibition']],
  sum: 'tycker om att / gillar att + verb (jag tycker om att läsa); frequency: ofta, ibland, sällan, aldrig, en gång i veckan.',
  body: ['**Vad gör du på fritiden?** — *Jag cyklar, jag vandrar, jag träffar kompisar*.', '**Liking an activity**: *Jag tycker om att läsa*, *Jag gillar att simma* (*att* before the verb).', '**How often**: *ofta, ibland, sällan, aldrig; en gång / två gånger i veckan*.'],
  ex: [['Vad gör du på fritiden? — Jag spelar gitarr och vandrar.', 'What do you do in your free time? I play the guitar and go hiking.'], ['Jag tränar på gym två gånger i veckan.', 'I work out at the gym twice a week.']],
  drills: [{ p: 'I like reading: Jag tycker om ___ läsa', a: ['att'] }, { p: 'once a week: en gång i ___', a: ['veckan'] }, { p: 'free time: ___', a: ['fritid', 'fritiden'] }] });

const pl = leisure('pl', 23, { title: 'Czas wolny: hobbies', can: ['Say what you do in your free time', 'Choose grać w or grać na', 'Say how often: często, czasami, raz w tygodniu'],
  words: [['czas wolny', 'free time'], ['hobby', 'hobby'], ['chodzić po górach', 'to go hiking in the mountains', null, 'v'], ['jeździć na rowerze', 'to ride a bike', null, 'v'], ['grać w szachy', 'to play chess', null, 'v'], ['robić zdjęcia', 'to take photos', null, 'v'], ['grać na gitarze', 'to play the guitar', null, 'v'], ['spotykać się ze znajomymi', 'to meet up with friends', null, 'v'], ['siłownia', 'gym'], ['wystawa', 'exhibition']],
  sum: 'grać w + accusative for games and sports (grać w piłkę, w szachy) but grać na + locative for instruments (grać na gitarze); lubić + infinitive (lubię czytać); frequency: często, czasami, rzadko, nigdy nie, raz w tygodniu.',
  body: ['**Co robisz w wolnym czasie?** — *Jeżdżę na rowerze, spotykam się ze znajomymi*.', '**Two kinds of “play”**: *grać w* + accusative for games and sports (*w tenisa, w karty*), *grać na* + locative for instruments (*na pianinie, na skrzypcach*).', '**How often**: *często, czasami, rzadko, nigdy nie …; raz / dwa razy w tygodniu*.'],
  ex: [['Co robisz w wolnym czasie? — Gram na gitarze i jeżdżę na rowerze.', 'What do you do in your free time? I play the guitar and ride my bike.'], ['Gram w piłkę raz w tygodniu.', 'I play football once a week.']],
  drills: [{ p: 'play the guitar: grać ___ gitarze', a: ['na'] }, { p: 'play chess: grać ___ szachy', a: ['w'] }, { p: 'once a week: raz w ___', a: ['tygodniu'] }],
  mistakes: [{ wrong: 'grać na piłkę', right: 'grać w piłkę', why: 'Games and sports take w + accusative; na + locative is for instruments.' }] });

const ja = leisure('ja', 25, { title: 'しゅみは なんですか: hobbies', can: ['Say what your hobby is', 'Say 〜のが すきです (I like doing …)', 'Say how often: よく, ときどき, しゅうに いっかい'],
  words: [['しゅみ', 'hobby', 'shumi'], ['ひまな とき', 'free time', 'hima na toki'], ['どくしょ', 'reading (as a hobby)', 'dokusho'], ['つり', 'fishing', 'tsuri'], ['ハイキング', 'hiking', 'haikingu'], ['ギター', 'guitar', 'gitā'], ['ゲーム', 'games', 'gēmu'], ['カラオケ', 'karaoke', 'karaoke']],
  sum: 'しゅみは 〜です / 〜ことです (my hobby is …); dictionary form + のが すきです (I like doing …): よむのが すきです; frequency: よく, ときどき, あまり〜ない, ぜんぜん〜ない, しゅうに いっかい (once a week).',
  body: ['**Your hobby**: *しゅみは どくしょです* or with a verb, *しゅみは しゃしんを とる ことです* (my hobby is taking photos).', '**Liking an activity**: dictionary form + *のが すきです*: *よむのが すきです*, *うたうのが すきです*.', '**How often**: *よく* (often), *ときどき* (sometimes), *あまり〜ません* (not much), *ぜんぜん〜ません* (never); *しゅうに いっかい* (once a week).'],
  ex: [['しゅみは なんですか。— しゃしんを とる ことです。', 'shumi wa nan desu ka. — shashin o toru koto desu — What’s your hobby? Taking photos.'], ['しゅうに いっかい つりに いきます。', 'shū ni ikkai tsuri ni ikimasu — I go fishing once a week.']],
  drills: [{ p: 'I like reading: よむのが ___ です', a: ['すき', 'suki'] }, { p: 'hobby: ___', a: ['しゅみ', 'shumi'] }, { p: 'sometimes: ___', a: ['ときどき', 'tokidoki'] }] });

const ko = leisure('ko', 24, { title: '취미가 뭐예요? Hobbies', can: ['Say what your hobby is', 'Say -는 것을 좋아해요 (I like doing …)', 'Choose 치다 or 하다 for “play”'],
  words: [['취미', 'hobby', 'chwimi'], ['여가 시간', 'free time', 'yeoga sigan'], ['등산', 'hiking; mountain climbing', 'deungsan'], ['자전거', 'bicycle', 'jajeongeo'], ['사진', 'photo', 'sajin'], ['기타', 'guitar', 'gita'], ['노래방', 'karaoke room', 'noraebang'], ['헬스장', 'gym', 'helseujang']],
  sum: '취미가 뭐예요? — 제 취미는 등산이에요; verb stem + -는 것을 좋아해요 (책 읽는 것을 좋아해요); play: 기타를 치다, 피아노를 치다, 축구를 하다; frequency: 자주, 가끔, 거의 안, 일주일에 한 번.',
  body: ['**Your hobby**: *제 취미는 독서예요 / 등산이에요*.', '**Liking an activity**: verb stem + *-는 것을 좋아해요*: *책 읽는 것을 좋아해요*, *사진 찍는 것을 좋아해요*.', '**Play**: instruments like guitar and piano take *치다* (*기타를 쳐요*); sports take *하다* (*축구를 해요*). **How often**: *자주, 가끔, 거의 안, 일주일에 한 번*.'],
  ex: [['취미가 뭐예요? — 등산이에요.', 'chwimiga mwoyeyo? — deungsanieyo — What’s your hobby? Hiking.'], ['일주일에 한 번 기타를 쳐요.', 'iljuire han beon gitareul chyeoyo — I play the guitar once a week.']],
  drills: [{ p: 'hobby: ___', a: ['취미', 'chwimi'] }, { p: 'I play the guitar: 기타를 ___', a: ['쳐요', 'chyeoyo'] }, { p: 'sometimes: ___', a: ['가끔', 'gakkeum'] }],
  mistakes: [{ wrong: '기타를 놀아요', right: '기타를 쳐요', why: '놀다 means “to play around”; instruments like guitar and piano take 치다.' }] });

const zh = leisure('zh', 26, { title: '你的爱好是什么? Hobbies', can: ['Say what your hobbies are', 'Choose 打, 踢, 弹 or 下 for “play”', 'Say how often: 经常, 有时候, 一个星期一次'],
  words: [['爱好', 'hobby', 'àihào'], ['业余时间', 'free time', 'yèyú shíjiān'], ['爬山', 'to go hiking; to climb mountains', 'pá shān', 'v'], ['骑自行车', 'to ride a bike', 'qí zìxíngchē', 'v'], ['拍照', 'to take photos', 'pāi zhào', 'v'], ['弹吉他', 'to play the guitar', 'tán jítā', 'v'], ['下棋', 'to play chess', 'xià qí', 'v'], ['打篮球', 'to play basketball', 'dǎ lánqiú', 'v'], ['踢足球', 'to play football', 'tī zúqiú', 'v']],
  sum: '“Play” depends on the activity: 打 for ball games played with the hands (打篮球), 踢 for kicked ones (踢足球), 弹 for plucked or keyboard instruments (弹吉他, 弹钢琴), 下 for board games (下棋); 喜欢 + verb; frequency: 经常, 有时候, 很少, 从来不, 一个星期一次.',
  body: ['**你的爱好是什么？** — *我喜欢爬山、拍照*.', '**Four “play” verbs**: *打篮球, 打网球* (hands), *踢足球* (feet), *弹吉他, 弹钢琴* (instruments), *下棋* (board games).', '**How often**: *经常* (often), *有时候* (sometimes), *很少* (rarely), *从来不* (never); *一个星期一次* (once a week) goes before or after the verb: *我一个星期踢一次足球*.'],
  ex: [['你的爱好是什么？— 我喜欢爬山和拍照。', 'Nǐ de àihào shì shénme? — Wǒ xǐhuan pá shān hé pāi zhào. — What are your hobbies? I like hiking and taking photos.'], ['我一个星期踢一次足球。', 'Wǒ yí ge xīngqī tī yí cì zúqiú. — I play football once a week.']],
  drills: [{ p: 'play football: ___足球', a: ['踢', 'tī', 'ti'] }, { p: 'play the guitar: ___吉他', a: ['弹', 'tán', 'tan'] }, { p: 'play basketball: ___篮球', a: ['打', 'dǎ', 'da'] }],
  mistakes: [{ wrong: '打足球', right: '踢足球', why: 'Football is kicked, so it takes 踢; 打 is for ball games played with the hands.' }] });

export const EXT_LEISURE_1 = { es, fr, de, it, pt, ru, nl, sv, pl, ja, ko, zh };
