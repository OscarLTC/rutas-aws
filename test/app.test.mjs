import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { cards, grade, buildSession, dueCards, streak, ofModule, ofSection, SESSION_SIZE } from '../src/review.mjs';
import { modules } from '../src/content/modules.mjs';
import { course } from '../src/content/course.mjs';
import { iconColor, glyph } from '../src/icons.mjs';
import { pictures } from '../src/scenes.mjs';
import { toBackup, parseBackup, mergeProgress } from '../src/backup.mjs';
import { trips } from '../src/route.mjs';

const DAY = 86_400_000;
const checkNames = readFileSync('src/app.mjs', 'utf8').match(/const CHECKS = \{[^}]+\}/)[0];

test('card ids and options are unique', () => {
  assert.equal(new Set(cards.map((c) => c.id)).size, cards.length);
  for (const c of cards) assert.equal(new Set(c.options).size, c.options.length, c.id);
});

test('correct answers space out and a miss resets', () => {
  const first = grade(undefined, true, 0);
  assert.deepEqual(first, { box: 1, due: DAY });
  assert.deepEqual(grade(first, true, DAY), { box: 2, due: 4 * DAY });
  assert.deepEqual(grade({ box: 4, due: 0 }, false, 5), { box: 0, due: 5 });
  assert.equal(grade({ box: 5, due: 0 }, true, 0).box, 5);
});

test('sessions put due cards first and skip scheduled ones', () => {
  const progress = { [cards[3].id]: { box: 1, due: 10 }, [cards[4].id]: { box: 1, due: 999 } };
  const session = buildSession(progress, 100, ofModule('iam'));
  assert.equal(session.length, SESSION_SIZE);
  assert.equal(session[0].id, cards[3].id);
  assert.ok(!session.some((c) => c.id === cards[4].id));
  assert.ok(session.slice(1).every((c) => c.module === 'iam'));
  assert.equal(dueCards(progress, 5).length, 0);
});

test('streak survives until the end of the next day', () => {
  const today = new Date(2026, 11, 27, 9);
  assert.equal(streak(['2026-12-25', '2026-12-26'], today), 2);
  assert.equal(streak(['2026-12-26', '2026-12-27'], today), 2);
  assert.equal(streak(['2026-12-25'], today), 0);
});

test('every flow step follows a real connection', () => {
  for (const f of modules.flatMap((m) => m.flows)) for (const steps of [f.steps, f.whatIf.steps]) {
    steps.forEach((s, i) => {
      assert.ok(f.map.nodes[s.at] && s.msg, `${f.id}: ${s.at}`);
      if (s.check) assert.ok(s.check.title || checkNames.includes(`${s.check.kind}: '`), `${f.id}: ${s.check.kind}`);
      if (s.blocked) assert.ok(s.fail && s.check?.ok === false, `${f.id} step ${i}`);
      for (const trip of trips(f.map, steps, i).filter(Boolean)) assert.ok(trip.points, `${f.id} step ${i}`);
      for (const zone of s.down ?? []) assert.ok(f.map.zones[zone], `${f.id}: ${zone}`);
      for (const id of s.ghost ?? []) assert.ok(f.map.nodes[id], `${f.id}: ${id}`);
    });
  }
});

test('challenge trays have no duplicates', () => {
  for (const c of modules.flatMap((m) => m.challenges)) {
    const tray = [...c.stations.filter((s) => s.answer).map((s) => s.answer), ...c.decoys];
    assert.equal(new Set(tray).size, tray.length, c.id);
  }
});

test('the service worker caches every app file', () => {
  const sw = readFileSync('sw.js', 'utf8');
  const listed = [...sw.matchAll(/'\.\/([^']+)'/g)].map((m) => m[1]);
  for (const file of listed) assert.ok(existsSync(file), file);
  for (const dir of ['src', 'src/content', 'icons', ...modules.map((m) => `src/content/${m.id}`)])
    for (const f of readdirSync(dir)) if (f.includes('.')) assert.ok(listed.includes(`${dir}/${f}`), `${dir}/${f} is not cached`);
});

