// Spaced repetition with Leitner boxes. Pure functions, no DOM.
import { modules } from './content/modules.mjs';

const DAY = 86_400_000;
// Days until the next review, by box. A miss goes back to box 0.
export const INTERVALS = [0, 1, 3, 7, 16, 35];
export const SESSION_SIZE = 8;

export const cards = modules.flatMap(({ id: module, questions, comparisons }) => [
  ...questions,
  ...comparisons.flatMap((c) => c.facts.map((fact, i) => {
    const side = i % 2 ? 'b' : 'a';
    return {
      id: `${c.id}:${i}`,
      prompt: `¿A cuál corresponde? «${fact[side]}»`,
      options: side === 'a' ? [c.a, c.b] : [c.b, c.a],
      why: `**${c.a}**: ${fact.a}. **${c.b}**: ${fact.b}.`,
    };
  })),
].map((card) => ({ ...card, module })));

export function grade(progress, correct, now) {
  const box = correct ? Math.min((progress?.box ?? 0) + 1, INTERVALS.length - 1) : 0;
  return { box, due: now + INTERVALS[box] * DAY };
}

export function shuffle(list, random = Math.random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

export function dueCards(progress, now) {
  return cards.filter((c) => progress[c.id] && progress[c.id].due <= now)
    .sort((a, b) => progress[a.id].due - progress[b.id].due);
}

export const ofModule = (id) => (card) => card.module === id;
export const ofSection = (section) => (card) => section.questions.includes(card.id) || section.comparisons.includes(card.id.split(':')[0]);

// Due cards first, then unseen ones that match. Due cards come from every module unless `only` is set.
export function buildSession(progress, now, matches, only = false) {
  const due = dueCards(progress, now).filter((c) => !only || matches(c));
  return [...due, ...shuffle(cards.filter((c) => matches(c) && !progress[c.id]))].slice(0, SESSION_SIZE);
}

export const dayKey = (date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

// Consecutive study days ending today, or yesterday if today is still pending.
export function streak(days, today) {
  const studied = new Set(days);
  const cursor = new Date(today.getFullYear(), today.getMonth(), today.getDate(), 12);
  if (!studied.has(dayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (studied.has(dayKey(cursor))) {
    count++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}
