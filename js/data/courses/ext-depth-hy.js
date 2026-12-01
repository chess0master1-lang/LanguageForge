import { depthBlock } from './_depth.js';

// Eastern Armenian B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original
// examples authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_HY = depthBlock('hy', 22, {
  conn: { label: 'Չնայած, որպեսզի, այդ պատճառով', can: ['Use chnayats (although, despite)', 'Use vorpeszi + subjunctive for purpose', 'Use ayd patcharov, yndhakarake, batsi ayd'],
    words: [['չնայած', 'although; despite', 'conj', 'chnayats'], ['որպեսզի', 'so that', 'conj', 'vorpeszi'], ['ընդհակառակը', 'on the contrary', 'adv', 'yndhakarake'], ['բացի այդ', 'besides; moreover', 'phrase', 'batsi ayd']],
    summary: 'Չնայած անձրև էր գալիս, մենք զբոսնելու գնացինք (although it was raining, we went for a walk); Վաղ եմ արթնանում, որպեսզի չուշանամ (I get up early so as not to be late).',
    body: ['**Although**: *չնայած (որ) …*; **despite**: dative + *չնայած* (*անձրևին չնայած*).', '**Purpose**: *որպեսզի* + subjunctive: *որպեսզի չուշանամ*.', '**Linking**: *այդ պատճառով* (that is why), *ընդհակառակը* (on the contrary), *բացի այդ* (moreover).'],
    ex: [['Չնայած անձրև էր գալիս, մենք զբոսնելու գնացինք։', 'Chnayats andzrev er galis, menk zbosnelu gnatsink. — Although it was raining, we went for a walk.'], ['Անձրևին չնայած՝ խաղը կայացավ։', 'Andzrevin chnayats, khaghy kayatsav. — Despite the rain, the match took place.'], ['Վաղ եմ արթնանում, որպեսզի չուշանամ։', 'Vagh em artnanum, vorpeszi chushanam. — I get up early so as not to be late.']],
    drills: [['although: ___', ['չնայած', 'chnayats']], ['so that: ___', ['որպեսզի', 'vorpeszi']]] },
  arg: { can: ['Use mi koghmits … myus koghmits', 'Use im kartsikov, hetevabar, karch asats'],
    words: [['մի կողմից', 'on the one hand', 'phrase', 'mi koghmits'], ['մյուս կողմից', 'on the other hand', 'phrase', 'myus koghmits'], ['իմ կարծիքով', 'in my opinion', 'phrase', 'im kartsikov'],],
    summary: 'Նախ, երկրորդ; մի կողմից … մյուս կողմից; իմ կարծիքով; հետևաբար; կարճ ասած.',
    body: ['**Ordering**: *նախ, երկրորդ, բացի այդ, վերջապես* (finally).', '**Balancing**: *մի կողմից …, մյուս կողմից …*.', '**Positioning**: *իմ կարծիքով* (in my opinion), *օրինակ*, *հետևաբար* (therefore), *կարճ ասած* (in short).'],
    ex: [['Մի կողմից, մեծ քաղաքն աշխատանք է առաջարկում, մյուս կողմից, այնտեղ կյանքը թանկ է։', 'Mi koghmits, mets kaghakn ashkhatank e arajarkum, myus koghmits, ayntegh kyanky tank e. — On the one hand the big city offers work; on the other, life there is expensive.'], ['Իմ կարծիքով կրթությունն ամենակարևորն է։', 'Im kartsikov krtutyunn amenakarevorn e. — In my opinion, education matters most.']],
    drills: [['in my opinion: իմ ___', ['կարծիքով', 'kartsikov']], ['therefore: ___', ['հետևաբար', 'hetevabar']]] },
  hedge: { label: 'Հավանաբար, կարծես, ասում են', can: ['Use havanabar and gutse', 'Use kartses and asum en'],
    words: [['հավանաբար', 'probably', 'adv', 'havanabar'], ['գուցե', 'perhaps', 'adv', 'gutse'], ['կարծես', 'it seems; as if', 'adv', 'kartses'], ['ասում են', 'they say', 'phrase', 'asum en']],
    summary: 'Հավանաբար (probably), գուցե (perhaps); Կարծես … (it seems …); Ասում են, որ … (they say that …).',
    body: ['**Probability**: *անպայման* (certainly), *հավանաբար* (probably), *գուցե* (perhaps).', '**Seeming**: *կարծես …*.', '**Hearsay and distance**: *ասում են, որ …* (they say that), *ենթադրվում է, որ …* (it is assumed that).'],
    ex: [['Կարծես հանդիպումը կհետաձգվի։', 'Kartses handipumy khetadzgvi. — It seems the meeting will be postponed.'], ['Ասում են, որ այս եկեղեցին հազար տարեկան է։', 'Asum en, vor ays yekeghetsin hazar tarekan e. — They say this church is a thousand years old.']],
    drills: [['probably: ___', ['հավանաբար', 'havanabar']], ['perhaps: ___', ['գուցե', 'gutse']]] },
  dis: { label: 'Ճիշտ է … բայց', can: ['Concede with chisht e … bayts', 'Disagree with liovin hamadzayn chem'],
    words: [['համաձայն', 'in agreement', 'adj', 'hamadzayn'], ['առարկություն', 'objection', 'n', 'ararkutyun']],
    summary: 'Ճիշտ է, թանկ է, բայց արժե (true, it’s expensive, but it’s worth it); Ես լիովին համաձայն չեմ ձեզ հետ (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *Ճիշտ է, …, բայց …*, *Դուք իրավացի եք, սակայն …*.', '**Disagree politely**: *Ես լիովին համաձայն չեմ*, *Ես դա մի փոքր այլ կերպ եմ տեսնում*.', '**Steer the discussion**: *Վերադառնանք բուն թեմային* (let’s return to the main topic).'],
    ex: [['Ճիշտ է, թանկ է, բայց արժե։', 'Chisht e, tank e, bayts arzhe. — True, it’s expensive, but it’s worth it.'], ['Ես լիովին համաձայն չեմ ձեզ հետ։', 'Yes liovin hamadzayn chem dzez het. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['համաձայն', 'hamadzayn']], ['but: ___', ['բայց', 'bayts']]] },
  text: { title: 'Հեռավար ուսուցում. կարծիք', paras: [
    ['Մի կողմից, հեռավար ուսուցումը գյուղերի աշակերտներին նոր հնարավորություններ տվեց, մյուս կողմից, ամեն տանը լավ ինտերնետ չկա։', 'Mi koghmits, herravar usutsumy gyugheri ashakertnerin nor hnaravorutyunner tvets, myus koghmits, amen tany lav internet chka. — On the one hand, distance learning gave village pupils new opportunities; on the other, not every home has good internet.'],
    ['Չնայած տեսանյութերից շատ բան կարելի է սովորել, ոչինչ չի փոխարինի ուսուցչին։', 'Chnayats tesanyuterits shat ban kareli e sovorel, vochinch chi pokharini usutschin. — Although much can be learned from videos, nothing will replace the teacher.'],
    ['Հետևաբար, իմ կարծիքով, լավագույնը երկուսը համատեղելն է։', 'Hetevabar, im kartsikov, lavaguyny yerkusy hamateghelyn e. — Therefore, in my opinion, combining the two is best.']] },
});
