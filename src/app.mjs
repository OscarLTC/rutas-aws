import { modules } from './content/modules.mjs';
import { course } from './content/course.mjs';
import { buildSession, dueCards, grade, shuffle, streak, dayKey, ofModule, ofSection } from './review.mjs';
import { badge, symbol } from './icons.mjs';
import { mapSvg, createMap } from './map.mjs';
import { sceneSvg, pictures } from './scenes.mjs';
import { state, save } from './store.mjs';
import { toBackup, parseBackup, mergeProgress } from './backup.mjs';

const main = document.querySelector('#main');
const $ = (selector) => main.querySelector(selector);
const on = (selector, handler) => main.querySelectorAll(selector).forEach((el) => el.addEventListener('click', () => handler(el)));
const rich = (text) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let cleanup = () => {};
// The module on screen. Links to an item switch to the module that owns it.
let current = modules.find((m) => m.id === state.module) ?? modules[0];
// The course page an item was opened from, to go back there instead of to its list.
let origin = null, lastHash = '';

function setModule(module) {
  current = module;
  state.module = module.id;
  save();
}

const moduleSwitch = () => `<div class="switch" role="group" aria-label="Módulo">${modules.map((m) => `<button data-module="${m.id}" aria-pressed="${m === current}">${m.short}</button>`).join('')}</div>`;

// Morph between two states of the page where the browser supports it.
function transition(update) {
  if (!document.startViewTransition || reducedMotion.matches) return update();
  const change = document.startViewTransition(update);
  for (const p of [change.ready, change.finished]) p.catch(() => { /* skipped by a newer transition */ });
}

function settle() {
  if (reducedMotion.matches) main.querySelectorAll('svg').forEach((svg) => { svg.setCurrentTime(1); svg.pauseAnimations(); });
}

function celebrate(el) {
  if (reducedMotion.matches) return;
  const box = el.getBoundingClientRect();
  for (let i = 0; i < 16; i++) {
    const dot = document.createElement('i');
    dot.className = 'spark';
    dot.style.cssText = `left:${box.left + box.width / 2}px;top:${box.top + box.height / 2}px;background:${['#ff6f59', '#5fb79c', '#a97bff', '#f2c14e'][i % 4]}`;
    document.body.append(dot);
    const angle = i / 16 * Math.PI * 2, reach = 60 + Math.random() * 70;
    dot.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: `translate(${Math.cos(angle) * reach * 1.6}px, ${Math.sin(angle) * reach}px) scale(.3)`, opacity: 0 }],
      { duration: 700, easing: 'cubic-bezier(.1,.7,.3,1)' }).finished.then(() => dot.remove(), () => dot.remove());
  }
}

function openInfo(kind) {
  const s = current.stations[kind], sheet = document.querySelector('#sheet');
  sheet.innerHTML = `<div>${badge(s.icon ?? kind)}<h2 id="sheet-title">${s.name}</h2><p class="like">${s.like}</p><p>${s.does}</p><p class="exam"><b>Para el examen</b>${s.exam}</p><button>Entendido</button></div>`;
  sheet.querySelector('button').addEventListener('click', () => sheet.close());
  sheet.showModal();
}

function markStudied(doneKey) {
  const today = dayKey(new Date());
  if (!state.days.includes(today)) state.days.push(today);
  if (doneKey) state.done[doneKey] = true;
  save();
  showStreak();
}

function showStreak() {
  const days = streak(state.days, new Date());
  document.querySelector('#streak').textContent = days ? `Racha: ${days} ${days === 1 ? 'día' : 'días'}` : '';
}

const doneCount = (prefix, list) => list.filter((x) => state.done[`${prefix}:${x.id}`]).length;

// The route of a flow as a row of icons.
const routeIcons = (flow) => `<i class="route">${[...new Set(flow.steps.flatMap((s) => [].concat(s.via ?? [], s.at)).map((id) => flow.map.nodes[id].kind))].map(badge).join('')}</i>`;

