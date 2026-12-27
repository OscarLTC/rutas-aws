import { ROW, trio } from '../../scenes.mjs';

const top = 'M28 58H100L172 24', bottom = 'M28 58H100L172 92', split = [top, 'M100 58L172 92'];
const app = ['ec2', 'App'];
const fork = (middle, up, down) => [[28, 58, ...app], [100, 58, ...middle], [172, 24, ...up], [172, 92, ...down]];

export const scenes = {
  'sqs-sns': [
    { say: 'Cada mensaje va a un solo worker.', lines: split, stations: fork(['sqs', 'Cola'], ['worker', 'Worker 1'], ['worker', 'Worker 2']), movers: [{ d: top }, { d: bottom, begin: 2 }] },
    { say: 'Todos reciben su copia a la vez.', lines: split, stations: fork(['sns', 'Topic'], ['worker', 'Cobro'], ['worker', 'Envío']), movers: [{ d: top }, { d: bottom }] },
  ],
  'multiaz-replica': [
    { say: 'Una copia exacta que espera, sin atender a nadie.', lines: ['M28 24H172V92'], stations: [[28, 24, ...app], [172, 24, 'rds', 'Principal'], [172, 92, 'rds', 'En espera']], movers: [{ d: 'M28 24H172' }, { d: 'M172 24V92', begin: 2 }] },
    { say: 'Otra copia que también responde consultas.', lines: ['M28 24H172V92H28'], stations: [[28, 24, ...app], [172, 24, 'rds', 'Principal'], [172, 92, 'rds', 'Réplica'], [28, 92, 'office', 'Reportes']], movers: [{ d: 'M28 24H172' }, { d: 'M172 24V92', begin: 2 }, { d: 'M28 92H172', points: '0;1;0', times: '0;.5;1' }] },
  ],
  'standard-fifo': [
    { say: 'Muy rápida, pero alguno puede adelantarse.', lines: [ROW], stations: trio(app, ['sqs', 'Cola'], ['worker', 'Worker']), movers: [{ d: ROW, tag: '1', points: '0;.4;.45;1', times: '0;.2;.6;1', dur: 5 }, { d: ROW, tag: '2', points: '0;0;1;1', times: '0;.15;.75;1', dur: 5 }] },
    { say: 'Salen en el mismo orden en que entraron.', lines: [ROW], stations: trio(app, ['sqs', 'FIFO'], ['worker', 'Worker']), movers: [{ d: ROW, tag: '1', points: '0;1;1', times: '0;.7;1', dur: 5 }, { d: ROW, tag: '2', points: '0;0;1;1', times: '0;.18;.88;1', dur: 5 }] },
  ],
  'alb-nlb': [
    { say: 'Lee la URL y elige el destino.', lines: split, stations: [[28, 58, 'person', 'Usuario'], [100, 58, 'alb', 'ALB'], [172, 24, 'ec2', '/fotos'], [172, 92, 'ec2', '/pagos']], movers: [{ d: top }, { d: bottom, begin: 2 }] },
    { say: 'No mira dentro: pasa conexiones a toda velocidad.', thick: true, lines: [ROW], stations: trio(['person', 'Usuario'], ['nlb', 'NLB'], ['ec2', 'Servidor']), movers: [0, 0.5, 1].map((begin) => ({ d: ROW, dur: 1.5, begin })) },
  ],
  'rto-rpo': [
    { say: 'Desde la falla, ¿cuánto falta para volver?', lines: [ROW], stations: [[28, 62, 'alert', 'Falla'], [172, 62, 'health', 'De vuelta']], movers: [{ d: ROW, tag: 'T' }] },
    { say: 'Desde la falla, ¿hasta dónde retrocedes?', lines: [ROW], stations: [[28, 62, 'backup', 'Copia'], [172, 62, 'alert', 'Falla']], movers: [{ d: 'M172 62H28', tag: 'P' }] },
  ],
};
