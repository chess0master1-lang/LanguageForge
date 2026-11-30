import es from './es.js';
import fr from './fr.js';
import arz from './arz.js';
import arb from './arb.js';
import apc from './apc.js';
import copBoh from './cop-boh.js';
import copSah from './cop-sah.js';
import de from './de.js';
import zh from './zh.js';
import tr from './tr.js';
import nl from './nl.js';
import pl from './pl.js';
import el from './el.js';
import { it, pt, syc, grc, hbo, ru, ja, ko } from './minor.js';
import c_hi from './hi.js';
import c_bn from './bn.js';
import c_ur from './ur.js';
import c_id from './id.js';
import c_vi from './vi.js';
import c_fa from './fa.js';
import c_uk from './uk.js';
import c_sw from './sw.js';
import c_sv from './sv.js';
import c_ro from './ro.js';
import c_cs from './cs.js';
import c_he from './he.js';
import c_hu from './hu.js';
import c_fi from './fi.js';
import c_da from './da.js';
import c_nb from './nb.js';
import c_th from './th.js';
import c_tl from './tl.js';
import c_sr from './sr.js';
import c_bg from './bg.js';
import c_ms from './ms.js';
import c_sk from './sk.js';
import c_hr from './hr.js';
import c_mr from './mr.js';
import c_ca from './ca.js';
import c_lt from './lt.js';
import c_az from './az.js';
import c_lv from './lv.js';
import c_hy from './hy.js';
import c_et from './et.js';
import c_ta from './ta.js';
import c_pa from './pa.js';
import c_mk from './mk.js';
import c_ha from './ha.js';
import c_ne from './ne.js';
import c_af from './af.js';
import c_be from './be.js';
import c_is from './is.js';
import c_gl from './gl.js';
import c_ka from './ka.js';
import c_sq from './sq.js';
import c_sl from './sl.js';
import c_uz from './uz.js';
import c_kk from './kk.js';
import c_te from './te.js';
import c_gu from './gu.js';
import c_kn from './kn.js';
import c_ml from './ml.js';
import c_jv from './jv.js';
import c_am from './am.js';
import c_yo from './yo.js';
import c_ps from './ps.js';
import c_my from './my.js';
import c_zu from './zu.js';
import c_xh from './xh.js';
import c_so from './so.js';
import c_ceb from './ceb.js';
import c_ig from './ig.js';
import c_ht from './ht.js';
import c_tg from './tg.js';
import c_cy from './cy.js';
import c_eu from './eu.js';
import c_ga from './ga.js';
import c_kmr from './kmr.js';
import c_ky from './ky.js';
import c_tt from './tt.js';
import c_mn from './mn.js';
import c_si from './si.js';
import c_mg from './mg.js';
import c_km from './km.js';
import c_or from './or.js';
import c_as from './as.js';
import c_eo from './eo.js';
import c_lat from './lat.js';
import c_yi from './yi.js';
import c_lb from './lb.js';
import c_su from './su.js';
import c_tk from './tk.js';
import c_lo from './lo.js';
import c_ug from './ug.js';
import c_sn from './sn.js';
import c_ckb from './ckb.js';
import c_yue from './yue.js';
import c_fy from './fy.js';
import c_tpi from './tpi.js';
import c_bho from './bho.js';
import c_nds from './nds.js';
import c_ny from './ny.js';
import c_qu from './qu.js';
import c_ba from './ba.js';
import c_mt from './mt.js';
import { makeCourse } from './_make.js';
import { EXT_MODERN } from './ext-modern.js';
import { EXT_SEMITIC } from './ext-semitic.js';
import { EXT_ADVANCED } from './ext-advanced.js';
import { EXT_C1 } from './ext-c1.js';
import { EXT_CJK_RU } from './ext-cjk-ru.js';
import { EXT_RU_ARZ_C1 } from './ext-ru-arz-c1.js';
import { EXT_C1B } from './ext-c1b.js';
import { EXT_JA_KO_C1 } from './ext-ja-ko-c1.js';
import { EXT_APC_C1 } from './ext-apc-c1.js';
import { EXT_SPEAKING } from './ext-speaking.js';
import { EXT_SPEAKING2 } from './ext-speaking2.js';
import { EXT_SPEAKING3 } from './ext-speaking3.js';
import { EXT_C2_A } from './ext-c2-a.js';
import { EXT_C2_B } from './ext-c2-b.js';
import { EXT_C2_C } from './ext-c2-c.js';
import { EXT_C2_D } from './ext-c2-d.js';
import { EXT_C2_E } from './ext-c2-e.js';
import { EXT_C2_F } from './ext-c2-f.js';
import { EXT_C2_G } from './ext-c2-g.js';
import { EXT_C2_H } from './ext-c2-h.js';
import { EXT_C2_I } from './ext-c2-i.js';
import { EXT_C2_J } from './ext-c2-j.js';
import { EXT_C2_K } from './ext-c2-k.js';
import { EXT_C2_L } from './ext-c2-l.js';
import { EXT_C2_M } from './ext-c2-m.js';
import { EXT_C2_N } from './ext-c2-n.js';
import { EXT_C2_O } from './ext-c2-o.js';
import { EXT_C2_P } from './ext-c2-p.js';
import { EXT_C2_Q } from './ext-c2-q.js';
import { EXT_C2_R } from './ext-c2-r.js';
import { EXT_C2_S } from './ext-c2-s.js';
import { EXT_C2_T } from './ext-c2-t.js';
import { EXT_C2_U } from './ext-c2-u.js';
import { EXT_C2_V } from './ext-c2-v.js';
import { EXT_C2_W } from './ext-c2-w.js';
import { EXT_C2_X } from './ext-c2-x.js';
import { EXT_C2_Y } from './ext-c2-y.js';
import { EXT_C2_Z } from './ext-c2-z.js';
import { EXT_C2_CLASSICS } from './ext-c2-classics.js';
import { EXT_C2_CLASSICS2 } from './ext-c2-classics2.js';
import { EXT_C2_CLASSICS3 } from './ext-c2-classics3.js';
import { EXT_C2_TA } from './ext-c2-ta.js';

