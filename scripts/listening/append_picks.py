"""Add clips chosen one by one to a dictation pack of build_more.py, at its end, so existing rows keep their ids and files:

    python -I scripts/listening/append_picks.py <downloads dir>

The bands are read from the sentence, not estimated: the automatic grading refuses a sentence such as “Ech kommen aus Polen”
because the country is not on the word list. Model-assisted, awaiting native-speaker review. Running it twice adds nothing.
"""
import json, os, sys
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_more as M   # noqa: E402
B = M.B
PICKS = {
    'lb': ('A1', ['Wéi geet et denger Tatta?', 'Ech kommen aus Däitschland.', 'Ech kommen aus Italien.', 'Ech kommen aus Polen.', 'Ech kommen aus China.', 'Ech kommen aus der Schwäiz.',
                  'Meng Grousseltere wunnen an der Stad.', 'Ech war schonn dräimol an England.', 'Du muss méi lues fueren!', 'Mir schwätzen déi selwecht Sprooch.', 'Hues de dee Film scho gesinn?',
                  'Et ass aacht Minutte bis dräi.', 'Ech fueren d\'nächst Woch an d\'Belsch.', 'Ech wunnen zu Lenneng.']),
    'is': ('B2', ['Hvernig dettur þér í hug að fara svona á bak við mig?', 'Hvað er ég nú búinn að koma mér í rétt einu sinni?', 'Hefur þú tekið ákvörðun um hvort að þú viljir halda áfram með landsliðið?',
                  'Hver var skæðasti jarðskjálfti í heimi og hvað varð mikið tjón af honum?', 'Hvað er trójuhestur í tölvum og af hverju sleppur hann oft í gegnum eldvegg?',
                  'Manstu ekki eftir neinu sem örugglega er hægt að þekkja hann á?', 'Hvers vegna ertu með svona mikinn niðursoðinn mat og vatn í íbúðinni?', 'Er hæð bygginga einhver takmörk sett ef nóg fjármagn er fyrir hendi?',
                  'Hvað þarf að vera í sögu til þess að hún sé talin til Íslendingasagna?', 'Hver er skyldleiki þess við önnur orð í íslensku eða öðrum málum?',
                  'Er jafn hættulegt að vera á skemmtistöðum og anda ofan í sig tóbaksreyk og reykja?', 'Af hverju líður yfir fólk og hvað gerist í líkamanum sem veldur yfirliðinu?'])}
MORE = [('is', 'C1', ['Hver er ekki snillingur á sviði bókmennta og lista eftir rauðvín og púrtvín og koníak?', 'Ari virti hann fyrir sér andartak með alvörusvip en hló svo,-og þú trúir þessum vaðli?',
                      'Hvaða breska lið hefur oftar unnið Evrópukeppni en meistaratitilinn í heimalandinu?', 'Er hann það sem gerðist, hvernig atburðurinn er túlkaður eða hvernig við munum hann?',
                      'Hvert nema hingað, til okkar, þíns eigin fólks, sem er sömu gerðar?'])]


def ne54():
    """Large Nepali ASR training data set (Google, OpenSLR SLR54, CC BY-SA 4.0); transcripts in slr54/utt_spk_text.tsv, clips read by HTTP range."""
    import functools
    rows = [l.rstrip(chr(10)).split(chr(9)) for l in open(f'{M.DIR}/slr54/utt_spk_text.tsv', encoding='utf-8')]
    spk = {r[0]: r[1] for r in rows}

    @functools.lru_cache(None)
    def arc(h):
        z = M.zipfile.ZipFile(B.HttpFile(f'https://www.openslr.org/resources/54/asr_nepali_{h}.zip'))
        return z, {os.path.basename(n): n for n in z.namelist() if n.endswith('.flac')}

    def get(f):
        z, names = arc(f[0]); return z.read(names[f + '.flac'])
    return {r[0]: r[2] for r in rows}, get, lambda f: f'speaker {spk[f]}', ('CC BY-SA 4.0', 'OpenSLR SLR54'), 'OpenSLR SLR54 (Large Nepali ASR training data set, Google) · CC BY-SA 4.0'


