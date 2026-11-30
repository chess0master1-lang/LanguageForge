// Getting-around units (local transport, asking the way, fares) for eleven newer courses.
// Words and constructions are standard; authored for LanguageForge (original examples); pending native-speaker review.
import { V } from "./_make.js";

function travel(id, n, s) {
  return {
    units: [{ n, level: "A2", title: s.title, goal: "Take local transport, ask where it goes, pay the fare and get off.", can: s.can }],
    vocab: s.words.map(([t, g, pos]) => V(t, g, pos || "n", "travel", n)),
    grammar: [{ id: `${id}-topic-travel`, u: n, level: "A2", title: "Getting around: transport and fares", summary: s.sum, body: s.body, examples: s.ex, drills: s.drills }],
    dialogues: [],
  };
}

const pcm = travel("pcm", 15, { title: "Danfo, okada, keke: getting around", can: ["Ask Where dis bus dey go?", "Ask How much to Ikeja?", "Say Drop me for here"],
  words: [["danfo", "danfo (yellow minibus, Lagos)"], ["okada", "okada (motorbike taxi)"], ["keke", "keke (motor tricycle)"], ["motor park", "bus station; motor park"], ["conductor", "conductor (collects fares)"], ["drop", "to get off; to drop", "v"]],
  sum: "Where dis bus dey go? (where is this bus going?); How much to Ikeja? (how much to Ikeja?); Drop me for here (let me off here).",
  body: ["**Asking**: *Where dis bus dey go?*, *Dis one dey go Yaba?* (is this going to Yaba?).", "**Fares**: the *conductor* calls the route and collects money: *How much to Ikeja?*", "**Getting off**: *Owa!* or *Drop me for here* (let me off here); *okada* and *keke* go where buses can’t."],
  ex: [["Conductor, dis danfo dey go Ikeja?", "Conductor, is this danfo going to Ikeja?"], ["Abeg drop me for here.", "Please let me off here."]],
  drills: [{ p: "motorbike taxi: ___", a: ["okada"] }, { p: "tricycle: ___", a: ["keke"] }, { p: "Let me off here: ___ me for here", a: ["drop", "Drop"] }] });

const jam = travel("jam", 15, { title: "Route taxi an bus: getting around", can: ["Ask Weh di bus stop deh?", "Ask Ow much fi go a Mobay?", "Say Drop mi off yah so"],
  words: [["route taxi", "route taxi (shared taxi)"], ["bus stop", "bus stop"], ["fare", "fare"], ["drop off", "to let off", "v"], ["country", "the countryside (outside Kingston)"]],
  sum: "Weh di bus stop deh? (where is the bus stop?); Ow much fi go a Mobay? (how much to go to Montego Bay?); Drop mi off yah so (let me off here).",
  body: ["**Asking**: *Weh di bus stop deh?*, *Dis taxi a go Half-Way-Tree?* (is this taxi going to Half-Way-Tree?).", "**Fares**: *Ow much fi go a Mobay?*", "**Getting off**: *Drop mi off yah so* (let me off right here); *route taxis* run fixed routes and pick up passengers along the way."],
  ex: [["Weh di bus stop deh?", "Where is the bus stop?"], ["Driva, drop mi off yah so.", "Driver, let me off right here."]],
  drills: [{ p: "fare: ___", a: ["fare"] }, { p: "Where is the bus stop?: ___ di bus stop deh?", a: ["weh", "Weh"] }] });

const kri = travel("kri", 15, { title: "Poda-poda ɛn okada: getting around", can: ["Ask Usay dis poda-poda de go?", "Ask Na omɔs fɔ go Bo?", "Say A de dɔn ya"],
  words: [["poda-poda", "poda-poda (minibus)"], ["okada", "okada (motorbike taxi)"], ["kɛkɛ", "keke (motor tricycle)"], ["pak", "lorry park; station"]],
  sum: "Usay dis poda-poda de go? (where is this poda-poda going?); Na omɔs fɔ go Bo? (how much to go to Bo?); A de dɔn ya (I’m getting off here).",
  body: ["**Asking**: *Usay dis poda-poda de go?*, *Dis wan de go Waterloo?*", "**Fares**: *Na omɔs fɔ go Bo?*", "**Getting off**: *A de dɔn ya* (I’m getting down here); poda-podas often carry painted slogans."],
  ex: [["Usay dis poda-poda de go?", "Where is this poda-poda going?"], ["A de dɔn ya, tɛnki.", "I’m getting off here, thanks."]],
  drills: [{ p: "minibus: ___", a: ["poda-poda", "poda poda"] }, { p: "motorbike taxi: ___", a: ["okada"] }] });

