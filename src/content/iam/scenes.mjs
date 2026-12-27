import { ROW, trio, roundTrip } from '../../scenes.mjs';

const person = ['person', 'Ana'], app = ['ec2', 'App'], bucket = ['s3', 'S3'];

export const scenes = {
  'user-role': [
    { say: 'La misma llave, hasta que alguien la cambie.', lines: [ROW], stations: trio(person, ['kms', 'Llave fija'], bucket), movers: [{ d: ROW }, { d: ROW, begin: 2 }] },
    { say: 'Pide un pase, lo usa y el pase vence.', lines: [ROW], stations: trio(app, ['sts', 'Pase'], bucket), movers: [{ d: ROW, points: '0;.5;0;0;1;1', times: '0;.2;.4;.5;.85;1', dur: 7 }], marks: [{ x: 100, y: 30, ok: true, at: 0.18, dur: 7 }] },
  ],
  'identity-resource': [
    { say: 'El permiso acompaña a la persona.', lines: ['M28 58H100L172 24', 'M100 58L172 92'], stations: [[28, 58, ...person], [100, 58, 'policy', 'Su pase'], [172, 24, ...bucket], [172, 92, 'rds', 'RDS']], movers: [{ d: 'M28 58H100L172 24' }, { d: 'M28 58H100L172 92', begin: 2 }] },
    { say: 'La lista está en la puerta del recurso.', lines: ['M28 24L100 58H172', 'M28 92L100 58'], stations: [[28, 24, ...person], [28, 92, 'office', 'Cuenta B'], [100, 58, 'policy', 'Lista'], [172, 58, ...bucket]], movers: [{ d: 'M28 24L100 58H172' }, { d: 'M28 92L100 58H172', begin: 2 }] },
  ],
  'scp-iam': [
    { say: 'Corta lo que pasa del límite, aunque seas admin.', lines: [ROW], stations: trio(['office', 'Cuenta'], ['org', 'Límite'], bucket), movers: [{ d: ROW, points: '0;.38;.3;0;0', times: '0;.35;.42;.8;1' }], marks: [{ x: 100, y: 30, ok: false, at: 0.34 }] },
    { say: 'Abre una puerta concreta a una identidad.', lines: [ROW], stations: trio(person, ['policy', 'Permiso'], bucket), movers: [{ d: ROW }], marks: [{ x: 100, y: 30, ok: true, at: 0.46 }] },
  ],
  'secrets-parameters': [
    { say: 'Cambia la contraseña en la base de datos por ti.', lines: [ROW], stations: trio(app, ['secrets', 'Secreto'], ['rds', 'RDS']), movers: [{ d: 'M28 62H100', points: '0;1;0', times: '0;.5;1' }, { d: 'M100 62H172', points: '0;1;0', times: '0;.5;1', begin: 2 }], marks: [{ x: 172, y: 30, ok: true, at: 0.06 }] },
    { say: 'Guarda valores; la rotación la organizas tú.', lines: [ROW], stations: [[28, 62, ...app], [172, 62, 'params', 'Parámetros']], movers: [roundTrip] },
  ],
  'guardduty-inspector': [
    { say: 'Ve algo sospechoso y te avisa. No lo bloquea solo.', lines: ['M28 92H172', 'M100 92V24'], stations: [[28, 92, 'hacker', 'Atacante'], [172, 92, 'ec2', 'EC2'], [100, 24, 'eye', 'GuardDuty']], movers: [{ d: 'M28 92H172' }, { d: 'M100 92V24', begin: 2 }], marks: [{ x: 128, y: 24, ok: false, at: 0.44 }] },
    { say: 'Encuentra la falla antes que el atacante.', lines: [ROW], stations: [[28, 62, 'lens', 'Inspector'], [172, 62, 'ec2', 'EC2']], movers: [roundTrip], marks: [{ x: 172, y: 30, ok: false, at: 0.41, dur: 5 }] },
  ],
};
