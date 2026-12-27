// Looping illustrations: the home picture of each module and the two sides of each comparison.
import { disc } from './icons.mjs';

const CORAL = '#ff6f59';

const station = ([x, y, icon, label]) => `<g transform="translate(${x} ${y})">${disc(icon, 17)}<text y="32">${label}</text></g>`;
// `begin` is how far into its loop the packet already is.
// `tag` replaces the envelope flap with a letter or number.
const mover = ({ d, points = '0;1', times = '0;1', dur = 4, begin = 0, tag }) =>
  `<g><rect x="-8" y="-6" width="16" height="12" rx="2.500" fill="${CORAL}" stroke="#fff" stroke-width="1.500"/>${tag ? `<text class="num" y="4">${tag}</text>` : '<path d="M-7-5 0 1 7-5" fill="none" stroke="#fff" stroke-width="1.500"/>'}<animateMotion path="${d}" keyPoints="${points}" keyTimes="${times}" calcMode="linear" dur="${dur}s" begin="${-begin}s" repeatCount="indefinite"/></g>`.replace(/\.500/g, '.5');
// A check or a cross that shows up around moment `at` (0 to 1) of the loop.
const mark = ({ x, y, ok, at, dur = 4 }) =>
  `<g transform="translate(${x} ${y})" opacity="0"><circle r="10" fill="${ok ? '#1d8a5f' : '#c23a24'}"/><path d="${ok ? 'M-4 0l3 3 5-6' : 'M-3.500-3.500l7 7M3.500-3.500l-7 7'}" fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round"/><animate attributeName="opacity" values="0;0;1;1;0;0" keyTimes="0;${at};${at + 0.03};${at + 0.15};${at + 0.19};1" dur="${dur}s" repeatCount="indefinite"/></g>`.replace(/\.500/g, '.5');

export const ROW = 'M28 62H172', trio = (a, b, c) => [[28, 62, ...a], [100, 62, ...b], [172, 62, ...c]];
export const roundTrip = { d: ROW, points: '0;1;1;0;0', times: '0;.4;.5;.9;1', dur: 5 };
const isTall = (s) => s.stations.some(([, y]) => y > 80);
export const sceneSvg = (s) => `<svg class="scene" viewBox="0 ${isTall(s) ? 2 : 16} 200 ${isTall(s) ? 127 : 84}" aria-hidden="true">
  ${s.lines.map((d) => `<path class="rail ${s.thick ? 'thick' : ''}" d="${d}"/>`).join('')}${s.movers.map(mover).join('')}${s.stations.map(station).join('')}${(s.marks ?? []).map(mark).join('')}</svg>`;

/* ---------- Home: a city above, its network below ---------- */

const far = [[0, 74, 34], [30, 52, 30], [66, 82, 40], [112, 40, 28], [146, 66, 42], [196, 48, 30], [232, 78, 44], [282, 36, 30], [318, 62, 38], [362, 46, 40]];
const near = [[10, 100, 40], [58, 112, 34], [100, 86, 38], [150, 106, 44], [206, 92, 34], [250, 110, 40], [300, 84, 36], [346, 104, 46]];

// The line below street level, shared by every picture.
function underground(stops) {
  const main = 'M44 204H356', loop = 'M148 204L180 240H280L300 204';
  return `<path d="M0 152H400V262H0z" fill="#00352d"/><path d="M0 153H400" stroke="#5fb79c" stroke-width="3"/>
    <path class="under teal" d="${loop}" pathLength="1"/><path class="under" d="${main}" pathLength="1"/>
    ${[0, 2.5, 5].map((begin) => mover({ d: main, dur: 7.5, begin })).join('')}${mover({ d: loop, dur: 6, begin: 1 })}
    ${stops.map(([icon, label], i) => `<g transform="translate(${44 + i * 104} 204)"><g class="arrive" style="--i:${i}"><circle r="21" fill="#fff"/>${disc(icon, 17)}<text y="-27">${label}</text></g></g>`).join('')}`;
}

