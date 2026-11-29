import es from './es.js';
import fr from './fr.js';
import arz from './arz.js';
import arb from './arb.js';
import apc from './apc.js';
import copBoh from './cop-boh.js';
import copSah from './cop-sah.js';
import { it, pt, syc, grc, hbo, ru, ja, ko } from './minor.js';

export const COURSES = Object.fromEntries([es, fr, arz, arb, apc, copBoh, copSah, it, pt, syc, grc, hbo, ru, ja, ko].map(c => [c.id, c]));
export const getCourse = id => COURSES[id] || null;
export { LEVELS, TEXT_LEVELS, levelIndex, lookupWord } from './_make.js';

export function levelLabel(course, idx) {
  const L = course?.framework === 'textual'
    ? ['Pre-reading', 'Foundations', 'Guided reading', 'Independent reading', 'Standard texts', 'Advanced texts', 'Specialist']
    : ['Pre-A1', 'A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
  return L[Math.max(0, Math.min(6, Math.round(idx)))];
}