const pap = travel("pap", 20, { title: "Bus i taxi: getting around", can: ["Ask Unda e bus ta para?", "Ask Kuantu e ta kosta pa Punda?", "Say Para aki, por fabor"],
  words: [["bus", "bus"], ["taxi", "taxi"], ["aeropuerto", "airport"], ["para", "to stop", "v"], ["kaminda", "road; way"], ["mapa", "map"]],
  sum: "Unda e bus ta para? (where does the bus stop?); Kuantu e ta kosta pa Punda? (how much is it to Punda?); Para aki, por fabor (stop here, please).",
  body: ["**Asking**: *Unda e bus ta para?*, *E bus aki ta bai Punda?* (does this bus go to Punda?).", "**Fares**: *Kuantu e ta kosta pa Punda?*", "**Getting off**: *Para aki, por fabor*; many people on the islands drive, and buses (*konvoi*) are less frequent."],
  ex: [["Unda e bus pa aeropuerto ta para?", "Where does the airport bus stop?"], ["Para aki, por fabor.", "Stop here, please."]],
  drills: [{ p: "to stop: ___", a: ["para"] }, { p: "airport: ___", a: ["aeropuerto"] }, { p: "road; way: ___", a: ["kaminda"] }] });

const mfe = travel("mfe", 20, { title: "Bis ek taksi: getting around", can: ["Ask Kot bis pou Curepipe?", "Ask Komie pou al Port Louis?", "Say Aret isi"],
  words: [["bis", "bus"], ["taksi", "taxi"], ["laeropor", "airport"], ["lagar", "bus station"], ["aret", "to stop", "v"], ["lerout", "road"]],
  sum: "Kot bis pou Curepipe? (where’s the bus for Curepipe?); Komie pou al Port Louis? (how much to go to Port Louis?); Aret isi (stop here).",
  body: ["**Asking**: *Kot bis pou Curepipe?*, *Sa bis-la al Port Louis?* (does this bus go to Port Louis?).", "**Fares**: *Komie pou al Port Louis?*; buses leave from the *lagar* (bus station).", "**Getting off**: *Aret isi, silvouple* (stop here, please); the Metro Express light rail links Port Louis with Curepipe."],
  ex: [["Kot bis pou Curepipe?", "Where’s the bus for Curepipe?"], ["Aret isi, silvouple.", "Stop here, please."]],
  drills: [{ p: "bus: ___", a: ["bis"] }, { p: "airport: ___", a: ["laeropor"] }, { p: "Stop here: ___ isi", a: ["aret", "Aret"] }] });

const gcf = travel("gcf", 20, { title: "Bis é taksi: getting around", can: ["Ask Ola bis-la ka pasé?", "Ask Konmen pou ay Bastè?", "Say Arété la, souplé"],
  words: [["bis", "bus"], ["taksi", "taxi"], ["ayéwopò", "airport"], ["chimen", "road; path"], ["arété", "to stop", "v"]],
  sum: "Ola bis-la ka pasé? (where does the bus pass?); Konmen pou ay Bastè? (how much to go to Basse-Terre?); Arété la, souplé (stop here, please).",
  body: ["**Asking**: *Ola bis-la ka pasé?*, *Bis-la ka ay Bastè?* (does the bus go to Basse-Terre?).", "**Fares**: *Konmen pou ay Bastè?*", "**Getting off**: *Arété la, souplé*; shared minibuses (*taksi kolèktif*) run between towns."],
  ex: [["Ola bis-la ka pasé?", "Where does the bus pass?"], ["Arété la, souplé.", "Stop here, please."]],
  drills: [{ p: "bus: ___", a: ["bis"] }, { p: "airport: ___", a: ["ayéwopò", "ayewopo"] }, { p: "to stop: ___", a: ["arété", "arete"] }] });

const kea = travel("kea", 20, { title: "Hiace i aluger: getting around", can: ["Ask Undi ki hiace ta para?", "Ask Kantu ki e pa Asomada?", "Say Para li, faze favor"],
  words: [["hiace", "hiace (minibus)"], ["aluger", "aluger (shared pick-up truck)"], ["aeroportu", "airport"], ["bapor", "boat; ferry"], ["para", "to stop", "v"], ["stada", "road"]],
  sum: "Undi ki hiace ta para? (where does the minibus stop?); Kantu ki e pa Asomada? (how much is it to Assomada?); Para li, faze favor (stop here, please).",
  body: ["**Asking**: *Undi ki hiace ta para?*, *Es hiace ta bai Asomada?* (does this minibus go to Assomada?).", "**Fares**: *Kantu ki e pa Asomada?*", "**Island hopping**: between islands people take the *bapor* (ferry) or a plane; on Santiago, *hiaces* and *alugeres* link the towns."],
  ex: [["Undi ki hiace pa Tarrafal ta para?", "Where does the minibus to Tarrafal stop?"], ["Para li, faze favor.", "Stop here, please."]],
  drills: [{ p: "minibus: ___", a: ["hiace"] }, { p: "to stop: ___", a: ["para"] }, { p: "ferry: ___", a: ["bapor"] }] });