function citySvg() {
  const windows = near.flatMap(([x, y, w], b) => {
    const out = [];
    for (let wy = y + 8; wy < 142; wy += 12) for (let wx = x + 7; wx < x + w - 7; wx += 10)
      if ((wx * 7 + wy * 3 + b) % 5 < 3) out.push(`<rect class="window w${(wx + wy) % 4}" x="${wx}" y="${wy}" width="5" height="6" rx="1"/>`);
    return out;
  }).join('');
  return `<svg class="city" viewBox="0 0 400 262" aria-hidden="true">
    <circle cx="334" cy="26" r="15" fill="#e6f5c8"/><circle cx="327" cy="22" r="13" fill="#00463c"/>
    ${far.map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${152 - y}" rx="2" fill="#0a5c50"/>`).join('')}
    ${near.map(([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="${152 - y}" rx="2" fill="#003029"/>`).join('')}${windows}
    <g class="train"><rect x="0" y="137" width="42" height="14" rx="5"/><rect x="45" y="137" width="42" height="14" rx="3"/><rect x="90" y="137" width="42" height="14" rx="5"/><path d="M6 143h30M51 143h30M96 143h30"/></g>
    ${underground([['internet', 'Internet'], ['alb', 'ALB'], ['ec2', 'EC2'], ['rds', 'RDS']])}</svg>`;
}

// A station hall: one passenger has a valid pass, the other is turned away.
function gateSvg() {
  const dur = 14;
  const animate = (name, values, times) => `<animate attributeName="${name}" values="${values}" keyTimes="${times}" dur="${dur}s" repeatCount="indefinite"/>`;
  const passenger = (coat, extra, points, times) => `<g><g class="walk"><path d="M-4-12v11M4-12v11" stroke="#00251f" stroke-width="5" stroke-linecap="round"/><rect x="-10" y="-40" width="20" height="30" rx="9" fill="${coat}"/><circle cy="-49" r="9" fill="#f3c9a5"/>${extra}</g>
    <animateMotion path="M-30 151H430" keyPoints="${points}" keyTimes="${times}" calcMode="linear" dur="${dur}s" repeatCount="indefinite"/></g>`;
  const hair = '<path d="M-9-49a9 9 0 0118 0c-5-4-13-4-18 0" fill="#3b2418"/><rect x="5" y="-32" width="13" height="9" rx="2" fill="#e6f5c8"/>';
  const disguise = '<path d="M-14-53h28M-8-54l2-9H6l2 9" stroke="#10231f" stroke-width="4" fill="#10231f" stroke-linejoin="round"/><path d="M-6-48H6" stroke="#10231f" stroke-width="4"/>';
  return `<svg class="city" viewBox="0 0 400 262" aria-hidden="true">
    ${[14, 92, 246, 324].map((x) => `<path d="M${x} 152V72a31 31 0 0162 0v80z" fill="#0a5c50"/><path d="M${x + 31} 42v110M${x} 92h62" stroke="#00463c" stroke-width="4"/>`).join('')}
    <path d="M168 0v18M232 0v18" stroke="#5fb79c" stroke-width="3"/><rect x="128" y="16" width="144" height="30" rx="6" fill="#e6f5c8"/><text x="200" y="36" style="fill:#00352d">Solo con permiso</text>
    ${passenger('#ff6f59', hair, '0;.44;.44;1;1', '0;.17;.24;.5;1')}
    ${passenger('#5b6f8c', disguise, '0;0;.44;.44;0;0', '0;.5;.67;.76;.95;1')}
    <rect x="196" y="84" width="8" height="68" fill="#5fb79c" opacity=".85">${animate('height', '68;68;4;4;68;68', '0;.22;.25;.36;.39;1')}</rect>
    <rect x="186" y="60" width="28" height="24" rx="7" fill="#fff"/><circle cx="200" cy="72" r="7" fill="#8fa39d"/>
    <circle cx="200" cy="72" r="7" fill="#1d8a5f" opacity="0">${animate('opacity', '0;0;1;1;0;0', '0;.19;.2;.37;.38;1')}</circle>
    <circle cx="200" cy="72" r="7" fill="#d13a24" opacity="0">${animate('opacity', '0;0;1;1;0;0', '0;.68;.69;.8;.81;1')}</circle>
    ${underground([['person', 'Quién'], ['mfa', 'MFA'], ['policy', 'Permiso'], ['s3', 'Recurso']])}</svg>`;
}

// A pizzeria at rush hour: tickets queue on the rail and a third cook joins when needed.
function kitchenSvg() {
  const cook = (x, skin, hair) => `<g transform="translate(${x} 0)"><g class="walk"><rect x="-17" y="92" width="34" height="50" rx="12" fill="#fff"/><path d="M-9 94L0 104 9 94" fill="#ff6f59"/><circle cy="80" r="12" fill="${skin}"/><path d="M-12 78a12 12 0 0124 0z" fill="${hair}"/><path d="M-11 72V60a7 7 0 01-1-12 9 9 0 0112-5 9 9 0 0112 5 7 7 0 01-1 12v12z" fill="#fff"/><path d="M-11 66h22" stroke="#c5d6cf" stroke-width="2"/></g></g>`;
  const ticket = (begin) => `<g><path d="M-9 0H9V25l-4.5-3-4.5 3-4.500-3-4.500 3z" fill="#e6f5c8"/><path d="M-5 7H5M-5 12H5M-5 17H1" stroke="#00463c" stroke-width="2"/><animateMotion path="M-20 14H296" dur="12s" begin="-${begin}s" repeatCount="indefinite"/></g>`.replace(/\.500/g, '.5');
  const pizza = (x) => `<ellipse cx="${x}" cy="116" rx="19" ry="5" fill="#d9914a"/><ellipse cx="${x}" cy="115" rx="15" ry="3.5" fill="#f6d06f"/><path d="M${x - 8} 115h3M${x} 114h3M${x + 6} 116h3" stroke="#d13a24" stroke-width="3" stroke-linecap="round"/>`;
  return `<svg class="city" viewBox="0 0 400 262" aria-hidden="true">
    <path d="M0 40H400M0 66H400M0 92H400M40 14v26M120 14v26M200 14v26M280 14v26M80 40v26M160 40v26M240 40v26M40 66v26M120 66v26M200 66v26M280 66v26" stroke="#0a5c50" stroke-width="2"/>
    ${cook(62, '#f3c9a5', '#3b2418')}${cook(142, '#a86b43', '#1d1512')}
    <g>${cook(222, '#e0a878', '#6b3a1e')}<animateTransform attributeName="transform" type="translate" values="0 110;0 110;0 0;0 0;0 110" keyTimes="0;.3;.36;.88;1" dur="14s" repeatCount="indefinite"/></g>
    <path d="M12 118H286V152H12z" fill="#003029"/><path d="M8 118H290" stroke="#5fb79c" stroke-width="6" stroke-linecap="round"/>${pizza(102)}${pizza(182)}
    <path d="M304 152V96a42 42 0 0184 0v56z" fill="#b5573a"/><path d="M304 100h84M304 124h84M346 54v20M322 100v24M370 100v24" stroke="#8f3f28" stroke-width="2"/><path d="M320 152v-28a26 26 0 0152 0v28z" fill="#1c0f0a"/>
    <path class="flame" d="M330 150c-3-14 8-16 8-30 9 6 8 14 9 18 3-4 4-7 4-11 9 8 12 16 9 23z" fill="#ffb13d"/>
    <path d="M0 12H300" stroke="#c5d6cf" stroke-width="4"/>${[0, 2, 4, 6, 8, 10].map(ticket).join('')}
    ${underground([['person', 'Clientes'], ['alb', 'ALB'], ['sqs', 'Cola'], ['worker', 'Workers']])}</svg>`;
}

// A warehouse: handy shelves, a forklift taking old boxes away and a cold room for the archive.
function warehouseSvg() {
  const colors = ['#d9914a', '#c67f3b', '#e6b070', '#5fb79c'];
  const boxes = (y, list) => list.map(([x, w, h], i) => `<rect x="${x}" y="${y - h}" width="${w}" height="${h}" rx="2" fill="${colors[(i + y) % 4]}"/><path d="M${x + w / 2} ${y - h}v${h / 2.5}" stroke="#00352d" stroke-width="3" opacity=".35"/>`).join('');
  return `<svg class="city" viewBox="0 0 400 262" aria-hidden="true">
    <path d="M0 30L140 4 280 30V34H0z" fill="#0a5c50"/>
    <path d="M70 18v16M205 20v14" stroke="#5fb79c" stroke-width="2"/><path d="M54 34h32l-6 10H60zM189 34h32l-6 10h-20z" fill="#e6f5c8"/><path d="M58 44h24l20 40H38zM193 44h24l20 40h-64z" fill="#e6f5c8" opacity=".1"/>
    ${boxes(88, [[24, 26, 20], [54, 18, 26], [76, 28, 16], [122, 22, 24], [150, 30, 18], [204, 24, 26], [232, 20, 18]])}
    ${boxes(120, [[22, 20, 22], [46, 28, 18], [80, 22, 24], [120, 30, 20], [156, 22, 16], [200, 20, 18], [226, 28, 23]])}
    <path d="M14 90h252M14 122h252" stroke="#5fb79c" stroke-width="5"/><path d="M16 60v92M108 60v92M192 60v92M264 60v92" stroke="#003029" stroke-width="6"/>
    <rect x="292" y="50" width="96" height="102" rx="6" fill="#cfe8f0"/><rect x="302" y="62" width="76" height="90" rx="3" fill="#8fc3d6"/>
    <g transform="translate(340 98)"><path d="M0-22V22M-19-11L19 11M19-11L-19 11M-5-19L0-14 5-19M-5 19L0 14 5 19" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g><rect x="306" y="102" width="5" height="18" rx="2" fill="#17708a"/>
    <g><g class="walk"><path d="M-34 142V96h22l10 24h8v22z" fill="#ff6f59"/><path d="M-28 118v-16h13l6 16z" fill="#00352d"/><path d="M10 84v58h22" fill="none" stroke="#fff" stroke-width="4"/><rect x="13" y="114" width="24" height="24" rx="2" fill="#e6b070"/><path d="M25 114v10" stroke="#00352d" stroke-width="3" opacity=".4"/></g>
      <circle cx="-22" cy="144" r="8" fill="#10231f" stroke="#fff" stroke-width="2"/><circle cx="0" cy="144" r="8" fill="#10231f" stroke="#fff" stroke-width="2"/>
      <animateMotion path="M60 0H252" keyPoints="0;1;1;0;0" keyTimes="0;.4;.52;.92;1" calcMode="linear" dur="12s" repeatCount="indefinite"/></g>
    ${underground([['person', 'Pedido'], ['cloudfront', 'Caché'], ['s3', 'S3'], ['archive', 'Archivo']])}</svg>`;
}

export const pictures = { vpc: citySvg, iam: gateSvg, resilience: kitchenSvg, data: warehouseSvg };
