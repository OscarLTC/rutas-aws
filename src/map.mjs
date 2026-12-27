// Draws a map ({ nodes, edges, boxes, tags, height }) and the packet that travels on it.
import { disc, glyph } from './icons.mjs';
import { edgePoints, findEdge, trips, toPath } from './route.mjs';

const WIDTH = 360, HEIGHT = 34;
const pillWidth = (n) => 52 + n.label.length * 7.5;
const ENVELOPE = '<g class="envelope"><rect x="-12" y="-8.5" width="24" height="17" rx="3"/><path d="M-11-7 0 2 11-7"/></g>';
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

export function mapSvg(map) {
  const lines = map.edges.map((e, i) => (e.hidden ? '' : `<path class="edge" data-edge="${i}" d="${toPath(edgePoints(map, e))}"/>`)).join('');
  const boxes = map.boxes.map((b) => `<rect class="${b.kind === 'vpc' ? 'vpc' : `subnet ${b.kind}`}" data-zone="${b.zone ?? ''}" x="${b.x}" y="${b.y}" width="${b.w}" height="${b.h}" rx="${b.kind === 'vpc' ? 16 : 10}"/>`).join('');
  const tags = map.tags.map(([x, y, text, end]) => `<text class="tag ${end ?? ''}" x="${x}" y="${y}">${text}</text>`).join('');
  const stations = Object.entries(map.nodes).map(([id, n]) => {
    const w = pillWidth(n);
    return `<g class="node" data-node="${id}" data-info="${n.kind}" role="button" tabindex="0" aria-label="¿Qué es ${n.label}?" transform="translate(${n.x} ${n.y})">
      <rect class="halo" x="${-w / 2}" y="${-HEIGHT / 2}" width="${w}" height="${HEIGHT}" rx="17"/>
      <rect class="pill" x="${-w / 2}" y="${-HEIGHT / 2}" width="${w}" height="${HEIGHT}" rx="17"/>
      <g transform="translate(${-w / 2 + 17} 0)">${disc(n.kind)}</g><text x="12" y="5">${n.label}</text></g>`;
  }).join('');
  return `<svg class="map" style="--ratio:${WIDTH / map.height}" viewBox="0 0 ${WIDTH} ${map.height}" role="group" aria-label="${map.label}">
    ${boxes}${tags}
    ${lines}<path class="trail"/><path class="stream"/><g class="copy-lines"></g>${stations}
    <g class="guard" hidden><g class="pop"></g></g>
    <g class="copies"></g>
    <g class="packet" hidden><g class="bubble"><rect y="-11" height="22" rx="11"/><text y="4.500"></text></g>
      ${ENVELOPE}
      <g class="stop"><circle class="ripple" r="13"/><circle r="13"/><path d="M-4.500-4.500l9 9M4.500-4.500l-9 9"/></g></g></svg>`.replace(/\.500/g, '.5');
}

