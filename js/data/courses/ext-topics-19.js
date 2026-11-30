// Everyday-topic units for Paraguayan Guarani: health, weather, work, home, feelings and clothes.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from './_make.js';

const GOALS = {
  health: ['Saying what hurts', 'Say what hurts, that you are ill, and take medicine.'],
  weather: ['Talking about the weather', 'Talk about the heat, the cold and the rain.'],
  work: ['Jobs: what you do and where', 'Ask and say what people do for a living and where they work.'],
  home: ['Describing your home: there is, rooms', 'Describe where you live: the rooms and the furniture.'],
  emotions: ['Saying how you feel', 'Say how you feel, ask what happened and say what you are afraid of.'],
  clothes: ['Wearing, putting on and taking off', 'Name clothes and say what you put on and take off.'],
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

const gn = topics('gn', 11,
  { cat: 'health', title: "Che akã rasy: health", can: ["Say Che akã rasy", "Say Che rasy (I’m ill)", "Say E'u ko pohã"],
    words: [["akã", "head"], ["tye", "belly"], ["tãi", "tooth"], ["rasy", "ill; pain; sick", "", "adj"], ["pohã", "medicine"], ["pohã ñana", "medicinal herbs"]],
    sum: "Che akã rasy (my head hurts); Che tye rasy (my belly hurts); Che rasy (I’m ill); E'u ko pohã (take this medicine).",
    body: ["**What hurts**: *che* + body part + *rasy*: *Che akã rasy*, *Che tãi rasy* (my tooth hurts).", "**Being ill**: *Che rasy* (I’m ill); like many states it uses *che*, not a verb prefix.", "Take *pohã* (medicine): *E'u ko pohã*; *pohã ñana* (medicinal herbs) are often added to tereré."],
    ex: [["Che akã rasy kuehe guive.", "My head has hurt since yesterday."], ["E'u ko pohã ha epytu'u.", "Take this medicine and rest."]],
    drills: [{ p: "head: ___", a: ["akã", "aka"] }, { p: "My head hurts: Che akã ___", a: ["rasy"] }, { p: "medicine: ___", a: ["pohã", "poha"] }] },
  { cat: 'weather', title: "Haku eterei: weather", can: ["Say Haku eterei (it’s very hot)", "Say Ro'y, Oky", "Name kuarahy and yvytu"],
    words: [["ára", "weather; day"], ["kuarahy", "sun"], ["yvytu", "wind"], ["haku", "hot", "", "adj"], ["ro'y", "cold; winter"], ["arahaku", "summer"]],
    sum: "Haku eterei (it’s very hot); Ro'y (it’s cold); Oky (it’s raining); Ko árape haku (today it’s hot).",
    body: ["**Hot and cold**: *Haku eterei* (it’s very hot), *Ro'y* (it’s cold); *eterei* = very.", "**Rain**: *Oky* (it’s raining); *Oky ramo, apytáta ógape* (if it rains, I’ll stay home).", "**Seasons**: *arahaku* (summer: “hot time”) and *ro'y* (winter); the *kuarahy* (sun) is strong most of the year."],
    ex: [["Ko árape haku eterei.", "Today it’s very hot."], ["Oky ha ro'y.", "It’s raining and cold."]],
    drills: [{ p: "sun: ___", a: ["kuarahy"] }, { p: "hot: ___", a: ["haku"] }, { p: "wind: ___", a: ["yvytu"] }] },
  { cat: 'work', title: "Mba'épa nde rembiapo? Work", can: ["Ask Mba'épa nde rembiapo?", "Say Che mbo'ehára", "Say Amba'apo mbo'ehaópe"],
    words: [["tembiapo", "work; job"], ["mbo'ehára", "teacher"], ["chokokue", "small farmer"], ["kokue", "farm field"], ["pohanohára", "doctor; healer"]],
    sum: "Mba'épa nde rembiapo? (what is your job?); Che mbo'ehára (I’m a teacher); Amba'apo mbo'ehaópe (I work at a school).",
    body: ["**Asking**: *Mba'épa nde rembiapo?* (*tembiapo* → *nde rembiapo*, your work).", "**Saying your job**: *Che mbo'ehára* (I’m a teacher), *Che ru chokokue* (my father is a farmer).", "**Where**: *-pe*: *Amba'apo mbo'ehaópe* (at a school), *Amba'apo kokuépe* (in the field)."],
    ex: [["Che mbo'ehára ha amba'apo mbo'ehaópe.", "I’m a teacher and I work at a school."], ["Che ru omba'apo kokuépe.", "My father works in the field."]],
    drills: [{ p: "teacher: ___", a: ["mbo'ehára", "mbo'ehara"] }, { p: "What is your job?: Mba'épa nde ___?", a: ["rembiapo"] }, { p: "field: ___", a: ["kokue"] }] },
  { cat: 'home', title: "Che róga: home", can: ["Name rooms and furniture", "Use oĩ for “there is”", "Say Che rógape oĩ mbohapy koty"],
    words: [["koty", "room"], ["tupa", "bed"], ["apyka", "chair; seat"], ["ovetã", "window"], ["okẽ", "door"], ["mesa", "table"]],
    sum: "oĩ = there is: Che rógape oĩ mbohapy koty (in my house there are three rooms); Kotýpe oĩ peteĩ tupa (in the room there is a bed).",
    body: ["**There is / are**: place + *-pe* + *oĩ*: *Che rógape oĩ mbohapy koty*.", "**Furniture**: *tupa* (bed), *apyka* (chair), *mesa* (table, from Spanish).", "**Openings**: *okẽ* (door), *ovetã* (window): *Embojuruja ovetã* (open the window)."],
    ex: [["Che rógape oĩ mbohapy koty.", "In my house there are three rooms."], ["Kotýpe oĩ peteĩ tupa ha peteĩ apyka.", "In the room there is a bed and a chair."]],
    drills: [{ p: "there is: ___", a: ["oĩ", "oi"] }, { p: "room: ___", a: ["koty"] }, { p: "door: ___", a: ["okẽ", "oke"] }] },
  { cat: 'emotions', title: "Mba'épa ojehu? Feelings", can: ["Say Avy'a, Che kane'õ", "Say Akyhyje jaguágui", "Ask Mba'épa ojehu?"],
    words: [["vy'a", "joy; happiness"], ["kane'õ", "tired", "", "adj"], ["pochy", "angry", "", "adj"], ["kyhyje", "fear"], ["ñembyasy", "sadness"]],
    sum: "Avy'a (I’m happy); Che kane'õ (I’m tired); Che pochy (I’m angry); Akyhyje jaguágui (I’m afraid of dogs); Mba'épa ojehu? (what happened?).",
    body: ["**Two patterns**: action-like feelings take verb prefixes (*Avy'a*, I’m happy; *Akyhyje*, I’m afraid); state-like ones take *che* (*Che kane'õ*, I’m tired; *Che pochy*, I’m angry).", "**Afraid of**: *-gui* (from): *Akyhyje jaguágui*.", "**Asking**: *Mba'épa ojehu?* (what happened?)."],
    ex: [["Ko árape avy'aiterei.", "Today I’m very happy."], ["Akyhyje jaguágui.", "I’m afraid of dogs."]],
    drills: [{ p: "I’m happy: ___", a: ["avy'a"] }, { p: "I’m tired: Che ___", a: ["kane'õ", "kane'o"] }, { p: "I’m afraid of dogs: ___ jaguágui", a: ["akyhyje"] }] },
  { cat: 'clothes', title: "Ao: clothes", can: ["Say Amonde che ao", "Say Aipuru akãngao", "Say Enohẽ nde sapatu"],
    words: [["ao", "clothes"], ["sapatu", "shoes"], ["akãngao", "hat"], ["ñandutí", "ñandutí (spiderweb lace)"], ["monde", "to dress; to put on", "", "v"], ["nohẽ", "to take off; to take out", "", "v"]],
    sum: "amonde (I put on, dress): Amonde che ao (I get dressed); aipuru (I wear, use): Aipuru akãngao (I wear a hat); Enohẽ nde sapatu (take off your shoes).",
    body: ["**Dressing**: *-monde*: *Amonde che ao* (I put on my clothes).", "**Wearing** with *-puru* (use): *Aipuru akãngao* (I wear a hat; *akã* head + *ao* cloth).", "**Taking off**: *-nohẽ*: *Enohẽ nde sapatu*; Paraguay is known for fine *ñandutí* lace."],
    ex: [["Amonde che ao ha aha mbo'ehaópe.", "I get dressed and go to school."], ["Enohẽ nde sapatu.", "Take off your shoes."]],
    drills: [{ p: "clothes: ___", a: ["ao"] }, { p: "Take off your shoes: E___ nde sapatu", a: ["nohẽ", "nohe", "enohẽ"] }, { p: "hat: ___", a: ["akãngao", "akangao"] }] });

export const EXT_TOPICS_19 = { gn };