test('every station has an explanation and every comparison two scenes', () => {
  for (const m of modules) {
    assert.ok(pictures[m.id], m.id);
    for (const f of m.flows) {
      for (const n of Object.values(f.map.nodes)) assert.ok(m.stations[n.kind], n.label);
      for (const [kind] of f.map.info) assert.ok(m.stations[kind], kind);
    }
    for (const c of m.comparisons) assert.equal(m.scenes[c.id]?.length, 2, c.id);
  }
});

test('item ids are unique across modules, since progress is stored by id', () => {
  for (const key of ['flows', 'challenges', 'comparisons']) {
    const ids = modules.flatMap((m) => m[key].map((x) => x.id));
    assert.equal(new Set(ids).size, ids.length, key);
  }
});

test('the course covers every item once it exists, and names only real ones', () => {
  for (const key of ['flows', 'challenges', 'comparisons', 'questions']) {
    const known = modules.flatMap((m) => m[key].map((x) => x.id)).sort();
    assert.deepEqual(course.flatMap((s) => s[key]).sort(), known, key);
  }
  for (const s of course) assert.ok(s.missing || s.note || [s.flows, s.challenges, s.comparisons, s.questions].some((l) => l.length), s.id);
});

test('a section review uses only the cards of that section', () => {
  const section = course.find((s) => s.id === '9'), other = cards.find((c) => c.id === 'block-ip');
  const session = buildSession({ [other.id]: { box: 1, due: 0 } }, 100, ofSection(section), true);
  assert.equal(session.length, SESSION_SIZE);
  assert.ok(session.every(ofSection(section)));
});

test('a backup survives a round trip and rejects other files', () => {
  const progress = { cards: { a: { box: 2, due: 5 } }, done: { 'flows:x': true }, days: ['2026-12-27'], course: '9' };
  assert.deepEqual(parseBackup(toBackup(progress)), progress);
  for (const text of ['', 'null', '[]', '{}', '{"app":"other","version":1,"cards":{},"done":{},"days":[]}']) assert.equal(parseBackup(text), null, text);
  const dirty = parseBackup(JSON.stringify({ app: 'aws-routes', version: 1, cards: { a: { box: 9, due: 1 }, b: { box: 1, due: 'x' }, c: null }, done: { z: 'yes' }, days: [3, 'today'], course: 4 }));
  assert.deepEqual(dirty, { cards: {}, done: {}, days: [], course: null });
});

test('importing merges without losing progress', () => {
  const mine = { cards: { a: { box: 0, due: 10 * DAY }, b: { box: 3, due: 8 * DAY } }, done: { x: true }, days: ['2026-12-27'], course: '9' };
  const backup = { cards: { a: { box: 3, due: 12 * DAY }, b: { box: 1, due: 6 * DAY }, c: { box: 1, due: 1 } }, done: { y: true }, days: ['2026-12-26', '2026-12-27'], course: '7' };
  const merged = mergeProgress(mine, backup);
  // `a` was missed here after the backup, and `b` was reviewed later in the backup.
  assert.deepEqual(merged.cards, { a: mine.cards.a, b: backup.cards.b, c: backup.cards.c });
  assert.deepEqual(merged.done, { x: true, y: true });
  assert.deepEqual(merged.days, ['2026-12-26', '2026-12-27']);
  assert.equal(merged.course, '9');
  assert.equal(mergeProgress({ ...mine, course: null }, backup).course, '7');
});

test('every icon in use exists', () => {
  const used = modules.flatMap((m) => [
    ...Object.entries(m.stations).map(([kind, s]) => s.icon ?? kind),
    ...m.flows.flatMap((f) => [...f.steps, ...f.whatIf.steps].flatMap((s) => s.check?.kind ?? [])),
    ...Object.values(m.scenes).flat().flatMap((s) => s.stations.map(([, , icon]) => icon)),
  ]);
  for (const icon of used) assert.ok(!glyph(icon).includes('undefined') && iconColor(icon), icon);
});