const describe = {
  flows: (f) => f.summary + routeIcons(f),
  challenges: (c) => c.brief,
  compare: (c) => c.facts.map((f) => f.topic).join(', '),
};

const line = (items) => `<ol class="line">${items.map(([prefix, x], i) => {
  const done = state.done[`${prefix}:${x.id}`];
  return `<li style="--i:${i}" class="${done ? 'done' : ''}"><a href="#/${prefix}/${x.id}"><b>${x.title ?? `${x.a} vs. ${x.b}`}</b><span>${describe[prefix](x)}</span>${done ? '<em>Completado</em>' : ''}</a></li>`;
}).join('')}</ol>`;
const lineList = (prefix, list) => line(list.map((x) => [prefix, x]));
const backLink = (href, text) => `<a class="back" href="${origin ?? href}">${origin ? 'Volver a mi curso' : text}</a>`;

/* ---------- Views ---------- */

function homeView() {
  const { flows, challenges, comparisons } = current;
  const now = Date.now(), due = dueCards(state.cards, now).length;
  const next = flows.find((f) => !state.done[`flows:${f.id}`]);
  const row = (href, title, text, done, total) => `<li class="${total && done === total ? 'done' : ''}"><a href="${href}"><b>${title}</b><span>${text}</span>${total ? `<em>${done} de ${total}</em>` : ''}</a></li>`;
  const section = courseSection();
  main.innerHTML = `<section class="hero"><div>${moduleSwitch()}<h1>${current.title}</h1>
    <p>${due ? `Tienes ${due} ${due === 1 ? 'tarjeta' : 'tarjetas'} para repasar hoy.` : next ? current.intro : 'Terminaste los flujos. Mantén fresco lo aprendido.'}</p>
    <div class="actions">${next ? `<a class="button" href="#/flows/${next.id}">${doneCount('flows', flows) ? 'Seguir con' : 'Empezar'}: ${next.title}</a>` : ''}
    <a class="button ${next ? 'ghost' : ''}" href="#/review">Repaso de 5 minutos</a></div></div>
    ${pictures[current.id]()}</section>
    <section class="wrap"><h2>Tu recorrido</h2><ol class="line">
    ${row('#/course', 'Mi curso', section ? `Vas en la sección ${section.id}: ${section.title}.` : 'Dime en qué sección vas y te muestro qué estudiar aquí.')}
    ${row('#/flows', 'Flujos', 'Sigue cada petición paso a paso y descubre qué la detiene.', doneCount('flows', flows), flows.length)}
    ${row('#/challenges', 'Retos', 'Completa la arquitectura con el servicio correcto.', doneCount('challenges', challenges), challenges.length)}
    ${row('#/compare', 'Comparar', 'Distingue los servicios que más se confunden.', doneCount('compare', comparisons), comparisons.length)}
    ${row('#/terms', 'Términos', 'Las palabras en inglés que verás en el curso y el examen.')}
    </ol>
    <div class="backup"><h2>Copia de tu progreso</h2><p>Tu avance solo se guarda en este equipo. Exporta una copia de vez en cuando o para pasarlo a otro.</p>
    <div class="actions"><button id="export" class="ghost">Exportar</button><button id="import" class="ghost">Importar</button></div>
    <input id="backup-file" type="file" accept="application/json,.json" aria-label="Archivo de copia" hidden><p id="backup-status" role="status"></p></div></section>`;
  on('#export', exportProgress);
  on('#import', () => $('#backup-file').click());
  $('#backup-file').addEventListener('change', (e) => importProgress(e.target));
}

const backupStatus = (text) => { const el = $('#backup-status'); if (el) el.textContent = text; };

