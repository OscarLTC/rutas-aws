import { ROW, trio, roundTrip } from '../../scenes.mjs';

const top = 'M28 58H100L172 24', bottom = 'M28 58H100L172 92';
const pair = (a, b) => [[28, 62, ...a], [172, 62, ...b]];
const fork = (from, hub, a, b) => [[28, 58, ...from], [100, 58, ...hub], [172, 24, ...a], [172, 92, ...b]];
const split = [top, 'M100 58L172 92'];
const both = [{ d: top, dur: 3 }, { d: bottom, dur: 3, begin: 1.5 }];

export const scenes = {
  'lambda-fargate': [
    { say: 'Despierta con el evento, trabaja y se va.', lines: [ROW], stations: pair(['trigger', 'Evento'], ['lambda', 'Lambda']), movers: [{ d: ROW, points: '0;1;1', times: '0;.3;1', dur: 5 }], marks: [{ x: 172, y: 32, ok: true, at: 0.35, dur: 5 }] },
    { say: 'Está encendido y atiende sin parar.', lines: [ROW], stations: pair(['person', 'Visitas'], ['fargate', 'Fargate']), movers: [0, 1, 2].map((begin) => ({ d: ROW, dur: 3, begin })) },
  ],
  'ecs-eks': [
    { say: 'AWS decide cómo organizar tus tareas.', lines: split, stations: fork(['person', 'Equipo'], ['ecs', 'ECS'], ['container', 'Tarea 1'], ['container', 'Tarea 2']), movers: both },
    { say: 'Usas las mismas órdenes de Kubernetes.', lines: split, stations: fork(['file', 'Manifiesto'], ['eks', 'EKS'], ['container', 'Pod 1'], ['container', 'Pod 2']), movers: both },
  ],
  'rest-http': [
    { say: 'Revisa el plan de cada cliente antes de pasar.', lines: [ROW], stations: trio(['person', 'Socio'], ['apigw', 'REST'], ['lambda', 'Lambda']), movers: [roundTrip], marks: [{ x: 100, y: 32, ok: true, at: 0.2, dur: 5 }] },
    { say: 'Pasa directo, con menos funciones y menor costo.', lines: [ROW], stations: trio(['person', 'App'], ['apigw', 'HTTP'], ['lambda', 'Lambda']), movers: [{ ...roundTrip, dur: 3 }] },
  ],
  'reserved-provisioned': [
    { say: 'Pone un tope para cuidar la base de datos.', lines: [ROW], stations: trio(['person', 'Muchos'], ['lambda', 'Máx. 10'], ['rds', 'Base']), movers: [{ d: ROW, dur: 4 }, { d: ROW, points: '0;.35;.35;0', times: '0;.25;.5;1', dur: 4, begin: 2 }] },
    { say: 'Las copias ya están listas cuando llegas.', lines: split, stations: fork(['person', 'Usuario'], ['apigw', 'API'], ['lambda', 'Lista'], ['lambda', 'Lista']), movers: both.map((m) => ({ ...m, dur: 2 })) },
  ],
  'edge-functions': [
    { say: 'Un retoque mínimo a cada visita.', lines: [ROW], stations: pair(['person', 'Usuario'], ['cloudfront', 'CloudFront']), movers: [0, 0.5, 1].map((begin) => ({ d: ROW, dur: 1.5, begin })) },
    { say: 'Puede trabajar también camino al origen.', lines: [ROW], stations: trio(['person', 'Usuario'], ['lambda', '@Edge'], ['s3', 'Origen']), movers: [roundTrip] },
  ],
};
