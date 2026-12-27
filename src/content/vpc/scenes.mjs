import { ROW, trio, roundTrip } from '../../scenes.mjs';

const user = ['internet', 'Usuario'], server = ['ec2', 'EC2'], net = ['internet', 'Internet'];
const spokes = ['M34 24L100 58L166 92', 'M166 24L100 58L34 92'];

// Keyed by comparison id: [side a, side b].
export const scenes = {
  'sg-nacl': [
    { say: 'Revisa al entrar. A la vuelta ya te conoce.', lines: [ROW], stations: trio(user, ['sg', 'Guardia'], server), movers: [roundTrip], marks: [{ x: 100, y: 30, ok: true, at: 0.17, dur: 5 }] },
    { say: 'Revisa al entrar y otra vez al salir.', lines: [ROW], stations: trio(user, ['nacl', 'Lista'], server), movers: [roundTrip], marks: [{ x: 100, y: 30, ok: true, at: 0.17, dur: 5 }, { x: 100, y: 30, ok: true, at: 0.67, dur: 5 }] },
  ],
  'igw-nat': [
    { say: 'La conexión puede empezar en cualquier lado.', lines: [ROW], stations: trio(net, ['igw', 'IGW'], server), movers: [{ d: 'M28 56H172' }, { d: 'M172 68H28', begin: 2 }] },
    { say: 'De dentro sale y vuelve. De fuera nadie empieza.', lines: [ROW], stations: trio(net, ['nat', 'NAT'], server), movers: [{ d: 'M172 62H28', points: '0;1;0;0', times: '0;.25;.5;1', dur: 8 }, { d: 'M28 62H78', points: '0;0;1;.6;0;0', times: '0;.58;.7;.74;.85;1', dur: 8 }], marks: [{ x: 100, y: 30, ok: false, at: 0.7, dur: 8 }] },
  ],
  endpoints: [
    { say: 'Una ruta directa a S3 o DynamoDB.', lines: [ROW], stations: trio(server, ['route', 'Ruta'], ['s3', 'S3']), movers: [{ d: ROW }, { d: ROW, begin: 2 }] },
    { say: 'Una IP privada que también usa tu oficina.', lines: ['M28 24L100 62H172', 'M28 90L100 62'], stations: [[28, 24, ...server], [28, 90, 'office', 'Oficina'], [100, 62, 'endpoint', 'IP privada'], [172, 62, 'vpc', 'Servicio']], movers: [{ d: 'M28 24L100 62H172' }, { d: 'M28 90L100 62H172', begin: 2 }] },
  ],
  'peering-tgw': [
    { say: 'A llega a B, pero no puede cruzarla hacia C.', lines: [ROW], stations: trio(['vpc', 'VPC A'], ['vpc', 'VPC B'], ['vpc', 'VPC C']), movers: [{ d: ROW, points: '0;.62;.5;0;0', times: '0;.4;.5;.85;1' }], marks: [{ x: 136, y: 40, ok: false, at: 0.38 }] },
    { say: 'Todas pasan por un centro común.', lines: spokes, stations: [[34, 24, 'vpc', 'VPC A'], [166, 24, 'vpc', 'VPC B'], [34, 92, 'vpc', 'VPC C'], [166, 92, 'office', 'Oficina'], [100, 58, 'route', 'Transit GW']], movers: [{ d: spokes[0] }, { d: spokes[1], begin: 2 }] },
  ],
  'vpn-dx': [
    { say: 'Viaja cifrada por Internet; el ritmo varía.', lines: ['M28 62C52 20 76 104 100 62S148 20 172 62'], stations: [[28, 62, 'office', 'Oficina'], [172, 62, 'vpc', 'VPC']], movers: [{ d: 'M28 62C52 20 76 104 100 62S148 20 172 62', points: '0;.3;.4;.8;1', times: '0;.15;.5;.7;1', dur: 5 }] },
    { say: 'Un carril propio, siempre al mismo ritmo.', thick: true, lines: [ROW], stations: [[28, 62, 'office', 'Oficina'], [172, 62, 'vpc', 'VPC']], movers: [0, 1, 2].map((begin) => ({ d: ROW, dur: 3, begin })) },
  ],
};
