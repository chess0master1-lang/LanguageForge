"""Build listening packs from FLEURS (Google, CC BY 4.0): native speakers reading FLORES sentences.

    python -I scripts/listening/build_fleurs.py [clips-per-language=60] [only-these-course-ids,comma,separated]

For each FLEURS language that matches a course, the script streams the test-split audio archive from the Hugging
Face mirror (google/fleurs) and stops as soon as it has N recordings of distinct sentences that also have an
English FLEURS transcript (FLEURS sentence ids are shared across languages, so English comes from en_us). Each
clip is converted with ffmpeg to 16 kHz mono MP3 at 20 kbit/s in data/audio/fleurs/<course>/<id>.mp3, and a pack
data/packs/lis_<course>.json holds [id, transcript, [English], band, [audio path, reader, licence], [], None, src].
Bands are rank-based estimates (FLORES text is about B1–C1). data/packs/listen-index.json lists the packs for
scripts/tatoeba/make_index.py.
"""
import io, json, os, subprocess, sys, tarfile, urllib.request

BASE = 'https://huggingface.co/datasets/google/fleurs/resolve/main/data/'
# FLEURS config -> course id in the catalogue
CONFIGS = {'af_za': 'af', 'am_et': 'am', 'ar_eg': 'arz', 'as_in': 'as', 'ast_es': 'ast', 'az_az': 'az', 'be_by': 'be',
           'bg_bg': 'bg', 'bn_in': 'bn', 'bs_ba': 'bos', 'ca_es': 'ca', 'ceb_ph': 'ceb', 'ckb_iq': 'ckb', 'cmn_hans_cn': 'zh',
           'cs_cz': 'cs', 'cy_gb': 'cy', 'da_dk': 'da', 'de_de': 'de', 'el_gr': 'el', 'es_419': 'es', 'et_ee': 'et',
           'fa_ir': 'fa', 'fi_fi': 'fi', 'fil_ph': 'tl', 'fr_fr': 'fr', 'ga_ie': 'ga', 'gl_es': 'gl', 'gu_in': 'gu',
           'ha_ng': 'ha', 'he_il': 'he', 'hi_in': 'hi', 'hr_hr': 'hr', 'hu_hu': 'hu', 'hy_am': 'hy', 'id_id': 'id',
           'ig_ng': 'ig', 'is_is': 'is', 'it_it': 'it', 'ja_jp': 'ja', 'jv_id': 'jv', 'ka_ge': 'ka', 'kea_cv': 'kea',
           'kk_kz': 'kk', 'km_kh': 'km', 'kn_in': 'kn', 'ko_kr': 'ko', 'ky_kg': 'ky', 'lb_lu': 'lb', 'lg_ug': 'lg',
           'ln_cd': 'ln', 'lo_la': 'lo', 'lt_lt': 'lt', 'lv_lv': 'lv', 'mi_nz': 'mi', 'mk_mk': 'mk', 'ml_in': 'ml',
           'mn_mn': 'mn', 'mr_in': 'mr', 'ms_my': 'ms', 'mt_mt': 'mt', 'my_mm': 'my', 'nb_no': 'nb', 'ne_np': 'ne',
           'nl_nl': 'nl', 'nso_za': 'nso', 'ny_mw': 'ny', 'oc_fr': 'oc', 'om_et': 'om', 'or_in': 'or', 'pa_in': 'pa',
           'pl_pl': 'pl', 'ps_af': 'ps', 'pt_br': 'pt', 'ro_ro': 'ro', 'ru_ru': 'ru', 'sd_in': 'sd', 'sk_sk': 'sk',
           'sl_si': 'sl', 'sn_zw': 'sn', 'so_so': 'so', 'sr_rs': 'sr', 'sv_se': 'sv', 'sw_ke': 'sw', 'ta_in': 'ta',
           'te_in': 'te', 'tg_tj': 'tg', 'th_th': 'th', 'tr_tr': 'tr', 'uk_ua': 'uk', 'ur_pk': 'ur', 'uz_uz': 'uz',
           'vi_vn': 'vi', 'wo_sn': 'wo', 'xh_za': 'xh', 'yo_ng': 'yo', 'yue_hant_hk': 'yue', 'zu_za': 'zu'}
CHAR = {'zh', 'yue', 'ja', 'th', 'lo', 'km', 'my'}
RTL_SCRIPTS = ('ARABIC', 'HEBREW')


def tsv(cfg, split):
    try:
        t = urllib.request.urlopen(f'{BASE}{cfg}/{split}.tsv', timeout=120).read().decode('utf-8')
    except Exception:
        return []
    return [l.split('\t') for l in t.strip().split('\n') if l]


