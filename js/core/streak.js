// Daily streak: state for the UI, milestones, automatic streak freezes and a calendar reminder.
import { computeStreak } from './learner.js';
import { dayKey } from '../lib/dom.js';

export const MILESTONES = [3, 7, 14, 30, 50, 100, 150, 200, 365, 500, 730, 1000, 1500, 2000];

const studiedOn = (s, k) => { const d = s.days[k]; return !!d && (d.minutes > 0 || d.items > 0); };

/** Everything the UI needs to show the streak. */
export function streakState(s, now = new Date()) {
  const st = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used }, now);
  const next = MILESTONES.find(m => m > st.current) || st.current + 365;
  const prev = [...MILESTONES].reverse().find(m => m <= st.current) || 0;
  // this week, Monday first
  const monday = new Date(now); monday.setDate(now.getDate() - ((now.getDay() + 6) % 7));
  const week = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(monday); d.setDate(monday.getDate() + i);
    const k = dayKey(d);
    return { k, label: d.toLocaleDateString(undefined, { weekday: 'narrow' }), studied: studiedOn(s, k), rest: (s.profile.restDays || []).includes(d.getDay()), freeze: (s.streak.used || []).includes(k), today: k === dayKey(now), future: d > now && k !== dayKey(now) };
  });
  const hour = now.getHours();
  const atRisk = !st.studiedToday && st.current > 0 && !(s.profile.restDays || []).includes(now.getDay());
  return { ...st, next, prev, toNext: next - st.current, progress: (st.current - prev) / Math.max(1, next - prev), week, atRisk, urgent: atRisk && hour >= 18, freezes: s.streak.freezes || 0 };
}

/**
 * If yesterday was missed (not a rest day) and a streak freeze is available, use it automatically
 * so a single missed day does not erase the streak. Returns true if a freeze was used.
 */
export function autoFreeze(s, now = new Date()) {
  const y = new Date(now); y.setDate(now.getDate() - 1);
  const yk = dayKey(y);
  if (studiedOn(s, yk) || (s.profile.restDays || []).includes(y.getDay()) || (s.streak.used || []).includes(yk)) return false;
  if ((s.streak.freezes || 0) <= 0) return false;
  // only worth protecting if there was a streak running up to the day before yesterday
  const before = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used }, y);
  if (before.current <= 0) return false;
  s.streak.freezes--; (s.streak.used = s.streak.used || []).push(yk); s.streak.autoUsed = yk;
  return true;
}

/** Earn one freeze per 7-day block of streak (max 3). */
export function earnFreezes(s, now = new Date()) {
  const g = computeStreak(s.days, { restDays: s.profile.restDays, usedFreezes: s.streak.used }, now);
  const earnedFor = s.streak.earnedFor || 0; const tier = Math.floor(g.current / 7);
  if (tier > earnedFor) { s.streak.freezes = Math.min(3, (s.streak.freezes || 0) + (tier - earnedFor)); s.streak.earnedFor = tier; return tier - earnedFor; }
  if (g.current === 0) s.streak.earnedFor = 0;
  return 0;
}

/** An .ics file with a daily recurring reminder (works with any calendar app, no server needed). */
export function reminderICS({ hour = 19, minute = 0, minutes = 15 } = {}) {
  const pad = n => String(n).padStart(2, '0');
  const d = new Date(); const date = `${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const start = `${date}T${pad(hour)}${pad(minute)}00`;
  const endM = hour * 60 + minute + minutes; const end = `${date}T${pad(Math.floor(endM / 60) % 24)}${pad(endM % 60)}00`;
  const url = typeof location !== 'undefined' ? location.origin + location.pathname + '#/today' : '';
  return ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//LanguageForge//Daily reminder//EN', 'BEGIN:VEVENT',
    `UID:languageforge-daily-${date}@local`, `DTSTAMP:${date}T000000`, `DTSTART:${start}`, `DTEND:${end}`, 'RRULE:FREQ=DAILY',
    'SUMMARY:LanguageForge — keep your streak', `DESCRIPTION:Your daily lesson. ${url}`, `URL:${url}`,
    'BEGIN:VALARM', 'TRIGGER:PT0M', 'ACTION:DISPLAY', 'DESCRIPTION:Time for your daily lesson', 'END:VALARM', 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
}