async function exportProgress() {
  const file = new File([toBackup(state)], `rutas-aws-${dayKey(new Date())}.json`, { type: 'application/json' });
  // Phones offer their share sheet, which can save to files or send elsewhere.
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] });
      return backupStatus('Copia lista. Guárdala en un lugar que puedas encontrar.');
    } catch (error) {
      if (error.name === 'AbortError') return;
    }
  }
  const url = URL.createObjectURL(file);
  Object.assign(document.createElement('a'), { href: url, download: file.name }).click();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  backupStatus('Copia creada. Búscala en tus descargas.');
}

async function importProgress(input) {
  const [file] = input.files;
  if (!file) return;
  const backup = parseBackup(await file.text().catch(() => ''));
  input.value = '';
  if (!backup) return backupStatus('Ese archivo no es una copia de Rutas AWS. Tu progreso sigue igual.');
  Object.assign(state, mergeProgress(state, backup));
  save();
  showStreak();
  if (!$('#backup-status')) return;
  homeView();
  bindModuleSwitch();
  settle();
  backupStatus('Listo. Sumamos la copia a tu progreso.');
  $('#import').focus({ preventScroll: true });
}

const courseSection = () => course.find((s) => s.id === state.course);

// The items of a section as [route prefix, item], in study order.
function sectionItems(section) {
  const pick = (prefix, key) => section[key].map((id) => [prefix, modules.flatMap((m) => m[key]).find((x) => x.id === id)]);
  return { before: pick('flows', 'flows'), after: [...pick('challenges', 'challenges'), ...pick('compare', 'comparisons')] };
}

function sectionBody(section) {
  const { before, after } = sectionItems(section);
  const review = section.questions.length || section.comparisons.length;
  return `${before.length ? `<h2>Antes de las clases</h2>${line(before)}` : ''}
    ${after.length ? `<h2>Después de las clases</h2>${line(after)}` : ''}
    ${section.note ? `<p class="note">${section.note}</p>` : ''}
    ${section.missing ? `<p class="note"><b>Todavía no está en la app</b>Apóyate en el curso para ${section.missing}.</p>` : ''}
    ${review ? `<a class="button ghost" href="#/review/${section.id}">Repasar esta sección</a>` : ''}`;
}

function courseView(id) {
  const now = courseSection(), shown = course.find((s) => s.id === id);
  const moveTo = (section) => { state.course = section.id; save(); if (location.hash === '#/course') transition(() => { route(); main.focus({ preventScroll: true }); }); else location.hash = '#/course'; };
  if (shown && shown !== now) {
    main.innerHTML = `<section class="wrap course"><a class="back" href="#/course">Toda la ruta</a><p class="kicker">Sección ${shown.id}</p><h1>${shown.title}</h1>
      <div class="actions"><button id="here">Voy en esta sección</button></div>${sectionBody(shown)}</section>`;
    return on('#here', () => moveTo(shown));
  }
  const at = course.indexOf(now), next = now && course[at + 1];
  const rows = course.map((s, i) => {
    const { before, after } = sectionItems(s), items = [...before, ...after];
    const done = items.filter(([prefix, x]) => state.done[`${prefix}:${x.id}`]).length;
    const label = i === at ? 'Vas aquí' : items.length ? `${done} de ${items.length}` : '';
    return `<li style="--i:${Math.min(i, 8)}" class="${i < at ? 'done' : i === at ? 'here' : ''}"><a href="#/course/${s.id}" ${i === at ? 'aria-current="step"' : ''}><b>${s.id}. ${s.title}</b><em>${label}</em></a></li>`;
  }).join('');
  main.innerHTML = `<section class="wrap course">${now
    ? `<p class="kicker">Vas en la sección ${now.id}</p><h1>${now.title}</h1>${sectionBody(now)}${next ? `<div class="advance"><button id="advance">Terminé esta sección</button><span>Sigue: ${next.title}</span></div>` : ''}<h2>Toda la ruta</h2>`
    : '<h1>Mi curso</h1><p>Toca la sección en la que vas de tu curso de Udemy. Aquí verás qué estudiar antes y después de cada clase.</p>'}
    <ol class="line compact">${rows}</ol></section>`;
  on('#advance', (b) => { celebrate(b); markStudied(); moveTo(next); });
}

