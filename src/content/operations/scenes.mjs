import { ROW, trio, roundTrip } from '../../scenes.mjs';

const top = 'M28 58H100L172 24', bottom = 'M28 58H100L172 92', split = [top, 'M100 58L172 92'];
const pair = (a, b) => [[28, 62, ...a], [172, 62, ...b]];
const fork = (from, hub, a, b) => [[28, 58, ...from], [100, 58, ...hub], [172, 24, ...a], [172, 92, ...b]];
const user = ['person', 'Usuario'];

export const scenes = {
  'latency-geolocation': [
    { say: 'Te manda a la región más rápida para ti.', lines: split, stations: fork(user, ['route53', 'Latency'], ['ec2', '40 ms'], ['ec2', '120 ms']), movers: [{ d: top, dur: 3 }] },
    { say: 'Te manda según el país desde donde entras.', lines: split, stations: fork(['person', 'Perú'], ['route53', 'País'], ['ec2', 'Europa'], ['ec2', 'América']), movers: [{ d: bottom, dur: 3 }] },
  ],
  'alias-cname': [
    { say: 'Sirve para el dominio raíz.', lines: [ROW], stations: trio(['person', 'tienda.com'], ['route53', 'Alias'], ['alb', 'ALB']), movers: [{ d: ROW, dur: 4 }], marks: [{ x: 100, y: 32, ok: true, at: 0.5 }] },
    { say: 'Solo para nombres como www.', lines: [ROW], stations: trio(['person', 'www'], ['route53', 'CNAME'], ['internet', 'Otro sitio']), movers: [{ d: ROW, dur: 4 }] },
  ],
  'cluster-spread': [
    { say: 'Muy cerca: hablan rapidísimo.', thick: true, lines: [ROW], stations: trio(['ec2', 'EC2 1'], ['ec2', 'EC2 2'], ['ec2', 'EC2 3']), movers: [0, 0.4, 0.8].map((begin) => ({ d: ROW, dur: 1.2, begin })) },
    { say: 'Separados: si uno cae, los demás siguen.', lines: [], stations: trio(['ec2', 'Rack 1'], ['ec2', 'Rack 2'], ['ec2', 'Rack 3']), movers: [], marks: [{ x: 28, y: 32, ok: false, at: 0.2 }, { x: 100, y: 32, ok: true, at: 0.45 }, { x: 172, y: 32, ok: true, at: 0.45 }] },
  ],
  'beanstalk-cloudformation': [
    { say: 'Subes tu código y aparece la web.', lines: [ROW], stations: trio(['person', 'Código'], ['beanstalk', 'Beanstalk'], ['ec2', 'Web']), movers: [{ d: ROW, dur: 4 }] },
    { say: 'Escribes cada pieza y la crea en orden.', lines: split, stations: fork(['file', 'Plantilla'], ['cfn', 'Stack'], ['vpc', 'Red'], ['rds', 'Base']), movers: [{ d: top, dur: 3 }, { d: bottom, dur: 3, begin: 1.5 }] },
  ],
  'cloudwatch-cloudtrail': [
    { say: 'Mira cómo está y te avisa.', lines: [ROW], stations: trio(['ec2', 'CPU 92 %'], ['cloudwatch', 'Alarma'], ['person', 'Tú']), movers: [{ d: ROW, dur: 4 }] },
    { say: 'Anota quién hizo cada cambio.', lines: [ROW], stations: trio(['person', 'Leo'], ['ec2', 'Borró EC2'], ['policy', 'Registro']), movers: [{ d: ROW, dur: 4 }] },
  ],
  'textract-rekognition': [
    { say: 'Entra una factura y salen sus datos.', lines: [ROW], stations: trio(['file', 'Factura'], ['textract', 'Textract'], ['dynamodb', 'S/ 120']), movers: [{ d: ROW, dur: 4 }] },
    { say: 'Entra una foto y dice qué hay en ella.', lines: [ROW], stations: pair(['s3', 'Foto'], ['eye', '¡Un perro!']), movers: [roundTrip] },
  ],
};
