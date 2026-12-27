// Geometry of a map: { nodes, edges }.

// Transit-map routing: go diagonally first, then straight.
export function edgePoints({ nodes }, edge) {
  const a = nodes[edge.from], b = nodes[edge.to];
  if (edge.via) return [[a.x, a.y], ...edge.via, [b.x, b.y]];
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.min(Math.abs(dx), Math.abs(dy));
  return [[a.x, a.y], [a.x + Math.sign(dx) * d, a.y + Math.sign(dy) * d], [b.x, b.y]];
}

export function findEdge({ edges }, from, to) {
  return edges.find((e) => (e.from === from && e.to === to) || (e.from === to && e.to === from));
}

// Points from one node to another through optional intermediate nodes; null if not connected.
export function travelPoints(map, from, to, via = []) {
  const stops = [from, ...[].concat(via), to];
  const points = [];
  for (let i = 1; i < stops.length; i++) {
    const edge = findEdge(map, stops[i - 1], stops[i]);
    if (!edge) return null;
    const leg = edgePoints(map, edge);
    points.push(...(edge.from === stops[i - 1] ? leg : leg.reverse()));
  }
  return points;
}

// Every trip of a step as point lists: the main one first, then the simultaneous copies in `also`.
// Null for the main trip means the packet appears in place.
export function trips(map, steps, i) {
  const step = steps[i], from = step.from ?? steps[i - 1]?.at;
  const main = from && !step.jump ? { from, to: step.at, via: [].concat(step.via ?? []) } : null;
  return [main, ...(step.also ?? []).map(([a, b]) => ({ from: a, to: b, via: [] }))]
    .map((t) => t && { ...t, points: travelPoints(map, t.from, t.to, t.via) });
}

export const toPath = (points) => 'M' + points.map((p) => p.join(' ')).join('L');