const listView = (title, intro, list) => { main.innerHTML = `<section class="wrap">${moduleSwitch()}<h1>${title}</h1><p>${intro}</p>${list}</section>`; };

const CHECKS = { sg: 'Security Group', nacl: 'Network ACL', route: 'Tabla de rutas', health: 'Health check', cost: 'Costo',
  mfa: 'Autenticación', policy: 'Política', trust: 'Trust policy', kms: 'Permiso de KMS', shield: 'AWS Shield', waf: 'AWS WAF', cert: 'Certificado', alert: 'Alerta',
  asg: 'Auto Scaling', cloudwatch: 'Alarma de CloudWatch', sqs: 'Cola SQS', sns: 'Topic de SNS', cache: 'Sesión', rds: 'Base de datos' };

// The rule being evaluated or, when there is none, an analogy for the place.
function checkpoint(step, map) {
  if (step.check) {
    const { kind, text, ok, title = CHECKS[kind] } = step.check;
    return `<div class="checkpoint ${ok ? 'pass' : 'fail'}">${symbol(kind)}<span><b>${title}</b>${text}</span><i aria-label="${ok ? 'Bien' : 'Problema'}">${ok ? '✓' : '✕'}</i></div>`;
  }
  return `<div class="checkpoint">${symbol('idea')}<span><b>Piensa en…</b>${current.stations[map.nodes[step.at].kind].like}</span></div>`;
}

function flowView(flow) {
  let mode = 'normal', index = 0, playing = false, timer = 0;
  main.innerHTML = `<section class="wrap flow"><div>${backLink('#/flows', 'Todos los flujos')}<h1>${flow.title}</h1>
    <div class="tabs"><button data-mode="normal">Así funciona</button><button data-mode="whatIf">¿Qué pasa si…?</button></div>
    <div id="panel"></div></div><figure>${mapSvg(flow.map)}<figcaption>Toca una estación para saber qué es.
    <span>${flow.map.info.map(([k, label]) => `<button data-info="${k}">${label}</button>`).join('')}</span></figcaption></figure></section>`;
  const map = createMap($('.map'), flow.map);
  const steps = () => (mode === 'normal' ? flow.steps : flow.whatIf.steps);
  cleanup = () => { clearTimeout(timer); playing = false; map.stop(); };

  function setPlaying(value) {
    playing = value;
    clearTimeout(timer);
    const button = $('#play');
    if (button) { button.textContent = playing ? 'Pausar' : 'Reproducir'; button.setAttribute('aria-pressed', playing); }
  }

  function open(newMode) {
    setPlaying(false);
    mode = newMode;
    index = 0;
    main.querySelectorAll('[data-mode]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mode === mode));
    if (mode === 'normal') return start();
    map.focus(steps());
    map.show([steps()[0]], 0, false);
    choice($('#panel'), { prompt: flow.whatIf.question, options: flow.whatIf.options, why: flow.whatIf.why }, 'Ver qué ocurre', start);
  }

  function start() {
    map.focus(steps());
    $('#panel').innerHTML = `<div class="segments" aria-hidden="true">${steps().map(() => '<i></i>').join('')}</div>
      <div id="step" aria-live="polite"></div>
      <div class="controls"><button id="prev" class="ghost">Atrás</button><button id="play" class="plain" aria-pressed="false">Reproducir</button><button id="next">Siguiente</button></div>`;
    on('#prev', () => { setPlaying(false); index--; render(false); });
    on('#next', () => { setPlaying(false); advance(); });
    on('#play', () => {
      if (playing) return setPlaying(false);
      setPlaying(true);
      if (index === steps().length - 1) index = 0;
      else index++;
      render(true);
    });
    render(false);
    $('#next').focus({ preventScroll: true });
  }

  function advance() {
    if (index < steps().length - 1) { index++; return render(true); }
    if (mode === 'normal') return open('whatIf');
    markStudied(`flows:${flow.id}`);
    celebrate($('#next'));
    location.hash = origin ?? '#/flows';
  }

  function render(animate) {
    const step = steps()[index], last = index === steps().length - 1;
    $('#step').innerHTML = `<div class="enter"><p class="step ${step.blocked ? 'bad' : ''}">${rich(step.text)}</p>${checkpoint(step, flow.map)}</div>`;
    main.querySelectorAll('.segments i').forEach((el, i) => { el.className = i < index ? 'past' : i === index ? 'now' : ''; });
    $('#prev').disabled = !index;
    $('#next').textContent = !last ? 'Siguiente' : mode === 'normal' ? '¿Y si falla?' : 'Terminar';
    map.show(steps(), index, animate, () => {
      if (!playing) return;
      if (last) return setPlaying(false);
      // Leave enough time to read before moving on.
      timer = setTimeout(() => { index++; render(true); }, 1500 + step.text.length * 38);
    });
  }

  on('[data-mode]', (b) => open(b.dataset.mode));
  main.querySelectorAll('[data-info]').forEach((el) => {
    const show = () => { setPlaying(false); openInfo(el.dataset.info); };
    el.addEventListener('click', show);
    if (el.matches('.node')) el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); show(); } });
  });
  open('normal');
}

