const KEY = 'aws-routes:v1';
const empty = { cards: {}, done: {}, days: [], module: 'vpc', course: null };

function load() {
  try {
    return { ...empty, ...JSON.parse(localStorage.getItem(KEY)) };
  } catch {
    return { ...empty };
  }
}

export const state = load();

export function save() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch { /* storage blocked: progress lasts until the tab closes */ }
}