def af_nchlt():
    """NCHLT Afrikaans Speech Corpus (CSIR Meraka Institute, via SADiLaR, CC BY 3.0), nchlt-af/nchlt.speech.corpus.afr.zip.
    Its prompts are three- to five-word strings in lower case, most of them fragments; the picks are whole sentences, written here with capital and stop."""
    z = M.zipfile.ZipFile(f'{M.DIR}/nchlt-af/nchlt.speech.corpus.afr.zip'); want = {t.lower().rstrip('.?').replace(',', ''): t for c, _, ts in MORE if c == 'af' for t in ts}; out, path = {}, {}
    for part in ('trn', 'tst'):
        for a, t in M.re.findall(r'audio="([^"]+)"[^>]*>\s*<orth>([^<]+)</orth>', z.read(f'nchlt_afr/transcriptions/nchlt_afr.{part}.xml').decode('utf-8')):
            f = os.path.basename(a)[:-4]; path[f] = a
            if t.strip() in want: out[f] = want[t.strip()]
    return out, lambda f: z.read(path[f]), lambda f: f'speaker {f.split("_")[2]}', ('CC BY 3.0', 'NCHLT, SADiLaR'), 'NCHLT Afrikaans Speech Corpus (CSIR Meraka Institute, SADiLaR) · CC BY 3.0'


def xh32():
    """High quality TTS data for four South African languages (North-West University and Google, OpenSLR SLR32, CC BY-SA 4.0), slr32-xh/xh_za.tar.gz."""
    import tarfile
    t = tarfile.open(f'{M.DIR}/slr32-xh/xh_za.tar.gz'); rows = [[x.strip() for x in l.split(chr(9)) if x.strip()] for l in t.extractfile('xh_za/za/xho/line_index.tsv').read().decode('utf-8').splitlines()]
    return {r[0]: r[-1] for r in rows if len(r) > 1}, lambda f: t.extractfile(f'xh_za/za/xho/wavs/{f}.wav').read(), lambda f: f'speaker {f.split("_")[1]}', ('CC BY-SA 4.0', 'OpenSLR SLR32'), 'OpenSLR SLR32 (Google crowdsourced isiXhosa speech) · CC BY-SA 4.0'


OTHER = {'ne': ne54, 'af': af_nchlt, 'xh': xh32}   # picks from a second source, credited to it
MORE += [('ne', 'A1', ['म चिया खान्छु', 'मलाई थाहा छ', 'मलाई थाहा छैन', 'मलाई पनि थाहा छैन', 'यो मेरो देश हो', 'मेरो घर रामेछाप हो', 'मेरो नाम ललिता हो', 'धेरै नै सुन्दर छ', 'अहिले कहाँ छ', 'तपाईँ के चाहनुहुन्छ',
                       'एउटा मन्दिर छ', 'केही समस्या छैन', 'समस्या के हो', 'सानो भाइ थियो', 'नेपाल आउँदै छु', 'धेरै राम्रो थियो', 'यस्तो किन हुन्छ', 'बजार राम्रो छ', 'राम्रो कुरा हो', 'सुन्दर सहर हो',
                       'अहिले त्यहाँ छैन', 'धन्यवाद दिन चाहन्छु']),
         ('af', 'A1', ['Ek weet nie.', 'Ek was daar.', 'Hy was daar.', 'Dis heeltemal reg.', 'Ek kan nie.', 'Ons kan nie.', 'Waar was dit?', 'Daar was niks.', 'Asseblief, kom nader.', 'Baie dankie, mevrou.', 'Goed, baie dankie.',
                       'Dankie, sit gerus.', 'Hulle was vriende.', 'Dit is belangrik.', 'Dit is korrek.', 'Ja, dis reg.', 'Ons gaan ook.', 'Is dit belangrik?'])]
