// Oral examination: situations the courses never practise, for an examiner who speaks the language (a tutor, friend or
// exchange partner). Software cannot judge spontaneous speech in most languages, so the result is the examiner's.
// `twist` is told to the examiner only and is sprung on the learner mid-way: it is what makes the answer unrehearsed.
const T = (level, scene, twist, follow) => ({ id: `${level}-${scene.length}-${twist.length}`, level, scene, twist, follow });
export const ORAL_MINUTES = { A1: 6, A2: 8, B1: 12, B2: 15, C1: 20 };
export const ORAL_TASKS = [
  T('A1', 'You sit down next to someone on a long bus ride. Greet them and find out three things about them.', 'You speak a little too fast the first time. Slow down only if asked.', ['Where do you live?', 'What do you like to eat?']),
  T('A1', 'You are in a bakery with a small amount of money. Buy breakfast for two people.', 'The thing they ask for is sold out. Offer something else.', ['How many?', 'Anything to drink?']),
  T('A1', 'You have lost your bag at a station. Say what is missing and what it looks like.', 'Hand over, in words, a bag of the wrong colour.', ['What is in it?', 'What is your name and number?']),
  T('A1', 'Describe the room you are in and the people in your family to someone on the phone.', 'Ask about one thing they did not mention.', ['Who is the oldest?', 'What is on the table?']),
  T('A1', 'A neighbour invites you to eat. Say when you can come and what you do not eat.', 'The day they name does not suit you.', ['What time?', 'Are you coming alone?']),
  T('A1', 'Check in to a small hotel and ask for two things you need.', 'There is only one bed in the room.', ['How long are you staying?', 'How do you spell your name?']),
  T('A2', 'Your train was cancelled. Find another way to arrive by this evening.', 'The only other train leaves from a different station.', ['Why do you have to be there tonight?', 'What will you do if it is full?']),
  T('A2', 'Tell someone what you did last weekend, and find out what they did.', 'Say you went to the same place but had a bad time.', ['Why did you choose that?', 'Would you do it again?']),
  T('A2', 'Return a jacket that does not fit. You have no receipt.', 'You can only offer an exchange.', ['When did you buy it?', 'What is wrong with it?']),
  T('A2', 'Compare the place where you grew up with the place where you live now.', 'Disagree politely with one thing they say.', ['Which is cheaper?', 'Where would you like to live later?']),
  T('A2', 'You feel ill. Explain to a pharmacist what is wrong and since when.', 'Ask whether they take any medicine, and advise against what they asked for.', ['Have you had this before?', 'Can you work today?']),
  T('A2', 'Plan a day out for a visitor who dislikes museums and has a small child.', 'It will rain all afternoon.', ['How do we get there?', 'What will it cost?']),
  T('B1', 'You promised to look after a friend’s pet and something went wrong. Tell your friend what happened.', 'Do not believe the first explanation.', ['What did you do next?', 'What should we do now?']),
  T('B1', 'Convince your flatmate to change how the housework is shared.', 'Say you work longer hours and it is fair as it is.', ['What exactly do you suggest?', 'What if it does not work?']),
  T('B1', 'Tell the story of a time a plan failed and what you learned from it.', 'Stop them once and ask what a word they used means.', ['What would you do differently?', 'How did the others react?']),
  T('B1', 'Explain a game, dish or custom from your home to someone who has never heard of it.', 'Misunderstand one step and repeat it back wrongly.', ['Why is it done that way?', 'Do young people still do it?']),
  T('B1', 'You were charged twice by a phone company. Get your money back.', 'The records show only one payment.', ['Can you prove it?', 'May we offer you credit instead?']),
  T('B1', 'Should children have their own phone? Say what you think and why.', 'Give a personal story that points the other way.', ['At what age?', 'Who should decide?']),
  T('B2', 'Your town can fund either a swimming pool or a library. Argue for one.', 'Halfway through, ask them to argue for the other.', ['Who loses out?', 'How would you convince an older resident?']),
  T('B2', 'A colleague presented your idea as their own. Raise it with them.', 'You believe it was your idea first.', ['Why did you not say so at the meeting?', 'What do you want to happen now?']),
  T('B2', 'Explain how something in your work or studies functions to an intelligent outsider.', 'Offer a comparison that is nearly, but not quite, right.', ['Where does that break down?', 'Why does it matter?']),
  T('B2', 'You must cancel a family celebration at short notice. Break the news to the person who organised it.', 'Be hurt rather than angry, and go quiet.', ['Who else knows?', 'How will you make up for it?']),
  T('B2', 'Is it ever right to break a law you think is unjust? Develop your view.', 'Give a case in which their principle leads somewhere uncomfortable.', ['Where do you draw the line?', 'Would you accept the punishment?']),
  T('B2', 'Interview the examiner about a turning point in their life, then sum up what you heard.', 'Answer the first question vaguely, so they have to dig.', ['What did I mean by that?', 'What did you leave out?']),
  T('C1', 'Chair a short debate on whether a city should ban private cars, giving both sides a fair hearing.', 'Speak for one side, use figures you cannot support, and talk over the chair once.', ['Sum up in one minute.', 'What do you think yourself?']),
  T('C1', 'A journalist asks about a mistake made by the organisation you speak for. Respond without lying.', 'Quote a colleague who said the opposite.', ['So you knew?', 'Is that an apology?']),
  T('C1', 'Give a three-minute talk on an idea that changed your mind, to an audience that does not share your view.', 'Ask a question that rests on a false assumption.', ['What would change your mind back?', 'Put that in one sentence for a child.']),
  T('C1', 'Mediate between two relatives who both inherited one house. The examiner plays both.', 'Let one relative use irony instead of saying what they mean.', ['What did she really mean?', 'What have we agreed?']),
  T('C1', 'Negotiate a contract: you want more time, the client wants a lower price.', 'Accept, then add a new condition at the end.', ['Why should we trust that date?', 'What is your last offer?']),
  T('C1', 'Tell a joke or an anecdote that works in this language, then explain why it would or would not work in yours.', 'Tell one back that depends on a double meaning.', ['Why is that funny?', 'Who could be offended?']),
];
/** What the examiner rates from 0 to 4 while listening. 3 = does this comfortably at the level; 4 = clearly above it. */
export const ORAL_CRITERIA = [
  ['message', 'Got the message across'], ['fluency', 'Kept talking without long searches for words'], ['grammar', 'Grammar held up under pressure'], ['range', 'Enough words, not only memorised ones'],
  ['pronunciation', 'Easy to understand; sounds, stress and melody'], ['interaction', 'Understood you and reacted to what you really said'], ['coherence', 'Ideas connected and easy to follow'], ['register', 'Right tone for the person and the situation'],
];
/** Passed at the level when the average is 3 or more and nothing is under 2. */
export function oralResult(r) { const v = ORAL_CRITERIA.map(([k]) => r[k]); if (v.some(x => x == null)) return null; const mean = v.reduce((a, b) => a + b, 0) / v.length; return { mean, passed: mean >= 3 && Math.min(...v) >= 2 }; }
/** Two situations not used in earlier attempts, oldest first when all are used. */
export function pickOral(level, used = [], rnd = Math.random) { return ORAL_TASKS.filter(t => t.level === level).map(t => ({ t, k: rnd() + (used.lastIndexOf(t.id) + 1) * 2 })).sort((a, b) => a.k - b.k).slice(0, 2).map(x => x.t); }
