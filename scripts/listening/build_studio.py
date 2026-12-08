"""Dictation packs from openly licensed studio recordings, one native speaker per language:

    python -I scripts/listening/build_studio.py <downloads dir> [ids…]

  ga  Living Audio Dataset (Idlak project, Trinity College Dublin; script by Gaois, DCU), Apache 2.0: <downloads>/ga-lad/wav/
  sl  Artur 1.0 (CLARIN.SI, hdl 11356/1776), the studio voice G0911, CC BY-SA 4.0: <downloads>/artur/studio/
      (never Artur-B-Izloceno: that folder holds the recordings the corpus rejected)
  bg ro sk  OHF-Voice voice-datasets (Open Home Foundation / Nabu Casa), CC0: clips picked out of the zips into <downloads>/ohf/<id>/
      (the Bulgarian “common_phrases” folder holds some ungrammatical sentences: pick by reading)
  lt  LIEPA (Vilnius University; edition meldynamics/liepa-tts), CC BY 4.0, voice Regina: <downloads>/liepa-tts/wav/<id>.wav
  uz  Uzbek Speech Corpus (ISSAI and TUIT), CC BY 4.0, its phrasebook sentences (numbers 330–1095), several volunteer readers:
      <downloads>/usc/clips/<sentence number>.wav (the corpus's reader numbers are left out); loudness is evened first
  cy  Lleisiau ARFOR (Cymen, with Bangor University's Language Technologies Unit), CC0: everyday conversation and podcasts, many anonymous
      speakers, colloquial forms kept as said; clips screened for pace, level and clean ends: <downloads>/arfor/ok/<id>.wav
  hr  ParlaSpeech-HR 2.0 (CLARIN.SI, hdl 11356/1914), CC BY-SA 4.0: short everyday, non-political sentences said in the Croatian parliament, with a pause on
      both sides (gaps between segments in the corpus file); speakers' names left out: <downloads>/parlaspeech/clips/<ParlaMint id>.wav
  oc  ReVoc Corpus (Lo Congrès permanent de la lenga occitana, doi 10.5281/zenodo.11566430), CC BY 4.0: Languedocien sentences read by adult
      volunteers (recordings by children are left out): <downloads>/revoc/clips/<recording time>.mp3
  sr  AI-SPEAK (Stojičić et al., doi 10.5281/zenodo.20310208), CC BY 4.0: five native speakers reading single sentences: <downloads>/aispeak/clips/
  id  ID2 Indonesian Dataset (Endah, Suprapto and Suyanto, doi 10.5281/zenodo.15946165), CC BY 4.0: adults from several regions of Indonesia
      (Javanese, Sundanese, Batak, Balinese, Minang) reading single sentences: <downloads>/id2/clips/
  az ka mk mn zu (A1, A2), sq ky (A1)  Peace Corps language lessons (files.peacecorps.gov, US Government work, public domain; the agency asks for credit and no logo):
      sentences found with cut_sentences.py and heard again with verify_clips.py: <downloads>/peacecorps/cut/<id>/
  el  Greek Basic Course (Foreign Service Institute, US Department of State, public domain), 1960s studio tapes, same two scripts: <downloads>/fsi/cut/el/
  lg  Luganda Basic Course (Foreign Service Institute, 1968, public domain), phrases matched by place to the printed lessons: <downloads>/fsi/cut/lg/
  mk ky A2  short sentences cut out of longer FLEURS readings with cut_sentences.py: <downloads>/fleurs/cut2/
  B1 of those courses: FLEURS (Google, CC BY 4.0), everyday sentences chosen one by one from fetch_fleurs.py: <downloads>/fleurs/clips/<id>/
      (none is in the course's lis_ pack, its recorded passages or its B1 reading passages)

studio_picks.json holds {id: {band: [[clip, text]…]}}, every sentence and band chosen by reading. Capitals and the final stop, which
the sources leave out, are added; the words stay as recorded. Model-assisted, awaiting native-speaker review. Packs are rebuilt whole.
"""
import json, os, shutil, subprocess, sys
sys.stdout.reconfigure(encoding='utf-8')
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import build_openslr as B   # noqa: E402
from build_waxal import BANDS, trim   # noqa: E402
OHF = ('CC0', 'OHF-Voice datasets', 'OHF-Voice voice datasets — Open Home Foundation and Nabu Casa')
SETS = {
    'ga': ('Irish', 'ga-lad/wav/cll_z{}.wav', 'speaker cll', 'Apache-2.0', 'Living Audio Dataset', 'Living Audio Dataset — Idlak project, Trinity College Dublin; script by Gaois (DCU)'),
    'sl': ('Slovenian', 'artur/studio/Artur-B-G0911-{}.wav', 'speaker G0911', 'CC BY-SA 4.0', 'Artur 1.0, CLARIN.SI', 'Artur 1.0 studio speech — CLARIN.SI, hdl 11356/1776'),
    'bg': ('Bulgarian', 'ohf/bg/{}.webm', 'voice Dimitar', *OHF),
    'ro': ('Romanian', 'ohf/ro/{}.webm', 'voice Mihai', *OHF),
    'sk': ('Slovak', 'ohf/sk/{}.webm', 'voice Lili', *OHF),
    'lt': ('Lithuanian', 'liepa-tts/wav/{}.wav', 'voice Regina', 'CC BY 4.0', 'LIEPA, Vilnius University', 'LIEPA speech — Vilnius University and the LIEPA project; edition by MEL DYNAMICS (meldynamics/liepa-tts)'),
    'uz': ('Uzbek', 'usc/clips/{}.wav', 'volunteer reader', 'CC BY 4.0', 'Uzbek Speech Corpus', 'Uzbek Speech Corpus — ISSAI (Nazarbayev University) and TUIT, doi 10.48342/drss-8q87'),
    'cy': ('Welsh', 'arfor/ok/{}.wav', 'anonymous speaker', 'CC0', 'Lleisiau ARFOR', 'Lleisiau ARFOR — Cymen, funded by ARFOR, with the Language Technologies Unit, Bangor University'),
    'hr': ('Croatian', 'parlaspeech/clips/{}.wav', 'speaker in parliament', 'CC BY-SA 4.0', 'ParlaSpeech-HR, CLARIN.SI', 'ParlaSpeech-HR 2.0 — CLARIN.SI, hdl 11356/1914'),
}
SETS['oc'] = ('Occitan', 'revoc/clips/{}.mp3', 'volunteer reader', 'CC BY 4.0', 'ReVoc Corpus, Lo Congrès', 'ReVoc Corpus — Lo Congrès permanent de la lenga occitana, doi 10.5281/zenodo.11566430')
SETS['sr'] = ('Serbian', 'aispeak/clips/{}.wav', 'native speaker', 'CC BY 4.0', 'AI-SPEAK', 'AI-SPEAK Serbian dataset — Stojičić et al., doi 10.5281/zenodo.20310208')
SETS['id'] = ('Indonesian', 'id2/clips/{}.wav', 'native speaker', 'CC BY 4.0', 'ID2 Indonesian Dataset', 'ID2 Indonesian Dataset — Endah, Suprapto and Suyanto, Zenodo, doi 10.5281/zenodo.15946165')
PC = ('{}', 'native speaker', 'Public domain', 'Peace Corps language lessons', 'Peace Corps language lessons — United States Peace Corps')
FSI = ('{}', 'native speaker', 'Public domain', 'Foreign Service Institute', 'Basic Course recordings — Foreign Service Institute, US Department of State')
DLI = ('{}', 'native speaker', 'Public domain', 'Defense Language Institute', 'Belorussian Basic Course recordings — Defense Language Institute, US Department of Defense')
FLEURS = ('native speaker', 'CC BY 4.0', 'FLEURS', 'FLEURS — Google')   # clips whose path starts with fleurs/
SETS.update(az=('Azerbaijani', *PC), ka=('Georgian', *PC), mk=('Macedonian', *PC), mn=('Mongolian', *PC), sq=('Albanian', *PC), zu=('Zulu', *PC), ky=('Kyrgyz', *PC), el=('Greek', *FSI), he=('Hebrew', *FSI), lg=('Luganda', *FSI), be=('Belarusian', *DLI))
SCRIPT = {'bg': 'Cyrl', 'hi': 'Deva', 'ka': 'Geor', 'mk': 'Cyrl', 'ky': 'Cyrl', 'mn': 'Cyrl', 'el': 'Grek', 'he': 'Hebr', 'be': 'Cyrl'}
CROWD = {'uz', 'cy', 'hr', 'oc', 'sr', 'id', 'az', 'ka', 'mk', 'mn', 'el', 'sq', 'he', 'be', 'zu', 'ky', 'lg'}   # several speakers, recorded on their own devices


