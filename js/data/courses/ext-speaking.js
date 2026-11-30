// Speaking material: role-play dialogues (the learner speaks one side) and guided scenarios, A1 → C1.
// Authored for LanguageForge (original); pending native-speaker review.

const ru = {
  dialogues: [
    { level: 'A1', title: 'Знакомство', lines: [['A', 'Привет! Как тебя зовут?', 'Privet! Kak tebya zovut? — Hi! What’s your name?'], ['B', 'Меня зовут Сэм. А тебя?', 'Menya zovut Sem. A tebya? — My name is Sam. And yours?'], ['A', 'Я Катя. Ты откуда?', 'Ya Katya. Ty otkuda? — I’m Katya. Where are you from?'], ['B', 'Я из Канады. Я живу в Москве.', 'Ya iz Kanady. Ya zhivu v Moskve. — I’m from Canada. I live in Moscow.']],
      qs: [{ q: 'Where is Sam from?', a: ['Canada'] }] },
    { level: 'A2', title: 'В кафе', lines: [['A', 'Здравствуйте! Что будете заказывать?', 'Zdravstvuyte! Chto budete zakazyvat’? — Hello! What would you like to order?'], ['B', 'Чай с лимоном и пирожок с капустой, пожалуйста.', 'Chay s limonom i pirozhok s kapustoy, pozhaluysta. — Tea with lemon and a cabbage pie, please.'], ['A', 'Что-нибудь ещё?', 'Chto-nibud’ yeshchyo? — Anything else?'], ['B', 'Нет, спасибо. Сколько с меня?', 'Net, spasibo. Skol’ko s menya? — No, thanks. How much do I owe?']],
      qs: [{ q: 'What does B order to drink?', a: ['tea with lemon', 'tea'] }] },
    { level: 'B1', title: 'Планы на выходные', lines: [['A', 'Что ты будешь делать в субботу?', 'What are you going to do on Saturday?'], ['B', 'Хочу поехать за город, если не будет дождя.', 'I want to go out of town if it doesn’t rain.'], ['A', 'А если будет дождь?', 'And if it rains?'], ['B', 'Тогда пойду в кино. Пойдёшь со мной?', 'Then I’ll go to the cinema. Will you come with me?'], ['A', 'С удовольствием!', 'With pleasure!']],
      qs: [{ q: 'What will B do if it rains?', a: ['go to the cinema', 'cinema'] }] },
    { level: 'B2', title: 'Собеседование', lines: [['A', 'Расскажите, пожалуйста, о вашем опыте работы.', 'Please tell us about your work experience.'], ['B', 'Я три года работал менеджером проектов в небольшой компании.', 'I worked for three years as a project manager in a small company.'], ['A', 'Почему вы решили сменить работу?', 'Why did you decide to change jobs?'], ['B', 'Мне хотелось бы развиваться и работать над более крупными проектами.', 'I would like to develop and work on larger projects.'], ['A', 'Какие у вас сильные стороны?', 'What are your strengths?'], ['B', 'Я умею организовать работу команды и быстро учусь.', 'I can organise a team’s work and I learn quickly.']],
      qs: [{ q: 'What was B’s job?', a: ['project manager'] }, { q: 'Why does B want to change jobs?', a: ['to develop', 'bigger projects', 'larger projects'] }] },
    { level: 'C1', title: 'Дискуссия: города и машины', lines: [['A', 'Как вы относитесь к идее запретить машины в центре города?', 'What do you think of the idea of banning cars in the city centre?'], ['B', 'С одной стороны, это улучшило бы качество воздуха. С другой стороны, пострадали бы магазины.', 'On the one hand it would improve air quality. On the other hand, shops would suffer.'], ['A', 'Но ведь опыт других городов показывает обратное.', 'But surely the experience of other cities shows the opposite.'], ['B', 'Возможно, однако всё зависит от того, насколько развит общественный транспорт.', 'Possibly, but it all depends on how developed public transport is.'], ['A', 'То есть вы за постепенный подход?', 'So you are in favour of a gradual approach?'], ['B', 'Именно. Сначала транспорт, потом ограничения.', 'Exactly. Transport first, then restrictions.']],
      qs: [{ q: 'What does B think it depends on?', a: ['public transport', 'how developed public transport is'] }] },
  ],
  scenarios: [
    { title: 'Meeting someone new', level: 'A1', setting: 'A language exchange in St Petersburg.', goal: 'Greet, give your name and where you are from.',
      turns: [
        { bot: ['Привет! Меня зовут Оля. А тебя?', 'Hi! My name is Olya. And yours?'], kw: [['меня зовут', 'я']], model: ['Меня зовут Алекс.', 'My name is Alex.'] },
        { bot: ['Очень приятно! Ты откуда?', 'Nice to meet you! Where are you from?'], kw: [['я из', 'из']], model: ['Я из Англии.', 'I’m from England.'] },
        { bot: ['Почему ты учишь русский?', 'Why are you learning Russian?'], kw: [['потому что', 'хочу', 'нравится', 'работа']], model: ['Потому что мне нравится русская литература.', 'Because I like Russian literature.'] },
      ] },
    { title: 'At the pharmacy', level: 'A2', setting: 'A pharmacy in Kazan.', goal: 'Describe a symptom and buy medicine.',
      turns: [
        { bot: ['Здравствуйте, чем могу помочь?', 'Hello, how can I help?'], kw: [['у меня', 'болит', 'нужно', 'нужен']], model: ['Здравствуйте, у меня болит голова.', 'Hello, I have a headache.'] },
        { bot: ['Давно болит?', 'Has it hurt for long?'], kw: [['дня', 'день', 'вчера', 'утра', 'с']], model: ['Со вчерашнего дня.', 'Since yesterday.'] },
        { bot: ['Вот таблетки, по одной три раза в день.', 'Here are tablets, one three times a day.'], kw: [['спасибо', 'сколько']], model: ['Спасибо. Сколько это стоит?', 'Thank you. How much is it?'] },
      ] },
    { title: 'Complaining about a hotel room', level: 'B1', setting: 'Reception of a hotel in Sochi.', goal: 'Explain a problem politely and ask for a solution.',
      turns: [
        { bot: ['Добрый вечер. Что-то случилось?', 'Good evening. Has something happened?'], kw: [['в номере', 'не работает', 'проблема', 'кондиционер', 'шумно']], model: ['Да, в моём номере не работает кондиционер.', 'Yes, the air conditioning in my room doesn’t work.'] },
        { bot: ['Извините. Мы можем прислать мастера через час.', 'Sorry. We can send a technician in an hour.'], kw: [['можно', 'другой номер', 'поменять', 'сейчас']], model: ['А можно сразу поменять номер?', 'Could I change rooms right away instead?'] },
        { bot: ['Конечно, есть свободный номер на пятом этаже.', 'Of course, there is a free room on the fifth floor.'], kw: [['спасибо', 'отлично', 'хорошо']], model: ['Отлично, большое спасибо!', 'Great, thank you very much!'] },
      ] },
    { title: 'Negotiating a deadline', level: 'B2', setting: 'A video call with a manager in Moscow.', goal: 'Explain a delay, propose a solution and agree a new date.',
      turns: [
        { bot: ['Как продвигается отчёт? Мы ждём его к пятнице.', 'How is the report going? We expect it by Friday.'], kw: [['к сожалению', 'не успеваю', 'задерж', 'проблем']], model: ['К сожалению, я не успеваю к пятнице: нам не прислали данные.', 'Unfortunately I won’t make Friday: we haven’t been sent the data.'] },
        { bot: ['Понятно. Что вы предлагаете?', 'I see. What do you propose?'], kw: [['предлагаю', 'можно', 'понедельник', 'перенести', 'часть']], model: ['Предлагаю сдать первую часть в пятницу, а полный отчёт в понедельник.', 'I propose submitting the first part on Friday and the full report on Monday.'] },
        { bot: ['Хорошо, так и договоримся.', 'Fine, let’s agree on that.'], kw: [['спасибо', 'договорились', 'отлично']], model: ['Договорились, спасибо за понимание.', 'Agreed, thank you for understanding.'] },
      ] },
    { title: 'Defending a position', level: 'C1', setting: 'A university seminar in Novosibirsk.', goal: 'State a nuanced position, concede a point and conclude.',
      turns: [
        { bot: ['Как вы считаете, должно ли высшее образование быть бесплатным?', 'Do you think higher education should be free?'], kw: [['считаю', 'по-моему', 'с одной стороны', 'на мой взгляд']], model: ['На мой взгляд, базовое высшее образование должно быть доступным для всех.', 'In my view, basic higher education should be accessible to everyone.'] },
        { bot: ['Но кто будет за это платить?', 'But who will pay for it?'], kw: [['безусловно', 'однако', 'тем не менее', 'налог', 'государство']], model: ['Безусловно, это дорого. Тем не менее государство получает выгоду от образованных граждан.', 'Certainly it’s expensive. Nevertheless, the state benefits from educated citizens.'] },
        { bot: ['Итак, ваш вывод?', 'So, your conclusion?'], kw: [['таким образом', 'следовательно', 'итак', 'в итоге']], model: ['Таким образом, бесплатное образование — это инвестиция, а не расход.', 'Thus, free education is an investment, not an expense.'] },
      ] },
  ],
};

