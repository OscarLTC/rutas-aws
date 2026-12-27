import { ROW, trio, roundTrip } from '../../scenes.mjs';

const top = 'M28 58H100L172 24', bottom = 'M28 58H100L172 92', split = [top, 'M100 58L172 92'];
const joined = ['M28 24L100 58H172', 'M28 92L100 58'];
const app = ['ec2', 'App'];
const pair = (a, b) => [[28, 62, ...a], [172, 62, ...b]];

export const scenes = {
  'ebs-efs': [
    { say: 'Un disco conectado a su máquina.', lines: [ROW], stations: pair(['ec2', 'EC2'], ['disk', 'EBS']), movers: [roundTrip] },
    { say: 'Una carpeta que varias máquinas abren a la vez.', lines: ['M28 24L172 58', 'M28 92L172 58'], stations: [[28, 24, 'ec2', 'EC2 1'], [28, 92, 'ec2', 'EC2 2'], [172, 58, 'folder', 'EFS']], movers: [{ d: 'M28 24L172 58' }, { d: 'M28 92L172 58' }] },
  ],
  'rds-dynamodb': [
    { say: 'Une datos de varias tablas en una consulta.', lines: [ROW], stations: trio(app, ['rds', 'Pedidos'], ['rds', 'Clientes']), movers: [roundTrip] },
    { say: 'Va directo al lugar que indica la clave.', lines: split, stations: [[28, 58, ...app], [100, 58, 'hash', 'Clave'], [172, 24, 'partition', 'Parte 1'], [172, 92, 'partition', 'Parte 2']], movers: [{ d: top, dur: 2 }, { d: bottom, dur: 2, begin: 1 }] },
  ],
  'ia-glacier': [
    { say: 'La pides y llega al momento.', lines: [ROW], stations: pair(app, ['ia', 'S3 IA']), movers: [{ ...roundTrip, dur: 3 }] },
    { say: 'La pides y toca esperar.', lines: [ROW], stations: pair(app, ['glacier', 'Glacier']), movers: [{ d: ROW, points: '0;1;1;0', times: '0;.15;.85;1', dur: 9 }] },
  ],
  'spot-savings': [
    { say: 'Muy barata, hasta que AWS la necesita.', lines: [ROW], stations: pair(['worker', 'Lotes'], ['spot', 'Spot']), movers: [{ d: ROW, points: '0;.6;.6;0;0', times: '0;.4;.55;.9;1' }], marks: [{ x: 114, y: 34, ok: false, at: 0.4 }] },
    { say: 'Un descuento constante por comprometerte.', thick: true, lines: [ROW], stations: pair(['ec2', 'Web'], ['savings', 'Plan']), movers: [0, 1, 2].map((begin) => ({ d: ROW, dur: 3, begin })) },
  ],
  'athena-redshift': [
    { say: 'Pregunta directamente a los archivos.', lines: [ROW], stations: trio(['person', 'Analista'], ['athena', 'Athena'], ['s3', 'S3']), movers: [roundTrip] },
    { say: 'Reúne los datos antes para responder rápido.', lines: joined, stations: [[28, 24, 's3', 'S3'], [28, 92, 'rds', 'RDS'], [100, 58, 'warehouse', 'Redshift'], [172, 58, 'person', 'Tableros']], movers: [{ d: 'M28 24L100 58', dur: 3 }, { d: 'M28 92L100 58', dur: 3, begin: 1 }, { d: 'M100 58H172', dur: 1.5 }] },
  ],
};
