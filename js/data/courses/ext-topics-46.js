// Body and places-in-town units for Taiwanese Hokkien, Occitan and Minangkabau.
// Words are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function topics(id, list) {
  const out = { units: [], vocab: [], grammar: [], dialogues: [] };
  for (const s of list) {
    out.units.push({ n: s.n, level: "A2", title: s.title, goal: s.goal, can: s.can });
    out.vocab.push(...s.words.map(([t, g, pos, tr]) => V(t, g, pos || "n", s.cat, s.n, tr ? { tr } : {})));
    out.grammar.push({ id: `${id}-topic-${s.key}`, u: s.n, level: "A2", title: s.gtitle, summary: s.sum, body: s.body, examples: s.ex, drills: s.drills });
  }
  return out;
}

const BODY = "Name parts of the body and say what hurts.";
const PLACES = "Name places in town, ask where they are and say where you are going.";

const nan = topics("nan", [
  { n: 15, key: "body", cat: "health", title: "身軀: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say 我的跤疼", "Say 先洗手"],
    words: [["身軀", "body", "n", "sin-khu"], ["手", "hand; arm", "n", "tshiú"], ["跤", "foot; leg", "n", "kha"], ["目睭", "eye", "n", "ba̍k-tsiu"], ["耳仔", "ear", "n", "hīnn-á"], ["喙", "mouth", "n", "tshuì"], ["鼻仔", "nose", "n", "phīnn-á"], ["喙齒", "tooth", "n", "tshuì-khí"]],
    sum: "我的跤疼 (guá ê kha thiànn: my leg hurts); 喙齒疼 (tshuì-khí thiànn: toothache); 先洗手 (sing sé tshiú: wash your hands first).",
    body: ["**What hurts**: body part + *疼* (thiànn): *我的跤疼*, *喙齒疼*.", "**跤** (kha) covers both foot and leg; **手** (tshiú) both hand and arm.", "**Washing**: *洗手* (sé tshiú); *食飯進前愛洗手* (wash your hands before eating)."],
    ex: [["我的跤疼。", "guá ê kha thiànn. — My leg hurts."], ["食飯進前愛洗手。", "tsia̍h-pn̄g tsìn-tsîng ài sé tshiú. — Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["手", "tshiú", "tshiu"] }, { p: "eye: ___", a: ["目睭", "ba̍k-tsiu", "bak-tsiu"] }, { p: "tooth: ___", a: ["喙齒", "tshuì-khí", "tshui-khi"] }] },
  { n: 16, key: "places", cat: "travel", title: "街仔路: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask 銀行佇佗位？", "Say 我欲去廟拜拜"],
    words: [["銀行", "bank", "n", "gîn-hâng"], ["郵局", "post office", "n", "iû-kio̍k"], ["廟", "temple", "n", "biō"], ["市場", "market", "n", "tshī-tiûnn"], ["車頭", "railway station", "n", "tshia-thâu"], ["海邊", "seaside; beach", "n", "hái-pinn"]],
    sum: "銀行佇佗位？ (gîn-hâng tī tó-uī?: where is the bank?); 我欲去廟拜拜 (guá beh khì biō pài-pài: I’m going to the temple to pray); 佇車頭邊仔 (next to the station).",
    body: ["**Where is …?**: place + *佇佗位？* (tī tó-uī?): *銀行佇佗位？*", "**Going**: *我欲去* + place: *我欲去市場*.", "**Next to**: *佇 … 邊仔* (tī … pinn-á): *佇車頭邊仔*."],
    ex: [["請問，銀行佇佗位？", "tshiánn-mn̄g, gîn-hâng tī tó-uī? — Excuse me, where is the bank?"], ["我欲去廟拜拜。", "guá beh khì biō pài-pài. — I’m going to the temple to pray."]],
    drills: [{ p: "bank: ___", a: ["銀行", "gîn-hâng", "gin-hang"] }, { p: "temple: ___", a: ["廟", "biō", "bio"] }, { p: "railway station: ___", a: ["車頭", "tshia-thâu", "tshia-thau"] }] },
]);

const oc = topics("oc", [
  { n: 15, key: "body", cat: "health", title: "Lo còrs: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Ai mal al pè", "Say Lava-te las mans"],
    words: [["còrs", "body"], ["man", "hand (pl. mans)"], ["pè", "foot"], ["uèlh", "eye"], ["aurelha", "ear"], ["boca", "mouth"], ["nas", "nose"], ["dent", "tooth"]],
    sum: "Ai mal al pè (my foot hurts); Ai mal a las dents (I have toothache); Lava-te las mans (wash your hands).",
    body: ["**What hurts**: *Ai mal a* + the body part: *Ai mal al pè*, *Ai mal a la boca*, *Ai mal a las dents*.", "**a + lo** contracts to *al*: *al pè*, *al nas*.", "**Washing**: *Lava-te las mans* (wash your hands)."],
    ex: [["Ai mal al pè dempuèi ièr.", "My foot has hurt since yesterday."], ["Lava-te las mans abans de manjar.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["man"] }, { p: "eye: ___", a: ["uèlh", "uelh"] }, { p: "ear: ___", a: ["aurelha"] }] },
  { n: 16, key: "places", cat: "travel", title: "Dins la vila: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Ont es la banca?", "Say Vau a la plaja"],
    words: [["banca", "bank"], ["pòsta", "post office"], ["glèisa", "church"], ["plaja", "beach"], ["bibliotèca", "library"]],
    sum: "Ont es la banca? (where is the bank?); Vau a la plaja (I’m going to the beach); Es prèp de la glèisa (it’s near the church).",
    body: ["**Where is …?**: *Ont es* + place: *Ont es la banca?*, *Ont es la pòsta?*", "**Going**: *Vau a* + place: *Vau a la plaja*, *Vau al mercat*.", "**Near**: *prèp de*: *prèp de la glèisa*."],
    ex: [["Perdon, ont es la banca?", "Excuse me, where is the bank?"], ["Deman vau a la plaja.", "Tomorrow I’m going to the beach."]],
    drills: [{ p: "bank: ___", a: ["banca"] }, { p: "church: ___", a: ["glèisa", "gleisa"] }, { p: "beach: ___", a: ["plaja"] }] },
]);

const min = topics("min", [
  { n: 15, key: "body", cat: "health", title: "Tubuah: the body", gtitle: "The body and what hurts", goal: BODY, can: ["Say Kaki ambo sakik", "Say Basuah tangan"],
    words: [["tubuah", "body"], ["tangan", "hand; arm"], ["kaki", "foot; leg"], ["mato", "eye"], ["talingo", "ear"], ["muncuang", "mouth"], ["iduang", "nose"], ["gigi", "tooth"]],
    sum: "Kaki ambo sakik (my leg hurts); Gigi ambo sakik (I have toothache); Basuah tangan (wash your hands).",
    body: ["**What hurts**: body part + *ambo* + *sakik*: *Kaki ambo sakik*, *Mato ambo sakik*.", "**Close to Indonesian** again: *mata → mato*, *telinga → talingo*, *hidung → iduang*.", "**Washing**: *Basuah tangan* (wash your hands)."],
    ex: [["Gigi ambo sakik sajak patang.", "My tooth has hurt since yesterday."], ["Basuah tangan sabalun makan.", "Wash your hands before eating."]],
    drills: [{ p: "hand: ___", a: ["tangan"] }, { p: "eye: ___", a: ["mato"] }, { p: "tooth: ___", a: ["gigi"] }] },
  { n: 16, key: "places", cat: "travel", title: "Di kota: places in town", gtitle: "Places in town", goal: PLACES, can: ["Ask Di ma bank?", "Say Ambo ka pai ka musajik"],
    words: [["bank", "bank"], ["kantua pos", "post office"], ["musajik", "mosque"], ["surau", "surau (prayer house)"], ["pantai", "beach"]],
    sum: "Di ma bank? (where is the bank?); Ambo ka pai ka musajik (I’m going to the mosque); Dakek musajik (near the mosque).",
    body: ["**Where is …?**: *Di ma* + place?: *Di ma bank?*, *Di ma kantua pos?*", "**Going**: *ka* (to): *Ambo ka pai ka pantai*.", "**Surau**: a small prayer house where, traditionally, Minang boys also slept and studied."],
    ex: [["Maaf, di ma bank?", "Excuse me, where is the bank?"], ["Bisuak kami ka pai ka pantai.", "Tomorrow we’re going to the beach."]],
    drills: [{ p: "mosque: ___", a: ["musajik"] }, { p: "beach: ___", a: ["pantai"] }, { p: "post office: kantua ___", a: ["pos"] }] },
]);

export const EXT_TOPICS_46 = { nan, oc, min };