const tet = travel("tet", 20, { title: "Mikrolete no anggun: getting around", can: ["Ask Mikrolete ne'e bá ne'ebé?", "Ask Folin hira bá Baucau?", "Say Para iha ne'e"],
  words: [["mikrolete", "mikrolet (minibus)"], ["anggun", "anggun (truck-bus)"], ["taxi", "taxi"], ["aeroportu", "airport"], ["para", "to stop", "v"], ["dalan", "road; way"]],
  sum: "Mikrolete ne'e bá ne'ebé? (where does this minibus go?); Folin hira bá Baucau? (how much to Baucau?); Para iha ne'e (stop here).",
  body: ["**Asking**: *Mikrolete ne'e bá ne'ebé?*, *Ne'e bá Comoro?* (does this go to Comoro?).", "**Fares**: *Folin hira bá Baucau?*", "**Getting off**: *Para iha ne'e*; in the countryside, *anggun* (open trucks with benches) carry passengers and goods."],
  ex: [["Mikrolete ne'e bá ne'ebé?", "Where does this minibus go?"], ["Para iha ne'e, favór ida.", "Stop here, please."]],
  drills: [{ p: "minibus: ___", a: ["mikrolete"] }, { p: "road: ___", a: ["dalan"] }, { p: "to stop: ___", a: ["para"] }] });

const ilo = travel("ilo", 20, { title: "Dyip ken traysikel: getting around", can: ["Ask Sadino ti papanan daytoy a dyip?", "Ask Mano ti pletek?", "Say Para!"],
  words: [["dyip", "jeepney"], ["traysikel", "motor tricycle"], ["pletek", "fare"], ["estasion", "station; terminal"], ["para", "stop! (said to the driver)", "interj"]],
  sum: "Sadino ti papanan daytoy a dyip? (where is this jeepney going?); Mano ti pletek? (how much is the fare?); Para! (stop!).",
  body: ["**Asking**: *Sadino ti papanan daytoy a dyip?*, *Mapan daytoy iti Laoag?* (does this go to Laoag?).", "**Fares**: *Mano ti pletek?*; pass the fare forward to the driver.", "**Getting off**: say *Para!*; *traysikel* (tricycles) take you from the highway into town."],
  ex: [["Sadino ti papanan daytoy a dyip?", "Where is this jeepney going?"], ["Para, manong!", "Stop, please, sir!"]],
  drills: [{ p: "jeepney: ___", a: ["dyip"] }, { p: "fare: ___", a: ["pletek"] }, { p: "Stop! (to the driver): ___!", a: ["para", "Para"] }] });

const hil = travel("hil", 20, { title: "Dyip kag traysikel: getting around", can: ["Ask Diin ini nga dyip makadto?", "Ask Tagpila ang plete?", "Say Para lang!"],
  words: [["dyip", "jeepney"], ["traysikel", "motor tricycle"], ["plete", "fare"], ["terminal", "terminal; station"], ["barko", "ship; ferry"]],
  sum: "Diin ini nga dyip makadto? (where is this jeepney going?); Tagpila ang plete? (how much is the fare?); Para lang! (stop here!).",
  body: ["**Asking**: *Diin ini nga dyip makadto?*, *Makadto ini sa Jaro?* (does this go to Jaro?).", "**Fares**: *Tagpila ang plete?*", "**Getting off**: *Para lang!*; ferries (*barko*) link Iloilo with Bacolod and Guimaras."],
  ex: [["Diin ini nga dyip makadto?", "Where is this jeepney going?"], ["Para lang, manong!", "Stop here, sir!"]],
  drills: [{ p: "jeepney: ___", a: ["dyip"] }, { p: "fare: ___", a: ["plete"] }, { p: "ferry; ship: ___", a: ["barko"] }] });

const ln = travel("ln", 21, { title: "Taxi-bus na fula-fula: getting around", can: ["Ask Bisi oyo ekei wapi?", "Ask Ezali ntalo boni mpo na kokende Gombe?", "Say Telema awa!"],
  words: [["taxi-bus", "minibus"], ["fula-fula", "fula-fula (truck-bus)"], ["bisi", "bus"], ["libanda", "outside; the street"], ["kotelema", "to stop; to stand", "v"]],
  sum: "Bisi oyo ekei wapi? (where is this bus going?); Ezali ntalo boni mpo na kokende Gombe? (how much to go to Gombe?); Telema awa! (stop here!).",
  body: ["**Asking**: *Bisi oyo ekei wapi?*, *Ekei Matonge?* (is it going to Matonge?).", "**Fares**: *Ezali ntalo boni mpo na kokende Gombe?*", "**Getting off**: *Telema awa!* (stop here!); in Kinshasa, *taxi-bus* minibuses and *fula-fula* trucks carry most passengers."],
  ex: [["Bisi oyo ekei wapi?", "Where is this bus going?"], ["Telema awa, mama!", "Stop here, madam!"]],
  drills: [{ p: "bus: ___", a: ["bisi"] }, { p: "Stop here!: ___ awa!", a: ["telema", "Telema"] }, { p: "minibus: ___", a: ["taxi-bus"] }] });

export const EXT_TOPICS_34 = { pcm, jam, kri, pap, mfe, gcf, kea, tet, ilo, hil, ln };