// Multiple choice. options[0] is the correct answer.
function choice(host, card, nextLabel, onNext, onAnswer) {
  const order = shuffle(card.options);
  host.innerHTML = `<h2 class="question">${rich(card.prompt)}</h2><div class="options">${order.map((o) => `<button class="option" style="--i:${order.indexOf(o)}">${rich(o)}</button>`).join('')}</div><div class="feedback" aria-live="polite"></div>`;
  const buttons = [...host.querySelectorAll('.option')];
  buttons.forEach((button, i) => button.addEventListener('click', () => {
    const correct = order[i] === card.options[0];
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (order[j] === card.options[0]) b.classList.add('right');
    });
    if (correct) celebrate(button);
    else button.classList.add('wrong');
    onAnswer?.(correct);
    const feedback = host.querySelector('.feedback');
    feedback.innerHTML = `<p><b>${correct ? 'Correcto.' : 'No es esa.'}</b> ${rich(card.why)}</p><button>${nextLabel}</button>`;
    const next = feedback.querySelector('button');
    next.addEventListener('click', onNext);
    next.focus({ preventScroll: true });
    next.scrollIntoView({ block: 'nearest' });
  }));
}

function challengeView(challenge) {
  const slots = challenge.stations.filter((s) => s.answer);
  const tray = shuffle([...slots.map((s) => s.answer), ...challenge.decoys]);
  const placed = slots.map(() => null);
  let result = null;
  // The same name in the tray and in the slot makes the piece fly between them.
  const name = (piece) => (piece ? `style="view-transition-name:piece-${tray.indexOf(piece)}"` : '');

  function render() {
    let n = 0;
    const stations = challenge.stations.map((s) => {
      if (!s.answer) return `<li class="fixed">${s}</li>`;
      const i = n++, wrong = result && placed[i] !== s.answer;
      return `<li style="--i:${i + 1}" class="${result ? (wrong ? 'wrong' : 'right') : ''}"><button class="slot" ${name(placed[i])} data-slot="${i}" ${placed[i] && result !== 'solved' ? '' : 'disabled'}>${placed[i] ?? 'Falta una pieza'}</button></li>`;
    }).join('');
    const full = placed.every(Boolean);
    main.innerHTML = `<section class="wrap challenge"><div>${backLink('#/challenges', 'Todos los retos')}<h1>${challenge.title}</h1><p class="brief">${challenge.brief}</p><ol class="stations ${result === 'solved' ? 'live' : ''}">${stations}</ol></div>
      <div>${result === 'solved'
        ? `<div class="feedback"><p><b>Resuelto.</b> ${rich(challenge.why)}</p><a class="button" href="${origin ?? '#/challenges'}">${origin ? 'Volver a mi curso' : 'Ver más retos'}</a></div>`
        : `<h2>Elige en orden</h2><div class="tray">${tray.map((t) => `<button class="option" data-piece="${t}" ${placed.includes(t) ? 'hidden' : name(t)} ${full ? 'disabled' : ''}>${t}</button>`).join('')}</div>
        <div class="feedback" aria-live="polite">${result === 'wrong' ? '<p><b>Casi.</b> Toca las piezas marcadas para quitarlas y prueba otra.</p>' : full ? '' : '<p>Toca una pieza colocada si quieres quitarla.</p>'}${full && !result ? '<button id="check">Comprobar</button>' : ''}</div>`}</div></section>`;
    on('[data-piece]', (b) => {
      const free = placed.indexOf(null);
      if (free < 0 || placed.includes(b.dataset.piece)) return;
      placed[free] = b.dataset.piece;
      result = null;
      transition(update);
    });
    on('.slot', (b) => { placed[b.dataset.slot] = null; result = null; transition(update); });
    on('#check', () => {
      result = slots.every((s, i) => s.answer === placed[i]) ? 'solved' : 'wrong';
      if (result === 'solved') markStudied(`challenges:${challenge.id}`);
      render();
      if (result === 'solved') celebrate($('.stations'));
      $('.feedback').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    });
  }
  function update() {
    render();
    $('#check, [data-piece]:not([hidden], :disabled)')?.focus({ preventScroll: true });
  }
  render();
}