def even(clip):
    return subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-af', 'highpass=f=70,loudnorm=I=-20:TP=-2', '-ar', '22050', '-f', 'wav', 'pipe:1'], input=clip, capture_output=True).stdout


if __name__ == '__main__':
    down, picks = sys.argv[1], json.load(open('scripts/listening/studio_picks.json', encoding='utf-8'))
    for cid in sys.argv[2:] or picks:
        name, where, who, lic, short, long = SETS[cid]; out = f'data/audio/openslr/{cid}'
        shutil.rmtree(out, ignore_errors=True); os.makedirs(out); s = []
        for band in BANDS:
            for clip, text, *ref in picks[cid].get(band, []):   # ref: where in the source the clip comes from, when the path does not say
                by, li, sh = FLEURS[:3] if clip.startswith('fleurs/') else (who, lic, short)
                n = len(s) + 1; mp3 = f'{out}/{n}.mp3'
                raw = open(f'{down}/{where.format(clip)}', 'rb').read()
                if not B.convert(trim(even(raw) if cid in CROWD else raw), mp3): raise SystemExit(f'no clip: {clip} {text}')
                s.append([B.BASE + n, text, [], band, [mp3, by, li, sh], [], None, f'{ref[0] if ref else clip} · {sh} · {li}'])
        bands = {b: sum(r[3] == b for r in s) for b in BANDS}
        if any(r[4][3] == 'FLEURS' for r in s): long, lic = f'{long}; {FLEURS[3]}', f'{lic}; {FLEURS[1]}'
        pack = {'code': f'slr_{cid}', 'name': name, 'script': SCRIPT.get(cid, 'Latn'), 'dir': 'rtl' if cid == 'he' else 'ltr', 'charTokens': False, 'bcp47': cid, 'totalPairs': len(s), 'audioCount': len(s), 'bands': bands,
                'source': long, 'license': lic, 'part': 'Dictation',
                'note': f'{len(s)} ' + ('clips of natural conversation by many Welsh speakers (northern and southern, colloquial forms as spoken)' if cid == 'cy' else 'short sentences by many native speakers, recorded in the Croatian parliament' if cid == 'hr' else 'recordings by volunteer native speakers' if cid in CROWD else 'studio recordings by one native speaker') + f', with transcripts ({short}, {lic}; silence at the ends removed, capitals and punctuation added where the source leaves them out). Bands are judged from the sentence (model-assisted, awaiting native-speaker review), not a CEFR measurement. The source has no English translations, so these are listen-and-write exercises only.',
                's': s, 'words': []}
        json.dump(pack, open(f'data/packs/slr_{cid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        ip = 'data/packs/dictation-index.json'; idx = json.load(open(ip, encoding='utf-8'))
        idx['packs'] = sorted([x for x in idx['packs'] if x['code'] != pack['code']] + [{'code': pack['code'], 'id': cid, 'name': name, 'script': SCRIPT.get(cid, 'Latn'), 'dir': 'rtl' if cid == 'he' else 'ltr', 'bcp47': cid, 'n': len(s), 'bands': bands, 'audio': len(s)}], key=lambda x: x['code'])
        json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        print(cid, len(s), bands, flush=True)