def script_of(text):
    import unicodedata
    for ch in text:
        if ch.isalpha():
            n = unicodedata.name(ch, 'LATIN')
            return 'han' if n.startswith('CJK') else n.split(' ')[0].lower()
    return 'latin'


def main():
    n_clips = int(sys.argv[1]) if len(sys.argv) > 1 else 60
    only = set(sys.argv[2].split(',')) if len(sys.argv) > 2 else None
    english = {}
    for split in ('test', 'dev', 'train'):
        for r in tsv('en_us', split):
            english.setdefault(r[0], r[2])
    print('english sentences', len(english), flush=True)
    try: index = json.load(open('data/packs/listen-index.json', encoding='utf-8'))
    except FileNotFoundError: index = {'packs': []}
    index.update({'source': 'FLEURS (Conneau et al., 2022), Hugging Face google/fleurs, downloaded 2026-12-01', 'license': 'CC BY 4.0'})
    packs = {p['id']: p for p in index['packs']}
    for cfg, cid in CONFIGS.items():
        if only and cid not in only: continue
        meta = {r[1]: r for r in tsv(cfg, 'test')}
        if not meta: print('skip', cfg, flush=True); continue
        outdir = os.path.join('data', 'audio', 'fleurs', cid); os.makedirs(outdir, exist_ok=True)
        rows, used = [], set()
        try:
            with urllib.request.urlopen(f'{BASE}{cfg}/audio/test.tar.gz', timeout=300) as r, tarfile.open(fileobj=r, mode='r|gz') as tar:
                for m in tar:
                    if len(rows) >= n_clips: break
                    name = os.path.basename(m.name); info = meta.get(name)
                    if not m.isfile() or not info or info[0] in used or info[0] not in english: continue
                    secs = int(info[5]) / 16000 if len(info) > 5 and info[5].isdigit() else 0
                    if secs and secs > 20: continue
                    wav = tar.extractfile(m).read()
                    path = os.path.join(outdir, info[0] + '.mp3')
                    p = subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-i', 'pipe:0', '-ac', '1', '-ar', '16000', '-b:a', '20k', path], input=wav)
                    if p.returncode != 0: continue
                    used.add(info[0])
                    rows.append([970000000 + int(info[0]), info[2].strip(), [english[info[0]]], '', [path.replace(os.sep, '/'), 'FLEURS reader', 'CC BY 4.0'], [], None, f'FLEURS (Google) · CC BY 4.0 · FLORES sentence {info[0]}'])
        except Exception as e:
            print('error', cfg, e, flush=True)
        if not rows: continue
        order = sorted(range(len(rows)), key=lambda i: len(rows[i][1]))
        for k, i in enumerate(order):
            rows[i][3] = 'B1' if k < 0.3 * len(rows) else 'B2' if k < 0.7 * len(rows) else 'C1'
        rows.sort(key=lambda r: len(r[1]))
        sc = script_of(rows[0][1])
        bands = {b: sum(r[3] == b for r in rows) for b in ('A1', 'A2', 'B1', 'B2', 'C1')}
        pack = {'code': f'lis_{cid}', 'name': cid, 'script': sc, 'dir': 'rtl' if sc.upper() in RTL_SCRIPTS else 'ltr', 'charTokens': cid in CHAR,
                'bcp47': cfg.split('_')[0], 'totalPairs': len(rows), 'audioCount': len(rows), 'bands': bands,
                'source': 'FLEURS (Google, 2022) — native speakers reading FLORES sentences', 'license': 'CC BY 4.0',
                'part': 'Listening', 'note': f'{len(rows)} recordings by native speakers reading FLORES-200 sentences (FLEURS, CC BY 4.0), with English translations; news and encyclopaedia style, about B1–C1.',
                's': rows, 'words': []}
        with open(f'data/packs/lis_{cid}.json', 'w', encoding='utf-8') as f: json.dump(pack, f, ensure_ascii=False, separators=(',', ':'))
        packs[cid] = {'code': f'lis_{cid}', 'id': cid, 'name': cid, 'script': sc, 'dir': pack['dir'], 'bcp47': pack['bcp47'], 'n': len(rows), 'audio': len(rows), 'bands': bands}
        index['packs'] = sorted(packs.values(), key=lambda p: p['id'])
        with open('data/packs/listen-index.json', 'w', encoding='utf-8') as f: json.dump(index, f, ensure_ascii=False, indent=1)
        print(cid, len(rows), flush=True)


if __name__ == '__main__':
    main()
