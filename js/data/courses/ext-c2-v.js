// C2 for Nepali (unit 11): hearsay with रे and formal reporting, tone particles (नि, त, क्यारे, होला), proverbs, and
// switching register. Vocabulary and drill answers carry transliteration like the rest of the course.
// Authored for LanguageForge (original examples and texts); pending native-speaker review.
import { V } from './_make.js';

const ne = {
  units: [
    { n: 11, level: 'C2', title: 'Nuance and style: hearsay, particles and proverbs', goal: 'Report what others say, colour your speech with particles, use proverbs, and write polished formal Nepali.', can: ['Mark hearsay with रे and report formally with … अनुसार and भनिएको छ', 'Set the tone with the particles नि, त, क्यारे and होला', 'Use proverbs such as नाच्न नजान्ने आँगन टेढो and एक कान दुई कान मैदान'] },
  ],
  vocab: [
    V('रे', 'they say; reportedly (hearsay particle)', 'adv', 'academic', 11, { tr: 're' }), V('होला', 'probably; I suppose', 'adv', 'academic', 11, { tr: 'holā' }),
    V('क्यारे', 'after all; you know (particle)', 'adv', 'idiom', 11, { tr: 'kyāre', reg: 'informal' }), V('नि', 'you know; and what about …? (particle)', 'adv', 'idiom', 11, { tr: 'ni', reg: 'informal' }),
    V('नाच्न नजान्ने आँगन टेढो', 'a bad workman blames his tools (lit. the one who can’t dance says the courtyard is crooked)', 'phrase', 'idiom', 11, { tr: 'nāchna najānne ā̃gan ṭeḍho' }),
    V('आफ्नो आङको भैंसी देख्दैन, अर्काको आङको जुम्रा देख्छ', 'to see the speck in another’s eye but not the plank in your own (lit. not to see the buffalo on your own body but to see the louse on someone else’s)', 'phrase', 'idiom', 11, { tr: 'āphno āṅko bhaĩsī dekhdaina, arkāko āṅko jumrā dekhcha' }),
    V('हात्ती आयो हात्ती आयो फुस्सा', 'all hype, no substance (lit. “the elephant’s coming, the elephant’s coming!” … a fizzle)', 'phrase', 'idiom', 11, { tr: 'hāttī āyo hāttī āyo phussā' }),
    V('एक कान दुई कान मैदान', 'secrets spread (proverb: one ear, two ears, the open field)', 'phrase', 'idiom', 11, { tr: 'ek kān duī kān maidān' }),
    V('एकातिर', 'on the one hand', 'adv', 'academic', 11, { tr: 'ekātira' }), V('अर्कोतिर', 'on the other hand', 'adv', 'academic', 11, { tr: 'arkotira' }),
    V('अनुसार', 'according to (after का: … का अनुसार)', 'prep', 'academic', 11, { tr: 'anusār' }), V('तैपनि', 'even so; nevertheless', 'adv', 'academic', 11, { tr: 'taipani' }),
    V('बरु', 'rather; instead', 'adv', 'academic', 11, { tr: 'baru' }), V('फलस्वरूप', 'as a result; consequently', 'adv', 'academic', 11, { tr: 'phalasvarūp', reg: 'formal' }),
    V('भनिएको छ', 'it is said (that)', 'phrase', 'academic', 11, { tr: 'bhanieko cha', reg: 'formal' }), V('हल्ला', 'rumour', 'n', 'academic', 11, { tr: 'hallā' }),
    V('स्रोत', 'source', 'n', 'academic', 11, { tr: 'srot' }), V('उखान', 'proverb', 'n', 'academic', 11, { tr: 'ukhān' }),
  ],
  grammar: [
    { id: 'ne-c2-hearsay', u: 11, level: 'C2', title: 'Hearsay: रे and formal reporting', summary: 'Nepali marks information heard from someone else with रे at the end of the sentence: भोलि पानी पर्छ रे (they say it will rain tomorrow). News and formal writing report with … का अनुसार (according to …) and … भनिएको छ (it is said that …).',
      body: ['**रे** follows the verb and turns a statement into hearsay: *भोलि पानी पर्छ रे* (they say it will rain tomorrow), *ऊ बिरामी छ रे* (he’s supposedly ill). After a question it passes on someone else’s question: *तिमी कहिले आउँछौ रे?* (she’s asking when you’re coming).',
        '**Doubt** follows naturally: *ऊ बिरामी छ रे, तर मैले उसलाई बजारमा देखेँ* (he’s supposedly ill, but I saw him at the market).',
        '**Formal reporting** avoids रे: *प्रहरीका अनुसार …* (according to the police …), *… भनिएको छ* (it is said that …), *… जानकारी गराइन्छ* (notice is given that …) in official notices.'],
      examples: [['भोलि पानी पर्छ रे।', 'They say it will rain tomorrow.'], ['ऊ बिरामी छ रे, तर मैले उसलाई बजारमा देखेँ।', 'He’s supposedly ill, but I saw him at the market.'], ['प्रहरीका अनुसार दुर्घटना बिहान भएको थियो।', 'According to the police, the accident happened in the morning.']],
      drills: [{ p: 'Hearsay particle, “they say it will rain”: भोलि पानी पर्छ ___', a: ['रे', 're'] }, { p: '“According to the police”: प्रहरीका ___', a: ['अनुसार', 'anusār', 'anusar'] }, { p: '“It is said”: … भनिएको ___', a: ['छ', 'cha'] }],
      mistakes: [{ wrong: 'म भोलि आउँछु रे। (about your own plan)', right: 'म भोलि आउँछु।', why: 'रे marks something you heard from someone else; about your own plan it sounds as if you are quoting someone talking about you.' }] },
    { id: 'ne-c2-particles', u: 11, level: 'C2', title: 'Tone: नि, त, क्यारे and होला', summary: 'Spoken Nepali colours sentences with particles: नि (softening, “you know”, or “what about …?”), त (contrast or emphasis), क्यारे (“after all, you know”) and होला (“probably, I suppose”).',
      body: ['**नि** softens or presses a point: *आउनुस् नि!* (do come!); after a noun or pronoun it asks “what about …?”: *तिमी नि?* (and you?).',
        '**त** marks contrast or emphasis: *म त जान्छु* (well, I’m going, at least); *हेर त!* (just look!).',
        '**क्यारे** appeals to shared knowledge: *ऊ त डाक्टर हो क्यारे* (he’s a doctor, after all).',
        '**होला** expresses probability: *ऊ घरमा होला* (he’s probably at home). Verbs have a probable future in -ला: *भोलि पानी पर्ला* (it will probably rain tomorrow).'],
      examples: [['तिमी नि? आज बेलुका आउँछौ?', 'And you? Are you coming this evening?'], ['म त जान्छु, तिमी जे गर।', 'Well, I’m going; you do what you like.'], ['ऊ अहिले घरमा होला।', 'He’s probably at home now.']],
      drills: [{ p: '“And you?”: तिमी ___?', a: ['नि', 'ni'] }, { p: '“He’s probably at home”: ऊ घरमा ___', a: ['होला', 'holā', 'hola'] }, { p: '“He’s a doctor, after all”: ऊ त डाक्टर हो ___', a: ['क्यारे', 'kyāre', 'kyare'] }],
      mistakes: [{ wrong: 'ऊ घरमा होला छ।', right: 'ऊ घरमा होला।', why: 'होला is itself a form of हुनु (to be); do not add छ.' }] },
  ],
  dialogues: [
    { level: 'C2', title: 'कार्यालयको हल्ला', lines: [
      ['A', 'सुन्यौ? हाम्रो हाकिमको सरुवा हुँदैछ रे।', 'Did you hear? Our boss is being transferred, they say.'],
      ['B', 'को भन्यो? हात्ती आयो हात्ती आयो फुस्सा जस्तै नहोस्।', 'Who said so? Let’s hope it isn’t all hype and no substance.'],
      ['A', 'उहाँको सचिवले भन्नुभयो क्यारे। तर कसैलाई नभन है।', 'His secretary said so, you know. But don’t tell anyone, OK?'],
      ['B', 'ठिक छ, तर एक कान दुई कान मैदान। भोलिसम्म सबैलाई थाहा हुन्छ।', 'Fine, but secrets spread. By tomorrow everyone will know.'],
      ['A', 'होला। म त नयाँ हाकिम कस्तो होला भनेर चिन्तित छु।', 'Probably. Me, I’m worried about what the new boss will be like.'],
      ['B', 'चिन्ता नगर। नयाँ हाकिम पनि मान्छे नै हुन्, बाघ होइनन्।', 'Don’t worry. New bosses are people too, not tigers.']],
      qs: [{ q: 'What is the rumour?', a: ['the boss is being transferred'] }, { q: 'Who is the source?', a: ['the boss’s secretary'] }, { q: 'Why does B think the secret won’t last?', a: ['secrets spread; everyone will know by tomorrow'] }, { q: 'What is A worried about?', a: ['what the new boss will be like'] }] },
  ],
  scenarios: [
    { title: 'रेडियो बहस: वैदेशिक रोजगार', level: 'C2', setting: 'A Kathmandu radio debate about young Nepalis going abroad for work.', goal: 'Weigh both sides, answer a claim with evidence, propose a solution and close politely.',
      turns: [
        { bot: ['नमस्कार, तपाईं रेडियोमा हुनुहुन्छ। युवाहरू विदेश जानु राम्रो कि नराम्रो?', 'Hello, you’re on the radio. Is it good or bad that young people go abroad?'], kw: [['एकातिर', 'अर्कोतिर', 'रेमिट्यान्स', 'परिवार']], model: ['एकातिर, रेमिट्यान्सले धेरै परिवारलाई सहयोग गरेको छ। अर्कोतिर, गाउँहरू युवाविहीन हुँदैछन्।', 'On the one hand, remittances have helped many families. On the other hand, villages are being emptied of young people.'] },
        { bot: ['तर विदेशमा कमाइ धेरै हुन्छ रे।', 'But they say you earn a lot abroad.'], kw: [['सबैका लागि', 'अनुसार', 'ऋण']], model: ['सबैका लागि होइन। धेरै कामदारहरूका अनुसार, ऋण तिर्दा तिर्दै वर्षौं बित्छ।', 'Not for everyone. According to many workers, years go by just paying off debts.'] },
        { bot: ['त्यसो भए समाधान के हो?', 'So what is the solution?'], kw: [['बरु', 'तालिम', 'उद्यम', 'यहीँ']], model: ['विदेश पठाउनुभन्दा बरु यहीँ सीप तालिम र साना उद्यमका लागि सस्तो ऋण दिनुपर्छ।', 'Rather than sending people abroad, we should provide skills training and cheap loans for small businesses here.'] },
        { bot: ['तपाईंको विचारका लागि धन्यवाद।', 'Thank you for your views.'], kw: [['धन्यवाद', 'आशा', 'फर्कन']], model: ['धन्यवाद। आशा छ, एक दिन युवाहरू फर्कन चाहनेछन्।', 'Thank you. I hope that one day young people will want to come back.'] },
      ] },
  ],
  texts: [
    { title: 'नाच्न नजान्ने आँगन टेढो', level: 'C2', kind: 'Column', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['काठमाडौंको जाममा फसेका हरेक व्यक्तिसँग एउटै जवाफ हुन्छ: दोष अरूको हो।', 'Everyone stuck in a Kathmandu traffic jam has the same answer: the fault lies with others.'],
        ['चालक भन्छन्, सडक साँघुरो छ। पैदल यात्री भन्छन्, चालकहरू नियम मान्दैनन्। सरकार भन्छ, जनसंख्या धेरै बढ्यो।', 'Drivers say the roads are narrow. Pedestrians say drivers don’t obey the rules. The government says the population has grown too much.'],
        ['सबैको कुरामा केही सत्य होला। तैपनि यो स्थितिले मलाई एउटा उखानको याद दिलाउँछ: नाच्न नजान्ने आँगन टेढो।', 'There is probably some truth in what everyone says. Even so, the situation reminds me of a proverb: the one who can’t dance blames the crooked courtyard.'],
        ['आफ्नो आङको भैंसी नदेख्ने हामी, अर्काको आङको जुम्रा भने तुरुन्तै देख्छौं।', 'We who cannot see the buffalo on our own body spot the louse on someone else’s at once.'],
        ['बरु आजैदेखि एउटा सानो कुरा गरौं: रातो बत्तीमा रोकिऔं। सडक फराकिलो हुन वर्षौं लाग्छ, तर हाम्रो बानी बदल्न एक मिनेट पनि लाग्दैन।', 'Instead, let’s do one small thing starting today: stop at red lights. Widening the roads takes years, but changing our habits doesn’t take even a minute.']],
      qs: [{ q: 'What answer does everyone in a traffic jam give?', a: ['the fault lies with others'] }, { q: 'What do drivers, pedestrians and the government each blame?', a: ['narrow roads, drivers ignoring rules, population growth'] }, { q: 'Which proverb does the situation recall?', a: ['the one who can’t dance blames the crooked courtyard'] }, { q: 'What small step does the writer propose?', a: ['stop at red lights'] }] },
    { title: 'हजुरआमाको चिया', level: 'C2', kind: 'Short fiction', source: 'Original (LanguageForge)', license: 'Original work',
      paras: [['हरेक बिहान हजुरआमा आँगनमा बसेर चिया पकाउनुहुन्थ्यो, र गाउँका सबै हल्ला त्यहीँ आइपुग्थे।', 'Every morning Grandmother sat in the courtyard making tea, and all the village rumours arrived right there.'],
        ['साहुको छोरो बिहे गर्दैछ रे। पसलमा चामलको भाउ बढ्यो रे। पुलमा भूत देखियो रे।', 'The shopkeeper’s son is getting married, they say. The price of rice has gone up at the shop, they say. A ghost was seen on the bridge, they say.'],
        ['हजुरआमा सबै सुन्नुहुन्थ्यो, मुस्कुराउनुहुन्थ्यो, र केही भन्नुहुन्नथ्यो। “एक कान दुई कान मैदान,” उहाँ भन्नुहुन्थ्यो, “म त तेस्रो कान बन्दिनँ।”', 'Grandmother listened to everything, smiled and said nothing. “One ear, two ears, the open field,” she would say, “but I won’t be the third ear.”'],
        ['आज म शहरमा छु, र फोनमा हजारौं हल्ला आउँछन्। तर जब मेरो औंला सेयर बटनमा पुग्छ, मलाई हजुरआमाको चियाको बास्ना याद आउँछ।', 'Today I live in the city, and thousands of rumours reach my phone. But whenever my finger reaches the share button, I remember the smell of Grandmother’s tea.']],
      qs: [{ q: 'Where did the village rumours arrive every morning?', a: ['in Grandmother’s courtyard, where she made tea'] }, { q: 'Name one rumour.', a: ['the shopkeeper’s son is marrying', 'rice prices went up', 'a ghost on the bridge'] }, { q: 'What did Grandmother refuse to be?', a: ['the third ear', 'someone who spreads rumours'] }, { q: 'When does the narrator remember Grandmother’s tea?', a: ['when about to share something on the phone'] }] },
  ],
  writing: [
    { id: 'ne-c2-column', level: 'C2', prompt: 'Write a short column (150–200 words): should English be the medium of instruction in Nepali schools?', sub: 'Weigh both sides (एकातिर / अर्कोतिर), report a view with … का अनुसार, use तैपनि and बरु, include a proverb, and end with a clear position.', use: ['एकातिर', 'अर्कोतिर', 'अनुसार', 'तैपनि'],
      model: ['आजकल धेरै अभिभावक आफ्ना छोराछोरीलाई अंग्रेजी माध्यमको विद्यालयमा पठाउन चाहन्छन्। उनीहरूका अनुसार अंग्रेजी नजानेमा राम्रो जागिर पाइँदैन। एकातिर, यो चिन्ता बुझ्न सकिन्छ: विश्वविद्यालय, प्रविधि र विदेशी रोजगारमा अंग्रेजी चाहिन्छ। अर्कोतिर, आफ्नो मातृभाषामा नबुझेको विषय अर्को भाषामा झनै गाह्रो हुन्छ। धेरै विद्यार्थीले विज्ञानका सूत्रहरू घोक्छन्, तर बुझ्दैनन्। तैपनि अंग्रेजी छोड्नु समाधान होइन। बरु प्राथमिक कक्षामा मातृभाषा वा नेपालीमा पढाइ गरौं, र अंग्रेजीलाई राम्रोसँग विषयका रूपमा सिकाऔं। नाच्न नजान्ने आँगन टेढो भनेझैं, कमजोर नतिजाको दोष भाषालाई मात्र दिनु पनि ठिक होइन; राम्रो शिक्षक नै सबैभन्दा ठूलो कुरा हो।',
        'Nowadays many parents want to send their children to English-medium schools. According to them, without English you can’t get a good job. On the one hand, this worry is understandable: universities, technology and work abroad require English. On the other hand, a subject you haven’t understood in your mother tongue becomes even harder in another language. Many students memorise science formulas without understanding them. Even so, abandoning English is not the solution. Instead, let’s teach the primary grades in the mother tongue or Nepali, and teach English well as a subject. As the proverb about the dancer and the crooked courtyard warns, it isn’t right to blame poor results on language alone; a good teacher matters most of all.'] },
    { id: 'ne-c2-registers', level: 'C2', prompt: 'Write the same news twice (about 80 words each): a formal notice from the ward office, then a message to a friend.', sub: 'Drinking water will be cut on Saturday from 6 a.m. to 4 p.m. for pipe repairs; residents should store water on Friday. Version 1 is formal (सूचना, … जानकारी गराइन्छ, फलस्वरूप, अनुरोध छ); version 2 is informal, with रे and a particle. Keep the facts identical.', use: ['फलस्वरूप', 'रे', 'होला'],
      model: ['1) सूचना: पाइप मर्मतका कारण शनिबार बिहान ६ बजेदेखि दिउँसो ४ बजेसम्म खानेपानी वितरण बन्द रहने जानकारी गराइन्छ। फलस्वरूप, सबै बासिन्दालाई शुक्रबार नै पानी भरेर राख्न अनुरोध छ। असुविधाका लागि क्षमा चाहन्छौं। वडा कार्यालय  2) ए, सुन त! शनिबार बिहान ६ बजेदेखि दिउँसो ४ बजेसम्म पानी आउँदैन रे, पाइप बनाउँदैछन्। त्यसैले शुक्रबार नै बाल्टी भरेर राख्नुपर्छ। तिम्रो घरमा पनि काटिन्छ होला। म त शनिबार तिम्रै घरमा चिया खान आउँछु नि!',
        '1) Notice: Residents are informed that, owing to pipe repairs, the drinking-water supply will be cut on Saturday from 6 a.m. to 4 p.m. Consequently, all residents are requested to store water on Friday. We apologise for the inconvenience. Ward Office  2) Hey, listen! Apparently there’s no water on Saturday from 6 in the morning till 4 in the afternoon; they’re fixing the pipes. So we have to fill buckets on Friday. It’ll probably be cut at your place too. Me, I’m coming round to yours for tea on Saturday anyway!'] },
  ],
};

export const EXT_C2_V = { ne };
