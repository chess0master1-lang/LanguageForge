import { depthBlock } from './_depth.js';

// Ancient (Attic) Greek B2 → C1 depth: concession and purpose (καίπερ, ἵνα, ὥστε), structuring an argument (μέν … δέ),
// hedging (ἴσως, δοκεῖ, λέγεται) and Socratic disagreement, with a C1 prose passage. Original examples authored for
// LanguageForge; awaiting expert review.
export const EXT_DEPTH_GRC = depthBlock('grc', 14, {
  conn: { label: 'καίπερ, ἵνα, ὥστε', can: ['Use καίπερ + participle for concession', 'Use ἵνα / ὅπως (purpose) and ὥστε (result)', 'Use οὖν, ἀλλά, ἔτι δέ'],
    words: [['καίπερ', 'although (+ participle)', 'part', 'kaiper'], ['ὥστε', 'so that (result)', 'conj', 'hōste'], ['ἔτι δέ', 'and moreover', 'phrase', 'eti de']],
    summary: 'καίπερ ὕοντος, ἐξήλθομεν (although it was raining, we went out); πρῲ ἀνίσταμαι ἵνα μὴ ὑστερίζω (I get up early so as not to be late).',
    body: ['**Concession**: *καίπερ* + participle, often a genitive absolute: *καίπερ ὕοντος* (although it was raining).', '**Purpose and result**: *ἵνα / ὅπως* + subjunctive (negative *μή*) for purpose; *ὥστε* + infinitive or indicative for result. A future participle can also express purpose: *ἐξήλθομεν περιπατήσοντες*.', '**Linking**: *οὖν* (so), *ἀλλά* (but), *ἔτι δέ* (and moreover).'],
    ex: [['καίπερ ὕοντος, ἐξήλθομεν περιπατήσοντες.', 'kaiper hyontos, exēlthomen peripatēsontes. — Although it was raining, we went out to walk.'], ['πρῲ ἀνίσταμαι ἵνα μὴ ὑστερίζω.', 'prō anistamai hina mē hysterizō. — I get up early so as not to be late.']],
    drills: [['in order that: ___', ['ἵνα', 'hina', 'ὅπως']], ['although (+ participle): ___', ['καίπερ', 'kaiper']]] },
  arg: { can: ['Balance points with μέν … δέ', 'Use πρῶτον μέν … ἔπειτα δέ and ἐμοὶ δοκεῖ'],
    words: [['πρῶτον μέν', 'first of all', 'phrase', 'prōton men'], ['ἔπειτα δέ', 'and next', 'phrase', 'epeita de'], ['ἐμοὶ δοκεῖ', 'it seems to me; in my view', 'phrase', 'emoi dokei']],
    summary: 'πρῶτον μὲν … ἔπειτα δέ …; ὁ μὲν … ὁ δέ …; ἐμοὶ δοκεῖ; ὡς ἐν κεφαλαίῳ εἰπεῖν (to put it in a nutshell).',
    body: ['**Ordering**: *πρῶτον μέν …, ἔπειτα δέ …, τελευταῖον δέ …*.', '**Balancing**: the particles *μέν … δέ* set two clauses side by side; they are the backbone of Greek argument.', '**Positioning**: *ἐμοὶ δοκεῖ* (in my view), *οὖν* (so), *ὡς ἐν κεφαλαίῳ εἰπεῖν* (in a nutshell).'],
    ex: [['ἡ μὲν μεγάλη πόλις ἔργα παρέχει, ὁ δὲ βίος ἐκεῖ πολυτελής ἐστιν.', 'hē men megalē polis erga parechei, ho de bios ekei polytelēs estin. — The great city offers work, but life there is costly.'], ['ἐμοὶ δοκεῖ ἡ παιδεία πάντων μέγιστον εἶναι.', 'emoi dokei hē paideia pantōn megiston einai. — In my view, education is the greatest thing of all.']],
    drills: [['the balancing pair: μέν … ___', ['δέ', 'de']], ['in my view: ἐμοὶ ___', ['δοκεῖ', 'dokei']]] },
  hedge: { label: 'ἴσως, ὡς ἔοικε, λέγεται', can: ['Use ἴσως and ὡς ἔοικε', 'Use δοκεῖ / λέγεται + infinitive (personal construction)'],
    words: [['ἴσως', 'perhaps', 'adv', 'isōs'], ['ὡς ἔοικε', 'as it seems', 'phrase', 'hōs eoike'], ['λέγεται', 'is said (to)', 'v', 'legetai']],
    summary: 'ἴσως (perhaps); ὡς ἔοικε (as it seems); πλούσιος εἶναι δοκεῖ (he seems to be rich); λέγεται + infinitive (is said to …).',
    body: ['**Probability**: *σαφῶς* (clearly), *ἴσως* (perhaps), *τάχ’ ἄν* + optative (perhaps it would).', '**Seeming**: *δοκεῖ* + infinitive, personal: *πλούσιος εἶναι δοκεῖ*; *ὡς ἔοικε* (as it seems).', '**Hearsay**: *λέγεται* + infinitive: *τὸ ἱερὸν τοῦτο χίλια ἔτη γεγονέναι λέγεται*.'],
    ex: [['τὸ ἱερὸν τοῦτο χίλια ἔτη γεγονέναι λέγεται.', 'to hieron touto chilia etē gegonenai legetai. — This temple is said to be a thousand years old.'], ['πλούσιος εἶναι δοκεῖ.', 'plousios einai dokei. — He seems to be rich.']],
    drills: [['perhaps: ___', ['ἴσως', 'isōs', 'isos']], ['is said (to): ___', ['λέγεται', 'legetai']]] },
  dis: { label: 'ἀληθῆ μὲν λέγεις, ἀλλ’', can: ['Concede with ἀληθῆ μὲν λέγεις, ἀλλ’ …', 'Disagree with οὐ πάνυ μοι δοκεῖ'],
    words: [['οὐ πάνυ', 'not at all; not quite', 'phrase', 'ou pany']],
    summary: 'ἀληθῆ μὲν λέγεις, ἀλλ’ … (what you say is true, but …); οὐ πάνυ μοι δοκεῖ (I don’t quite think so).',
    body: ['**Concede, then counter**: *ἀληθῆ μὲν λέγεις, ἀλλ’ …*, *ἔστω* (granted).', '**Disagree politely**: *οὐ πάνυ μοι δοκεῖ*, *ἄλλως πως οἶμαι* (I think somewhat otherwise).', '**Steer the discussion**: *ἀλλ’ ἐπανέλθωμεν ἐπὶ τὸ προκείμενον* (but let us return to the matter in hand).'],
    ex: [['ἀληθῆ μὲν λέγεις, ἀλλ’ οὐ πάνυ μοι δοκεῖ.', 'alēthē men legeis, all’ ou pany moi dokei. — What you say is true, but I don’t quite think so.'], ['ἀλλ’ ἐπανέλθωμεν ἐπὶ τὸ προκείμενον.', 'all’ epanelthōmen epi to prokeimenon. — But let us return to the matter in hand.']],
    drills: [['granted: ___', ['ἔστω', 'estō', 'esto']], ['not quite: οὐ ___', ['πάνυ', 'pany', 'panu']]] },
  text: { title: 'Περὶ παιδείας: γνώμη', paras: [
    ['ἡ μὲν τῶν βιβλίων ἀνάγνωσις πολλὰ διδάσκει, ἡ δὲ τοῦ διδασκάλου συνουσία ἔτι πλείω.', 'hē men tōn bibliōn anagnōsis polla didaskei, hē de tou didaskalou synousia eti pleiō. — Reading books teaches much, but time spent with a teacher teaches still more.'],
    ['καίπερ πολλὰ ἐκ τῶν γεγραμμένων μανθάνοντες, οὐδὲν τοῦ διδασκάλου ἀντάξιον εὑρίσκομεν.', 'kaiper polla ek tōn gegrammenōn manthanontes, ouden tou didaskalou antaxion heuriskomen. — Although we learn much from what is written, we find nothing worth as much as the teacher.'],
    ['ἐμοὶ οὖν δοκεῖ ἄριστον εἶναι ἀμφότερα συνάπτειν.', 'emoi oun dokei ariston einai amphotera synaptein. — So in my view it is best to join both.']] },
});