const es = {
  dialogues: [
    { level: 'B2', title: 'Una reclamación', lines: [['A', 'Buenos días, ¿en qué puedo ayudarle?', 'Good morning, how can I help you?'], ['B', 'Compré este portátil hace dos semanas y ya no se enciende.', 'I bought this laptop two weeks ago and it no longer turns on.'], ['A', '¿Tiene usted el ticket de compra?', 'Do you have the receipt?'], ['B', 'Sí, aquí lo tiene. Preferiría que me lo cambiaran por uno nuevo.', 'Yes, here it is. I would prefer you to exchange it for a new one.'], ['A', 'Lo siento, primero tenemos que enviarlo al servicio técnico.', 'I’m sorry, first we have to send it to the technical service.'], ['B', 'Entiendo, pero necesito que me den una solución antes del viernes.', 'I understand, but I need you to give me a solution before Friday.']],
      qs: [{ q: 'What does B want?', a: ['a new laptop', 'an exchange', 'a replacement'] }] },
    { level: 'C1', title: 'Debate: el turismo', lines: [['A', '¿No cree usted que el turismo masivo está destruyendo los centros históricos?', 'Don’t you think mass tourism is destroying historic centres?'], ['B', 'Hasta cierto punto sí, aunque no conviene olvidar que genera miles de empleos.', 'To some extent yes, although we shouldn’t forget that it creates thousands of jobs.'], ['A', 'Ya, pero si los vecinos tienen que irse, ¿de qué sirve?', 'Sure, but if residents have to leave, what’s the point?'], ['B', 'Precisamente por eso hace falta regular los pisos turísticos, no prohibir el turismo.', 'That’s precisely why short-term rentals need regulating, not tourism banning.'], ['A', 'O sea, que usted apostaría por un término medio.', 'So you would go for a middle ground.'], ['B', 'Exacto. Ni turismofobia ni barra libre.', 'Exactly. Neither hostility to tourism nor a free-for-all.']],
      qs: [{ q: 'What does B propose?', a: ['regulate tourist flats', 'regulation', 'a middle ground'] }] },
  ],
  scenarios: [
    { title: 'Returning a faulty product', level: 'B2', setting: 'An electronics shop in Valencia.', goal: 'Complain politely, insist on a solution and agree terms.',
      turns: [
        { bot: ['Buenas, ¿qué le pasa al producto?', 'Hello, what’s wrong with the product?'], kw: [['no funciona', 'no se enciende', 'se ha roto', 'falla']], model: ['El móvil que compré la semana pasada no se enciende.', 'The phone I bought last week won’t turn on.'] },
        { bot: ['Tendríamos que mandarlo a reparar, tarda unas tres semanas.', 'We would have to send it for repair; it takes about three weeks.'], kw: [['preferiría', 'me gustaría', 'cambiar', 'devolver', 'reembolso']], model: ['Preferiría que me lo cambiaran, porque lo necesito para trabajar.', 'I’d prefer you to exchange it, because I need it for work.'] },
        { bot: ['Vale, se lo cambio si trae la caja original.', 'OK, I’ll exchange it if you bring the original box.'], kw: [['de acuerdo', 'vale', 'perfecto', 'gracias']], model: ['De acuerdo, mañana se la traigo. Muchas gracias.', 'Agreed, I’ll bring it tomorrow. Thank you very much.'] },
      ] },
    { title: 'Arguing a point', level: 'C1', setting: 'A radio phone-in about remote work.', goal: 'Give a nuanced opinion, concede a point and conclude.',
      turns: [
        { bot: ['¿Está usted a favor del teletrabajo?', 'Are you in favour of remote work?'], kw: [['a mi juicio', 'considero', 'en mi opinión', 'depende']], model: ['A mi juicio, depende del tipo de trabajo, pero en general sí.', 'In my judgement it depends on the type of job, but in general yes.'] },
        { bot: ['Pero hay quien dice que aísla a los trabajadores.', 'But some say it isolates workers.'], kw: [['es cierto', 'no obstante', 'sin embargo', 'si bien']], model: ['Es cierto; no obstante, eso se puede compensar con días presenciales.', 'That’s true; however, it can be offset with days in the office.'] },
        { bot: ['Para terminar, ¿qué recomendaría a las empresas?', 'To finish, what would you recommend to companies?'], kw: [['recomendaría', 'deberían', 'convendría', 'sugiero']], model: ['Les recomendaría un modelo híbrido y flexible.', 'I would recommend a flexible hybrid model.'] },
      ] },
  ],
};

