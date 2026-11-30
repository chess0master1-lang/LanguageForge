// Turkish units 14–15: the imperative and optative; the converbs -ken, -meden and -dikçe.
// Authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const tr = {
  units: [
    { n: 14, level: 'A2', title: 'Commands, “let’s” and wishes', goal: 'Give commands politely and suggest doing things together.', can: ['Use gel!, gelin!, geliniz', 'Say gidelim (let’s go) and gideyim mi? (shall I go?)', 'Say let him / let them: gelsin, gelsinler'] },
    { n: 15, level: 'B1', title: 'While, without, the more: -ken, -meden, -dikçe', goal: 'Join actions with Turkish converbs.', can: ['Say eve giderken (while going home)', 'Say kahvaltı etmeden (without having breakfast)', 'Say çalıştıkça (the more one works)'] },
  ],
  vocab: [
    V('gel', 'come! (sen)', 'v', 'grammar', 14, { forms: ['gelin', 'geliniz'] }), V('otur', 'sit! (sen)', 'v', 'grammar', 14, { forms: ['oturun'] }), V('bak', 'look! (sen)', 'v', 'grammar', 14, { forms: ['bakın'] }),
    V('gidelim', 'let’s go', 'phrase', 'grammar', 14, {}), V('yapalım', 'let’s do (it)', 'phrase', 'grammar', 14, {}), V('gelsin', 'let him / her come', 'phrase', 'grammar', 14, {}),
    V('merak etme', 'don’t worry (sen)', 'phrase', 'emotions', 14, {}), V('buyurun', 'please; go ahead; here you are', 'interj', 'essentials', 14, {}),
    V('-ken', 'while (converb)', 'part', 'grammar', 15, {}), V('-meden', 'without …ing; before (converb)', 'part', 'grammar', 15, {}), V('-dikçe', 'the more …; whenever (converb)', 'part', 'grammar', 15, {}),
    V('kahvaltı', 'breakfast', 'n', 'food', 15, {}), V('öğrenmek', 'to learn', 'v', 'school', 15, {}),
  ],
  grammar: [
    { id: 'tr-imperative-optative', u: 14, level: 'A2', title: 'The imperative and optative', summary: 'sen: the stem (gel!); siz: -(y)in / -(y)iniz (gelin, geliniz); let’s: -(y)elim (gidelim); shall I…?: -(y)eyim mi?; let him / them: -sin / -sinler.',
      body: ['**sen** (you, informal): the bare stem: *Gel! Otur! Bak!* Negative: *-me*: *Gelme! Merak etme!*', '**siz** (you, plural or polite): **-(y)in**, more formal **-(y)iniz**: *Gelin! Oturun lütfen. Lütfen bekleyiniz.*', '**Let’s**: **-(y)elim / -(y)alım**: *Gidelim! Bir kahve içelim.* **Shall I …?** **-(y)eyim mi?**: *Pencereyi açayım mı?*', '**Let him / her / them**: **-sin / -sinler** (with vowel harmony): *Gelsin* (let him come), *Beklesinler* (let them wait).'],
      examples: [['Buyurun, oturun lütfen!', 'Please, do sit down!'], ['Hadi sinemaya gidelim!', 'Come on, let’s go to the cinema!'], ['Pencereyi açayım mı?', 'Shall I open the window?']],
      mistakes: [{ wrong: 'Gelsen!', right: 'Gel!', why: 'The sen imperative is the bare stem.' }],
      drills: [{ p: 'Come! (siz): ___', a: ['gelin', 'Gelin'] }, { p: 'Let’s go: ___', a: ['gidelim', 'Gidelim'] }, { p: 'Shall I open it? ___ mı?', a: ['açayım', 'acayim'] }, { p: 'Don’t worry (sen): merak ___', a: ['etme'] }] },
    { id: 'tr-converbs', u: 15, level: 'B1', title: 'Converbs: -ken, -meden, -dikçe', summary: '-ken = while (eve giderken); -meden = without / before (kahvaltı etmeden); -dikçe = the more / whenever (okudukça).',
      body: ['**-(y)ken** (while) attaches to a tense stem, usually the aorist or -iyor: *eve giderken* (while going home), *ders çalışırken* (while studying), and to nouns / adjectives: *çocukken* (as a child).', '**-meden / -madan** (without …ing, before …ing): *kahvaltı etmeden çıktım* (I left without having breakfast), *yatmadan önce* (before going to bed).', '**-dikçe / -dıkça** (the more …, whenever …): *Çalıştıkça öğreniyorsun* (the more you work, the more you learn), *Gördükçe seviniyorum* (whenever I see it, I’m happy).'],
      examples: [['Eve giderken markete uğradım.', 'I stopped at the supermarket on my way home.'], ['Kahvaltı etmeden evden çıkma!', 'Don’t leave the house without having breakfast!'], ['Türkçe öğrendikçe daha çok seviyorum.', 'The more Turkish I learn, the more I love it.']],
      drills: [{ p: 'while going home: eve gider___', a: ['ken'] }, { p: 'without having breakfast: kahvaltı et___', a: ['meden'] }, { p: 'the more I learn: öğren___', a: ['dikçe', 'dikce'] }] },
  ],
  dialogues: [
    { u: 14, level: 'A2', title: 'A visitor', lines: [['A', 'Hoş geldiniz! Buyurun, oturun.', 'Welcome! Please come in and sit down.'], ['B', 'Hoş bulduk. Teşekkür ederim.', 'Thank you (reply to “welcome”). Thank you.'], ['A', 'Çay içelim mi? Ben hemen getireyim.', 'Shall we have some tea? Let me bring it right away.']],
      qs: [{ q: 'What does A offer?', a: ['tea', 'çay', 'cay'] }] },
  ],
};

export const EXT_TR_MORE = { tr };
