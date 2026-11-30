import { V } from "./_make.js";

// Ancient Greek (Attic) A1 → C1: grammar units 4–13, spoken-Attic dialogues and role-plays. Authored for LanguageForge (original);
// the two quotations are from Plato (public domain). Awaiting specialist review.
const B1 = { level: "B1", goal: "Explain a problem with something you bought and choose a solution." };
const B2 = { level: "B2", goal: "Make a plan that depends on conditions and share out the tasks." };
const C1 = { level: "C1", goal: "Give a balanced opinion, answer an objection and propose a way forward." };

export const EXT_GRC = {
  grc: {
    units: [
      { n: 4, level: "A1", title: "Χαῖρε! Greetings and “to be”", goal: "Greet people and introduce yourself in Attic Greek.", can: ["Say χαῖρε, χαίρετε", "Ask τί σοι ὄνομα;", "Conjugate εἰμί"] },
      { n: 5, level: "A1", title: "The present: λύω", goal: "Say what people do.", can: ["Conjugate -ω verbs in the present", "Negate with οὐ / οὐκ / οὐχ"] },
      { n: 6, level: "A2", title: "Cases: first and second declension", goal: "Use nouns as subject, object and with prepositions.", can: ["Decline λόγος, τιμή, δῶρον", "Use εἰς, ἐν, ἐκ with their cases"] },
      { n: 7, level: "A2", title: "The past: imperfect and aorist", goal: "Talk about what happened.", can: ["Add the augment: ἔλυον, ἔλυσα", "Recognise strong aorists: ἔβην, εἶπον, εἶδον"] },
      { n: 8, level: "A2", title: "Future and commands", goal: "Make plans and give instructions.", can: ["Form the future: λύσω, γράψω", "Give commands and prohibitions: δεῦρο ἐλθέ, μὴ φοβοῦ"] },
      { n: 9, level: "B1", title: "Middle, passive and the third declension", goal: "Use middle verbs and harder nouns.", can: ["Use βούλομαι, ἔρχομαι, γίγνομαι", "Decline πόλις, σῶμα"] },
      { n: 10, level: "B1", title: "Participles, relatives and comparison", goal: "Build longer sentences.", can: ["Use ὅς, ἥ, ὅ", "Read circumstantial participles: ταῦτα εἰπών", "Compare with -τερος and ἤ"] },
      { n: 11, level: "B2", title: "Subjunctive, optative and conditions", goal: "Talk about hypotheses and purposes.", can: ["Use ἐάν + subjunctive", "Use εἰ + optative … ἄν", "Use ἵνα + subjunctive"] },
      { n: 12, level: "C1", title: "Indirect speech, particles and Plato", goal: "Read and write argued Attic prose.", can: ["Use ὅτι and the accusative + infinitive", "Use μέν … δέ, γάρ, οὖν, ἀλλά, καίτοι"] },
      { n: 13, level: "A2", title: "Family and daily life in Athens", goal: "Talk about your family and household.", can: ["Say αὕτη ἐστὶν ἡ μήτηρ μου", "Name bread, wine and the household"] },
    ],
    vocab: [
      V("χαῖρε", "hello; goodbye (to one person)", "interj", "essentials", 4, { tr: "chaire" }), V("ὄνομα", "name", "n", "essentials", 4, { tr: "onoma" }), V("τίς", "who? (τί, what?)", "pron", "essentials", 4, { tr: "tis" }), V("ναί", "yes", "adv", "essentials", 4, { tr: "nai" }), V("εὖ", "well", "adv", "essentials", 4, { tr: "eu" }),
      V("λύω", "I loose; I free", "v", "grammar", 5, { tr: "lyō" }), V("παιδεύω", "I educate", "v", "school", 5, { tr: "paideuō" }), V("γράφω", "I write", "v", "school", 5, { tr: "graphō" }), V("διδάσκαλος", "teacher", "n", "school", 5, { tr: "didaskalos" }), V("παῖς", "child; boy; girl", "n", "family", 5, { tr: "pais" }), V("ἐσθίω", "I eat", "v", "food", 5, { tr: "esthiō" }),
      V("ἀγορά", "marketplace; agora", "n", "shopping", 6, { tr: "agora" }), V("οἰκία", "house; household", "n", "home", 6, { tr: "oikia" }), V("τιμή", "honour; price", "n", "society", 6, { tr: "timē" }), V("δῶρον", "gift", "n", "essentials", 6, { tr: "dōron" }), V("εἰς", "into; to (+ acc.)", "prep", "grammar", 6, { tr: "eis" }), V("ἐκ", "out of; from (+ gen.)", "prep", "grammar", 6, { tr: "ek", forms: ["ἐξ"] }),
      V("χθές", "yesterday", "adv", "time", 7, { tr: "chthes" }), V("βαίνω", "I go; I walk", "v", "travel", 7, { tr: "bainō" }), V("ὁράω", "I see", "v", "essentials", 7, { tr: "horaō" }),
      V("αὔριον", "tomorrow", "adv", "time", 8, { tr: "aurion" }), V("ἐπιστολή", "letter", "n", "essentials", 8, { tr: "epistolē" }), V("δεῦρο", "here; hither", "adv", "travel", 8, { tr: "deuro" }), V("μή", "not (in commands, wishes, conditions)", "adv", "grammar", 8, { tr: "mē" }),
      V("βούλομαι", "I want; I wish", "v", "essentials", 9, { tr: "boulomai" }), V("ἔρχομαι", "I come; I go", "v", "travel", 9, { tr: "erchomai" }), V("γίγνομαι", "I become; I happen", "v", "grammar", 9, { tr: "gignomai" }), V("πόλις", "city; city-state", "n", "politics", 9, { tr: "polis" }), V("σῶμα", "body", "n", "health", 9, { tr: "sōma" }),
      V("ὅς", "who; which (relative)", "pron", "grammar", 10, { tr: "hos" }), V("σοφός", "wise", "adj", "philosophy", 10, { tr: "sophos" }), V("ἤ", "than; or", "conj", "grammar", 10, { tr: "ē" }), V("ἐνθάδε", "here", "adv", "essentials", 10, { tr: "enthade" }),
      V("ἐάν", "if (+ subjunctive)", "conj", "grammar", 11, { tr: "ean" }), V("εἰ", "if", "conj", "grammar", 11, { tr: "ei" }), V("ἄν", "modal particle (would)", "adv", "grammar", 11, { tr: "an" }), V("ἵνα", "in order that", "conj", "grammar", 11, { tr: "hina" }), V("ὕει", "it rains", "v", "weather", 11, { tr: "hyei" }), V("οἴκοι", "at home", "adv", "home", 11, { tr: "oikoi" }),
      V("γάρ", "for (explaining)", "conj", "academic", 12, { tr: "gar" }), V("οὖν", "so; therefore", "adv", "academic", 12, { tr: "oun" }), V("ἀλλά", "but", "conj", "academic", 12, { tr: "alla" }), V("μέν … δέ", "on the one hand … on the other", "phrase", "academic", 12, { tr: "men … de" }), V("καίτοι", "and yet", "adv", "academic", 12, { tr: "kaitoi" }), V("φημί", "I say; I assert", "v", "academic", 12, { tr: "phēmi" }), V("νομίζω", "I think; I believe", "v", "academic", 12, { tr: "nomizō" }),
      V("πατήρ", "father", "n", "family", 13, { tr: "patēr" }), V("μήτηρ", "mother", "n", "family", 13, { tr: "mētēr" }), V("υἱός", "son", "n", "family", 13, { tr: "huios" }), V("θυγάτηρ", "daughter", "n", "family", 13, { tr: "thygatēr" }), V("ἄρτος", "bread", "n", "food", 13, { tr: "artos" }), V("οἶνος", "wine", "n", "food", 13, { tr: "oinos" }),
    ],
    grammar: [
      { id: "grc-greet", u: 4, title: "Greetings and “to be”", summary: "χαῖρε (chaire, hello); τί σοι ὄνομα; (ti soi onoma?, what is your name?); ὄνομά μοι Μυρρίνη; εἰμί, εἶ, ἐστί.",
        body: ["*χαῖρε* is hello and goodbye to one person, *χαίρετε* to several; *ἔρρωσο* (errōso, farewell) closes a letter.", "**Names**: *τί σοι ὄνομα;* (“what is the name to you?”) — *ὄνομά μοι Μυρρίνη*.", "**To be**: *εἰμί, εἶ, ἐστί(ν), ἐσμέν, ἐστέ, εἰσί(ν)*.", "**Sounds**: *χ, φ, θ* (ch, ph, th) were aspirated k, p, t; the accents mark a rise in pitch."],
        examples: [["χαῖρε· ὄνομά μοι Μυρρίνη.", "chaire; onoma moi Myrrinē. — Hello; my name is Myrrhine."]],
        drills: [{ p: "hello (to one person): ___", a: ["χαῖρε", "chaire"] }, { p: "we are: ___", a: ["ἐσμέν", "ἐσμεν", "esmen"] }] },
      { id: "grc-present", u: 5, title: "The present: λύω", summary: "λύω, λύεις, λύει, λύομεν, λύετε, λύουσι(ν); ὁ διδάσκαλος τοὺς παῖδας παιδεύει.",
        body: ["**Endings**: *-ω, -εις, -ει, -ομεν, -ετε, -ουσι(ν)*.", "**Pronouns** are usually left out: *γράφω* is “I write”.", "**Not**: *οὐ*, *οὐκ* before a smooth breathing, *οὐχ* before a rough one: *οὐκ ἐσθίω*, *οὐχ ὁρῶ*."],
        examples: [["ὁ διδάσκαλος τοὺς παῖδας παιδεύει.", "ho didaskalos tous paidas paideuei. — The teacher teaches the children."]],
        drills: [{ p: "we free: ___", a: ["λύομεν", "lyomen", "luomen"] }, { p: "they write: ___", a: ["γράφουσι", "γράφουσιν", "graphousi", "graphousin"] }] },
      { id: "grc-cases", u: 6, title: "Cases: first and second declension", summary: "ὁ λόγος, τοῦ λόγου, τῷ λόγῳ, τὸν λόγον; ἡ τιμή, τῆς τιμῆς; εἰς τὴν ἀγοράν, ἐν τῇ ἀγορᾷ.",
        body: ["**Cases**: nominative (subject), genitive (of, from), dative (to, for, by), accusative (object, motion towards); vocative for calling: *ὦ φίλε*.", "**Second declension** in *-ος* (mostly masculine) and *-ον* (neuter); **first declension** in *-η* / *-α* (mostly feminine).", "**Prepositions** govern cases: *εἰς τὴν ἀγοράν* (into the agora, acc.), *ἐν τῇ ἀγορᾷ* (in the agora, dat.), *ἐκ τῆς οἰκίας* (out of the house, gen.)."],
        examples: [["ὁ ἀδελφὸς ἐκ τῆς οἰκίας εἰς τὴν ἀγορὰν βαίνει.", "ho adelphos ek tēs oikias eis tēn agoran bainei. — The brother walks from the house to the agora."]],
        drills: [{ p: "in the agora: ἐν τῇ ___", a: ["ἀγορᾷ", "ἀγορα", "agorai", "agora"] }, { p: "the word (object): τὸν ___", a: ["λόγον", "logon"] }] },
      { id: "grc-past", u: 7, level: "A2", title: "The past: imperfect and aorist", summary: "ἔλυον (I was freeing), ἔλυσα (I freed); κατέβην χθὲς εἰς Πειραιᾶ (I went down yesterday to the Piraeus).",
        body: ["**Augment** *ἐ-* marks past time: *ἔλυον* (imperfect: ongoing or repeated), *ἔλυσα* (aorist: a single event).", "**Strong aorists** change the stem: *βαίνω → ἔβην* (I went), *λέγω → εἶπον* (I said), *ὁράω → εἶδον* (I saw).", "**Plato’s Republic** opens with an aorist: *Κατέβην χθὲς εἰς Πειραιᾶ μετὰ Γλαύκωνος*."],
        examples: [["κατέβην χθὲς εἰς Πειραιᾶ μετὰ Γλαύκωνος.", "katebēn chthes eis Peiraia meta Glaukōnos. — I went down yesterday to the Piraeus with Glaucon."]],
        drills: [{ p: "yesterday: ___", a: ["χθές", "χθὲς", "chthes"] }, { p: "I freed (aorist): ___", a: ["ἔλυσα", "elysa", "elusa"] }] },
      { id: "grc-future", u: 8, level: "A2", title: "Future and commands", summary: "λύσω, γράψω (I will free, write); δεῦρο ἐλθέ (come here!); μὴ φοβοῦ (don’t be afraid).",
        body: ["**Future**: *-σω*: *λύσω*; *γραφ- + σ* is written *ψ*: *γράψω*.", "**Commands**: present for an ongoing action (*λέγε*, keep talking), aorist for one act (*εἰπέ*, say it!; *δεῦρο ἐλθέ*, come here!).", "**Don’t**: *μή* + present imperative or aorist subjunctive: *μὴ φοβοῦ* (don’t be afraid), *μὴ ποιήσῃς τοῦτο* (don’t do this)."],
        examples: [["αὔριον ἐπιστολὴν γράψω.", "aurion epistolēn grapsō. — Tomorrow I will write a letter."]],
        drills: [{ p: "tomorrow: ___", a: ["αὔριον", "aurion"] }, { p: "Don’t be afraid: ___ φοβοῦ", a: ["μή", "μὴ", "mē", "me"] }] },
      { id: "grc-middle", u: 9, level: "B1", title: "Middle, passive and the third declension", summary: "βούλομαι, ἔρχομαι, γίγνομαι; ἐλύθην (I was freed); πόλις, πόλεως; σῶμα, σώματος.",
        body: ["**Middle** endings *-ομαι, -ει (-ῃ), -εται, -όμεθα, -εσθε, -ονται*: many common verbs are middle only: *βούλομαι* (I want), *ἔρχομαι* (I come), *γίγνομαι* (I become).", "**Passive** shares the present forms; the aorist passive has *-θη-*: *ἐλύθην* (I was freed).", "**Third declension**: the stem shows in the genitive: *πόλις, πόλεως* (city), *σῶμα, σώματος* (body), *βασιλεύς, βασιλέως* (king)."],
        examples: [["βούλομαι τὴν πόλιν ἰδεῖν.", "boulomai tēn polin idein. — I want to see the city."]],
        drills: [{ p: "I want: ___", a: ["βούλομαι", "boulomai"] }, { p: "of the city: τῆς ___", a: ["πόλεως", "poleōs", "poleos"] }] },
      { id: "grc-participles", u: 10, level: "B1", title: "Participles, relatives and comparison", summary: "ὁ ἀνὴρ ὃς ἐνθάδε ἐργάζεται; ταῦτα εἰπὼν ἀπῆλθεν; σοφώτερος Σωκράτους (wiser than Socrates).",
        body: ["**Relative** *ὅς, ἥ, ὅ* agrees in gender and number with its antecedent: *ὁ ἀνὴρ ὃς ἐνθάδε ἐργάζεται* (the man who works here).", "**Participles** replace whole clauses: *ὁ λέγων* (the speaker), *ταῦτα εἰπὼν ἀπῆλθεν* (having said this, he left).", "**Comparison**: *-τερος / -τατος* (*σοφώτερος, σοφώτατος*) with the genitive or *ἤ*: *σοφώτερος Σωκράτους* = *σοφώτερος ἢ Σωκράτης*."],
        examples: [["ταῦτα εἰπὼν ἀπῆλθεν.", "tauta eipōn apēlthen. — Having said this, he went away."]],
        drills: [{ p: "who (masc. relative): ___", a: ["ὅς", "ὃς", "hos"] }, { p: "than: ___", a: ["ἤ", "ἢ", "ē", "e"] }] },
      { id: "grc-conditions", u: 11, level: "B2", title: "Subjunctive, optative and conditions", summary: "ἐὰν ὕῃ, οἴκοι μενοῦμεν (if it rains, we will stay at home); εἰ ἔχοιμι, δοίην ἄν (if I should have it, I would give it).",
        body: ["**More vivid future**: *ἐάν* + subjunctive, future in the main clause: *ἐὰν ὕῃ, οἴκοι μενοῦμεν*.", "**Less vivid future**: *εἰ* + optative, optative + *ἄν*: *εἰ ἔχοιμι, δοίην ἄν*.", "**Contrary to fact**: *εἰ* + past indicative, past indicative + *ἄν*: *εἰ ἦλθες, εἶδες ἄν* (if you had come, you would have seen).", "**Purpose**: *ἵνα* + subjunctive: *ἔρχομαι ἵνα ἴδω* (I come in order to see)."],
        examples: [["ἐὰν ὕῃ, οἴκοι μενοῦμεν.", "ean hyēi, oikoi menoumen. — If it rains, we will stay at home."]],
        drills: [{ p: "if (with the subjunctive): ___", a: ["ἐάν", "ἐὰν", "ean"] }, { p: "the particle in a “would” clause: ___", a: ["ἄν", "ἂν", "an"] }] },
      { id: "grc-indirect", u: 12, level: "C1", title: "Indirect speech, particles and Plato", summary: "λέγει ὅτι σοφός ἐστιν; ἔφη τὸν ἄνδρα σοφὸν εἶναι; μέν … δέ, γάρ, οὖν, ἀλλά, καίτοι.",
        body: ["**Indirect statement**: *ὅτι / ὡς* + finite verb after verbs of saying, or accusative + infinitive after *φημί* and *νομίζω*: *ἔφη τὸν ἄνδρα σοφὸν εἶναι* (he said that the man was wise).", "**Particles** give Attic prose its shape: *μέν … δέ* (on the one hand … on the other), *γάρ* (for), *οὖν* (so), *ἀλλά* (but), *καίτοι* (and yet).", "**Reading Plato**: in the *Apology* (38a) Socrates says *ὁ δὲ ἀνεξέταστος βίος οὐ βιωτὸς ἀνθρώπῳ* (the unexamined life is not worth living for a human being)."],
        examples: [["ὁ μὲν ἀδελφὸς λέγει, ὁ δὲ πατὴρ σιωπᾷ.", "ho men adelphos legei, ho de patēr siōpāi. — The brother speaks, while the father keeps silent."]],
        drills: [{ p: "for (explaining): ___", a: ["γάρ", "γὰρ", "gar"] }, { p: "so, therefore: ___", a: ["οὖν", "oun"] }] },
      { id: "grc-topic-family", u: 13, level: "A2", title: "Family and daily life in Athens", summary: "αὕτη ἐστὶν ἡ μήτηρ μου (this is my mother); δύο παῖδας ἔχω (I have two children).",
        body: ["**This**: *οὗτος* (m), *αὕτη* (f), *τοῦτο* (n): *αὕτη ἐστὶν ἡ μήτηρ μου*.", "**Family**: *πατήρ, μήτηρ* (father, mother), *υἱός, θυγάτηρ* (son, daughter); *πατήρ* and *μήτηρ* are third declension: *τοῦ πατρός*.", "**At table**: *ἄρτος* (bread), *οἶνος* (wine, usually mixed with water), *ὕδωρ* (water)."],
        examples: [["αὕτη ἐστὶν ἡ μήτηρ μου.", "hautē estin hē mētēr mou. — This is my mother."], ["δύο παῖδας ἔχω.", "dyo paidas echō. — I have two children."]],
        drills: [{ p: "son: ___", a: ["υἱός", "υἱὸς", "huios", "hyios"] }, { p: "daughter: ___", a: ["θυγάτηρ", "thygatēr", "thugater"] }, { p: "bread: ___", a: ["ἄρτος", "artos"] }] },
    ],
    dialogues: [
      { level: "A1", title: "Meeting in the street", lines: [["A", "χαῖρε, ὦ ξένε· τί σοι ὄνομα;", "chaire, ō xene; ti soi onoma? — Hello, stranger; what is your name?"], ["B", "ὄνομά μοι Μυρρίνη. σὺ δὲ τίς εἶ;", "onoma moi Myrrinē. sy de tis ei? — My name is Myrrhine. And who are you?"], ["A", "ἐγὼ Δικαιόπολίς εἰμι, Ἀθηναῖος.", "egō Dikaiopolis eimi, Athēnaios. — I am Dikaiopolis, an Athenian."], ["B", "χαῖρε καὶ σύ.", "chaire kai sy. — Greetings to you too."]] },
      { level: "A2", title: "In the agora", lines: [["A", "τί βούλει, ὦ φίλε;", "ti boulei, ō phile? — What would you like, friend?"], ["B", "ἄρτον βούλομαι καὶ οἶνον.", "arton boulomai kai oinon. — I would like bread and wine."], ["A", "ἰδού. ἄλλο τι;", "idou. allo ti? — Here you are. Anything else?"], ["B", "οὐδέν. πόσου πωλεῖς;", "ouden. posou pōleis? — Nothing. How much are you asking?"]] },
    ],
    scenarios: [
      { ...B1, title: "Ὄξος, οὐκ οἶνος", setting: "A wine-seller’s stall in the Athenian agora.", turns: [
        { bot: ["τί πάσχεις, ὦ ξένε;", "ti pascheis, ō xene? — What’s the matter, stranger?"], kw: [["ἐπριάμην", "epriamēn", "epriamen"], ["ὄξος", "oxos"]], model: ["χθὲς οἶνον παρὰ σοῦ ἐπριάμην, ἀλλ’ ὄξος ἐστίν.", "chthes oinon para sou epriamēn, all’ oxos estin. — Yesterday I bought wine from you, but it is vinegar."] },
        { bot: ["πότε ἐπρίω;", "pote epriō? — When did you buy it?"], kw: [["χθές", "χθὲς", "chthes"]], model: ["χθές.", "chthes. — Yesterday."] },
        { bot: ["πότερον ἄλλον οἶνον βούλει ἢ τὸ ἀργύριον;", "poteron allon oinon boulei ē to argyrion? — Do you want other wine or your money?"], kw: [["ἄλλον", "allon", "ἀργύριον", "argyrion"]], model: ["ἄλλον οἶνον βούλομαι, καὶ ἀγαθόν.", "allon oinon boulomai, kai agathon. — I want other wine, and good wine."] },
      ] },
      { ...B2, title: "Εἰς Ἐλευσῖνα", setting: "Two friends planning to walk to Eleusis.", turns: [
        { bot: ["αὔριον εἰς Ἐλευσῖνα ἴωμεν;", "aurion eis Eleusina iōmen? — Shall we go to Eleusis tomorrow?"], kw: [["ἐάν", "ἐὰν", "ean"]], model: ["ἐὰν μὴ ὕῃ, ἴωμεν.", "ean mē hyēi, iōmen. — If it doesn’t rain, let’s go."] },
        { bot: ["ἐὰν δὲ ὕῃ;", "ean de hyēi? — And if it rains?"], kw: [["οἴκοι", "oikoi"]], model: ["οἴκοι μενοῦμεν.", "oikoi menoumen. — We will stay at home."] },
        { bot: ["τίς τὰ σιτία οἴσει;", "tis ta sitia oisei? — Who will bring the food?"], kw: [["ἐγώ", "ἐγὼ", "egō", "ego"]], model: ["ἐγὼ μὲν τὰ σιτία οἴσω, σὺ δὲ τὸν οἶνον.", "egō men ta sitia oisō, sy de ton oinon. — I will bring the food, and you the wine."] },
      ] },
      { ...C1, title: "Ἐν τῇ ἐκκλησίᾳ", setting: "The Athenian Assembly debating new triremes.", turns: [
        { bot: ["τίς ἀγορεύειν βούλεται;", "tis agoreuein bouletai? — Who wishes to speak?"], kw: [["ἀλλά", "ἀλλὰ", "alla", "μέν", "μὲν", "men"]], model: ["καλὴ μὲν ἡ γνώμη, ἀλλὰ δεῖ καὶ περὶ τῶν χρημάτων σκοπεῖν.", "kalē men hē gnōmē, alla dei kai peri tōn chrēmatōn skopein. — The proposal is good, but we must also consider the money."] },
        { bot: ["φασί τινες πολλῶν χρημάτων δεῖν.", "phasi tines pollōn chrēmatōn dein. — Some say that a great deal of money is needed."], kw: [["εἰ καί", "εἰ καὶ", "ei kai", "ὅμως", "homōs", "homos"]], model: ["εἰ καὶ πολλῶν δεῖ, ὅμως ἡ πόλις ὠφεληθήσεται.", "ei kai pollōn dei, homōs hē polis ōphelēthēsetai. — Even if much is needed, the city will still benefit."] },
        { bot: ["τί οὖν χρὴ ποιεῖν;", "ti oun chrē poiein? — What then must we do?"], kw: [["οὖν", "oun"]], model: ["πρῶτον οὖν χρὴ τοὺς τριηράρχους ἐρωτᾶν.", "prōton oun chrē tous triērarchous erōtan. — So first we must ask the trierarchs."] },
      ] },
    ],
    texts: [
      { title: "Μυρρίνης ἡμέρα", level: "A2", kind: "Graded text", source: "Original (LanguageForge)", license: "Original work",
        paras: [["ὄνομά μοι Μυρρίνη· ἐν Ἀθήναις οἰκῶ.", "onoma moi Myrrinē; en Athēnais oikō. — My name is Myrrhine; I live in Athens."], ["πρῴ ὕδωρ ἀπὸ τῆς κρήνης φέρω, ἔπειτα εἰς τὴν ἀγορὰν βαίνω.", "prōi hydōr apo tēs krēnēs pherō, epeita eis tēn agoran bainō. — Early in the morning I fetch water from the fountain, then I go to the agora."], ["ἑσπέρας δὲ ἱστὸν ὑφαίνω.", "hesperas de histon hyphainō. — In the evening I weave at the loom."]],
        qs: [{ q: "Where does Myrrhine fetch water from?", a: ["the fountain", "fountain", "from the fountain", "a fountain", "spring"] }] },
    ],
  },
};
