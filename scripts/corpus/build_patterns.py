"""Grammar-pattern units for every course from its own translated sentences (docs/MISSION.md §9, scalable engine).

Usage:  python -I scripts/corpus/build_patterns.py <courses.json> [out_dir]

A pattern is a grammatical or functional feature (negation, questions, past, conditionals, passive, concession…). The
English side of each real, licensed sentence decides whether it shows the pattern (regexes below), and the sentence in
the language is what the learner studies. Nothing is written in the language: the unit's guidance is in English and tells
the learner what to notice, then the existing sentence exercises (choose, order, cloze, recall, listen) practise it.
That is inductive grammar from comprehensible input, clearly labelled as such; it is NOT a grammar explanation, and the
registry counts these units separately from authored lessons.

Per course: up to 30 sentences per pattern (shorter and audio-bearing first), a pattern needs at least 8.
Output: <out_dir>/<course id>.json → attached as “Patterns” units by js/data/packs.js.
"""
import json, os, re, sys

COURSES, OUT = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else 'data/patterns')
MAX_PER, MIN_PER = 30, 8
P = [  # id, level, name, English cue (regex on the English translation), what to notice
    ('neg', 'A1', 'Saying no: negation', r"\b(not|n't|never|nobody|nothing|no one)\b|\bno\b(?! \w+\?)", 'Each sentence denies something. Find the word, ending or particle that makes it negative, and where it sits relative to the verb.'),
    ('yesno', 'A1', 'Yes/no questions', r"^(Do|Does|Did|Is|Are|Was|Were|Can|Could|Will|Would|Have|Has|Had|Should|May|Shall)\b.*\?\s*$", 'Each sentence asks a yes/no question. Notice how the question is marked: word order, a question particle, or only intonation.'),
    ('wh', 'A1', 'Asking for information: question words', r"^(What|Where|When|Who|Whom|Whose|Why|How|Which)\b.*\?\s*$", 'Each sentence asks with a question word. Find the question word and where it goes in the sentence.'),
    ('want', 'A1', 'Wanting, liking, needing', r"\b(want|wants|wanted|like|likes|liked|love|loves|need|needs|needed|would like)\b", 'Each sentence expresses wanting, liking or needing. Notice how the thing wanted is attached to the verb.'),
    ('have', 'A1', 'Having and possession', r"\b(have|has|had) (a|an|the|two|three|some|many|no|my|his|her|their|our|your)\b|\b(my|your|his|her|our|their)\b", 'Each sentence shows possession. Find how “my / your / his” and “have” are expressed; some languages use endings or a different verb.'),
    ('please', 'A1', 'Requests and suggestions', r"^(Please|Let's|Let us)\b|\bplease\b", 'Each sentence asks politely or suggests. Notice the command form of the verb and the word for “please”.'),
    ('past', 'A2', 'Talking about the past', r"\b(was|were|did|went|had|came|saw|took|made|said|got|ate|told|bought|gave|found|left|lost|met|read|wrote|thought|knew|began|yesterday|last (week|year|night|month)|ago)\b|\b\w{3,}ed\b", 'Each sentence is about the past. Find the ending, auxiliary or time word that places it in the past.'),
    ('future', 'A2', 'Talking about the future', r"\b(will|won't|going to|tomorrow|next (week|year|month))\b", 'Each sentence is about the future. Notice whether the language uses a special verb form, a helper word, or just a time word.'),
    ('compare', 'A2', 'Comparing', r"\b(more|less|better|worse|bigger|smaller|older|younger|than|the (best|worst|most|biggest|smallest))\b|\b\w+er than\b", 'Each sentence compares. Find the word or ending for “more / than / the most”.'),
    ('habit', 'A2', 'Habits and frequency', r"\b(always|usually|often|sometimes|rarely|never|every (day|morning|week|year)|once a|twice a)\b", 'Each sentence describes a habit or how often. Notice where the frequency word goes.'),
    ('can', 'A2', 'Ability and permission', r"\b(can|can't|cannot|could|couldn't|may|be able to|able to|allowed to)\b", 'Each sentence says what someone can, could or may do. Find the ability/permission word and the form of the verb after it.'),
    ('place', 'A2', 'Where things are', r"\b(in|on|under|behind|next to|between|in front of|near|at) (the|a|my|his|her)\b", 'Each sentence locates something. Find the word that matches “in / on / under / near” and whether it comes before or after the noun.'),
    ('cond', 'B1', 'Conditions: if…', r"\b(if|unless)\b", 'Each sentence sets a condition. Find the “if” word and compare the verb forms in the two halves.'),
    ('report', 'B1', 'Reporting what people say and think', r"\b(said|says|told|asked|thinks?|thought|believes?|hopes?|knows?|knew) (that|me|him|her|us|them|he|she|they|it|I|we|you)\b", 'Each sentence reports speech or thought. Notice how “that” is expressed (or left out) and whether the tense changes.'),
    ('perfect', 'B1', 'Experience and results so far', r"\b(have|has|'ve|'s) (been|ever|never|already|just|seen|done|eaten|gone|finished|started|lived|worked|\w{3,}ed)\b", 'Each sentence connects the past to now. See whether the language has a separate form for this or uses its past tense.'),
    ('reason', 'B1', 'Reasons and purposes', r"\b(because|since|so that|in order to|that's why|therefore|so\b)\b", 'Each sentence gives a reason or purpose. Find the connector and the order of cause and result.'),
    ('time', 'B1', 'Time clauses: when, while, before, after', r"\b(when|while|before|after|until|as soon as|whenever)\b", 'Each sentence links two events in time. Notice the connector and the verb forms on both sides.'),
    ('relative', 'B1', 'Describing with relative clauses', r"\b(the|a|an|my|his|her|their) \w+ (who|which|that|whose|where) \w+", 'Each sentence has a clause that describes a noun. Find the relative word and whether the clause comes before or after the noun.'),
    ('advice', 'B1', 'Advice and obligation', r"\b(should|shouldn't|ought to|had better|must|mustn't|have to|has to|don't have to)\b", 'Each sentence gives advice or states an obligation. Compare the strength of the expressions used.'),
    ('passive', 'B2', 'Passive and impersonal statements', r"\b(is|are|was|were|be|been|being|get|got) (\w+ed|\w+en|made|done|built|written|taken|given|found|seen|known|told|sold|sent|held|kept|put|set|cut|hit|left|lost|paid|read|said|shown|won|worn)\b( by\b)?", 'Each sentence has a passive or impersonal form. Notice whether the language prefers a passive, an impersonal subject, or active word order.'),
    ('unreal', 'B2', 'Unreal and hypothetical situations', r"\b(would|wouldn't|could|might) have\b|\bif .*\b(had|were|could)\b|\bif only\b|\bwish(ed)?\b", 'Each sentence imagines something unreal or regretted. Find the forms that mark it as hypothetical.'),
    ('concede', 'B2', 'Contrast and concession', r"\b(although|though|even though|despite|in spite of|however|whereas|nevertheless|yet|still|on the other hand)\b", 'Each sentence sets two ideas against each other. Notice the connector and its position.'),
    ('deduce', 'B2', 'Deduction and probability', r"\b(must have|can't have|might have|may have|must be|probably|perhaps|maybe|likely|certainly|definitely|surely)\b", 'Each sentence weighs how certain something is. Compare the words that express certainty and doubt.'),
    ('cause', 'B2', 'Causing and letting', r"\b(made (him|her|them|me|us) \w+|let (him|her|them|me|us) \w+|had .* (done|made|repaired|fixed)|got .* (done|made|repaired|fixed)|allow(ed|s)? (him|her|them|me|us) to)\b", 'Each sentence has someone cause or allow an action. Notice the construction after “make / let / allow”.'),
    ('emph', 'C1', 'Emphasis and inversion', r"^(Not only|Never|Rarely|Seldom|Hardly|Only (then|when|after|if)|No sooner|Little did|It (was|is) .* (that|who)\b)", 'Each sentence foregrounds something for emphasis. Find how the language moves or marks the emphasised part.'),
    ('hedge', 'C1', 'Hedging and attribution', r"\b(apparently|supposedly|arguably|presumably|allegedly|reportedly|it seems|it appears|seemingly|to some extent|in a sense)\b", 'Each sentence softens or attributes a claim. Notice the hedging word or construction.'),
    ('formal', 'C1', 'Formal connectors', r"\b(furthermore|moreover|consequently|notwithstanding|thereby|whereby|hence|thus|accordingly|in addition|as a result|in contrast|likewise|conversely)\b", 'Each sentence uses a formal connector. Notice its position and the register of the words around it.'),
    ('discourse', 'C1', 'Organising what you say', r"\b(in other words|that is to say|on the whole|in short|to sum up|first of all|finally|above all|as far as .* concerned|with regard to|as for)\b", 'Each sentence signposts its structure. Find the signpost phrase and what it introduces.'),
]
PAT = [(i, L, n, re.compile(cue, re.I), about) for i, L, n, cue, about in P]
os.makedirs(OUT, exist_ok=True)
courses = json.load(open(COURSES, encoding='utf-8'))
tot_units = tot_rows = 0
for c in courses:
    rows = []
    for code in c['packs']:
        p = f'data/packs/{code}.json'
        if not os.path.exists(p) or code.startswith(('lis_', 'slr_')): continue
        pack = json.load(open(p, encoding='utf-8'))
        for r in pack['s']:
            if r[2] and r[2][0] and 3 <= len(r[2][0].split()) <= 22: rows.append(r)
    out = []
    used = set()
    for pid, level, name, cue, about in PAT:
        hits = [r for r in rows if r[0] not in used and cue.search(r[2][0])]
        hits.sort(key=lambda r: (0 if r[4] else 1, len(r[2][0])))
        pick = hits[:MAX_PER]
        if len(pick) < MIN_PER: continue
        used.update(r[0] for r in pick)
        out.append({'id': pid, 'level': level, 'name': name, 'about': about, 'cue': cue.pattern, 'rows': [[r[0], r[1], r[2][:1], r[3], r[4], r[5] if len(r) > 5 else [], None, r[7] if len(r) > 7 else None] for r in pick]})
        tot_rows += len(pick)
    if not out: continue
    with open(os.path.join(OUT, c['id'] + '.json'), 'w', encoding='utf-8') as f:
        json.dump({'id': c['id'], 'source': 'Patterns found in the course’s own translated sentence packs (each sentence keeps its own source and licence)', 'method': 'English-side cue words select real sentences; guidance is inductive and in English; not a grammar explanation', 'patterns': out}, f, ensure_ascii=False, separators=(',', ':'))
    tot_units += len(out)
    print(c['id'], len(out), 'patterns', flush=True)
print('total pattern units', tot_units, 'sentences', tot_rows)
