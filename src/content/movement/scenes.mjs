import { ROW, trio, roundTrip } from '../../scenes.mjs';

const top = 'M28 58H100L172 24', bottom = 'M28 58H100L172 92', split = [top, 'M100 58L172 92'];
const pair = (a, b) => [[28, 62, ...a], [172, 62, ...b]];
const fork = (from, hub, a, b) => [[28, 58, ...from], [100, 58, ...hub], [172, 24, ...a], [172, 92, ...b]];

export const scenes = {
  'kinesis-sqs': [
    { say: 'Los dos lectores reciben el mismo dato.', lines: split, stations: fork(['person', 'Clics'], ['stream', 'Stream'], ['lambda', 'Fraude'], ['s3', 'Archivo']), movers: [{ d: top, dur: 3, tag: 'A' }, { d: bottom, dur: 3, tag: 'A' }] },
    { say: 'Cada trabajo va a un solo lector.', lines: split, stations: fork(['person', 'Pedidos'], ['sqs', 'Cola'], ['worker', 'Worker 1'], ['worker', 'Worker 2']), movers: [{ d: top, dur: 3, tag: 'A' }, { d: bottom, dur: 3, begin: 1.5, tag: 'B' }] },
  ],
  'streams-firehose': [
    { say: 'Tu código lee cada dato al instante.', lines: [ROW], stations: trio(['person', 'Clics'], ['stream', 'Streams'], ['lambda', 'Tu código']), movers: [0, 1, 2].map((begin) => ({ d: ROW, dur: 3, begin })) },
    { say: 'Junta un lote y lo deja en su destino.', lines: [ROW], stations: trio(['person', 'Clics'], ['firehose', 'Firehose'], ['s3', 'S3']), movers: [0, 0.4, 0.8].map((begin) => ({ d: ROW, points: '0;.5;.5;1', times: '0;.25;.7;1', dur: 6, begin })) },
  ],
  'glue-emr': [
    { say: 'Entregas archivos y recibes archivos limpios.', lines: [ROW], stations: trio(['s3', 'Crudos'], ['glue', 'Glue'], ['s3', 'Limpios']), movers: [{ d: ROW, dur: 4 }] },
    { say: 'Un cluster reparte el trabajo entre sus nodos.', lines: split, stations: fork(['s3', 'S3'], ['emr', 'EMR'], ['ec2', 'Nodo 1'], ['ec2', 'Nodo 2']), movers: [{ d: top, dur: 3 }, { d: bottom, dur: 3 }] },
  ],
  'documentdb-neptune': [
    { say: 'Pides un perfil y llega completo.', lines: [ROW], stations: pair(['person', 'App'], ['file', 'Perfil']), movers: [roundTrip] },
    { say: 'Salta de una persona a sus conocidos.', lines: ['M28 58L100 24L172 58L100 92Z'], stations: [[28, 58, 'person', 'Ana'], [100, 24, 'person', 'Luis'], [172, 58, 'person', 'Eva'], [100, 92, 'person', 'Leo']], movers: [{ d: 'M28 58L100 24L172 58L100 92L28 58', dur: 6 }] },
  ],
  'dms-mgn': [
    { say: 'Viajan los datos, incluso a otro motor.', lines: [ROW], stations: trio(['rds', 'Oracle'], ['dms', 'DMS'], ['rds', 'Aurora']), movers: [0, 2].map((begin) => ({ d: ROW, dur: 4, begin })) },
    { say: 'Viaja el servidor entero, sin rediseñarlo.', lines: [ROW], stations: trio(['office', 'Oficina'], ['truck', 'MGN'], ['ec2', 'EC2']), movers: [{ d: ROW, dur: 5 }] },
  ],
  'datasync-gateway': [
    { say: 'Copia todo, comprueba y termina.', thick: true, lines: [ROW], stations: trio(['office', 'Oficina'], ['datasync', 'DataSync'], ['s3', 'S3']), movers: [0, 1, 2].map((begin) => ({ d: ROW, dur: 3, begin })) },
    { say: 'Se usa a diario, de ida y de vuelta.', lines: [ROW], stations: trio(['person', 'Equipo'], ['gateway', 'Gateway'], ['s3', 'S3']), movers: [roundTrip] },
  ],
};
