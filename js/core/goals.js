// What the learner wants the language for, and what that changes: which words come first, which situations, how much sound work.
import { OBJECTIVES } from './curriculum.js';

// cats: word topics as the courses name them · rx: English titles of dialogues, role-plays, talks, texts and topic units
const THEMES = {
  travel: { cats: ['travel', 'food', 'shopping', 'numbers', 'time'], rx: /travel|trip|hotel|hostel|airport|flight|train|station|ticket|taxi|\bbus\b|direction|the way|lost|restaurant|caf[eé]|order|shop|market|buy|pric|holiday|luggage|border|sight|weather|doctor|pharmac/i },
  family: { cats: ['family', 'home', 'food', 'emotions', 'people', 'relationships'], rx: /famil|parent|mother|father|grand|sister|brother|child|baby|relative|wedding|marri|birthday|home|dinner|meal|visit|friend|neighbo/i },
  professional: { cats: ['work', 'technology', 'tech', 'opinion', 'service', 'online'], rx: /work|job|office|meeting|colleague|client|customer|interview|business|boss|project|email|e-mail|contract|negotiat|present|deadline|company|salary|complain/i },
  academic: { cats: ['school', 'academic', 'opinion', 'discourse', 'hedging', 'cohesion'], rx: /school|universit|study|student|class|teacher|exam|lecture|research|science|debate|essay|librar|argu|academic/i },
  literature: { cats: ['culture', 'emotions', 'nature', 'idiom', 'story'], rx: /story|stories|tale|poem|poet|book|novel|author|writer|literat|legend|myth|fable|reading|library/i },
  culture: { cats: ['culture', 'religion', 'food', 'idiom', 'society', 'politics'], rx: /cultur|tradition|festival|holiday|custom|histor|music|film|art\b|museum|religio|food|celebrat|societ|politic/i },
  heritage: { cats: ['family', 'home', 'food', 'emotions', 'culture'], rx: /famil|grand|parent|relative|home|dinner|meal|tradition|festival|celebrat|visit|childhood/i },
  conversational: { cats: ['essentials', 'social', 'emotions', 'opinion', 'leisure', 'people'], rx: /friend|meet|introduc|party|invit|plan|weekend|hobb|neighbo|chat|call|opinion|advice|news|catch/i },
  liturgical: { cats: ['religion'], rx: /religio|prayer|psalm|gospel|scripture|church|mosque|temple|liturg|hymn/i },
  historical: { cats: ['culture', 'religion', 'politics'], rx: /histor|ancient|king|war|chronicle|inscription|tradition/i },
};

/** The learner's goals for a course: set on the course map, or taken from the learning path. */
export const goalsOf = cs => (cs?.goals?.length ? cs.goals : cs?.path?.objectives || []).filter(g => OBJECTIVES[g]);
export const goalNames = goals => goals.map(g => OBJECTIVES[g].label.toLowerCase()).join(', ');
/** Does this word or situation serve one of the goals? */
export function fitsGoal(goals, x) {
  return goals.some(g => { const t = THEMES[g]; return !!t && ((x.cat && t.cats.includes(x.cat)) || t.rx.test(`${x.title || ''} ${x.setting || ''}`)); });
}
/** Things that serve a goal first; otherwise the order stays as it was. */
export const goalFirst = (goals, list, of = x => x) => (goals.length ? [...list.filter(x => fitsGoal(goals, of(x))), ...list.filter(x => !fitsGoal(goals, of(x)))] : list);