const fr = {
  dialogues: [
    { level: 'B1', title: 'Chez le médecin', lines: [['A', 'Bonjour, qu’est-ce qui vous amène ?', 'Hello, what brings you here?'], ['B', 'J’ai mal à la gorge depuis trois jours et j’ai un peu de fièvre.', 'I’ve had a sore throat for three days and a slight fever.'], ['A', 'Vous toussez ?', 'Are you coughing?'], ['B', 'Oui, surtout la nuit.', 'Yes, especially at night.']],
      qs: [{ q: 'How long has B been ill?', a: ['three days', '3 days'] }] },
    { level: 'B2', title: 'Une réclamation', lines: [['A', 'Service client, bonjour. Je vous écoute.', 'Customer service, hello. I’m listening.'], ['B', 'Bonjour, j’ai commandé un canapé il y a un mois et je ne l’ai toujours pas reçu.', 'Hello, I ordered a sofa a month ago and still haven’t received it.'], ['A', 'Je suis désolée. Pouvez-vous me donner votre numéro de commande ?', 'I’m sorry. Can you give me your order number?'], ['B', 'Bien sûr. J’aimerais savoir quand il sera livré, sinon je souhaiterais être remboursé.', 'Of course. I’d like to know when it will be delivered; otherwise I would like a refund.'], ['A', 'Il sera livré jeudi, je vous le garantis.', 'It will be delivered on Thursday, I guarantee it.']],
      qs: [{ q: 'What did B order?', a: ['a sofa', 'sofa'] }, { q: 'When will it arrive?', a: ['Thursday'] }] },
    { level: 'C1', title: 'Débat : les réseaux sociaux', lines: [['A', 'Faut-il interdire les réseaux sociaux aux moins de quinze ans ?', 'Should social media be banned for under-fifteens?'], ['B', 'Je comprends l’intention, mais une interdiction pure et simple me semble difficilement applicable.', 'I understand the intention, but an outright ban seems hard to enforce to me.'], ['A', 'Pourtant, les effets sur la santé mentale sont bien documentés.', 'Yet the effects on mental health are well documented.'], ['B', 'Certes, c’est pourquoi je plaiderais plutôt pour l’éducation au numérique et des règles plus strictes pour les plateformes.', 'Admittedly, which is why I would rather argue for digital education and stricter rules for platforms.'], ['A', 'Autrement dit, responsabiliser plutôt qu’interdire.', 'In other words, make people responsible rather than ban.'], ['B', 'Exactement.', 'Exactly.']],
      qs: [{ q: 'What does B prefer to a ban?', a: ['digital education', 'education and stricter rules', 'stricter rules for platforms'] }] },
  ],
  scenarios: [
    { title: 'Renting a flat', level: 'B1', setting: 'A phone call to a landlord in Lyon.', goal: 'Ask about a flat and arrange a visit.',
      turns: [
        { bot: ['Allô, oui ?', 'Hello?'], kw: [['appartement', 'annonce', 'je vous appelle']], model: ['Bonjour, je vous appelle pour l’appartement de l’annonce.', 'Hello, I’m calling about the flat in the advert.'] },
        { bot: ['Oui, il est encore disponible. Vous avez des questions ?', 'Yes, it’s still available. Do you have any questions?'], kw: [['loyer', 'charges', 'combien', 'meublé']], model: ['Le loyer comprend-il les charges ?', 'Does the rent include the service charges?'] },
        { bot: ['Oui, charges comprises. Vous voulez le visiter ?', 'Yes, charges included. Would you like to see it?'], kw: [['oui', 'samedi', 'demain', 'possible', 'quand']], model: ['Oui, est-ce que samedi matin serait possible ?', 'Yes, would Saturday morning be possible?'] },
      ] },
    { title: 'Negotiating at work', level: 'B2', setting: 'A meeting in Brussels.', goal: 'Disagree politely and propose a compromise.',
      turns: [
        { bot: ['Nous pensons réduire le budget formation de moitié.', 'We are thinking of halving the training budget.'], kw: [['je comprends', 'cependant', 'risque', 'à mon avis']], model: ['Je comprends, cependant cela risque de nuire à la motivation des équipes.', 'I understand; however, that could harm the teams’ motivation.'] },
        { bot: ['Que proposez-vous alors ?', 'What do you propose then?'], kw: [['je propose', 'on pourrait', 'plutôt']], model: ['On pourrait plutôt réduire les déplacements et garder les formations en ligne.', 'We could instead cut travel and keep online training.'] },
        { bot: ['C’est une piste intéressante.', 'That’s an interesting idea.'], kw: [['merci', 'je peux', 'chiffrer', 'envoyer']], model: ['Merci, je peux vous envoyer une estimation d’ici vendredi.', 'Thank you, I can send you an estimate by Friday.'] },
      ] },
    { title: 'Arguing a nuanced position', level: 'C1', setting: 'A radio debate in Montreal.', goal: 'Nuance, concede and conclude.',
      turns: [
        { bot: ['Le télétravail, progrès ou recul ?', 'Remote work: progress or step back?'], kw: [['à mon sens', 'il me semble', 'tout dépend', 'selon moi']], model: ['À mon sens, tout dépend de la manière dont il est organisé.', 'To my mind, it all depends on how it is organised.'] },
        { bot: ['Mais l’isolement est un vrai problème.', 'But isolation is a real problem.'], kw: [['certes', 'néanmoins', 'il n’en reste pas moins', 'toutefois']], model: ['Certes, néanmoins quelques jours au bureau suffisent souvent à le compenser.', 'Admittedly, but a few days in the office are often enough to offset it.'] },
        { bot: ['Votre conclusion ?', 'Your conclusion?'], kw: [['en somme', 'bref', 'en définitive', 'pour conclure']], model: ['En définitive, un modèle hybride me paraît le plus équilibré.', 'Ultimately, a hybrid model seems the most balanced to me.'] },
      ] },
  ],
};

