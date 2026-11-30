// C2 for Latin (unit 11): reading the classics with attention to style, rhetoric and verse. The reading texts are short,
// exact passages of public-domain classical authors (Seneca, Catullus) with original LanguageForge translations; the rest
// (examples, dialogue, role-play, model answers) is original Latin written for LanguageForge, pending specialist review.
import { V } from './_make.js';

const lat = {
  units: [
    { n: 11, level: 'C2', title: 'Reading the classics: style, rhetoric and verse', goal: 'Read classical prose and verse with attention to style, discuss it in Latin, and write in a classical manner.', can: ['Recognise rhetorical figures: anaphora, tricolon, chiasmus, litotes, asyndeton, the rhetorical question', 'Read verse: poetic word order, the gerundive of obligation, the basics of the dactylic hexameter', 'Read authentic passages of Seneca and Catullus, and imitate Seneca and Cicero in your own Latin'] },
  ],
  vocab: [
    V('vindicare', 'to claim; to set free', 'v', 'academic', 11), V('iactura', 'loss', 'n', 'academic', 11, { gen: 'f' }),
    V('neglegentia', 'carelessness', 'n', 'academic', 11, { gen: 'f' }), V('eripere', 'to snatch away', 'v', 'academic', 11),
    V('effluere', 'to flow away; to slip away', 'v', 'academic', 11), V('aestimare', 'to value; to rate', 'v', 'academic', 11),
    V('as', 'an as (a copper coin); something worthless (gen. assis)', 'n', 'academic', 11, { gen: 'm' }), V('severus', 'stern; strict', 'adj', 'academic', 11),
    V('perpetuus', 'everlasting; continuous', 'adj', 'academic', 11), V('carpere', 'to pluck; to enjoy', 'v', 'academic', 11),
    V('tandem', 'at last; (in questions) pray, then', 'adv', 'academic', 11), V('audacia', 'boldness; recklessness', 'n', 'academic', 11, { gen: 'f' }),
    V('otium', 'leisure', 'n', 'academic', 11, { gen: 'n' }), V('sententia', 'opinion; maxim', 'n', 'academic', 11, { gen: 'f' }),
  ],
  grammar: [
    { id: 'lat-c2-style', u: 11, level: 'C2', title: 'Style: rhetorical figures', summary: 'Classical prose persuades through form: anaphora (quaedam … quaedam …), tricolon (three parallel members), chiasmus (ABBA), litotes (non ignarus = well aware), asyndeton (veni, vidi, vici) and the rhetorical question (Quo usque tandem…?).',
      body: ['**Anaphora** repeats an opening word: Seneca’s *quaedam tempora eripiuntur nobis, quaedam subducuntur, quaedam effluunt*. **Tricolon** groups three parallel members, often growing in length.',
        '**Asyndeton** drops the conjunctions for speed: *Veni, vidi, vici* (Caesar’s saying, reported by Suetonius and Plutarch). **Chiasmus** reverses the order of parallel elements (A B B A).',
        '**Litotes** affirms by denying the opposite: *non ignarus* (fully aware), *haud parvus* (very great), *non nihil* (something considerable). Translate the force, not only the words.',
        '**Rhetorical question**: Cicero’s first speech against Catiline opens *Quo usque tandem abutere, Catilina, patientia nostra?* (How long, Catiline, will you go on abusing our patience?).'],
      examples: [['Veni, vidi, vici.', 'I came, I saw, I conquered. (Caesar’s saying: asyndeton and tricolon)'], ['Quo usque tandem abutere, Catilina, patientia nostra?', 'How long, Catiline, will you go on abusing our patience? (Cicero: rhetorical question)'], ['Non ignarus sum quid agas.', 'I am well aware of what you are doing. (litotes)']],
      drills: [{ p: 'Litotes, "well aware": non ___', a: ['ignarus'] }, { p: 'Caesar’s asyndeton: Veni, vidi, ___', a: ['vici'] }, { p: 'Cicero: Quo usque tandem abutere, Catilina, ___ nostra?', a: ['patientia'] }, { p: 'Seneca’s anaphora: quaedam eripiuntur, ___ subducuntur', a: ['quaedam'] }],
      mistakes: [{ wrong: 'non ignarus = “not ignorant” (and no more)', right: 'non ignarus = “fully aware”', why: 'Litotes affirms strongly by denying the opposite; a flat translation loses the force.' }] },
    { id: 'lat-c2-verse', u: 11, level: 'C2', title: 'Reading verse: word order, the gerundive and metre', summary: 'Latin verse separates words that belong together, uses the gerundive of obligation (nox … dormienda = a night to be slept), and follows metres such as the dactylic hexameter (six feet) and Catullus’s hendecasyllable (eleven syllables).',
      body: ['**Word order**: adjectives and nouns are often separated (hyperbaton) and verbs placed for emphasis; read the endings, not the order.',
        '**Gerundive of obligation**: *nox est perpetua una dormienda* (there is one everlasting night that must be slept); the agent goes in the dative: *omnibus dormienda est*.',
        '**Metre**: the dactylic hexameter of epic has six feet (dactyls ‒ ⏑ ⏑ or spondees ‒ ‒, the last foot ‒ ×). Catullus 5 is in hendecasyllables. Elision joins a final vowel to the next word’s initial vowel: *atque amemus*.',
        '**Horace’s carpe diem** (Odes 1.11) uses *carpere* (to pluck fruit or flowers): enjoy the day as it ripens, *quam minimum credula postero* (trusting as little as possible in tomorrow).'],
      examples: [['Nox est perpetua una dormienda.', 'There is one everlasting night to be slept. (Catullus: gerundive of obligation)'], ['Carpe diem, quam minimum credula postero.', 'Pluck the day, trusting as little as possible in tomorrow. (Horace)'], ['Gallia est omnis divisa in partes tres.', 'Gaul as a whole is divided into three parts. (Caesar: plain historical prose for contrast)']],
      drills: [{ p: 'Gerundive of obligation (to be slept): nox … una ___', a: ['dormienda'] }, { p: 'Feet in a dactylic hexameter: ___', a: ['sex', '6', 'six'] }, { p: 'Horace: carpe ___', a: ['diem'] }, { p: 'Catullus: Vivamus, mea Lesbia, atque ___', a: ['amemus'] }],
      mistakes: [{ wrong: 'carpe diem = “hurry, seize the day”', right: 'carpe diem = “pluck the day” (enjoy the present)', why: '*Carpere* is to pluck fruit or flowers; Horace’s image is of harvesting the present, not of rushing.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'De epistula Senecae', lines: [
      ['A', 'Legistine epistulam primam Senecae?', 'Have you read Seneca’s first letter?'],
      ['B', 'Legi, et me paene pudet. Totum diem in telephono perdidi.', 'I have, and I’m almost ashamed. I wasted the whole day on my phone.'],
      ['A', '"Turpissima tamen est iactura quae per neglegentiam fit." Seneca te reprehendisset.', '"Yet the most shameful loss is the one that comes from carelessness." Seneca would have scolded you.'],
      ['B', 'Fortasse. Sed Seneca ipse divitissimus erat et otio abundabat.', 'Perhaps. But Seneca himself was extremely rich and had plenty of leisure.'],
      ['A', 'Non ignoro. Nihilo minus sententia vera est: tempus nostrum non est infinitum.', 'I am well aware. Nevertheless, the maxim is true: our time is not infinite.'],
      ['B', 'Recte dicis. Carpamus igitur diem, sed post cenam.', 'You are right. Let us pluck the day, then, but after dinner.']],
      qs: [{ q: 'Why is B ashamed?', a: ['B wasted the day on the phone'] }, { q: 'What does A quote?', a: ['Seneca on the shameful loss through carelessness'] }, { q: 'What objection does B raise about Seneca?', a: ['he was very rich and had leisure'] }, { q: 'Why is B’s last line funny?', a: ['seize the day, but after dinner', 'procrastination'] }] },
  ],
  scenarios: [
    { title: 'At a Latin conversation circle', level: 'C2', setting: 'A circulus Latinus (Latin conversation group) at a university. You defend your reading of Catullus 5 against a sceptical member.', goal: 'Argue in Latin, quote the text, concede a point and conclude politely.',
      turns: [
        { bot: ['Catullus nihil aliud nisi oscula cupit. Num hoc est poema magnum?', 'Catullus wants nothing but kisses. Is this really a great poem?'], kw: [['immo', 'non solum', 'sed etiam', 'nox', 'morte']], model: ['Immo! Non solum de osculis loquitur, sed etiam de morte: "nox est perpetua una dormienda."', 'On the contrary! He speaks not only of kisses but also of death: "there is one everlasting night to be slept."'] },
        { bot: ['At senes severos irridet. Nonne hoc puerile est?', 'But he mocks the stern old men. Isn’t that childish?'], kw: [['fateor', 'tamen', 'assis', 'pluris', 'famam']], model: ['Fateor eum ludere. Tamen "rumores senum severiorum unius aestimemus assis" ostendit amorem pluris esse quam famam.', 'I admit he is playing. Yet "let us value the gossip of the sterner old men at a single penny" shows that love is worth more than reputation.'] },
        { bot: ['Quid igitur poeta nos docet?', 'So what does the poet teach us?'], kw: [['vitam', 'brevem', 'vivamus', 'amemus', 'dum licet']], model: ['Vitam brevem esse; itaque vivamus atque amemus, dum licet.', 'That life is short; so let us live and love while we may.'] },
        { bot: ['Bene disputasti. Fortasse mihi poema iterum legendum est.', 'Well argued. Perhaps I must read the poem again.'], kw: [['gratias', 'libenter', 'proximo', 'Horatio']], model: ['Gratias tibi ago. Proximo circulo libenter de Horatio disputabimus.', 'Thank you. At the next circle we will gladly debate Horace.'] },
      ] },
  ],
  texts: [
    { title: 'Seneca, Epistulae morales 1.1', level: 'C2', kind: 'Letter (Seneca, 1st century AD)', source: 'Seneca, Epistulae morales ad Lucilium 1.1 (Latin text public domain; translation by LanguageForge)', license: 'Public domain text; original translation',
      paras: [['Ita fac, mi Lucili: vindica te tibi, et tempus quod adhuc aut auferebatur aut subripiebatur aut excidebat collige et serva.', 'Do this, my Lucilius: claim yourself for yourself, and gather and keep the time that until now was being taken from you, stolen from you or simply slipping away.'],
        ['Persuade tibi hoc sic esse ut scribo: quaedam tempora eripiuntur nobis, quaedam subducuntur, quaedam effluunt.', 'Convince yourself that it is as I write: some of our time is snatched from us, some is stolen, some flows away.'],
        ['Turpissima tamen est iactura quae per neglegentiam fit.', 'Yet the most shameful loss is the one that comes from carelessness.']],
      qs: [{ q: 'What does Seneca tell Lucilius to do with his time?', a: ['gather and keep it', 'claim it for himself'] }, { q: 'Name the three ways time is lost.', a: ['snatched, stolen, slips away', 'taken, stolen, flows away'] }, { q: 'Which loss is the most shameful?', a: ['loss through carelessness'] }, { q: 'Which rhetorical figure repeats "quaedam"?', a: ['anaphora'] }] },
    { title: 'Catullus 5.1–6', level: 'C2', kind: 'Poem (Catullus, 1st century BC)', source: 'Catullus, Carmina 5, lines 1–6 (Latin text public domain; translation by LanguageForge)', license: 'Public domain text; original translation',
      paras: [['Vivamus, mea Lesbia, atque amemus,', 'Let us live, my Lesbia, and let us love,'],
        ['rumoresque senum severiorum', 'and all the gossip of the sterner old men'],
        ['omnes unius aestimemus assis!', 'let us value at a single penny!'],
        ['Soles occidere et redire possunt:', 'Suns can set and rise again:'],
        ['nobis cum semel occidit brevis lux,', 'for us, once our brief light has set,'],
        ['nox est perpetua una dormienda.', 'there is one everlasting night to be slept.']],
      qs: [{ q: 'How much are the old men’s rumours worth to Catullus?', a: ['a single penny', 'one as', 'nothing'] }, { q: 'What contrast does Catullus draw?', a: ['suns rise again but we do not', 'the sun returns, our light does not'] }, { q: 'What is "brevis lux"?', a: ['our short life', 'life'] }, { q: 'What grammatical form is "dormienda"?', a: ['gerundive', 'gerundive of obligation'] }] },
  ],
  writing: [
    { id: 'lat-c2-epistula', level: 'C2', prompt: 'Write a short letter in Latin (150–250 words) in the manner of Seneca, advising a friend how to use time well.', sub: 'Open with "N. suo salutem", use at least one tricolon, one anaphora and one rhetorical question, a gerundive of obligation, and close with "Vale."', use: ['vindicare', 'tandem', 'otium', 'neglegentia', 'carpere', 'iactura'],
      model: ['Marcus Gaio suo salutem. Quaeris quomodo vivendum sit. Respondebo breviter, nam tempus, ut scis, breve est. Multos dies in rebus inanibus perdimus: alios in telephono, alios in querelis, alios in somno nimio. Quo usque tandem, mi Gai, horas tuas aliis dabis? Vindica te tibi! Non dico semper esse laborandum; otium quoque necessarium est. Sed aliud est otium, aliud neglegentia. Otium animum reficit; neglegentia vitam consumit. Cotidie aliquid legendum est, aliquid scribendum, aliquid cogitandum. Si hoc feceris, invenies te non pauperem temporis esse, sed divitem. Memento verborum Horati: carpe diem, quam minimum credula postero. Nox enim perpetua, ut Catullus ait, omnibus dormienda est. Turpissima autem iactura est quae nostra culpa fit. Itaque incipe hodie, non cras. Vale.',
        'Marcus greets his Gaius. You ask how one should live. I shall answer briefly, for time, as you know, is short. We waste many days on empty things: some on the phone, some on complaints, some on too much sleep. How long, my Gaius, will you go on giving your hours to others? Claim yourself for yourself! I do not say one must always work; leisure too is necessary. But leisure is one thing, carelessness another. Leisure restores the mind; carelessness consumes life. Every day something must be read, something written, something thought over. If you do this, you will find that you are not poor in time but rich. Remember Horace’s words: pluck the day, trusting as little as possible in tomorrow. For, as Catullus says, one everlasting night must be slept by all. But the most shameful loss is the one that comes through our own fault. So begin today, not tomorrow. Farewell.'] },
    { id: 'lat-c2-oratio', level: 'C2', prompt: 'Write a short speech in Latin (120–200 words) in the style of Cicero, attacking a modern vice (wasting time online, noise in the city, or gossip).', sub: 'Begin with a rhetorical question modelled on "Quo usque tandem…?", use anaphora, a tricolon, litotes (non ignarus, haud parvus) and end with an exhortation in the subjunctive.', use: ['tandem', 'audacia', 'aestimare', 'severus'],
      model: ['Quo usque tandem, cives, telephonis nostris abutemur? Quam diu etiam haec machinula nos eludet? Non ignari sumus quantum temporis cotidie perdamus. Mane telephonum spectamus, meridie telephonum spectamus, vesperi telephonum spectamus. Amicos neglegimus, libros neglegimus, nosmet ipsos neglegimus. O tempora, o mores! Haud parva est haec audacia machinarum, quae animos nostros captivos tenent. Neque tamen machinas accuso, sed nos ipsos, qui eas pluris aestimamus quam homines. Severi sint parentes, severi magistri, sed severissimi nobis ipsis simus. Deponamus igitur telephona, aperiamus libros, loquamur inter nos. Vivamus, cives, dum licet!',
        'How long, citizens, shall we go on abusing our phones? How much longer will this little machine make fools of us? We are well aware how much time we waste every day. In the morning we look at the phone, at noon we look at the phone, in the evening we look at the phone. We neglect our friends, we neglect books, we neglect ourselves. Oh the times, oh the customs! No small thing is this boldness of the machines, which hold our minds captive. Yet I do not accuse the machines but ourselves, who value them more than people. Let parents be strict, let teachers be strict, but let us be strictest with ourselves. Let us therefore put down our phones, open our books and talk with one another. Let us live, citizens, while we may!'] },
  ],
};

export const EXT_C2_P = { lat };