function compareView(c) {
  main.innerHTML = `<section class="wrap">${backLink('#/compare', 'Todas las comparaciones')}<h1>${c.a} vs. ${c.b}</h1><p class="tip">${rich(c.tip)}</p>
    <div class="scenes">${current.scenes[c.id].map((s, i) => `<figure><figcaption><b>${i ? c.b : c.a}</b>${s.say}</figcaption>${sceneSvg(s)}</figure>`).join('')}</div>
    <div class="versus"><b>${c.a}</b><b>${c.b}</b>${c.facts.map((f) => `<h2>${f.topic}</h2><p>${f.a}</p><p>${f.b}</p>`).join('')}</div>
    <button id="understood">Entendido</button></section>`;
  on('#understood', () => { markStudied(`compare:${c.id}`); location.hash = origin ?? '#/compare'; });
}

// The daily review or, with a course section, only its cards.
function reviewView(section) {
  const queue = section ? buildSession(state.cards, Date.now(), ofSection(section), true) : buildSession(state.cards, Date.now(), ofModule(current.id));
  const total = queue.length, missed = new Set();
  let solved = 0;

  if (total) main.innerHTML = `<section class="wrap review"><div class="ride" role="progressbar" aria-label="Avance del repaso" aria-valuemin="0" aria-valuemax="${total}"><u></u>${'<i></i>'.repeat(total + 1)}<b></b></div><div id="card"></div></section>`;

  function moveTrain() {
    const ride = $('.ride');
    ride.style.setProperty('--p', solved / total);
    ride.setAttribute('aria-valuenow', solved);
    ride.querySelectorAll('i').forEach((el, i) => el.classList.toggle('past', i <= solved));
  }

  function next() {
    const card = queue.shift();
    if (!card) return transition(finish);
    moveTrain();
    choice($('#card'), card, 'Continuar', next, (correct) => {
      // A card missed in this session stays in box 0 and comes back until it is right.
      if (!correct) { missed.add(card.id); queue.push(card); } else solved++;
      moveTrain();
      state.cards[card.id] = grade(state.cards[card.id], correct && !missed.has(card.id), Date.now());
      markStudied();
    });
  }

  function finish() {
    const text = !total && section ? 'Ya viste las tarjetas de esta sección y ninguna toca hoy.'
      : !total ? 'Ya viste todas las tarjetas de este módulo y ninguna toca hoy. Vuelve mañana o cambia de módulo.'
      : missed.size ? `Acertaste ${total - missed.size} de ${total} a la primera. Las demás volverán en el próximo repaso.`
        : `Acertaste las ${total} a la primera. Cada una volverá más adelante.`;
    main.innerHTML = `<section class="wrap review"><h1>${total ? 'Repaso terminado' : 'Estás al día'}</h1><p>${text}</p><div class="actions"><a class="button" href="${section ? '#/course' : '#/'}">${section ? 'Volver a mi curso' : 'Ir al inicio'}</a></div></section>`;
  }
  next();
}