MORE += [('xh', 'A1', ['Unjani?', 'Yenzeke nini?', 'Jikela ekhohlo.', 'Jikela ekunene.', 'Iphi ibhola yam?', 'Ingaba uza kutya?', 'Iya kubiza malini?', 'Thula, mhlobo wam.', 'Khawuleza uze apha!', 'Yintoni oza kuyitya?', 'Ndileqa ikayiti yam.', 'Uphi utitshala wethu?', 'Yimini entle kakhulu!', 'Ndidlala ibhola noZuko.', 'Igama lam ndinguPauline.', 'Igama lam nguSimilo.', 'Uneminyaka esixhenxe ubudala.', 'Umhlobo wam uZuko uthanda ibhola.', 'Iphi ibhola yam ngoku?', 'Yinto entle leyo!', 'Mingaphi iminyaka yakho, tata?']),
         ('xh', 'A2', ['Yiza, uzofunda nathi!', 'Yintoni oza kuyenza ngomso?', 'Ingaba ufuna ukuya ngomso?', 'Ndatya isidlo sam sakusasa.', 'Leliphi ilizwe ohlala kulo?', 'Ndikhangele emva kocango.', 'Ndilikhangele phantsi kwebhedi.', 'Yiza, uzodlala ibhola nathi.', 'Unini umhla wakhe wokuzalwa?', 'Kutheni ufuna ukusebenza apha?', 'Yeyiphi indlela eya emlanjeni?', 'Ngowuphi umbala oyintandane yakho?', 'Ingaba unganceda ugqithise ityuwa?', 'Uyipheka njani inyama yenkomo?', 'Utata wakhe uya nini kwiholide?', 'Uya kumtyelela nini umama wakho?', 'Ileta yakho ifike kwangexesha.', 'Ingaba iphi ikayiti yam ngoku?', 'Ingaba utata wakhe uya kwiholide?', 'Uya kulicoca nini ikhitshi?', 'Bonke bajonga kutitshala.', 'USantie uyazithanda iilokhwe.', 'Uza kudlalwa nini umdlalo?', 'Ingaba ungaluvula ucango?', 'Hayi Nomvula, sukudlala ngamanzi.'])]

for cid, band, texts in [(c, *v) for c, v in PICKS.items()] + MORE:
    p = f'data/packs/slr_{cid}.json'; pack = json.load(open(p, encoding='utf-8')); have = {r[1] for r in pack['s']}
    todo = [t for t in texts if t not in have]
    if not todo: print(cid, 'nothing to add'); continue
    index, get, who, lic, src = OTHER[cid]() if cid in OTHER else (*M.SETS[cid][0](), None, None, None); fid = {}
    for f, t in sorted(index.items()): fid.setdefault(t, f)
    sample = pack['s'][0]; src = src or sample[7].split(' · ', 1)[1]; n = max([r[0] - B.BASE for r in pack['s']] + [int(f[:-4]) for f in os.listdir(f'data/audio/openslr/{cid}') if f[:-4].isdigit()])
    for t in todo:
        f = fid[t]; path = f'data/audio/openslr/{cid}/{n + 1}.mp3'
        if not B.convert(get(f), path): print('  no clip', t); continue
        n += 1
        pack['s'].append([B.BASE + n, t, [], band, [path, who(f) if who else M.SETS[cid][8] or f'speaker {f.split("-")[0]}', *(lic or sample[4][2:])], [], None, f'{f} · {src}'])
    k = len(pack['s']); pack['s'].sort(key=lambda r: list(B.TARGET).index(r[3]))
    pack['bands'] = {b: sum(r[3] == b for r in pack['s']) for b in B.TARGET}
    pack['note'] = f'{k} native' + pack['note'].split(' native', 1)[1]
    pack['totalPairs'] = pack['audioCount'] = k
    if lic and lic[1] not in pack['note']: pack['note'] += f' {len(todo)} short sentences were added from {src}.'; pack['source'] += f'; {src}'; pack['license'] = '; '.join(dict.fromkeys([pack['license'], lic[0]]))
    json.dump(pack, open(p, 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
    ip = 'data/packs/dictation-index.json'; idx = json.load(open(ip, encoding='utf-8'))
    for x in idx['packs']:
        if x['code'] == pack['code']: x.update(n=k, audio=k, bands=pack['bands'])
    json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(cid, k, pack['bands'])
