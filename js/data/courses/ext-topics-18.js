// Everyday-topic units for Hawaiian: health, weather, work, free time, home, feelings, clothes and travel.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, that you are ill, and see a doctor.'],
  weather: ['Talking about the weather', 'Talk about the weather and the two Hawaiian seasons.'],
  work: ['Jobs: what you do and where', 'Ask and say what people do for a living and where they work.'],
  leisure: ['Hobbies: play, like, how often', 'Talk about hobbies, what you like doing and how often you do it.'],
  home: ['Describing your home: there is, rooms', 'Describe where you live: the rooms and the furniture.'],
  emotions: ['Saying how you feel', 'Say how you feel, ask what’s wrong and say what you are afraid of.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes and say what you put on and take off.'],
  travel: ['Getting around: transport and hotels', 'Take transport, ask where things are and stay at a hotel.'],
};

function topics(id, n0, ...specs) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  specs.forEach((s, i) => {
    const n = n0 + i;
    const [gTitle, goal] = GOALS[s.cat];
    out.units.push({ n, level: 'A2', title: s.title, goal, can: s.can });
    for (const [t, g, tr, pos] of s.words) out.vocab.push(V(t, g, pos || 'n', s.cat, n, tr ? { tr } : {}));
    const gid = s.cat === 'emotions' ? `${id}-topic-feelings` : `${id}-topic-${s.cat}`;
    out.grammar.push({ id: gid, u: n, level: 'A2', title: gTitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  });
  return out;
}

const haw = topics('haw', 11,
  { cat: 'health', title: 'ʻEha koʻu poʻo: health', can: ['Say ʻEha koʻu poʻo', 'Say Maʻi au', 'Say Pono ʻoe e hele i ke kauka'],
    words: [['poʻo', 'head'], ['ʻōpū', 'stomach; belly'], ['niho', 'tooth'], ['ʻeha', 'hurt; pain', '', 'adj'], ['maʻi', 'sick; illness', '', 'adj'], ['kauka', 'doctor'], ['lāʻau lapaʻau', 'medicine'], ['haukapila', 'hospital']],
    sum: 'ʻEha koʻu poʻo (my head hurts); ʻEha koʻu ʻōpū (my stomach hurts); Maʻi au (I’m sick); Pono ʻoe e hele i ke kauka (you should go to the doctor).',
    body: ['**What hurts**: *ʻEha* + *koʻu* + body part: *ʻEha koʻu poʻo*, *ʻEha koʻu niho*.', '**Being ill**: *Maʻi au* (I’m sick); *He aha ka pilikia?* (what’s the problem?).', 'See the *kauka* (doctor) and take *lāʻau lapaʻau* (medicine); a hospital is a *haukapila*.'],
    ex: [['ʻEha koʻu poʻo a maʻi au.', 'My head hurts and I’m sick.'], ['Pono ʻoe e hele i ke kauka.', 'You should go to the doctor.']],
    drills: [{ p: 'head: ___', a: ['poʻo', "po'o", 'poo'] }, { p: 'doctor: ___', a: ['kauka'] }, { p: 'I’m sick: ___ au', a: ['maʻi', "ma'i", 'mai'] }] },
  { cat: 'weather', title: 'Ke ua nei: weather', can: ['Say Ke ua nei', 'Say Wela ka lā, Anuanu', 'Name kauwela and hoʻoilo'],
    words: [['ua', 'rain; to rain'], ['makani', 'wind'], ['wela', 'hot', '', 'adj'], ['anuanu', 'cold', '', 'adj'], ['kauwela', 'summer; dry season'], ['hoʻoilo', 'winter; wet season'], ['ānuenue', 'rainbow']],
    sum: 'Ke ua nei (it’s raining); Wela ka lā (it’s a hot day); Anuanu kēia kakahiaka (it’s cold this morning); seasons: kauwela (dry), hoʻoilo (wet).',
    body: ['**Rain** uses *ke … nei*: *Ke ua nei* (it’s raining); after the rain, look for an *ānuenue* (rainbow).', '**Hot and cold**: *Wela ka lā* (the day is hot), *Anuanu kēia kakahiaka*; *Pā mai ka makani* (the wind is blowing).', '**Two seasons**: *kauwela* (the warm, dry season) and *hoʻoilo* (the cooler, wet season).'],
    ex: [['Ke ua nei, akā wela nō.', 'It’s raining, but it’s still hot.'], ['Anuanu kēia kakahiaka.', 'It’s cold this morning.']],
    drills: [{ p: 'It’s raining: Ke ___ nei', a: ['ua'] }, { p: 'hot: ___', a: ['wela'] }, { p: 'wind: ___', a: ['makani'] }] },
  { cat: 'work', title: 'He aha kāu hana? Work', can: ['Ask He aha kāu hana?', 'Say He kumu au', 'Say Hana au ma ke keʻena'],
    words: [['kumu', 'teacher; source'], ['mahiʻai', 'farmer; to farm'], ['lawaiʻa', 'fisherman; to fish'], ['keʻena', 'office'], ['limahana', 'worker; employee']],
    sum: 'He aha kāu hana? (what’s your job?); He kumu au (I’m a teacher); Hana au ma ke keʻena (I work in an office).',
    body: ['**Asking**: *He aha kāu hana?* (what is your work?).', '**Saying your job** with *he*: *He kumu au*, *He lawaiʻa koʻu makuakāne* (my father is a fisherman).', '**Where**: *Hana au ma ke keʻena*, *Hana ʻo ia ma ka haukapila* (she works at the hospital).'],
    ex: [['He kumu au ma ke kula kaiapuni.', 'I’m a teacher at the immersion school.'], ['He lawaiʻa koʻu makuakāne.', 'My father is a fisherman.']],
    drills: [{ p: 'teacher: ___', a: ['kumu'] }, { p: 'I’m a teacher: ___ kumu au', a: ['he', 'He'] }, { p: 'office: ___', a: ['keʻena', "ke'ena", 'keena'] }] },
  { cat: 'leisure', title: 'Heʻe nalu a me ka hula: hobbies', can: ['Say Makemake au i ka heʻe nalu', 'Name hula and mele', 'Say i kēlā me kēia pule'],
    words: [['heʻe nalu', 'surfing; to surf'], ['hula', 'hula (dance)'], ['mele', 'song; music'], ['pāʻani', 'to play; game', '', 'v'], ['ʻauʻau kai', 'to swim in the sea', '', 'v'], ['pule', 'week; prayer']],
    sum: 'Makemake au i ka heʻe nalu (I like surfing); Makemake au e hula (I like to dance hula); i kēlā me kēia lā (every day); i kēlā me kēia pule (every week).',
    body: ['**Liking**: *Makemake au i* + noun (*i ka heʻe nalu*) or *e* + verb (*e hula*).', '**Island pastimes**: *heʻe nalu* (surfing), *hula*, *mele* (songs), *ʻauʻau kai* (swimming in the sea).', '**How often**: *i kēlā me kēia lā* (every day), *i kēlā me kēia pule* (every week).'],
    ex: [['Makemake au i ka heʻe nalu.', 'I like surfing.'], ['Hula mākou i kēlā me kēia pule.', 'We dance hula every week.']],
    drills: [{ p: 'surfing: ___', a: ['heʻe nalu', "he'e nalu", 'hee nalu'] }, { p: 'song: ___', a: ['mele'] }, { p: 'week: ___', a: ['pule'] }] },
  { cat: 'home', title: 'Koʻu hale: home', can: ['Name rooms and furniture', 'Use aia for “there is”', 'Say ʻEkolu lumi moe'],
    words: [['lumi', 'room'], ['lumi moe', 'bedroom'], ['lumi kuke', 'kitchen'], ['lumi ʻauʻau', 'bathroom'], ['pākaukau', 'table'], ['moena', 'mat; bed'], ['puka makani', 'window']],
    sum: 'aia = there is (located): Aia he pākaukau nui ma ka lumi kuke (there’s a big table in the kitchen); rooms are lumi + purpose: lumi moe (sleeping room), lumi kuke (cooking room).',
    body: ['**There is (somewhere)**: *Aia* + thing + place: *Aia he pākaukau nui ma ka lumi kuke*.', '**Rooms** are *lumi* + purpose: *lumi moe* (bedroom), *lumi kuke* (kitchen), *lumi ʻauʻau* (bathroom).', '**How many**: *ʻEkolu lumi moe o koʻu hale* (my house has three bedrooms).'],
    ex: [['Aia he pākaukau nui ma ka lumi kuke.', 'There is a big table in the kitchen.'], ['ʻEkolu lumi moe o koʻu hale.', 'My house has three bedrooms.']],
    drills: [{ p: 'room: ___', a: ['lumi'] }, { p: 'kitchen: lumi ___', a: ['kuke'] }, { p: 'table: ___', a: ['pākaukau', 'pakaukau'] }] },
  { cat: 'emotions', title: 'He aha ka pilikia? Feelings', can: ['Say Hauʻoli au, Luhi au', 'Say Makaʻu au i ka ʻīlio', 'Ask He aha ka pilikia?'],
    words: [['hauʻoli', 'happy', '', 'adj'], ['kaumaha', 'sad; heavy', '', 'adj'], ['luhi', 'tired', '', 'adj'], ['huhū', 'angry', '', 'adj'], ['makaʻu', 'afraid; fear', '', 'adj']],
    sum: 'Hauʻoli au (I’m happy); Kaumaha au (I’m sad); Luhi au (I’m tired); Makaʻu au i ka ʻīlio (I’m afraid of the dog); He aha ka pilikia? (what’s the problem?).',
    body: ['**Feelings come first**, like verbs: *Hauʻoli au*, *Luhi loa au* (I’m very tired), *Huhū ʻo ia* (he is angry).', '**Afraid of**: *Makaʻu au i* + thing: *Makaʻu au i ka ʻīlio*.', '**Asking**: *He aha ka pilikia?* (what’s the problem?), *Pehea ʻoe?* (how are you?).'],
    ex: [['Hauʻoli loa au i kēia lā.', 'I’m very happy today.'], ['Makaʻu au i ka ʻīlio.', 'I’m afraid of the dog.']],
    drills: [{ p: 'happy: ___', a: ['hauʻoli', "hau'oli", 'hauoli'] }, { p: 'tired: ___', a: ['luhi'] }, { p: 'I’m afraid of the dog: ___ au i ka ʻīlio', a: ['makaʻu', "maka'u", 'makau', 'Makaʻu'] }] },
  { cat: 'clothes', title: 'Lole: clothes', can: ['Name everyday and island clothes', 'Say Komo au i ka palule', 'Say E wehe i kou kāmaʻa'],
    words: [['lole', 'clothes; dress'], ['palule', 'shirt'], ['lole wāwae', 'trousers'], ['kāmaʻa', 'shoes'], ['pāpale', 'hat'], ['muʻumuʻu', 'muumuu (loose dress)'], ['lei', 'lei (garland)']],
    sum: 'komo (put on; wear): Komo au i ka palule (I put on the shirt); wehe (take off): E wehe i kou kāmaʻa (take off your shoes).',
    body: ['**Putting on**: *komo* (literally “enter”): *Komo au i ka muʻumuʻu*, *Komo ʻo ia i ka pāpale*.', '**Taking off**: *wehe* (open, remove): *E wehe i kou kāmaʻa*; shoes stay outside the house.', '**Island dress**: the loose *muʻumuʻu* and a *lei* for celebrations and greetings.'],
    ex: [['Komo au i ka muʻumuʻu no ka pāʻina.', 'I’m putting on a muumuu for the party.'], ['E wehe i kou kāmaʻa ma waho.', 'Take off your shoes outside.']],
    drills: [{ p: 'shoes: ___', a: ['kāmaʻa', "kāma'a", 'kamaa'] }, { p: 'Take off your shoes: E ___ i kou kāmaʻa', a: ['wehe'] }, { p: 'hat: ___', a: ['pāpale', 'papale'] }] },
  { cat: 'travel', title: 'Ma ke kaʻa ʻōhua: travel', can: ['Say ma ke kaʻa ʻōhua, ma ka mokulele', 'Ask Ma hea ke kahua mokulele?', 'Stay at a hōkele'],
    words: [['mokulele', 'aeroplane'], ['kahua mokulele', 'airport'], ['kaʻa ʻōhua', 'bus'], ['kaʻa', 'car'], ['hōkele', 'hotel'], ['kikiki', 'ticket'], ['huakaʻi', 'trip; journey']],
    sum: 'ma ke kaʻa ʻōhua (by bus), ma ka mokulele (by plane); Ma hea ke kahua mokulele? (where is the airport?); Noho au ma ka hōkele (I’m staying at the hotel).',
    body: ['**By transport** with *ma*: *Hele au ma ke kaʻa ʻōhua* (I go by bus), *ma ka mokulele* (by plane).', '**Asking where**: *Ma hea ke kahua mokulele?* (where is the airport?).', '**Trips and hotels**: *He huakaʻi i Maui* (a trip to Maui); *Noho au ma ka hōkele*.'],
    ex: [['Ma hea ke kahua mokulele?', 'Where is the airport?'], ['Hele mākou i Maui ma ka mokulele.', 'We go to Maui by plane.']],
    drills: [{ p: 'airport: kahua ___', a: ['mokulele'] }, { p: 'hotel: ___', a: ['hōkele', 'hokele'] }, { p: 'Where is …?: Ma ___ …?', a: ['hea'] }] });

export const EXT_TOPICS_18 = { haw };
