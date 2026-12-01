import { depthBlock } from './_depth.js';

// Marathi B2 → C1 depth (connectors, argument, hedging, disagreement) with a C1 opinion text. Original examples
// authored for LanguageForge; awaiting native-speaker review.
export const EXT_DEPTH_MR = depthBlock('mr', 23, {
  conn: { label: 'जरी … तरी, -ूनही, म्हणून', can: ['Use jarī … tarī and -ūnhī (despite)', 'Use … naye mhaṇūn for purpose', 'Use ulaṭ and śivāy'],
    words: [ ['तरी', 'still; even so', 'adv', 'tarī'], ['शिवाय', 'besides; moreover', 'adv', 'śivāy']],
    summary: 'जरी पाऊस पडत होता, तरी आम्ही फिरायला गेलो (although it was raining, we still went for a walk); पाऊस असूनही सामना झाला (despite the rain the match took place).',
    body: ['**Although**: *जरी …, तरी …*; **despite**: verb stem + *-ऊनही* (*असूनही*, “even though there was”).', '**Purpose**: *… नये म्हणून* (so that … not) or *-ण्यासाठी* (in order to): *उशीर होऊ नये म्हणून मी लवकर उठतो*.', '**Linking**: *म्हणून / त्यामुळे* (so), *उलट* (on the contrary), *शिवाय* (moreover).'],
    ex: [['जरी पाऊस पडत होता, तरी आम्ही फिरायला गेलो.', 'jarī pāūs paḍat hotā, tarī āmhī phirāylā gelo. — Although it was raining, we still went for a walk.'], ['पाऊस असूनही सामना झाला.', 'pāūs asūnhī sāmnā jhālā. — Despite the rain, the match took place.'], ['उशीर होऊ नये म्हणून मी लवकर उठतो.', 'uśīr hoū naye mhaṇūn mī lavkar uṭhto. — I get up early so as not to be late.']],
    drills: [['although … still: जरी … ___', ['तरी', 'tarī', 'tari']], ['moreover: ___', ['शिवाय', 'śivāy', 'shivay']]] },
  arg: { can: ['Use ekīkaḍe … dusrīkaḍe', 'Use mājhyā mate, thoḍkyāt'],
    words: [ ['माझ्या मते', 'in my opinion', 'phrase', 'mājhyā mate'], ['थोडक्यात', 'in short', 'adv', 'thoḍkyāt']],
    summary: 'पहिली गोष्ट म्हणजे …; एकीकडे … दुसरीकडे; माझ्या मते; त्यामुळे; थोडक्यात.',
    body: ['**Ordering**: *पहिली गोष्ट म्हणजे …, दुसरी गोष्ट …, शिवाय, शेवटी* (finally).', '**Balancing**: *एकीकडे …, दुसरीकडे …*.', '**Positioning**: *माझ्या मते* (in my opinion), *उदाहरणार्थ*, *त्यामुळे* (so), *थोडक्यात* (in short).'],
    ex: [['एकीकडे मोठ्या शहरात काम आहे, दुसरीकडे तिथे राहणे महाग आहे.', 'ekīkaḍe moṭhyā śaharāt kām āhe, dusrīkaḍe tithe rāhṇe mahāg āhe. — On the one hand the big city has work; on the other, living there is expensive.'], ['माझ्या मते शिक्षण सर्वात महत्त्वाचे आहे.', 'mājhyā mate śikṣaṇ sarvāt mahattvāce āhe. — In my opinion, education matters most.']],
    drills: [['in my opinion: माझ्या ___', ['मते', 'mate']], ['in short: ___', ['थोडक्यात', 'thoḍkyāt', 'thodkyat']]] },
  hedge: { label: 'बहुतेक, कदाचित, असे म्हणतात', can: ['Use bahutek, kadācit', 'Use ase diste kī and ase mhaṇtāt kī'],
    words: [['बहुतेक', 'probably', 'adv', 'bahutek'], ['कदाचित', 'perhaps', 'adv', 'kadācit'], ['असे दिसते की', 'it seems that', 'phrase', 'ase diste kī']],
    summary: 'बहुतेक (probably), कदाचित (perhaps); असे दिसते की … (it seems that …); असे म्हणतात की … (it is said that …).',
    body: ['**Probability**: *नक्की* (surely), *बहुतेक* (probably), *कदाचित* (perhaps).', '**Seeming**: *असे दिसते की …*.', '**Hearsay and distance**: *असे म्हणतात की …* (they say that), and the hearsay particles from unit 11.'],
    ex: [['असे दिसते की बैठक पुढे ढकलली जाईल.', 'ase diste kī baiṭhak puḍhe ḍhakallī jāīl. — It seems the meeting will be postponed.'], ['असे म्हणतात की हे मंदिर हजार वर्षे जुने आहे.', 'ase mhaṇtāt kī he mandir hajār varṣe june āhe. — This temple is said to be a thousand years old.']],
    drills: [['perhaps: ___', ['कदाचित', 'kadācit', 'kadachit']], ['probably: ___', ['बहुतेक', 'bahutek']]] },
  dis: { label: 'हे खरे आहे … पण', can: ['Concede with he khare āhe kī … paṇ', 'Disagree with mī pūrṇapaṇe sahmat nāhī'],
    words: [['सहमत', 'in agreement', 'adj', 'sahmat'], ['आक्षेप', 'objection', 'n', 'ākṣep']],
    summary: 'हे खरे आहे की ते महाग आहे, पण त्याचा फायदा होईल (it’s true it’s expensive, but it will pay off); मी तुमच्याशी पूर्णपणे सहमत नाही (I don’t entirely agree with you).',
    body: ['**Concede, then counter**: *हे खरे आहे की …, पण …*, *तुमचा मुद्दा बरोबर आहे, तरीही …*.', '**Disagree politely**: *मी पूर्णपणे सहमत नाही*, *मी याकडे थोडे वेगळ्या दृष्टीने पाहतो*.', '**Steer the discussion**: *मूळ मुद्द्याकडे परत येऊ* (let’s return to the main point).'],
    ex: [['हे खरे आहे की ते महाग आहे, पण त्याचा फायदा होईल.', 'he khare āhe kī te mahāg āhe, paṇ tyācā phāydā hoīl. — It’s true it’s expensive, but it will pay off.'], ['मी तुमच्याशी पूर्णपणे सहमत नाही.', 'mī tumcyāśī pūrṇapaṇe sahmat nāhī. — I don’t entirely agree with you.']],
    drills: [['in agreement: ___', ['सहमत', 'sahmat']], ['objection: ___', ['आक्षेप', 'ākṣep', 'akshep']]] },
  text: { title: 'ऑनलाइन शिक्षण: एक मत', paras: [
    ['एकीकडे ऑनलाइन शिक्षणामुळे खेड्यांतील विद्यार्थ्यांना शिकण्याची संधी मिळाली, दुसरीकडे प्रत्येक घरात चांगले इंटरनेट नाही.', 'ekīkaḍe onlāin śikṣaṇāmuḷe kheḍyā̃tīl vidyārthyā̃nā śikaṇyācī sandhī miḷālī, dusrīkaḍe pratyek gharāt cāṅgle iṇṭarneṭ nāhī. — On the one hand, online learning gave village students a chance to learn; on the other, not every home has good internet.'],
    ['जरी व्हिडिओमधून बरेच काही शिकता येते, तरी शिक्षकाची जागा कोणी घेऊ शकत नाही.', 'jarī vhiḍiomadhūn barec kāhī śiktā yete, tarī śikṣakācī jāgā koṇī gheū śakat nāhī. — Although much can be learned from videos, no one can take the teacher’s place.'],
    ['त्यामुळे माझ्या मते दोन्ही एकत्र करणे सर्वात चांगले.', 'tyāmuḷe mājhyā mate donhī ekatra karṇe sarvāt cāṅgle. — So, in my opinion, combining both is best.']] },
});
