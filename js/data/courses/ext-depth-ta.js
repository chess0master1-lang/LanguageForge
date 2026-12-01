import { depthBlock } from './_depth.js';

// Tamil B2 → C1 depth (connectors, argument, hedging, disagreement) in written-style Tamil, with a C1 opinion text.
// Original examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_TA = depthBlock('ta', 23, {
  conn: { label: '-ஆலும், இருந்தபோதிலும், -க்க', can: ['Use -ālum (even though) and iruntapōtilum (despite)', 'Use the infinitive -a / -kka for purpose', 'Use ākavē, māṟāka, mēlum'],
    words: [ ['ஆகவே', 'therefore', 'adv', 'ākavē'], ['மாறாக', 'on the contrary', 'adv', 'māṟāka'], ['மேலும்', 'moreover', 'adv', 'mēlum']],
    summary: 'மழை பெய்தாலும் நாங்கள் நடக்கச் சென்றோம் (even though it rained, we went for a walk); மழை இருந்தபோதிலும் போட்டி நடந்தது (despite the rain the match took place).',
    body: ['**Even though**: conditional + *-உம்* (*பெய்தாலும்*); **despite**: *… இருந்தபோதிலும்*.', '**Purpose**: infinitive: *தாமதமாகாமல் இருக்க நான் சீக்கிரம் எழுந்திருக்கிறேன்*; or *-க்காக* (for the sake of).', '**Linking**: *ஆகவே* (therefore), *மாறாக* (on the contrary), *மேலும்* (moreover).'],
    ex: [['மழை பெய்தாலும் நாங்கள் நடக்கச் சென்றோம்.', 'maḻai peytālum nāṅkaḷ naṭakkac ceṉṟōm. — Even though it rained, we went for a walk.'], ['மழை இருந்தபோதிலும் போட்டி நடந்தது.', 'maḻai iruntapōtilum pōṭṭi naṭantatu. — Despite the rain, the match took place.'], ['தாமதமாகாமல் இருக்க நான் சீக்கிரம் எழுந்திருக்கிறேன்.', 'tāmatamākāmal irukka nāṉ cīkkiram eḻuntirukkiṟēṉ. — I get up early so as not to be late.']],
    drills: [['therefore: ___', ['ஆகவே', 'ākavē', 'aakave', 'akave']], ['moreover: ___', ['மேலும்', 'mēlum', 'melum']]] },
  arg: { can: ['Use orupuṟam … maṟupuṟam', 'Use eṉ karuttuppaṭi, curukkamāka'],
    words: [ ['என் கருத்துப்படி', 'in my opinion', 'phrase', 'eṉ karuttuppaṭi'], ['சுருக்கமாக', 'in short', 'adv', 'curukkamāka']],
    summary: 'முதலாவதாக, இரண்டாவதாக; ஒருபுறம் … மறுபுறம்; என் கருத்துப்படி; ஆகவே; சுருக்கமாக.',
    body: ['**Ordering**: *முதலாவதாக, இரண்டாவதாக, மேலும், இறுதியாக* (finally).', '**Balancing**: *ஒருபுறம் …, மறுபுறம் …*.', '**Positioning**: *என் கருத்துப்படி* (in my opinion), *உதாரணமாக*, *ஆகவே* (therefore), *சுருக்கமாக* (in short).'],
    ex: [['ஒருபுறம் பெரிய நகரத்தில் வேலை கிடைக்கிறது, மறுபுறம் அங்கே வாழ்க்கைச் செலவு அதிகம்.', 'orupuṟam periya nakarattil vēlai kiṭaikkiṟatu, maṟupuṟam aṅkē vāḻkkaic celavu atikam. — On the one hand the big city offers work; on the other, the cost of living there is high.'], ['என் கருத்துப்படி கல்விதான் மிக முக்கியம்.', 'eṉ karuttuppaṭi kalvitāṉ mika mukkiyam. — In my opinion, education matters most.']],
    drills: [['on the other hand: ___', ['மறுபுறம்', 'maṟupuṟam', 'marupuram']], ['in short: ___', ['சுருக்கமாக', 'curukkamāka', 'surukkamaga']]] },
  hedge: { label: 'ஒருவேளை, போலத் தெரிகிறது', can: ['Use oruvēḷai and anēkamāka', 'Use … pōlat terikiṟatu and eṉṟu kūṟappaṭukiṟatu'],
    words: [['ஒருவேளை', 'perhaps', 'adv', 'oruvēḷai'], ['அநேகமாக', 'probably', 'adv', 'anēkamāka'], ['என்று கூறப்படுகிறது', 'it is said that', 'phrase', 'eṉṟu kūṟappaṭukiṟatu']],
    summary: 'ஒருவேளை (perhaps), அநேகமாக (probably); … போலத் தெரிகிறது (it seems …); … என்று கூறப்படுகிறது (it is said that …).',
    body: ['**Probability**: *நிச்சயமாக* (surely), *அநேகமாக* (probably), *ஒருவேளை* (perhaps).', '**Seeming**: *… போலத் தெரிகிறது*.', '**Hearsay and distance**: *… என்று கூறப்படுகிறது* (it is said), and spoken *-ஆம்* for hearsay from unit 11.'],
    ex: [['கூட்டம் ஒத்திவைக்கப்படும் போலத் தெரிகிறது.', 'kūṭṭam ottivaikkappaṭum pōlat terikiṟatu. — It seems the meeting will be postponed.'], ['இந்தக் கோயில் ஆயிரம் ஆண்டுகள் பழமையானது என்று கூறப்படுகிறது.', 'intak kōyil āyiram āṇṭukaḷ paḻamaiyāṉatu eṉṟu kūṟappaṭukiṟatu. — This temple is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['ஒருவேளை', 'oruvēḷai', 'oruvelai']], ['probably: ___', ['அநேகமாக', 'anēkamāka', 'anegamaaga']]] },
  dis: { label: 'உண்மைதான் … ஆனால்', can: ['Concede with … eṉpatu uṇmaitāṉ, āṉāl', 'Disagree with muḻumaiyāka uṭaṉpaṭavillai'],
    words: [['உடன்படு', 'to agree', 'v', 'uṭaṉpaṭu'], ['ஆட்சேபம்', 'objection', 'n', 'āṭcēpam']],
    summary: 'இது விலை அதிகம் என்பது உண்மைதான், ஆனால் பயனுள்ளது (it’s true it’s expensive, but it’s worthwhile); உங்களுடன் நான் முழுமையாக உடன்படவில்லை (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *… என்பது உண்மைதான், ஆனால் …*, *நீங்கள் சொல்வது சரிதான், இருந்தாலும் …*.', '**Disagree politely**: *நான் முழுமையாக உடன்படவில்லை*, *நான் இதைச் சற்று வேறு விதமாகப் பார்க்கிறேன்*.', '**Steer the discussion**: *முக்கிய விஷயத்துக்குத் திரும்புவோம்* (let’s return to the main point).'],
    ex: [['இது விலை அதிகம் என்பது உண்மைதான், ஆனால் பயனுள்ளது.', 'itu vilai atikam eṉpatu uṇmaitāṉ, āṉāl payaṉuḷḷatu. — It’s true it’s expensive, but it’s worthwhile.'], ['உங்களுடன் நான் முழுமையாக உடன்படவில்லை.', 'uṅkaḷuṭaṉ nāṉ muḻumaiyāka uṭaṉpaṭavillai. — I don’t entirely agree with you.']],
    drills: [['to agree: ___', ['உடன்படு', 'uṭaṉpaṭu', 'udanpadu']], ['but: ___', ['ஆனால்', 'āṉāl', 'aanaal', 'anal']]] },
  text: { title: 'இணையவழிக் கல்வி: ஒரு கருத்து', paras: [
    ['ஒருபுறம் இணையவழிக் கல்வி கிராம மாணவர்களுக்குப் படிக்கும் வாய்ப்பைத் தந்தது, மறுபுறம் எல்லா வீடுகளிலும் நல்ல இணைய வசதி இல்லை.', 'orupuṟam iṇaiyavaḻik kalvi kirāma māṇavarkaḷukkup paṭikkum vāyppait tantatu, maṟupuṟam ellā vīṭukaḷilum nalla iṇaiya vacati illai. — On the one hand, online learning gave village students a chance to study; on the other, not every home has good internet.'],
    ['காணொளிகளிலிருந்து நிறையக் கற்றுக்கொள்ள முடிந்தாலும், ஆசிரியரின் இடத்தை யாராலும் நிரப்ப முடியாது.', 'kāṇoḷikaḷiliruntu niṟaiyak kaṟṟukkoḷḷa muṭintālum, āciriyariṉ iṭattai yārālum nirappa muṭiyātu. — Even though much can be learned from videos, no one can fill the teacher’s place.'],
    ['ஆகவே, என் கருத்துப்படி இரண்டையும் இணைப்பதே சிறந்தது.', 'ākavē, eṉ karuttuppaṭi iraṇṭaiyum iṇaippatē ciṟantatu. — Therefore, in my opinion, combining both is best.']] },
});