const arz = {
  dialogues: [
    { level: 'B1', title: 'عند الدكتور', lines: [['A', 'خير؟ مالك؟', 'khēr? mālak? — What’s up? What’s wrong?'], ['B', 'عندي صداع وسخونية من إمبارح', 'ʿandi ṣudāʿ wi sukhuniyya min imbāriḥ — I’ve had a headache and a fever since yesterday'], ['A', 'خدت أي دوا؟', 'khadt ayy dawa? — Did you take any medicine?'], ['B', 'لأ، قلت أستنى لما أشوفك الأول', 'laʾ, ʾult astanna lamma ashūfak il-awwil — No, I thought I’d wait until I saw you first']],
      qs: [{ q: 'Since when has B been ill?', a: ['yesterday', 'since yesterday'] }] },
    { level: 'B2', title: 'شكوى في الشغل', lines: [['A', 'إنت متأخر تاني النهارده', 'inta mitʾakhkhar tāni n-naharda — You’re late again today'], ['B', 'عارف، آسف جداً. المترو وقف نص ساعة', 'ʿārif, āsif giddan. il-metro wiʾif nuṣṣ sāʿa — I know, very sorry. The metro stopped for half an hour'], ['A', 'المشكلة إن ده بقى بيحصل كتير', 'il-muškila inn da baʾa biyiḥṣal kitīr — The problem is this has started happening a lot'], ['B', 'معاك حق. من بكرة هنزل بدري عشان ما أتأخرش', 'maʿāk ḥaʾʾ. min bukra hanzil badri ʿašān ma-tʾakhkharš — You’re right. From tomorrow I’ll leave early so I’m not late']],
      qs: [{ q: 'Why was B late?', a: ['the metro stopped', 'metro'] }, { q: 'What will B do?', a: ['leave early', 'leave earlier'] }] },
    { level: 'C1', title: 'نقاش: الإيجارات', lines: [['A', 'إنت شايف إن الإيجارات في القاهرة لسه معقولة؟', 'inta šāyif inn il-igarāt fil-ʾāhira lissa maʿʾūla? — Do you think rents in Cairo are still reasonable?'], ['B', 'بصراحة لأ، خصوصاً في الأحياء الجديدة', 'bi-ṣarāḥa laʾ, khuṣūṣan fil-aḥyāʾ ig-gidīda — Frankly no, especially in the new districts'], ['A', 'بس في ناس بتقول إن ده طبيعي مع زيادة الطلب', 'bass fī nās bitʾūl inn da ṭabīʿi maʿa ziyādit iṭ-ṭalab — But some people say that’s natural with rising demand'], ['B', 'ممكن، بس لازم يبقى فيه سكن بأسعار في متناول الشباب، وإلا هيفضلوا عايشين مع أهاليهم', 'mumkin, bass lāzim yibʾa fīh sakan bi-asʿār fi mutanāwil iš-šabāb, wi-illa hayfḍalu ʿayšīn maʿa ahalīhum — Maybe, but there must be affordable housing for young people, otherwise they’ll keep living with their parents']],
      qs: [{ q: 'Where are rents especially high?', a: ['new districts', 'in the new districts'] }, { q: 'What does B say is needed?', a: ['affordable housing for young people', 'affordable housing'] }] },
  ],
  scenarios: [
    { title: 'At the mechanic', level: 'B1', setting: 'A garage in Giza.', goal: 'Describe a problem and agree a price.',
      turns: [
        { bot: ['أهلاً يا باشا، العربية مالها؟', 'ahlan ya bāša, il-ʿarabiyya malha? — Welcome, sir, what’s wrong with the car?'], kw: [['بتعمل', 'صوت', 'مش بتدور', 'الفرامل', 'عطلانة']], model: ['بتعمل صوت غريب لما بدوس فرامل', 'bitiʿmil ṣōt gharīb lamma badūs farāmil — It makes a strange noise when I brake'] },
        { bot: ['محتاجة تيل فرامل جديد، هتتكلف حوالي ألف جنيه', 'miḥtāga tīl farāmil gidīd, hatitkallif ḥawāli alf ginēh — It needs new brake pads; it’ll cost about a thousand pounds'], kw: [['كتير', 'ممكن', 'أقل', 'تمانمية', 'تخفيض']], model: ['ده كتير شوية، ممكن تمانمية؟', 'da kitīr šwayya, mumkin tamanmiyya? — That’s a bit much, how about eight hundred?'] },
        { bot: ['ماشي، عشان خاطرك', 'māši, ʿašān khāṭrak — OK, for your sake'], kw: [['شكراً', 'تمام', 'إمتى', 'متشكر']], model: ['متشكر جداً، هتخلص إمتى؟', 'mutašakkir giddan, hatikhallaṣ imta? — Thanks a lot, when will it be ready?'] },
      ] },
    { title: 'Persuading a friend', level: 'B2', setting: 'A café in Alexandria.', goal: 'Give reasons and answer objections.',
      turns: [
        { bot: ['مش عارف أسافر ولا لأ، الرحلة غالية', 'miš ʿārif asāfir walla laʾ, ir-riḥla ghalya — I don’t know whether to travel or not, the trip is expensive'], kw: [['لازم', 'المفروض', 'فرصة', 'عشان']], model: ['المفروض تسافر، دي فرصة مش هتتكرر', 'il-mafrūḍ tsāfir, di furṣa miš hatitkarrar — You should go, it’s a chance that won’t come again'] },
        { bot: ['بس الفلوس؟', 'bass il-filūs? — But the money?'], kw: [['ممكن', 'تقسط', 'توفر', 'اللي فات', 'على حسب']], model: ['ممكن تقسطها على كام شهر', 'mumkin tʾassaṭha ʿala kām šahr — You could pay in instalments over a few months'] },
        { bot: ['عندك حق، هفكر', 'ʿandak ḥaʾʾ, hafakkar — You’re right, I’ll think about it'], kw: [['ماشي', 'تمام', 'قولي', 'بلغني']], model: ['تمام، وقولي لو محتاج مساعدة', 'tamām, wi ʾulli law miḥtāg musaʿda — Great, and tell me if you need help'] },
      ] },
    { title: 'Talk-show opinion', level: 'C1', setting: 'A TV talk show in Cairo.', goal: 'Give a structured opinion mixing in formal vocabulary.',
      turns: [
        { bot: ['رأيك إيه في التعليم الأونلاين؟', 'raʾyak ēh fit-taʿlīm il-online? — What do you think of online learning?'], kw: [['في رأيي', 'بصراحة', 'من ناحية', 'أنا شايف']], model: ['في رأيي هو مفيد، بس مش بديل عن المدرسة', 'fi raʾyi huwwa mufīd, bass miš badīl ʿan il-madrasa — In my opinion it’s useful, but not a substitute for school'] },
        { bot: ['ليه مش بديل؟', 'lēh miš badīl? — Why not a substitute?'], kw: [['عشان', 'لأن', 'من ناحية تانية', 'التواصل']], model: ['عشان الطفل محتاج تواصل مع زمايله ومدرسينه', 'ʿašān iṭ-ṭifl miḥtāg tawāṣul maʿa zamaylu wi mudarrisīnu — Because a child needs contact with classmates and teachers'] },
        { bot: ['يعني الحل إيه؟', 'yaʿni l-ḥall ēh? — So what’s the solution?'], kw: [['الحل', 'نجمع', 'الاتنين', 'في الآخر']], model: ['الحل إننا نجمع بين الاتنين بشكل مدروس', 'il-ḥall innina nigmaʿ bēn l-itnēn bi-šakl madrūs — The solution is to combine both in a well-planned way'] },
      ] },
  ],
};

export const EXT_SPEAKING = { ru, es, fr, arz };