export function createMap(root, map) {
  const $ = (s) => root.querySelector(s);
  const packet = $('.packet'), bubble = $('.bubble'), trail = $('.trail'), stream = $('.stream'), guard = $('.guard');
  let frame = 0, bubbleWidth = 0;

  // Fade whatever the current scenario does not use.
  function focus(steps) {
    const used = new Set(), usedEdges = new Set();
    steps.forEach((s, i) => {
      used.add(s.at);
      for (const trip of trips(map, steps, i).filter(Boolean)) {
        const stops = [trip.from, ...trip.via, trip.to];
        stops.forEach((id, j) => {
          used.add(id);
          if (j) usedEdges.add(String(map.edges.indexOf(findEdge(map, stops[j - 1], id))));
        });
      }
    });
    root.querySelectorAll('.node').forEach((el) => el.classList.toggle('dim', !used.has(el.dataset.node)));
    root.querySelectorAll('.edge').forEach((el) => el.classList.toggle('dim', !usedEdges.has(el.dataset.edge)));
  }

  function say(text) {
    const label = bubble.querySelector('text'), box = bubble.querySelector('rect');
    label.textContent = text;
    bubbleWidth = text.length * 7 + 18;
    box.setAttribute('width', bubbleWidth);
    box.setAttribute('x', -bubbleWidth / 2);
  }

  function place({ x, y }) {
    packet.setAttribute('transform', `translate(${x} ${y})`);
    // Above the packet, but always inside the map. Near the top edge: beside it or, without room, below the station.
    const half = bubbleWidth / 2;
    const nearTop = y < 40, beside = nearTop && x + 20 + bubbleWidth <= WIDTH;
    const dx = beside ? 18 + half : Math.max(half + 2 - x, Math.min(0, WIDTH - half - 2 - x));
    bubble.setAttribute('transform', `translate(${dx} ${beside ? 0 : nearTop ? 44 : -23})`);
  }

  function showGuard(step, at) {
    if (!step.check) return;
    const { kind, ok } = step.check;
    guard.setAttribute('transform', `translate(${at.x} ${at.y})`);
    guard.firstElementChild.innerHTML = `<circle r="12"/>${glyph(kind, 15)}`;
    guard.classList.toggle('bad', !ok);
    guard.removeAttribute('hidden');
  }

  function show(steps, index, animate, onArrive = () => {}) {
    cancelAnimationFrame(frame);
    const step = steps[index], node = map.nodes[step.at];
    const zonesDown = step.down ?? [], nodesDown = zonesDown.flatMap((z) => map.zones[z]);
    const [mainTrip, ...copyTrips] = trips(map, steps, index);
    const activate = (...ids) => root.querySelectorAll('.node').forEach((el) => el.classList.toggle('active', ids.includes(el.dataset.node)));
    root.querySelectorAll('.node').forEach((el) => el.classList.toggle('down', nodesDown.includes(el.dataset.node)));
    root.querySelectorAll('.node').forEach((el) => el.classList.toggle('ghost', !!step.ghost?.includes(el.dataset.node)));
    root.querySelectorAll('.subnet').forEach((el) => el.classList.toggle('down', zonesDown.includes(el.dataset.zone)));

    packet.removeAttribute('hidden');
    packet.classList.remove('blocked');
    guard.setAttribute('hidden', '');
    stream.setAttribute('d', '');
    say(step.msg);

    const side = pillWidth(node) / 2 - 6;
    // Packets rest on the corner of the station so its name stays readable.
    const corner = (n) => ({ x: n.x + pillWidth(n) / 2 - 6, y: n.y - HEIGHT / 2 + 3 });
    const points = mainTrip?.points;

    $('.copy-lines').innerHTML = copyTrips.map((t) => `<path class="trail" d="${toPath(t.points)}"/><path class="stream"/>`).join('');
    $('.copies').innerHTML = copyTrips.map(() => `<g>${ENVELOPE}</g>`).join('');
    const copies = copyTrips.map((trip, i) => {
      const line = $('.copy-lines').children[i * 2], flow = $('.copy-lines').children[i * 2 + 1], el = $('.copies').children[i];
      const total = line.getTotalLength();
      const put = (p) => el.setAttribute('transform', `translate(${p.x} ${p.y})`);
      return {
        move(part) {
          line.style.strokeDasharray = `${total * part} ${total + 1}`;
          put(line.getPointAtLength(total * part));
        },
        finish() {
          line.style.strokeDasharray = '';
          flow.setAttribute('d', toPath(trip.points));
          put(corner(map.nodes[trip.to]));
        },
      };
    });

    trail.setAttribute('d', points ? toPath(points) : '');
    trail.classList.toggle('blocked', !!step.blocked);
    const length = points ? trail.getTotalLength() : 0;
    const stop = step.blocked ? length * 0.55 : length;

    const finish = () => {
      trail.style.strokeDasharray = `${stop} ${length + 1}`;
      if (step.blocked) {
        say(step.fail);
        place(trail.getPointAtLength(stop));
        packet.classList.add('blocked');
        activate(null);
      } else {
        place(corner(node));
        activate(step.at, ...copyTrips.map((t) => t.to));
        if (points) stream.setAttribute('d', toPath(points));
      }
      copies.forEach((c) => c.finish());
      showGuard(step, { x: node.x - side, y: node.y - HEIGHT / 2 + 1 });
      onArrive();
    };
    if (!points || !animate || reducedMotion.matches) return finish();

    activate(mainTrip.from, ...copyTrips.map((t) => t.from));
    const start = performance.now(), duration = Math.min(450 + stop * 3.4, 2200);
    const tick = (now) => {
      const t = Math.max(0, Math.min((now - start) / duration, 1));
      const part = t < 0.5 ? 2 * t * t : 1 - (2 - 2 * t) ** 2 / 2, travelled = stop * part;
      copies.forEach((c) => c.move(part));
      trail.style.strokeDasharray = `${travelled} ${length + 1}`;
      place(trail.getPointAtLength(travelled));
      if (t < 1) frame = requestAnimationFrame(tick);
      else finish();
    };
    frame = requestAnimationFrame(tick);
  }

  return { show, focus, stop: () => cancelAnimationFrame(frame) };
}
