// A0 → C1 production path shared by every course: 12 writing tasks and 10 speaking tasks per CEFR level, each with
// a plan, the language functions it practises and a self-check list. Task wording is in English; the learner writes
// or speaks in the course language. Checklists paraphrase the CEFR Companion Volume (Council of Europe, 2020)
// descriptors for written production/interaction and spoken production; they are a self-assessment aid, not a score.
// The optional AI tutor can comment on a text or transcript against the same checklist.

export const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1'];

export const WRITING_CHECKLIST = {
  A1: ['I wrote simple phrases and sentences about myself and familiar things.', 'I used basic words for people, places and everyday objects.', 'Familiar words are spelled correctly.'],
  A2: ['I linked simple sentences with words like and, but and because.', 'I described past events or my routine in a short series of sentences.', 'A reader can follow the message without guessing.'],
  B1: ['The text is connected and follows a clear order (beginning, middle, end).', 'I described experiences, feelings or events in some detail.', 'I gave opinions with reasons.', 'Familiar structures are mostly correct; errors do not block meaning.'],
  B2: ['The text is clear and detailed, in paragraphs with one main idea each.', 'I developed an argument with supporting points and examples.', 'I chose a register (formal or informal) that suits the reader and kept it.', 'I used a range of linking words to show contrast, cause and result.', 'Grammar is good; the few errors do not cause misunderstanding.'],
  C1: ['The text is well structured and clear on a complex subject, with the key issues brought out.', 'I expanded my points with reasons, examples and subsidiary points, and ended with a fitting conclusion.', 'Register and tone suit the reader and stay consistent.', 'I used a wide range of cohesive devices and precise vocabulary, with little repetition.', 'Accuracy is consistently high; errors are rare and hard to spot.'],
};

export const SPEAKING_CHECKLIST = {
  A1: ['I said simple phrases and sentences about myself and familiar things.', 'I used basic words and fixed expressions.', 'Pauses were long, but the listener could understand.'],
  A2: ['I spoke in short connected sentences (and, but, because).', 'I described my routine, people or places, or told what happened.', 'Pauses were frequent, but I kept going.'],
  B1: ['I kept talking with some pauses to plan or repair.', 'I told a story or described an experience in a clear order.', 'I gave reasons and simple explanations for opinions.'],
  B2: ['I spoke fairly fluently, with few long pauses.', 'I developed a clear argument with advantages, disadvantages and examples.', 'I used varied linking words and some complex sentences.', 'I corrected most of my slips myself.'],
  C1: ['I spoke fluently and spontaneously, hardly searching for words.', 'My talk was well structured, with points developed and a fitting conclusion.', 'I used a broad vocabulary and varied structures precisely, including idioms where they fit.', 'I adjusted my tone and register to the situation.'],
};

const W = (level, id, genre, prompt, words, focus, plan) => ({ id: `wp-${level.toLowerCase()}-${id}`, level, genre, prompt, words, focus, plan });
const S = (level, id, prompt, focus, plan) => ({ id: `sp-${level.toLowerCase()}-${id}`, level, prompt, focus, plan });

