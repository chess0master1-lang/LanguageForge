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
SCRIPT = {'bg': 'Cyrl', 'hi': 'Deva'}
CROWD = {'uz', 'cy', 'hr', 'oc', 'sr', 'id'}   # several speakers, recorded on their own devices


def even(clip):
    return subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', 'pipe:0', '-af', 'highpass=f=70,loudnorm=I=-20:TP=-2', '-ar', '22050', '-f', 'wav', 'pipe:1'], input=clip, capture_output=True).stdout


if __name__ == '__main__':
    down, picks = sys.argv[1], json.load(open('scripts/listening/studio_picks.json', encoding='utf-8'))
    for cid in sys.argv[2:] or picks:
        name, where, who, lic, short, long = SETS[cid]; out = f'data/audio/openslr/{cid}'
        shutil.rmtree(out, ignore_errors=True); os.makedirs(out); s = []
        for band in BANDS:
            for clip, text in picks[cid].get(band, []):
                n = len(s) + 1; mp3 = f'{out}/{n}.mp3'
                raw = open(f'{down}/{where.format(clip)}', 'rb').read()
                if not B.convert(trim(even(raw) if cid in CROWD else raw), mp3): raise SystemExit(f'no clip: {clip} {text}')
                s.append([B.BASE + n, text, [], band, [mp3, who, lic, short], [], None, f'{clip} · {short} · {lic}'])
        bands = {b: sum(r[3] == b for r in s) for b in BANDS}
        pack = {'code': f'slr_{cid}', 'name': name, 'script': SCRIPT.get(cid, 'Latn'), 'dir': 'ltr', 'charTokens': False, 'bcp47': cid, 'totalPairs': len(s), 'audioCount': len(s), 'bands': bands,
                'source': long, 'license': lic, 'part': 'Dictation',
                'note': f'{len(s)} ' + ('clips of natural conversation by many Welsh speakers (northern and southern, colloquial forms as spoken)' if cid == 'cy' else 'short sentences by many native speakers, recorded in the Croatian parliament' if cid == 'hr' else 'recordings by volunteer native speakers' if cid in CROWD else 'studio recordings by one native speaker') + f', with transcripts ({short}, {lic}; silence at the ends removed, capitals and punctuation added where the source leaves them out). Bands are judged from the sentence (model-assisted, awaiting native-speaker review), not a CEFR measurement. The source has no English translations, so these are listen-and-write exercises only.',
                's': s, 'words': []}
        json.dump(pack, open(f'data/packs/slr_{cid}.json', 'w', encoding='utf-8'), ensure_ascii=False, separators=(',', ':'))
        ip = 'data/packs/dictation-index.json'; idx = json.load(open(ip, encoding='utf-8'))
        idx['packs'] = sorted([x for x in idx['packs'] if x['code'] != pack['code']] + [{'code': pack['code'], 'id': cid, 'name': name, 'script': SCRIPT.get(cid, 'Latn'), 'dir': 'ltr', 'bcp47': cid, 'n': len(s), 'bands': bands, 'audio': len(s)}], key=lambda x: x['code'])
        json.dump(idx, open(ip, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
        print(cid, len(s), bands, flush=True)