function termsView() {
  main.innerHTML = `<section class="wrap"><h1>Términos en inglés</h1><p>Los verás en tu curso, en la documentación y en muchas preguntas de práctica.</p>
    ${[current, ...modules.filter((m) => m !== current)].map((m) => `<h2>${m.title}</h2><dl class="terms">${m.terms.map(([en, es, note], i) => `<div style="--i:${i}"><dt lang="en">${en}</dt><dd><b>${es}</b>${note}</dd></div>`).join('')}</dl>`).join('')}</section>`;
}

/* ---------- Router ---------- */

const sections = { flows: ['flows', flowView], challenges: ['challenges', challengeView], compare: ['comparisons', compareView] };

function bindModuleSwitch() {
  on('[data-module]', (b) => {
    setModule(modules.find((m) => m.id === b.dataset.module));
    transition(() => { route(); $(`[data-module=${b.dataset.module}]`).focus({ preventScroll: true }); });
  });
  // Bring the current module into view inside its scrolling row.
  const tab = $('.switch [aria-pressed=true]');
  if (tab) tab.parentNode.scrollLeft = tab.offsetLeft - (tab.parentNode.clientWidth - tab.offsetWidth) / 2;
}

function route() {
  cleanup();
  cleanup = () => {};
  document.querySelector('#sheet').close();
  const [, section = '', id] = location.hash.split('/');
  const [key, view] = sections[section] ?? [];
  const find = (m) => m[key]?.find((x) => x.id === id);
  const owner = id && modules.find(find);
  if (owner && owner !== current) setModule(owner);
  const item = owner && find(owner);
  if (!item) origin = null;
  else if (lastHash.startsWith('#/course')) origin = lastHash;
  lastHash = location.hash;
  if (item) view(item);
  else if (section === 'flows') listView('Flujos', 'Avanza a tu ritmo. Primero verás el camino normal y después una falla.', lineList('flows', current.flows));
  else if (section === 'challenges') listView('Retos', 'Lee el caso y completa el camino, como en las preguntas del examen.', lineList('challenges', current.challenges));
  else if (section === 'compare') listView('Comparar', 'Pares que el examen usa para confundirte.', lineList('compare', current.comparisons));
  else if (section === 'course') courseView(id);
  else if (section === 'review') reviewView(course.find((s) => s.id === id));
  else if (section === 'terms') termsView();
  else homeView();
  const links = [...document.querySelectorAll('nav a')];
  const active = links.find((a) => a.getAttribute('href') === `#/${section}`) ?? links[0];
  links.forEach((a) => {
    if (a === active) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  bindModuleSwitch();
  scrollTo(0, 0);
  settle();
}

addEventListener('hashchange', () => transition(() => { route(); main.focus({ preventScroll: true }); }));
// The tapped title grows into the heading of the next page.
main.addEventListener('click', (e) => {
  const title = e.target.closest('.line a')?.querySelector('b');
  if (!title) return;
  $('h1').style.viewTransitionName = 'none';
  title.style.viewTransitionName = 'title';
});
document.querySelector('#sheet').addEventListener('click', (e) => { if (e.target === e.currentTarget) e.target.close(); });
showStreak();
route();
if ('serviceWorker' in navigator && isSecureContext) navigator.serviceWorker.register('sw.js').catch(console.error);
