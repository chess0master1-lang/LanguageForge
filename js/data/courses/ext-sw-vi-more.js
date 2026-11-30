// Swahili units 12–13 and Vietnamese units 12–13: more noun classes and the imperative (Swahili); possession with
// của and commands with hãy / đừng / nhé (Vietnamese). Authored for LanguageForge (original examples); pending
// native-speaker review.
import { V } from './_make.js';

const sw = {
  units: [
    { n: 12, level: 'A2', title: 'More noun classes: m-/mi-, ji-/ma-, n-/n-', goal: 'Recognise and agree with three more noun classes.', can: ['Use mti / miti, tunda / matunda, nyumba / nyumba', 'Make adjectives agree: mti mrefu, miti mirefu', 'Use the matching verb prefixes u-, i-, li-, ya-'] },
    { n: 13, level: 'A2', title: 'Commands and requests', goal: 'Give instructions politely.', can: ['Form the imperative: soma!, someni!', 'Use the subjunctive for polite requests: tafadhali usome', 'Use usi- for “don’t”'] },
  ],
  vocab: [
    V('mti', 'tree', 'n', 'nature', 12, { forms: ['miti'] }), V('mji', 'town', 'n', 'travel', 12, { forms: ['miji'] }), V('mlango', 'door', 'n', 'home', 12, { forms: ['milango'] }),
    V('tunda', 'fruit', 'n', 'food', 12, { forms: ['matunda'] }), V('gari', 'car', 'n', 'travel', 12, { forms: ['magari'] }),
    V('ndizi', 'banana (n-class)', 'n', 'food', 12, {}), V('-refu', 'long; tall (adjective stem)', 'adj', 'grammar', 12, {}),
    V('soma', 'read!', 'v', 'grammar', 13, { forms: ['someni'] }), V('njoo', 'come! (irregular)', 'v', 'grammar', 13, { forms: ['njooni'] }), V('nenda', 'go! (irregular)', 'v', 'grammar', 13, { forms: ['nendeni'] }),
    V('usijali', 'don’t worry', 'phrase', 'emotions', 13, {}), V('subiri kidogo', 'wait a little', 'phrase', 'essentials', 13, {}),
  ],
  grammar: [
    { id: 'sw-classes-3-10', u: 12, level: 'A2', title: 'Noun classes m-/mi-, ji-/ma- and n-/n-', summary: 'm-/mi- (mti / miti, trees and many objects), ji-/ma- (tunda / matunda, fruits, big or abstract things), n-/n- (nyumba / nyumba, many everyday nouns). Adjectives and verbs agree.',
      body: ['**m- / mi-** (classes 3/4): trees, plants and many objects: *mti / miti, mji / miji, mlango / milango*. Agreement: *mti mrefu, miti mirefu*; verb prefix *u-* (sg) / *i-* (pl): *mti umeanguka, miti imeanguka*.', '**ji- / ma-** (classes 5/6): fruits, many objects, augmentatives and loanwords; often no prefix in the singular: *tunda / matunda, jina / majina, gari / magari*. Agreement: *tunda zuri, matunda mazuri*; verb prefix *li-* / *ya-*.', '**n- / n-** (classes 9/10): many everyday nouns, same form in singular and plural: *nyumba, ndizi, kahawa*. Adjectives often take n-: *nyumba nzuri* (a nice house / nice houses); verb prefix *i-* (sg) / *zi-* (pl).'],
      examples: [['Miti mirefu iko karibu na nyumba yetu.', 'Tall trees are near our house.'], ['Matunda haya ni mazuri sana.', 'These fruits are very good.']],
      mistakes: [{ wrong: 'miti mrefu', right: 'miti mirefu', why: 'The adjective agrees with the plural mi- class.' }],
      drills: [{ p: 'trees: ___', a: ['miti'] }, { p: 'tall trees: miti ___', a: ['mirefu'] }, { p: 'fruits: ___', a: ['matunda'] }, { p: 'cars: ___', a: ['magari'] }] },
    { id: 'sw-imperative', u: 13, level: 'A2', title: 'The imperative and polite requests', summary: 'Singular = the verb stem: soma! (read!); plural adds -eni: someni!; polite = subjunctive: tafadhali usome; don’t = usi- + subjunctive: usijali.',
      body: ['**Singular**: the bare stem: *soma!* (read!), *kaa!* (sit!), *sikiliza!* (listen!). Irregular: *njoo* (come), *nenda* (go), *lete* (bring).', '**Plural**: change final -a to **-eni**: *someni!, kaeni!*; *njooni, nendeni*.', '**Polite**: the subjunctive with *tafadhali*: *Tafadhali usome* (please read), *Tafadhali ukae* (please sit).', '**Negative**: *usi-* + subjunctive (-e): *usijali* (don’t worry), *usiende* (don’t go); plural *msi-*: *msiende*.'],
      examples: [['Njoo hapa, ukae kidogo!', 'Come here and sit for a bit!'], ['Usijali, kila kitu kitakuwa sawa.', 'Don’t worry, everything will be fine.']],
      drills: [{ p: 'Read! (sg): ___', a: ['soma'] }, { p: 'Read! (pl): ___', a: ['someni'] }, { p: 'Come! (sg): ___', a: ['njoo'] }, { p: 'Don’t worry: ___', a: ['usijali'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A2', title: 'At the market', lines: [['A', 'Ndizi hizi ni bei gani?', 'How much are these bananas?'], ['B', 'Shilingi mia tano kwa tano. Matunda haya ni matamu sana.', 'Five hundred shillings for five. This fruit is very sweet.'], ['A', 'Sawa, nipe kumi.', 'OK, give me ten.']],
      qs: [{ q: 'How many bananas does A want?', a: ['ten', '10'] }, { q: 'How much for five?', a: ['500 shillings', 'five hundred shillings', '500'] }] },
  ],
};

const vi = {
  units: [
    { n: 12, level: 'A1', title: 'Whose? của', goal: 'Say whose something is.', can: ['Use noun + (của) + person: nhà của tôi', 'Drop của with close relationships: mẹ tôi', 'Ask của ai?'] },
    { n: 13, level: 'A2', title: 'Commands, requests & softeners', goal: 'Ask and tell people to do things politely.', can: ['Use hãy for encouragement', 'Use đừng for “don’t”', 'Soften with nhé, đi, giùm and làm ơn'] },
  ],
  vocab: [
    V('của', 'of; belonging to', 'prep', 'grammar', 12, {}), V('của ai', 'whose?', 'phrase', 'grammar', 12, {}), V('cái này', 'this (thing)', 'phrase', 'grammar', 12, {}),
    V('xe máy', 'motorbike', 'n', 'travel', 12, {}), V('điện thoại', 'phone', 'n', 'tech', 12, {}),
    V('hãy', 'do … (encouraging command)', 'adv', 'grammar', 13, {}), V('đừng', 'don’t', 'adv', 'grammar', 13, {}), V('nhé', 'OK? (friendly softener at the end)', 'part', 'grammar', 13, {}),
    V('đi', 'go; (at the end) come on, do it', 'part', 'grammar', 13, { id: 'di-particle' }), V('làm ơn', 'please (lit. do a favour)', 'phrase', 'essentials', 13, {}), V('giùm', 'for me (softener after a verb)', 'part', 'grammar', 13, {}),
    V('lo', 'to worry', 'v', 'emotions', 13, {}),
  ],
  grammar: [
    { id: 'vi-cua', u: 12, level: 'A1', title: 'Possession with của', summary: 'Thing + của + owner: điện thoại của tôi (my phone); with family and close ties của is usually dropped: mẹ tôi (my mother); whose? = của ai?',
      body: ['Put the owner **after** the thing, joined by **của**: *nhà của tôi* (my house), *xe máy của anh ấy* (his motorbike).', 'With family members and close relationships **của** is usually dropped: *mẹ tôi* (my mother), *bạn tôi* (my friend), *công ty chúng tôi* (our company).', 'Question: *Cái này của ai?* (Whose is this?) — *Của tôi* (Mine).'],
      examples: [['Điện thoại này là của chị tôi.', 'This phone is my older sister’s.'], ['Cái xe máy đỏ kia của ai?', 'Whose is that red motorbike?']],
      drills: [{ p: 'my phone: điện thoại ___ tôi', a: ['của', 'cua'] }, { p: 'Whose? ___ ai?', a: ['của', 'cua'] }] },
    { id: 'vi-commands', u: 13, level: 'A2', title: 'Commands, requests and softeners', summary: 'hãy + verb (encouraging), đừng + verb (don’t), verb + đi (go on, do it), + nhé (friendly OK?), làm ơn / giùm (please, for me).',
      body: ['Bare verbs sound abrupt, so Vietnamese adds words: **hãy** before the verb encourages (*Hãy cố gắng!* — try hard!), **đừng** forbids (*Đừng lo!* — don’t worry).', 'Sentence-final particles: **đi** urges (*Ăn đi!* — go on, eat!), **nhé** makes it friendly (*Mai gặp nhé!* — see you tomorrow, OK?).', 'Politeness: **làm ơn** (please), **giùm / giúp** after the verb (for me): *Mở cửa giùm tôi* (please open the door for me). Use the right kinship pronoun for the person, e.g. *anh, chị, em*.'],
      examples: [['Đừng lo, mọi chuyện sẽ ổn thôi.', 'Don’t worry, everything will be fine.'], ['Chị làm ơn nói chậm lại giùm em.', 'Could you please speak more slowly for me? (to an older woman)']],
      drills: [{ p: 'Don’t worry: ___ lo', a: ['đừng', 'dung'] }, { p: 'See you tomorrow, OK? Mai gặp ___', a: ['nhé', 'nhe'] }, { p: 'Go on, eat! Ăn ___', a: ['đi', 'di'] }] },
  ],
  dialogues: [
    { u: 12, level: 'A1', title: 'Whose phone?', lines: [['A', 'Điện thoại này của ai?', 'Whose phone is this?'], ['B', 'Của anh Nam. Anh ấy để quên ở đây.', 'It’s Nam’s. He left it here.'], ['A', 'Để em gọi cho anh ấy nhé.', 'Let me call him, OK?']],
      qs: [{ q: 'Whose phone is it?', a: ['nam’s', 'nam', 'anh nam'] }] },
  ],
};

export const EXT_SW_VI_MORE = { sw, vi };