export const WRITING_PATH = [
  // A1 — 20 to 40 words
  W('A1', 1, 'Form', 'Fill in a registration form for a language school: your name, age, nationality, city, job and the language you want to learn.', [15, 30], ['Give personal details', 'Use numbers and names of countries'], ['Name', 'Age and nationality', 'City and job', 'Language']),
  W('A1', 2, 'Introduction', 'Introduce yourself to a new classmate: your name, where you are from, where you live and one thing you like.', [20, 40], ['Say who you are', 'Say what you like'], ['Greeting', 'Name and origin', 'Home', 'One thing you like']),
  W('A1', 3, 'Description', 'Describe your family: who they are, their ages and what they do.', [20, 40], ['Use family words', 'Use numbers for ages'], ['How many people', 'Each person: name, age, job']),
  W('A1', 4, 'Postcard', 'Write a postcard from a holiday: where you are, the weather and one thing you do every day.', [20, 40], ['Say where you are', 'Describe the weather'], ['Greeting', 'Place', 'Weather', 'Activity', 'Goodbye']),
  W('A1', 5, 'Note', 'Write a shopping list of six things and a short note asking a friend to buy them.', [20, 35], ['Name food and household items', 'Make a polite request'], ['List', 'Please buy…', 'Thank you']),
  W('A1', 6, 'Description', 'Describe your room or your home: the rooms, the furniture and the colours.', [20, 40], ['Use there is / there are', 'Use colours and furniture words'], ['Kind of home', 'Rooms', 'Things in your room']),
  W('A1', 7, 'Message', 'Invite a friend to a café: say the day, the time and the place.', [15, 30], ['Invite someone', 'Give a day, a time and a place'], ['Greeting', 'Invitation', 'Day, time, place', 'Question: can you come?']),
  W('A1', 8, 'Routine', 'Write what you do on a normal weekday, from morning to evening.', [25, 40], ['Use everyday verbs in the present', 'Say the time'], ['Morning', 'Afternoon', 'Evening']),
  W('A1', 9, 'Description', 'Write about your favourite food and drink, and when you have them.', [20, 35], ['Say what you like and don’t like'], ['Food', 'Drink', 'When']),
  W('A1', 10, 'Picture', 'Imagine a photo of friends in a park. Write who is in it, what they are wearing and what they are doing.', [20, 40], ['Describe people and clothes', 'Say what people are doing'], ['Who', 'Clothes', 'Actions']),
  W('A1', 11, 'Reply', 'A friend invites you to a birthday party. Reply: say yes or no, and give one short reason.', [15, 30], ['Accept or decline', 'Give a simple reason'], ['Thanks', 'Yes or no', 'Reason', 'Goodbye']),
  W('A1', 12, 'Note', 'Write a note to a neighbour asking them to water your plants while you are away.', [15, 30], ['Make a request', 'Say when'], ['Greeting', 'Request', 'Dates', 'Thanks']),
  // A2 — 40 to 80 words
  W('A2', 1, 'Email', 'Write an email to a friend about your last weekend: where you went, who with, and what you did.', [50, 80], ['Use the past tense', 'Order events with first, then, after that'], ['Greeting', 'Where and who', 'What happened, in order', 'How it was', 'Goodbye']),
  W('A2', 2, 'Routine', 'Describe your daily routine with times, and say what you like and don’t like about it.', [50, 80], ['Tell the time', 'Give a simple opinion'], ['Morning', 'Daytime', 'Evening', 'Likes and dislikes']),
  W('A2', 3, 'Thank-you note', 'Write a thank-you note to someone who helped you move house.', [40, 60], ['Thank someone', 'Say how something helped'], ['Thanks', 'What they did', 'Why it mattered', 'Offer to return the favour']),
  W('A2', 4, 'Directions', 'Give a visitor directions from the station to your home.', [40, 70], ['Give directions', 'Use place words: next to, opposite, at the corner'], ['Start at the station', 'Steps in order', 'How to recognise your house']),
  W('A2', 5, 'Description', 'Describe your town or neighbourhood: the places in it and what you like about it.', [50, 80], ['Describe places', 'Give simple reasons with because'], ['Where it is', 'Places', 'What you like and why']),
  W('A2', 6, 'Story', 'Tell the story of a short trip you took, using first, then and in the end.', [60, 80], ['Narrate in the past', 'Use sequencing words'], ['Beginning', 'Two or three events', 'Ending']),
  W('A2', 7, 'Message', 'Write a message to change an appointment: say why you can’t come and suggest a new time.', [40, 60], ['Apologise', 'Give a reason', 'Suggest an alternative'], ['Apology', 'Reason', 'New time', 'Request for reply']),
  W('A2', 8, 'Description', 'Describe a person you admire: what they look like, what they are like and why you admire them.', [50, 80], ['Describe appearance and character', 'Explain why'], ['Who', 'Appearance', 'Character', 'Why you admire them']),
  W('A2', 9, 'Advert', 'Write an advert to sell your old bicycle: describe it, its condition and the price.', [40, 60], ['Describe an object', 'Give a price and contact details'], ['Item', 'Condition', 'Price', 'Contact']),
  W('A2', 10, 'Plans', 'Describe your plans for your next holiday: where, with whom, and what you are going to do.', [50, 80], ['Talk about the future', 'Give reasons'], ['Destination', 'Company', 'Activities', 'Why you chose it']),
  W('A2', 11, 'Comparison', 'Compare two places you know: which is bigger, more expensive, more fun, and which you prefer.', [50, 80], ['Use comparatives', 'State a preference'], ['Place 1', 'Place 2', 'Differences', 'Preference']),
  W('A2', 12, 'Biography', 'Write a short life story of an older family member: where they were born, their work and something interesting they did.', [60, 80], ['Use the past tense', 'Use dates and years'], ['Birth and childhood', 'Work', 'An interesting event']),
  // B1 — 100 to 150 words
  W('B1', 1, 'Informal email', 'Write to a friend you haven’t seen for a year: give your news, ask about theirs and suggest meeting.', [100, 150], ['Give news', 'Ask questions', 'Make a suggestion'], ['Opening', 'Your news', 'Questions about theirs', 'Suggestion to meet', 'Closing']),
  W('B1', 2, 'Narrative', 'Describe a memorable experience and how you felt during and after it.', [100, 150], ['Narrate past events', 'Describe feelings'], ['Setting', 'What happened', 'How you felt', 'What it taught you']),
  W('B1', 3, 'Review', 'Write a review of a film or book you liked: the story, what was good, what was weaker, and who should see or read it.', [100, 150], ['Summarise a plot', 'Evaluate', 'Recommend'], ['Introduction', 'Story (no spoilers)', 'Strengths', 'Weaknesses', 'Recommendation']),
  W('B1', 4, 'Opinion', 'Is it better to live in a big city or a small town? Give your opinion with at least two reasons and an example.', [100, 150], ['State an opinion', 'Give reasons and an example'], ['Your view', 'Reason 1 + example', 'Reason 2', 'Conclusion']),
  W('B1', 5, 'Formal email', 'Write to a school asking for information about an evening course: dates, price, level and how to register.', [100, 140], ['Use a formal register', 'Ask polite indirect questions'], ['Formal greeting', 'Why you are writing', 'Questions', 'Formal closing']),
  W('B1', 6, 'Story', 'Write a story that begins: “When I opened the door, I couldn’t believe my eyes.”', [120, 150], ['Narrate with past tenses', 'Build suspense'], ['Opening line', 'What you saw', 'What you did', 'How it ended']),
  W('B1', 7, 'Report', 'Write a short report for a newsletter about an event at your work, school or club.', [100, 150], ['Report facts', 'Include who, what, when, where'], ['Headline', 'What happened', 'Who took part', 'Result or next event']),
  W('B1', 8, 'Advice', 'A friend is stressed about exams. Write them a letter with advice.', [100, 150], ['Give advice (you should, why don’t you)', 'Encourage'], ['Sympathy', 'Advice 1', 'Advice 2', 'Encouragement']),
  W('B1', 9, 'Problem', 'Something you bought online doesn’t work. Write to the shop: describe the problem and ask for help.', [100, 140], ['Describe a problem', 'Make a request'], ['Order details', 'The problem', 'What you want them to do']),
  W('B1', 10, 'Summary', 'Read a text in this course (or a short news story) and summarise it in your own words for a friend.', [100, 140], ['Summarise', 'Use your own words'], ['Topic', 'Main points', 'Your reaction']),
  W('B1', 11, 'Plans', 'Describe your plans and ambitions for the next five years, with reasons.', [100, 150], ['Talk about the future', 'Explain reasons and hopes'], ['Work or study', 'Personal goals', 'Why they matter', 'What could stop you']),
  W('B1', 12, 'Instructions', 'Write a recipe or step-by-step instructions for something you can do well.', [100, 140], ['Give instructions in order', 'Use sequencing and imperatives'], ['What it is', 'What you need', 'Steps', 'Tips']),
  // B2 — 150 to 250 words
  W('B2', 1, 'Complaint', 'Write a formal complaint about a late, damaged delivery and say exactly what remedy you expect.', [150, 220], ['Use a formal register', 'Describe a problem precisely', 'Demand a specific solution'], ['Reason for writing', 'Facts and dates', 'Impact on you', 'Remedy and deadline', 'Formal closing']),
  W('B2', 2, 'Essay', 'Write an essay on remote work: advantages, disadvantages and your conclusion.', [180, 250], ['Present both sides', 'Support points with examples', 'Conclude'], ['Introduction', 'Advantages', 'Disadvantages', 'Conclusion with your view']),
  W('B2', 3, 'Report', 'Write a report on public transport in your area, with findings and recommendations.', [180, 250], ['Use report headings', 'Present findings', 'Recommend'], ['Introduction (aim)', 'Findings', 'Problems', 'Recommendations']),
  W('B2', 4, 'Cover letter', 'Write a cover letter for a job you would like, showing how your experience fits it.', [180, 250], ['Formal register', 'Match skills to requirements', 'Persuade'], ['The post', 'Relevant experience', 'Skills', 'Why this employer', 'Closing']),
  W('B2', 5, 'Comparative review', 'Compare two phones, apps or services you have used and recommend one for a specific kind of user.', [180, 250], ['Compare and contrast', 'Evaluate', 'Recommend'], ['Introduction', 'Option A', 'Option B', 'Comparison', 'Recommendation']),
  W('B2', 6, 'Article', 'Write a magazine article about a tradition or festival from a place you know, for readers who have never seen it.', [180, 250], ['Describe and explain', 'Engage the reader'], ['Catchy title and opening', 'What happens', 'Its history or meaning', 'Why readers should see it']),
  W('B2', 7, 'Formal email', 'Your landlord has ignored a repair for a month. Write a firm but polite email referring to your rental agreement.', [150, 220], ['Formal register', 'Refer to earlier contact', 'Be firm but polite'], ['Reference to earlier messages', 'The problem and its impact', 'What the agreement says', 'Deadline and next step']),
  W('B2', 8, 'Essay', 'Does social media do teenagers more good than harm? Discuss.', [200, 250], ['Weigh arguments', 'Use concession (although, however)', 'Conclude'], ['Introduction', 'Benefits', 'Harms', 'Balanced conclusion']),
  W('B2', 9, 'Proposal', 'Write a proposal to your manager or teacher for one change that would improve your workplace or school.', [180, 250], ['Describe a problem', 'Propose and justify a solution'], ['Current situation', 'Proposal', 'Benefits', 'Costs and how to start']),
  W('B2', 10, 'Narrative', 'Write a story with tension and a surprising ending, using a range of past tenses.', [200, 250], ['Narrative tenses', 'Pacing and suspense'], ['Setting', 'Rising tension', 'Climax', 'Twist']),
  W('B2', 11, 'Mediation', 'Two friends disagree about whether to buy or rent a home. Summarise both views fairly for a third friend.', [150, 220], ['Report views neutrally', 'Compare positions'], ['The question', 'View 1 and reasons', 'View 2 and reasons', 'What they agree on']),
  W('B2', 12, 'Letter to the editor', 'Respond to a news story you read recently in a letter to the editor, agreeing or disagreeing with reasons.', [150, 220], ['Respond to a text', 'Argue', 'Formal register'], ['Reference to the article', 'Your position', 'Arguments', 'Closing appeal']),
  // C1 — 220 to 350 words
  W('C1', 1, 'Discursive essay', 'Should governments tax sugary food and drinks? Write a discursive essay that weighs the evidence and ends with a recommendation.', [250, 350], ['Develop complex arguments', 'Hedge and qualify claims', 'Recommend'], ['Introduction framing the issue', 'Arguments for', 'Arguments against', 'Evaluation', 'Recommendation']),
  W('C1', 2, 'Formal report', 'Write a report for a board comparing three options for cutting a company’s energy costs, and recommend one. Invent plausible figures and say they are estimates.', [250, 350], ['Evaluate options', 'Use impersonal formal style', 'Justify a recommendation'], ['Terms of reference', 'Option 1', 'Option 2', 'Option 3', 'Recommendation']),
  W('C1', 3, 'Proposal', 'Write a funding proposal for a community project: the need, the plan, the budget and how you will measure success.', [250, 350], ['Persuade a formal audience', 'Structure a proposal'], ['Need', 'Aims', 'Plan and timeline', 'Budget', 'Measuring success']),
  W('C1', 4, 'Critical review', 'Write a critical review of a book, film or exhibition for a quality publication, judging what it attempts and how well it succeeds.', [250, 350], ['Analyse and evaluate', 'Precise vocabulary of criticism'], ['Context', 'Summary', 'Analysis of strengths', 'Analysis of weaknesses', 'Verdict']),
  W('C1', 5, 'Escalated complaint', 'Your earlier complaints were ignored. Write to a company’s head office, referring to previous correspondence and setting out the consequences if the matter is not resolved.', [220, 300], ['Formal, firm tone', 'Refer to evidence', 'State consequences diplomatically'], ['Reference numbers and history', 'Summary of the problem', 'Why previous replies failed', 'Required action and deadline', 'Next steps']),
  W('C1', 6, 'Opinion column', 'Write an opinion column on a local controversy: present the opposing view fairly, then rebut it.', [250, 350], ['Counter-argument and rebuttal', 'Rhetorical devices'], ['Hook', 'Your thesis', 'Opposing view', 'Rebuttal', 'Memorable close']),
  W('C1', 7, 'Mediation', 'Summarise and evaluate a long article or chapter for a colleague who has no time to read it, saying what they should take from it.', [220, 300], ['Condense information', 'Evaluate sources', 'Adapt for a reader'], ['What it is', 'Key points', 'Strengths and limits', 'What it means for your colleague']),
  W('C1', 8, 'Diplomatic email', 'A respected colleague asks you to take on a project you cannot accept. Decline diplomatically while keeping the relationship strong.', [180, 260], ['Soften refusals', 'Offer alternatives', 'Manage tone'], ['Appreciation', 'Reason, tactfully', 'Alternative offer', 'Warm close']),
  W('C1', 9, 'Personal statement', 'Write a personal statement for a university or scholarship application.', [250, 350], ['Present yourself persuasively', 'Link experience to goals'], ['Motivation', 'Relevant experience', 'What you learned', 'Goals', 'Why this programme']),
  W('C1', 10, 'Explanatory article', 'Explain a technical topic from your work or studies to intelligent non-specialists.', [250, 350], ['Explain complex ideas clearly', 'Use analogy and examples'], ['Why it matters', 'Key concept', 'How it works, with an analogy', 'Common misconceptions', 'Takeaway']),
  W('C1', 11, 'Minutes', 'Write the minutes of an imagined meeting where a difficult decision was made: positions, decision and action points.', [220, 300], ['Report speech concisely', 'Neutral formal register'], ['Attendees and purpose', 'Discussion by item', 'Decision', 'Action points with owners and dates']),
  W('C1', 12, 'Register transfer', 'Take an informal message you might send a friend about a problem at work and rewrite it as a formal report to management.', [200, 280], ['Shift register', 'Nominalisation and impersonal style'], ['Informal original (short)', 'Formal version', 'One sentence on what you changed and why']),
];

