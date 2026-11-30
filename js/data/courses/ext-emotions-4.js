// “Feelings” units for eighteen smaller courses: how you feel, what happened, afraid of.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

function feel(id, n, s) {
  return {
    units: [{ n, level: 'A2', title: s.title, goal: 'Say how you feel, ask what’s wrong and say what you are afraid of.', can: s.can }],
    vocab: s.words.map(([t, g, tr, pos]) => V(t, g, pos || 'adj', 'emotions', n, tr ? { tr } : {})),
    grammar: [{ id: `${id}-topic-feelings`, u: n, level: 'A2', title: 'Saying how you feel', summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const mt = feel('mt', 16, { title: 'X’ġara? Feelings', can: ['Say jien għajjien / għajjiena', 'Say nibża’ minn …', 'Ask X’ġara?'],
  words: [['kuntent', 'happy; pleased'], ['imdejjaq', 'sad; upset'], ['għajjien', 'tired'], ['irrabjat', 'angry'], ['inkwetat', 'worried'], ['nervuż', 'nervous'], ['mibżugħ', 'scared'], ['sorpriż', 'surprised'], ['kalm', 'calm']],
  sum: 'adjectives agree: jien għajjien (m) / għajjiena (f), kuntent / kuntenta; nibża’ minn (I’m afraid of): nibża’ mill-klieb; X’ġara? (what happened?).',
  body: ['**Agreement**: add *-a* for a woman: *għajjien / għajjiena*, *kuntent / kuntenta*, *imdejjaq / imdejqa*.', '**Afraid of**: *Nibża’ mill-klieb* (I’m afraid of dogs).', '**What happened?** *X’ġara?* — *Ftit għajjien*.'],
  ex: [['X’ġara? — Ftit għajjiena.', 'What happened? I’m (f) a bit tired.'], ['Nibża’ mill-klieb.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired (f): ___', a: ['għajjiena', 'ghajjiena'] }, { p: 'What happened?: X’___?', a: ['ġara', 'gara'] }, { p: 'happy (m): ___', a: ['kuntent'] }] });

const lb = feel('lb', 16, { title: 'Wat ass lass? Feelings', can: ['Say ech sinn midd / frou', 'Say ech hunn Angscht virun …', 'Ask Wat ass lass?'],
  words: [['frou', 'glad; happy'], ['traureg', 'sad'], ['midd', 'tired'], ['rosen', 'angry'], ['besuergt', 'worried'], ['nervös', 'nervous'], ['iwwerrascht', 'surprised'], ['roueg', 'calm'], ['Angscht', 'fear', null, 'n']],
  sum: 'Ech sinn midd / frou; ech hunn Angscht virun (I’m afraid of): Ech hunn Angscht virun Hunnen; rosen op (angry at); ech langweile mech (I’m bored); Wat ass lass? (what’s the matter?).',
  body: ['**I am …**: *Ech sinn midd, ech sinn frou, ech sinn traureg*.', '**Fear** as a noun: *Ech hunn Angscht virun Hunnen*; angry at: *Hien ass rosen op mech*; bored: *Ech langweile mech*.', '**What’s the matter?** *Wat ass lass?* — *Ech sinn e bësse midd*.'],
  ex: [['Wat ass lass? — Ech sinn e bësse midd.', 'What’s the matter? I’m a bit tired.'], ['Ech hunn Angscht virun Hunnen.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['midd'] }, { p: 'I’m afraid: Ech hunn ___', a: ['Angscht', 'angscht'] }, { p: 'What’s the matter?: Wat ass ___?', a: ['lass'] }] });

const fy = feel('fy', 16, { title: 'Wat is der? Feelings', can: ['Say ik bin wurch / bliid', 'Use bang foar, lilk op', 'Ask Wat is der?'],
  words: [['bliid', 'glad; happy'], ['tryst', 'sad'], ['wurch', 'tired'], ['lilk', 'angry'], ['senuweftich', 'nervous'], ['bang', 'afraid'], ['kalm', 'calm']],
  sum: 'Ik bin wurch / bliid; bang foar (afraid of); lilk op (angry at); ik ferfeel my (I’m bored); Wat is der? (what’s the matter?).',
  body: ['**I am …**: *Ik bin wurch, ik bin bliid, ik bin tryst*.', '**Prepositions**: *bang foar hûnen* (afraid of dogs), *lilk op myn broer* (angry at my brother); bored: *Ik ferfeel my*.', '**What’s the matter?** *Wat is der?* — *Ik bin in bytsje wurch*.'],
  ex: [['Wat is der? — Ik bin in bytsje wurch.', 'What’s the matter? I’m a bit tired.'], ['Ik bin bang foar hûnen.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['wurch'] }, { p: 'afraid of: bang ___', a: ['foar'] }, { p: 'angry at: lilk ___', a: ['op'] }] });

const lat = feel('lat', 16, { title: 'Quid accidit? Feelings', can: ['Say laetus / laeta sum, fessus sum', 'Say timeo + accusative', 'Ask Quid accidit?'],
  words: [['laetus', 'happy; glad'], ['tristis', 'sad'], ['fessus', 'tired'], ['iratus', 'angry'], ['sollicitus', 'worried'], ['attonitus', 'astonished'], ['quietus', 'calm'], ['timere', 'to fear; to be afraid of', null, 'v']],
  sum: 'adjectives agree: laetus / laeta sum, fessus / fessa sum; timeo + accusative (canes timeo = I’m afraid of dogs); iratus + dative (iratus fratri = angry at my brother); Quid accidit? (what happened?).',
  body: ['**Agreement**: *fessus sum* (m), *fessa sum* (f); *laetus / laeta*; *tristis* is the same for both.', '**Fear and anger**: *Canes timeo* (I fear dogs); *Fratri iratus sum* (dative: angry at my brother).', '**What happened?** *Quid accidit?* — *Fessus sum*.'],
  ex: [['Quid accidit? — Fessa sum.', 'What happened? I’m (f) tired.'], ['Canes timeo.', 'I’m afraid of dogs.']],
  drills: [{ p: 'I’m (f) tired: ___ sum', a: ['fessa'] }, { p: 'I fear dogs: canes ___', a: ['timeo'] }, { p: 'What happened?: Quid ___?', a: ['accidit'] }] });

const yi = feel('yi', 18, { title: 'וואָס איז געשען? Feelings', can: ['Say איך בין מיד', 'Say מיר איז נודנע, איך האָב מורא פֿאַר …', 'Ask וואָס איז געשען?'],
  words: [['פֿרײלעך', 'cheerful; happy', 'freylekh'], ['טרויעריק', 'sad', 'troyerik'], ['מיד', 'tired', 'mid'], ['בייז', 'angry', 'beyz'], ['באַזאָרגט', 'worried', 'bazorgt'], ['נודנע', 'boring; (I’m) bored', 'nudne'], ['דערשראָקן', 'scared', 'dershrokn'], ['רויִק', 'calm', 'ruik']],
  sum: 'איך בין מיד (I’m tired); מיר איז נודנע (I’m bored: dative); איך האָב מורא פֿאַר (I’m afraid of): איך האָב מורא פֿאַר הינט; בייז אויף (angry at); וואָס איז געשען? (what happened?).',
  body: ['**I am …**: *איך בין מיד, איך בין טרויעריק, איך בין פֿרײלעך*.', '**Dative and fear**: *מיר איז נודנע* (I’m bored); *איך האָב מורא פֿאַר הינט* (I’m afraid of dogs); angry at: *ער איז בייז אויף מיר*.', '**What happened?** *וואָס איז געשען?*'],
  ex: [['וואָס איז געשען? — איך בין אַ ביסל מיד.', 'vos iz geshen? — ikh bin a bisl mid. — What happened? I’m a bit tired.'], ['איך האָב מורא פֿאַר הינט.', 'ikh hob moyre far hint. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['מיד', 'mid'] }, { p: 'I’m bored: מיר איז ___', a: ['נודנע', 'nudne'] }, { p: 'angry at: בייז ___', a: ['אויף', 'oyf'] }] });

const tg = feel('tg', 17, { title: 'Чӣ шуд? Feelings', can: ['Say хастаам, хурсандам', 'Say аз … метарсам', 'Ask Чӣ шуд?'],
  words: [['хурсанд', 'happy; glad', 'khursand'], ['ғамгин', 'sad', 'ghamgin'], ['хаста', 'tired', 'khasta'], ['хашмгин', 'angry', 'khashmgin'], ['нигарон', 'worried', 'nigaron'], ['дилгир', 'bored', 'dilgir'], ['тарсида', 'scared', 'tarsida'], ['ҳайрон', 'surprised', 'hayron'], ['ором', 'calm', 'orom']],
  sum: 'adjective + -ам (I am): хастаам (I’m tired), хурсандам; аз … метарсам (I’m afraid of): аз саг метарсам; Чӣ шуд? (what happened?).',
  body: ['**I am …** with *-ам*: *Хастаам, хурсандам, нигаронам*.', '**Afraid of**: *аз саг метарсам*.', '**What happened?** *Чӣ шуд?* — *Каме хастаам*.'],
  ex: [['Чӣ шуд? — Каме хастаам.', 'Chī shud? — Kame khastaam. — What happened? I’m a bit tired.'], ['Аз саг метарсам.', 'Az sag metarsam. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['хаста', 'khasta'] }, { p: 'I’m afraid of dogs: аз саг ___', a: ['метарсам', 'metarsam'] }, { p: 'What happened?: Чӣ ___?', a: ['шуд', 'shud'] }] });

const kk = feel('kk', 17, { title: 'Не болды? Feelings', can: ['Say шаршадым, жалықтым', 'Say …-тен қорқамын', 'Ask Не болды?'],
  words: [['қуанышты', 'happy; joyful', 'quanyshty'], ['қайғылы', 'sad', 'qaighyly'], ['шаршаған', 'tired', 'sharshağan'], ['ашулы', 'angry', 'ashuly'], ['алаңдаулы', 'worried', 'alañdauly'], ['таңғалған', 'surprised', 'tañğalğan'], ['сабырлы', 'calm', 'sabyrly'], ['қорқу', 'to be afraid', 'qorqu', 'v']],
  sum: 'шаршадым (I’m tired: “I got tired”); жалықтым (I’m bored); ablative + қорқамын (иттен қорқамын = I’m afraid of dogs); Не болды? (what happened?).',
  body: ['**Feelings as verbs**: *Шаршадым* (I’m tired), *Жалықтым* (I’m bored), *Ашуландым* (I got angry).', '**Afraid of** with the ablative: *Иттен қорқамын*.', '**What happened?** *Не болды?* — *Аздап шаршадым*.'],
  ex: [['Не болды? — Аздап шаршадым.', 'Ne boldy? — Azdap sharshadym. — What happened? I’m a bit tired.'], ['Иттен қорқамын.', 'Itten qorqamyn. — I’m afraid of dogs.']],
  drills: [{ p: 'What happened?: Не ___?', a: ['болды', 'boldy'] }, { p: 'I’m afraid of dogs: Ит___ қорқамын', a: ['тен', 'ten'] }, { p: 'I’m tired: ___', a: ['шаршадым', 'sharshadym'] }] });

const ky = feel('ky', 16, { title: 'Эмне болду? Feelings', can: ['Say чарчадым, зериктим', 'Say …-тен коркомун', 'Ask Эмне болду?'],
  words: [['бактылуу', 'happy', 'baktyluu'], ['кайгылуу', 'sad', 'kaygyluu'], ['чарчаган', 'tired', 'charchagan'], ['ачуулуу', 'angry', 'achuuluu'], ['тынчсызданган', 'worried', 'tynchsyzdangan'], ['таң калган', 'surprised', 'tañ kalgan'], ['тынч', 'calm', 'tynch'], ['коркуу', 'to be afraid', 'korkuu', 'v']],
  sum: 'чарчадым (I’m tired: “I got tired”); зериктим (I’m bored); ablative + коркомун (иттен коркомун = I’m afraid of dogs); Эмне болду? (what happened?).',
  body: ['**Feelings as verbs**: *Чарчадым* (I’m tired), *Зериктим* (I’m bored), *Ачууландым* (I got angry).', '**Afraid of** with the ablative: *Иттен коркомун*.', '**What happened?** *Эмне болду?* — *Бир аз чарчадым*.'],
  ex: [['Эмне болду? — Бир аз чарчадым.', 'Emne boldu? — Bir az charchadym. — What happened? I’m a bit tired.'], ['Иттен коркомун.', 'Itten korkomun. — I’m afraid of dogs.']],
  drills: [{ p: 'What happened?: Эмне ___?', a: ['болду', 'boldu'] }, { p: 'I’m tired: ___', a: ['чарчадым', 'charchadym'] }, { p: 'I’m afraid of dogs: ит___ коркомун', a: ['тен', 'ten'] }] });

const tt = feel('tt', 16, { title: 'Нәрсә булды? Feelings', can: ['Say арыдым', 'Say …-тән куркам', 'Ask Нәрсә булды?'],
  words: [['шат', 'glad; happy', 'şat'], ['моңсу', 'sad', 'moñsu'], ['арыган', 'tired', 'arığan'], ['ачулы', 'angry', 'açulı'], ['борчулы', 'worried', 'borçulı'], ['күңелсез', 'dull; boring', 'küñelsez'], ['тыныч', 'calm', 'tınıç'], ['курку', 'to be afraid', 'qurqu', 'v']],
  sum: 'арыдым (I’m tired: “I got tired”); ablative + куркам (эттән куркам = I’m afraid of dogs); миңа күңелсез (I’m bored); Нәрсә булды? (what happened?).',
  body: ['**Feelings as verbs**: *Арыдым* (I’m tired), *Ачуландым* (I got angry).', '**Afraid of** with the ablative: *Эттән куркам*; bored: *Миңа күңелсез*.', '**What happened?** *Нәрсә булды?* — *Бераз арыдым*.'],
  ex: [['Нәрсә булды? — Бераз арыдым.', 'Närsä buldı? — Beraz arıdım. — What happened? I’m a bit tired.'], ['Эттән куркам.', 'Ettän qurqam. — I’m afraid of dogs.']],
  drills: [{ p: 'What happened?: Нәрсә ___?', a: ['булды', 'buldı', 'buldy'] }, { p: 'I’m tired: ___', a: ['арыдым', 'arıdım', 'arydym'] }, { p: 'I’m afraid of dogs: эт___ куркам', a: ['тән', 'tän', 'tan'] }] });

const mn = feel('mn', 16, { title: 'Юу болсон бэ? Feelings', can: ['Say би ядарсан, би баяртай байна', 'Say …-оос айдаг', 'Ask Юу болсон бэ?'],
  words: [['гунигтай', 'sad', 'gunigtai'], ['ядарсан', 'tired', 'yadarsan'], ['уурласан', 'angry', 'uurlasan'], ['уйдсан', 'bored', 'uidsan'], ['айсан', 'scared', 'aisan'], ['гайхсан', 'surprised', 'gaikhsan'], ['тайван', 'calm', 'taivan']],
  sum: 'би ядарсан (I’m tired), би баяртай байна (I’m glad); ablative + айдаг (нохойноос айдаг = I’m afraid of dogs); Юу болсон бэ? (what happened?).',
  body: ['**I am …**: *Би ядарсан, би уйдсан, би баяртай байна*.', '**Afraid of** with the ablative: *Би нохойноос айдаг*.', '**What happened?** *Юу болсон бэ?* — *Жаахан ядарсан*.'],
  ex: [['Юу болсон бэ? — Жаахан ядарсан.', 'Yuu bolson be? — Jaakhan yadarsan. — What happened? I’m a bit tired.'], ['Би нохойноос айдаг.', 'Bi nokhoinoos aidag. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['ядарсан', 'yadarsan'] }, { p: 'What happened?: Юу ___ бэ?', a: ['болсон', 'bolson'] }, { p: 'glad: ___', a: ['баяртай', 'bayartai'] }] });

const ps = feel('ps', 16, { title: 'څه شوي دي؟ Feelings', can: ['Say زه ستړی یم, زه خوشحاله یم', 'Say زه خپه یم', 'Ask څه شوي دي؟'],
  words: [['خوشحاله', 'happy', 'xošhāla'], ['خپه', 'sad; upset', 'xapa'], ['ستړی', 'tired', 'stəṛay'], ['غوسه', 'anger', 'ğusa', 'n'], ['اندېښمن', 'worried', 'andexman'], ['وېره', 'fear', 'wera', 'n'], ['حیران', 'surprised', 'hayrān'], ['ارام', 'calm', 'ārām']],
  sum: 'زه + adjective + یم (I am): زه ستړی یم (I’m tired), زه خوشحاله یم; زه خپه یم (I’m upset); څه شوي دي؟ (what happened?).',
  body: ['**I am …**: *زه ستړی یم، زه خپه یم، زه خوشحاله یم*.', '**Feelings as nouns**: *غوسه* (anger), *وېره* (fear).', '**What happened?** *څه شوي دي؟* — *لږ ستړی یم*.'],
  ex: [['څه شوي دي؟ — لږ ستړی یم.', 'tsə šəwi di? — ləẓ stəṛay yəm. — What happened? I’m a bit tired.'], ['زه نن ډېر خوشحاله یم.', 'zə nən ḍer xošhāla yəm. — I’m very happy today.']],
  drills: [{ p: 'tired: ___', a: ['ستړی', 'stəṛay', 'staray', 'stari'] }, { p: 'happy: ___', a: ['خوشحاله', 'xošhāla', 'khoshala', 'khushala'] }, { p: 'upset: ___', a: ['خپه', 'xapa', 'khapa'] }] });

const ckb = feel('ckb', 16, { title: 'چی بووە؟ Feelings', can: ['Say ماندووم, دڵخۆشم', 'Say لە … دەترسم', 'Ask چی بووە؟'],
  words: [['دڵخۆش', 'happy', 'dĺxoş'], ['خەمبار', 'sad', 'xembar'], ['ماندوو', 'tired', 'mandû'], ['تووڕە', 'angry', 'tûre'], ['نیگەران', 'worried', 'nîgeran'], ['بێزار', 'fed up; bored', 'bêzar'], ['سەرسام', 'surprised', 'sersam'], ['ئارام', 'calm', 'aram']],
  sum: 'adjective + -م (I am): ماندووم (I’m tired), دڵخۆشم (I’m happy); لە … دەترسم (I’m afraid of): لە سەگ دەترسم; چی بووە؟ (what happened?).',
  body: ['**I am …** with *-م*: *ماندووم، خەمبارم، نیگەرانم*.', '**Afraid of**: *لە سەگ دەترسم*.', '**What happened?** *چی بووە؟* — *کەمێک ماندووم*.'],
  ex: [['چی بووە؟ — کەمێک ماندووم.', 'çî bûwe? — kemêk mandûm. — What happened? I’m a bit tired.'], ['لە سەگ دەترسم.', 'le seg detirsim. — I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['ماندوو', 'mandû', 'mandu'] }, { p: 'What happened?: چی ___؟', a: ['بووە', 'bûwe', 'buwe'] }, { p: 'I’m afraid of dogs: لە سەگ ___', a: ['دەترسم', 'detirsim'] }] });

const kmr = feel('kmr', 16, { title: 'Çi bû? Feelings', can: ['Say ez westiyayî me, ez kêfxweş im', 'Say ez ji … ditirsim', 'Ask Çi bû?'],
  words: [['kêfxweş', 'happy'], ['xemgîn', 'sad'], ['westiyayî', 'tired'], ['hêrs', 'angry'], ['xemxwar', 'worried'], ['bêzar', 'bored; fed up'], ['şaş', 'surprised'], ['aram', 'calm']],
  sum: 'Ez westiyayî me (I’m tired), ez kêfxweş im (I’m happy); ez ji … ditirsim (I’m afraid of): ez ji kûçikan ditirsim; Çi bû? (what happened?).',
  body: ['**I am …**: *Ez westiyayî me, ez xemgîn im, ez kêfxweş im* (*-im / -me* = am).', '**Afraid of** with *ji*: *Ez ji kûçikan ditirsim*.', '**What happened?** *Çi bû?* — *Ez hinekî westiyayî me*.'],
  ex: [['Çi bû? — Ez hinekî westiyayî me.', 'What happened? I’m a bit tired.'], ['Ez ji kûçikan ditirsim.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['westiyayî', 'westiyayi'] }, { p: 'What happened?: Çi ___?', a: ['bû', 'bu'] }, { p: 'I’m afraid of dogs: Ez ji kûçikan ___', a: ['ditirsim'] }] });

const ht = feel('ht', 17, { title: 'Sa k pase? Feelings', can: ['Say mwen fatige, mwen kontan', 'Say mwen pè …', 'Ask Sa k pase?'],
  words: [['kontan', 'happy; glad'], ['tris', 'sad'], ['fatige', 'tired'], ['fache', 'angry'], ['enkyete', 'worried'], ['anniye', 'bored'], ['sezi', 'surprised'], ['kalm', 'calm'], ['pè', 'to be afraid (of)', null, 'v']],
  sum: 'no “to be” with adjectives: mwen fatige (I’m tired), mwen kontan; mwen pè + noun (mwen pè chen = I’m afraid of dogs); fache ak (angry with); Sa k pase? (what happened? / what’s up?).',
  body: ['**No “to be”**: *Mwen fatige, mwen tris, mwen kontan*; *yon ti jan* = a bit.', '**Afraid of**: *Mwen pè chen*; angry with: *Li fache ak mwen*.', '**What happened?** *Sa k pase?* — also the everyday “what’s up?”, answered *N ap boule!*'],
  ex: [['Sa k pase? — Mwen yon ti jan fatige.', 'What happened? I’m a bit tired.'], ['Mwen pè chen.', 'I’m afraid of dogs.']],
  drills: [{ p: 'tired: ___', a: ['fatige'] }, { p: 'I’m afraid of dogs: Mwen ___ chen', a: ['pè', 'pe'] }, { p: 'What happened?: Sa k ___?', a: ['pase'] }] });

const gu = feel('gu', 16, { title: 'શું થયું? Feelings', can: ['Say હું ખુશ છું, હું થાકી ગયો છું', 'Say મને ડર લાગે છે', 'Ask શું થયું?'],
  words: [['ખુશ', 'happy', 'khush'], ['ઉદાસ', 'sad', 'udās'], ['ગુસ્સો', 'anger', 'gusso', 'n'], ['ચિંતા', 'worry', 'chintā', 'n'], ['કંટાળો', 'boredom', 'kanṭāḷo', 'n'], ['નવાઈ', 'surprise', 'navāī', 'n'], ['શાંત', 'calm', 'shānt']],
  sum: 'હું ખુશ છું (I’m happy); હું થાકી ગયો / ગઈ છું (I’m tired, m / f); મને ડર લાગે છે (I’m scared); મને કંટાળો આવે છે (I’m bored); શું થયું? (what happened?).',
  body: ['**I am …**: *હું ખુશ છું, હું ઉદાસ છું*; tired: *હું થાકી ગયો છું* (m) / *ગઈ છું* (f).', '**Feelings with મને**: *મને ડર લાગે છે*, *મને કંટાળો આવે છે*, *મને ગુસ્સો આવ્યો* (I got angry); afraid of: *મને કૂતરાથી ડર લાગે છે*.', '**What happened?** *શું થયું?*'],
  ex: [['શું થયું? — હું થોડો થાકી ગયો છું.', 'shuṁ thayuṁ? — huṁ thoḍo thākī gayo chuṁ. — What happened? I’m (m) a bit tired.'], ['મને કૂતરાથી ડર લાગે છે.', 'mane kūtrāthī ḍar lāge che. — I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['ખુશ', 'khush'] }, { p: 'What happened?: શું ___?', a: ['થયું', 'thayuṁ', 'thayu', 'thayun'] }, { p: 'worry: ___', a: ['ચિંતા', 'chintā', 'chinta'] }] });

const pa = feel('pa', 18, { title: 'ਕੀ ਹੋਇਆ? Feelings', can: ['Say ਮੈਂ ਖ਼ੁਸ਼ ਹਾਂ, ਮੈਂ ਥੱਕਿਆ ਹਾਂ', 'Say ਮੈਨੂੰ ਡਰ ਲੱਗਦਾ ਹੈ', 'Ask ਕੀ ਹੋਇਆ?'],
  words: [['ਖ਼ੁਸ਼', 'happy', 'khush'], ['ਉਦਾਸ', 'sad', 'udās'], ['ਥੱਕਿਆ', 'tired (m)', 'thakkiā'], ['ਗੁੱਸਾ', 'anger', 'gussā', 'n'], ['ਚਿੰਤਾ', 'worry', 'chintā', 'n'], ['ਡਰ', 'fear', 'ḍar', 'n'], ['ਹੈਰਾਨ', 'surprised', 'hairān'], ['ਸ਼ਾਂਤ', 'calm', 'shānt']],
  sum: 'ਮੈਂ ਖ਼ੁਸ਼ ਹਾਂ (I’m happy); ਮੈਂ ਥੱਕਿਆ ਹਾਂ / ਥੱਕੀ ਹਾਂ (tired, m / f); ਮੈਨੂੰ ਡਰ ਲੱਗਦਾ ਹੈ (I’m scared); ਮੈਨੂੰ ਗੁੱਸਾ ਆਇਆ (I got angry); ਕੀ ਹੋਇਆ? (what happened?).',
  body: ['**I am …**: *ਮੈਂ ਖ਼ੁਸ਼ ਹਾਂ, ਮੈਂ ਉਦਾਸ ਹਾਂ*; tired agrees: *ਥੱਕਿਆ* (m), *ਥੱਕੀ* (f).', '**Feelings with ਮੈਨੂੰ**: *ਮੈਨੂੰ ਡਰ ਲੱਗਦਾ ਹੈ*, *ਮੈਨੂੰ ਗੁੱਸਾ ਆਇਆ*, *ਮੈਨੂੰ ਚਿੰਤਾ ਹੈ*; afraid of: *ਮੈਨੂੰ ਕੁੱਤਿਆਂ ਤੋਂ ਡਰ ਲੱਗਦਾ ਹੈ*.', '**What happened?** *ਕੀ ਹੋਇਆ?*'],
  ex: [['ਕੀ ਹੋਇਆ? — ਮੈਂ ਥੋੜ੍ਹਾ ਥੱਕਿਆ ਹਾਂ।', 'kī hoiā? — maĩ thoṛhā thakkiā hā̃. — What happened? I’m (m) a bit tired.'], ['ਮੈਨੂੰ ਕੁੱਤਿਆਂ ਤੋਂ ਡਰ ਲੱਗਦਾ ਹੈ।', 'mainū̃ kuttiā̃ tõ ḍar laggdā hai. — I’m afraid of dogs.']],
  drills: [{ p: 'happy: ___', a: ['ਖ਼ੁਸ਼', 'ਖੁਸ਼', 'khush'] }, { p: 'What happened?: ਕੀ ___?', a: ['ਹੋਇਆ', 'hoiā', 'hoya', 'hoia'] }, { p: 'fear: ___', a: ['ਡਰ', 'ḍar', 'dar'] }] });

const ml = feel('ml', 16, { title: 'എന്തു പറ്റി? Feelings', can: ['Say എനിക്ക് ക്ഷീണമുണ്ട്', 'Say എനിക്ക് … പേടിയാണ്', 'Ask എന്തു പറ്റി?'],
  words: [['സന്തോഷം', 'happiness', 'santōṣaṁ', 'n'], ['സങ്കടം', 'sadness', 'saṅkaṭaṁ', 'n'], ['ക്ഷീണം', 'tiredness', 'kṣīṇaṁ', 'n'], ['ദേഷ്യം', 'anger', 'dēṣyaṁ', 'n'], ['വിഷമം', 'distress; worry', 'viṣamaṁ', 'n'], ['മടുപ്പ്', 'boredom', 'maṭupp', 'n'], ['പേടി', 'fear', 'pēṭi', 'n'], ['അത്ഭുതം', 'surprise; wonder', 'atbhutaṁ', 'n']],
  sum: 'feelings with എനിക്ക് (to me): എനിക്ക് ക്ഷീണമുണ്ട് (I’m tired), എനിക്ക് ദേഷ്യം വന്നു (I got angry), എനിക്ക് പേടിയാണ് (I’m scared); എന്തു പറ്റി? (what happened?).',
  body: ['**Feelings “to me”**: *എനിക്ക് സന്തോഷമുണ്ട്* (I’m happy), *എനിക്ക് ക്ഷീണമുണ്ട്*, *എനിക്ക് മടുപ്പാണ്* (I’m bored).', '**Anger “comes”**: *എനിക്ക് ദേഷ്യം വന്നു*; afraid of: *എനിക്ക് പട്ടിയെ പേടിയാണ്*.', '**What happened?** *എന്തു പറ്റി?*'],
  ex: [['എന്തു പറ്റി? — എനിക്ക് കുറച്ച് ക്ഷീണമുണ്ട്.', 'entu paṟṟi? — enikk kuṟacc kṣīṇamuṇṭ. — What happened? I’m a bit tired.'], ['എനിക്ക് പട്ടിയെ പേടിയാണ്.', 'enikk paṭṭiye pēṭiyāṇ. — I’m afraid of dogs.']],
  drills: [{ p: 'fear: ___', a: ['പേടി', 'pēṭi', 'pedi', 'peti'] }, { p: 'anger: ___', a: ['ദേഷ്യം', 'dēṣyaṁ', 'deshyam'] }, { p: 'What happened?: എന്തു ___?', a: ['പറ്റി', 'paṟṟi', 'patti'] }] });

const kn = feel('kn', 16, { title: 'ಏನಾಯಿತು? Feelings', can: ['Say ನನಗೆ ಆಯಾಸ ಆಗಿದೆ', 'Say ನನಗೆ ಭಯ ಆಗುತ್ತೆ', 'Ask ಏನಾಯಿತು?'],
  words: [['ಸಂತೋಷ', 'happiness', 'santōṣa', 'n'], ['ದುಃಖ', 'sadness', 'duḥkha', 'n'], ['ಆಯಾಸ', 'tiredness', 'āyāsa', 'n'], ['ಕೋಪ', 'anger', 'kōpa', 'n'], ['ಚಿಂತೆ', 'worry', 'cinte', 'n'], ['ಬೇಸರ', 'boredom; sadness', 'bēsara', 'n'], ['ಭಯ', 'fear', 'bhaya', 'n'], ['ಆಶ್ಚರ್ಯ', 'surprise', 'āścarya', 'n']],
  sum: 'feelings with ನನಗೆ (to me): ನನಗೆ ಆಯಾಸ ಆಗಿದೆ (I’m tired), ನನಗೆ ಕೋಪ ಬಂತು (I got angry), ನನಗೆ ಬೇಸರ ಆಗಿದೆ (I’m bored); ಏನಾಯಿತು? (what happened?).',
  body: ['**Feelings “to me”**: *ನನಗೆ ಸಂತೋಷ ಆಯಿತು* (I was glad), *ನನಗೆ ಆಯಾಸ ಆಗಿದೆ*, *ನನಗೆ ಬೇಸರ ಆಗಿದೆ*.', '**Anger “comes”**: *ನನಗೆ ಕೋಪ ಬಂತು*; fear: *ನನಗೆ ನಾಯಿ ಕಂಡರೆ ಭಯ* (I’m afraid when I see a dog).', '**What happened?** *ಏನಾಯಿತು?*'],
  ex: [['ಏನಾಯಿತು? — ನನಗೆ ಸ್ವಲ್ಪ ಆಯಾಸ ಆಗಿದೆ.', 'ēnāyitu? — nanage svalpa āyāsa āgide. — What happened? I’m a bit tired.'], ['ನನಗೆ ನಾಯಿ ಕಂಡರೆ ಭಯ.', 'nanage nāyi kaṇḍare bhaya. — I’m afraid of dogs.']],
  drills: [{ p: 'fear: ___', a: ['ಭಯ', 'bhaya'] }, { p: 'What happened?: ___?', a: ['ಏನಾಯಿತು', 'ēnāyitu', 'enayitu', 'enaytu'] }, { p: 'anger: ___', a: ['ಕೋಪ', 'kōpa', 'kopa'] }] });

export const EXT_EMOTIONS_4 = { mt, lb, fy, lat, yi, tg, kk, ky, tt, mn, ps, ckb, kmr, ht, gu, pa, ml, kn };