const EXT = { ...EXT_MODERN, ...EXT_SEMITIC };

/** Merge an extension (more units, words, grammar, texts…) into a built course and rebuild its indexes. */
export function extend(course, x) {
  if (!x) return course;
  const verbs = course.verbs.map(v => {
    const more = (x.verbs || []).find(m => m.inf === v.inf);
    return more ? { ...v, tenses: { ...v.tenses, ...more.tenses } } : v;
  });
  for (const m of x.verbs || []) if (!verbs.some(v => v.inf === m.inf)) verbs.push(m);
  const cat = k => [...(course[k] || []), ...(x[k] || [])];
  return makeCourse({
    ...course, ...(x.meta || {}),
    units: cat('units'), vocab: cat('vocab'), grammar: cat('grammar'), dialogues: cat('dialogues'), texts: cat('texts'),
    sounds: cat('sounds'), scenarios: cat('scenarios'), sources: cat('sources'), writing: cat('writing'), verbs,
    ui: { ...(course.ui || {}), ...(x.ui || {}) },
  });
}

const BASE = [c_mt, c_ba, c_qu, c_ny, c_nds, c_bho, c_tpi, c_fy, c_yue, c_ckb, c_sn, c_ug, c_lo, c_tk, c_su, c_lb, c_yi, c_lat, c_eo, c_as, c_or, c_km, c_mg, c_si, c_mn, c_tt, c_ky, c_kmr, c_ga, c_eu, c_cy, c_tg, c_ht, c_ig, c_ceb, c_so, c_xh, c_zu, c_my, c_ps, c_yo, c_am, c_jv, c_ml, c_kn, c_gu, c_te, c_kk, c_uz, c_sl, c_sq, c_ka, c_gl, c_is, c_be, c_af, c_ne, c_ha, c_mk, c_pa, c_ta, c_et, c_hy, c_lv, c_az, c_lt, c_ca, c_mr, c_hr, c_sk, c_ms, c_bg, c_sr, c_tl, c_th, c_nb, c_da, c_fi, c_hu, c_he, c_cs, c_ro, c_sv, c_sw, c_uk, c_fa, c_vi, c_id, c_ur, c_bn, c_hi, es, fr, de, zh, tr, nl, pl, el, arz, arb, apc, copBoh, copSah, it, pt, syc, grc, hbo, ru, ja, ko];
export const COURSES = Object.fromEntries(BASE.map(c => [c.id, [EXT[c.id], EXT_ADVANCED[c.id], EXT_C1[c.id], EXT_CJK_RU[c.id], EXT_RU_ARZ_C1[c.id], EXT_C1B[c.id], EXT_JA_KO_C1[c.id], EXT_APC_C1[c.id], EXT_SPEAKING[c.id], EXT_SPEAKING2[c.id], EXT_SPEAKING3[c.id], EXT_C2_A[c.id], EXT_C2_B[c.id], EXT_C2_C[c.id], EXT_C2_D[c.id], EXT_C2_E[c.id], EXT_C2_F[c.id], EXT_C2_G[c.id], EXT_C2_H[c.id], EXT_C2_I[c.id], EXT_C2_J[c.id], EXT_C2_K[c.id], EXT_C2_L[c.id], EXT_C2_M[c.id], EXT_C2_N[c.id], EXT_C2_O[c.id], EXT_C2_P[c.id], EXT_C2_Q[c.id], EXT_C2_R[c.id], EXT_C2_S[c.id], EXT_C2_T[c.id], EXT_C2_U[c.id], EXT_C2_V[c.id], EXT_C2_W[c.id], EXT_C2_X[c.id], EXT_C2_Y[c.id], EXT_C2_Z[c.id], EXT_C2_CLASSICS[c.id], EXT_C2_CLASSICS2[c.id], EXT_C2_CLASSICS3[c.id], EXT_C2_TA[c.id]].reduce((acc, x) => extend(acc, x), c)]));
export const getCourse = id => COURSES[id] || null;
export { LEVELS, TEXT_LEVELS, levelIndex, lookupWord } from './_make.js';

export function levelLabel(course, idx) {
  const L = course?.framework === 'textual'
    ? ['Pre-reading', 'Foundations', 'Guided reading', 'Independent reading', 'Standard texts', 'Advanced texts', 'Specialist']
    : ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  return L[Math.max(0, Math.min(6, Math.round(idx)))];
}