export const SPEAKING_PATH = [
  S('A1', 1, 'Introduce yourself: name, age, where you are from and where you live.', ['Give personal details'], ['Name', 'Age', 'Origin', 'Home']),
  S('A1', 2, 'Talk about your family.', ['Use family words and numbers'], ['Who', 'Ages', 'Jobs']),
  S('A1', 3, 'Describe your home.', ['Use there is / there are'], ['Type of home', 'Rooms', 'What you like']),
  S('A1', 4, 'Say what you like and don’t like to eat and drink.', ['Express likes and dislikes'], ['Likes', 'Dislikes']),
  S('A1', 5, 'Describe what you are wearing today.', ['Use clothes and colours'], ['Top', 'Bottom', 'Shoes', 'Colours']),
  S('A1', 6, 'Describe your typical day.', ['Use everyday verbs and times'], ['Morning', 'Afternoon', 'Evening']),
  S('A1', 7, 'Ask and answer about prices: imagine you are buying three things at a market.', ['Use numbers and polite requests'], ['Greeting', 'Ask prices', 'Buy', 'Thank']),
  S('A1', 8, 'Say what you do in your free time.', ['Name hobbies'], ['Two or three activities', 'When']),
  S('A1', 9, 'Describe the weather today and what you will wear.', ['Weather words'], ['Weather', 'Clothes']),
  S('A1', 10, 'Describe your best friend.', ['Simple adjectives'], ['Name', 'Appearance', 'Character']),
  S('A2', 1, 'Tell someone about your last weekend.', ['Past tense', 'Sequencing'], ['Saturday', 'Sunday', 'Best moment']),
  S('A2', 2, 'Describe your daily routine and what you would like to change.', ['Routine verbs', 'Simple wishes'], ['Routine', 'One change']),
  S('A2', 3, 'Describe your town for a visitor.', ['Places', 'Recommendations'], ['Where', 'Places', 'What to see']),
  S('A2', 4, 'Talk about a person you know well.', ['Appearance and character'], ['Who', 'Looks', 'Personality', 'Why important']),
  S('A2', 5, 'Talk about your plans for the next holiday.', ['Future plans'], ['Where', 'With whom', 'What you will do']),
  S('A2', 6, 'Describe something you bought recently and why.', ['Past tense', 'Reasons'], ['Item', 'Where', 'Why']),
  S('A2', 7, 'Give directions from your home to the nearest shop.', ['Directions'], ['Start', 'Steps', 'Arrival']),
  S('A2', 8, 'Describe your favourite place and why you like it.', ['Description', 'Because'], ['Place', 'Features', 'Reasons']),
  S('A2', 9, 'Compare where you live now with a place you lived before.', ['Comparatives'], ['Place 1', 'Place 2', 'Preference']),
  S('A2', 10, 'Describe a celebration in your family.', ['Past events', 'Traditions'], ['Occasion', 'What happens', 'Food']),
  S('B1', 1, 'Tell the story of a memorable trip.', ['Narrate', 'Describe feelings'], ['Setting', 'Events', 'Feelings', 'Lesson']),
  S('B1', 2, 'Describe a film or book you liked and why.', ['Summarise', 'Give reasons'], ['Story', 'What you liked', 'Recommendation']),
  S('B1', 3, 'Describe a problem you solved.', ['Narrate a problem and solution'], ['Problem', 'What you tried', 'Result']),
  S('B1', 4, 'Talk about your work or studies: what you do and what you find hard.', ['Describe and explain'], ['What you do', 'Good parts', 'Hard parts']),
  S('B1', 5, 'City or countryside: which is better to live in? Give your view.', ['Opinion with reasons'], ['View', 'Reason 1', 'Reason 2', 'Conclusion']),
  S('B1', 6, 'Give advice to a friend who wants to learn a new skill.', ['Advice'], ['Encouragement', 'Advice 1', 'Advice 2']),
  S('B1', 7, 'Talk about an important decision you made.', ['Narrate', 'Explain reasons'], ['Decision', 'Options', 'Why', 'Result']),
  S('B1', 8, 'Explain a tradition from a place you know.', ['Explain and describe'], ['What', 'When', 'Meaning']),
  S('B1', 9, 'Describe a photo of a busy street in as much detail as you can.', ['Detailed description', 'Speculation (maybe, probably)'], ['Overview', 'People', 'Details', 'What might happen next']),
  S('B1', 10, 'Talk about your plans for the future and why.', ['Future forms', 'Reasons'], ['Plans', 'Reasons', 'Obstacles']),
  S('B2', 1, 'Give your opinion on remote work, with arguments for and against.', ['Argue both sides', 'Conclude'], ['Introduction', 'For', 'Against', 'Your view']),
  S('B2', 2, 'Explain how technology has changed the way people learn.', ['Explain change', 'Give examples'], ['Before', 'Now', 'Effects', 'Your view']),
  S('B2', 3, 'Should cities ban cars from their centres? Argue a position.', ['Persuade', 'Counter an objection'], ['Position', 'Arguments', 'Objection and answer', 'Conclusion']),
  S('B2', 4, 'Describe a cultural difference you have noticed and explain it.', ['Compare', 'Explain causes'], ['Difference', 'Example', 'Possible reasons']),
  S('B2', 5, 'Discuss the advantages and disadvantages of tourism for a town.', ['Weigh pros and cons'], ['Benefits', 'Problems', 'Balance']),
  S('B2', 6, 'Present a proposal to improve something in your neighbourhood.', ['Propose and justify'], ['Problem', 'Proposal', 'Benefits', 'Cost']),
  S('B2', 7, 'React to a recent news story: summarise it and give your view.', ['Summarise', 'Evaluate'], ['Summary', 'Reaction', 'What should happen']),
  S('B2', 8, 'Persuade a friend to change an unhealthy habit.', ['Persuasion', 'Tact'], ['Concern', 'Reasons', 'Practical steps']),
  S('B2', 9, 'Compare the education system you know with another one.', ['Compare and evaluate'], ['System A', 'System B', 'Which works better and why']),
  S('B2', 10, 'Describe a challenge facing young people today and suggest solutions.', ['Problem–solution'], ['Challenge', 'Causes', 'Solutions']),
  S('C1', 1, 'Present a balanced argument on a social issue in your country, then conclude.', ['Balance', 'Hedge', 'Conclude'], ['Issue', 'Side 1', 'Side 2', 'Evaluation', 'Conclusion']),
  S('C1', 2, 'Explain a complex process from your work or studies to a non-specialist.', ['Simplify without distorting', 'Analogy'], ['Why it matters', 'Steps', 'Analogy', 'Summary']),
  S('C1', 3, 'Discuss the benefits and risks of artificial intelligence for jobs.', ['Speculate', 'Qualify claims'], ['Benefits', 'Risks', 'What should be done']),
  S('C1', 4, 'Summarise an article or talk you know well for someone who hasn’t seen it, then evaluate it.', ['Mediate', 'Evaluate'], ['Context', 'Key points', 'Strengths', 'Weaknesses']),
  S('C1', 5, 'Defend a view you actually disagree with, as convincingly as you can.', ['Argue persuasively', 'Anticipate objections'], ['Thesis', 'Arguments', 'Objections answered']),
  S('C1', 6, 'Speculate about how daily life will change in twenty years.', ['Speculation and degrees of certainty'], ['Areas of change', 'Likelihood', 'Consequences']),
  S('C1', 7, 'Summarise a debate you have heard and give your own position.', ['Report views', 'Position yourself'], ['The question', 'Main positions', 'Your position']),
  S('C1', 8, 'Answer a tough interview question: “Tell us about a time you failed and what you learned.”', ['Narrate and reflect', 'Professional register'], ['Situation', 'What went wrong', 'What you did', 'What you learned']),
  S('C1', 9, 'Talk about someone who has influenced you and why.', ['Describe character and impact', 'Nuance'], ['Who', 'How they influenced you', 'Reflection']),
  S('C1', 10, 'Analyse a problem in your field and recommend an approach.', ['Analyse causes', 'Recommend with justification'], ['Problem', 'Causes', 'Options', 'Recommendation']),
];

export const TALK_SECONDS = { A1: 30, A2: 45, B1: 60, B2: 90, C1: 120 };

/** The task's own focus points come first in the checklist, then the level descriptors. */
export const writingRubric = t => [...t.focus.map(f => `${f}: done.`), ...WRITING_CHECKLIST[t.level]];
export const speakingRubric = t => [...t.focus.map(f => `${f}: done.`), ...SPEAKING_CHECKLIST[t.level]];
