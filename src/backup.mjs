// Progress backups. Pure functions, no DOM.
import { INTERVALS } from './review.mjs';

const APP = 'aws-routes';
const DAY = 86_400_000;
const isObject = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);

export const toBackup = ({ cards, done, days, course }) => JSON.stringify({ app: APP, version: 1, cards, done, days, course });

// Returns clean progress, or null when the text is not a backup of this app.
export function parseBackup(text) {
  let data;
  try { data = JSON.parse(text); } catch { return null; }
  if (!isObject(data) || data.app !== APP || data.version !== 1 || !isObject(data.cards) || !isObject(data.done) || !Array.isArray(data.days)) return null;
  const validCard = (c) => isObject(c) && INTERVALS[c.box] !== undefined && Number.isFinite(c.due);
  return {
    cards: Object.fromEntries(Object.entries(data.cards).filter(([, c]) => validCard(c)).map(([id, { box, due }]) => [id, { box, due }])),
    done: Object.fromEntries(Object.entries(data.done).filter(([, value]) => value === true)),
    days: data.days.filter((d) => /^\d{4}-\d{2}-\d{2}$/.test(d)),
    course: typeof data.course === 'string' ? data.course : null,
  };
}

const reviewedAt = ({ box, due }) => due - INTERVALS[box] * DAY;

// Joins both sides without losing progress. For a card on both, the latest review wins.
export function mergeProgress(mine, backup) {
  const cards = { ...mine.cards };
  for (const [id, card] of Object.entries(backup.cards)) if (!cards[id] || reviewedAt(card) > reviewedAt(cards[id])) cards[id] = card;
  return {
    cards,
    done: { ...backup.done, ...mine.done },
    days: [...new Set([...mine.days, ...backup.days])].sort(),
    course: Number(backup.course) > Number(mine.course) ? backup.course : mine.course,
  };
}
