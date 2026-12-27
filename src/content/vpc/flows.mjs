// Network maps (360 wide) and the animated scenarios that run on them.
// A step moves the packet to `at` carrying `msg`. `check` is the rule evaluated there
// (`title` overrides its default name).
// `blocked` stops it halfway and `fail` replaces its message. `down` marks failed zones.
// `from` changes where it starts, `jump` makes it appear in place, `also` sends copies at the
// same time ([from, to] pairs) and `ghost` fades nodes that do not exist yet.
const nodes = {
  internet: { kind: 'internet', x: 180, y: 24, label: 'Internet' },
  igw: { kind: 'igw', x: 180, y: 72, label: 'IGW' },
  natA: { kind: 'nat', x: 62, y: 146, label: 'NAT A' },
  alb: { kind: 'alb', x: 180, y: 146, label: 'ALB' },
  natB: { kind: 'nat', x: 298, y: 146, label: 'NAT B' },
  ec2A: { kind: 'ec2', x: 98, y: 236, label: 'EC2 A' },
  ec2B: { kind: 'ec2', x: 262, y: 236, label: 'EC2 B' },
  rdsA: { kind: 'rds', x: 98, y: 326, label: 'RDS A' },
  rdsB: { kind: 'rds', x: 262, y: 326, label: 'RDS B' },
  endpoint: { kind: 'endpoint', x: 180, y: 386, label: 'Endpoint' },
  s3: { kind: 's3', x: 180, y: 432, label: 'S3' },
};

// Each edge is listed once, top to bottom; the packet can travel it both ways.
const edges = [
  { from: 'internet', to: 'igw' },
  { from: 'igw', to: 'alb' },
  { from: 'igw', to: 'natA' },
  { from: 'igw', to: 'natB' },
  { from: 'alb', to: 'ec2A' },
  { from: 'alb', to: 'ec2B' },
  { from: 'natA', to: 'ec2A' },
  { from: 'natB', to: 'ec2B' },
  { from: 'natA', to: 'ec2B', hidden: true },
  { from: 'ec2A', to: 'rdsA' },
  { from: 'ec2B', to: 'rdsB' },
  { from: 'rdsA', to: 'rdsB' },
  { from: 'ec2A', to: 'endpoint' },
  { from: 'endpoint', to: 's3' },
  { from: 'igw', to: 's3', hidden: true, via: [[180, 48], [354, 48], [354, 432]] },
];

const bands = [[112, 72, 'public'], [194, 80, 'private'], [284, 80, 'private']];
const vpcS3Map = {
  label: 'Mapa de una VPC con dos zonas de disponibilidad', height: 454,
  boxes: [{ kind: 'vpc', x: 8, y: 72, w: 336, h: 314 }, ...bands.flatMap(([y, h, kind]) => [
    { kind, x: 20, y, w: 152, h, zone: 'zoneA' }, { kind, x: 188, y, w: 152, h, zone: 'zoneB' }])],
  tags: [[22, 104, 'Zona A'], [338, 104, 'Zona B', 'end'], [22, 380, 'VPC'], [28, 178, 'Pública'], [28, 268, 'Privada'], [28, 358, 'Privada']],
  zones: { zoneA: ['natA', 'ec2A', 'rdsA'] },
  nodes, edges,
  info: [['vpc', 'VPC'], ['public', 'Subred pública'], ['private', 'Subred privada'], ['zone', 'Zona']],
};
// Most scenarios do not use the S3 branch; without it the rest is drawn larger.
const { endpoint, s3, ...coreNodes } = nodes;
const vpcMap = { ...vpcS3Map, height: 392, nodes: coreNodes, edges: edges.filter((e) => coreNodes[e.from] && coreNodes[e.to]) };

export const flows = [
  {
    id: 'web-request', map: vpcMap,
    title: 'Un usuario abre tu web',
    summary: 'De Internet a la base de datos, pasando por subredes públicas y privadas.',
    steps: [
      { at: 'internet', text: 'Un usuario abre tu página. Su petición sale desde Internet hacia la IP pública del balanceador.', msg: 'GET /' },
      { at: 'igw', text: 'Entra por el **Internet Gateway (IGW)**, la puerta entre tu VPC e Internet.', msg: 'GET /' },
      { at: 'alb', text: 'Llega al **Application Load Balancer** en la subred pública. Es lo único que expones al mundo.', msg: 'GET /', check: { kind: 'sg', text: 'Puerto 443 desde 0.0.0.0/0', ok: true } },
      { at: 'ec2A', text: 'El ALB elige una instancia sana en la subred privada. Esa EC2 no tiene IP pública.', msg: 'GET /', check: { kind: 'sg', text: 'Puerto 80 desde sg-alb', ok: true } },
      { at: 'rdsA', text: 'La EC2 consulta la base de datos. El **Security Group** de RDS solo acepta tráfico que venga del Security Group de la app.', msg: 'SELECT', check: { kind: 'sg', text: 'Puerto 5432 desde sg-app', ok: true } },
      { at: 'ec2A', text: 'La respuesta vuelve sin una regla extra: los Security Groups son **stateful**, recuerdan la conexión.', msg: 'datos', check: { kind: 'sg', text: 'Respuesta de una conexión conocida', ok: true } },
      { at: 'alb', text: 'La app arma la página y se la entrega al balanceador.', msg: 'HTML' },
      { at: 'internet', via: 'igw', text: 'El usuario ve la web. La app y los datos nunca estuvieron expuestos.', msg: '200 OK' },
    ],
    whatIf: {
      question: '¿Qué pasa si el Security Group de RDS no permite el de la app?',
      options: ['La consulta se queda esperando hasta dar timeout', 'RDS responde «acceso denegado»', 'La petición pasa por el NAT Gateway'],
      why: 'Un Security Group descarta el tráfico **en silencio**. Por eso, en el examen, **timeout** suele apuntar a un problema de red.',
      steps: [
        { at: 'internet', text: 'La petición del usuario sale igual que antes.', msg: 'GET /' },
        { at: 'alb', via: 'igw', text: 'Llega al balanceador sin problema.', msg: 'GET /', check: { kind: 'sg', text: 'Puerto 443 desde 0.0.0.0/0', ok: true } },
        { at: 'ec2A', text: 'La EC2 la recibe e intenta consultar la base de datos.', msg: 'GET /', check: { kind: 'sg', text: 'Puerto 80 desde sg-alb', ok: true } },
        { at: 'rdsA', blocked: true, text: 'El Security Group de RDS la descarta y no avisa. La app espera hasta el **timeout**. Solución: permitir el puerto de la base de datos desde el Security Group de la app.', msg: 'SELECT', check: { kind: 'sg', text: 'Ninguna regla permite sg-app', ok: false }, fail: 'timeout' },
      ],
    },
  },
  {
    id: 'nat-egress', map: vpcMap,
    title: 'Una EC2 privada sale a Internet',
    summary: 'Descargar parches sin permitir que nadie entre desde fuera.',
    steps: [
      { at: 'ec2A', text: 'Tu EC2 privada necesita descargar parches de Internet, pero no tiene IP pública.', msg: '¿parches?' },
      { at: 'natA', text: 'Su tabla de rutas envía **0.0.0.0/0** al **NAT Gateway**, que vive en la subred pública.', msg: '¿parches?', check: { kind: 'route', text: '0.0.0.0/0 → NAT Gateway', ok: true } },
      { at: 'igw', text: 'El NAT cambia la IP privada por la suya, que es pública, y sale por el Internet Gateway.', msg: '¿parches?', check: { kind: 'route', text: '0.0.0.0/0 → Internet Gateway', ok: true } },
      { at: 'internet', text: 'El servidor de parches solo ve la IP del NAT.', msg: '¿parches?' },
      { at: 'natA', via: 'igw', text: 'La respuesta vuelve al NAT, que recuerda quién la pidió.', msg: 'parche.zip' },
      { at: 'ec2A', text: 'La EC2 recibe sus parches. Desde Internet, nadie puede **iniciar** una conexión hacia ella.', msg: 'parche.zip' },
    ],
    whatIf: {
      question: '¿Qué pasa si pones el NAT Gateway en una subred privada?',
      options: ['El NAT no tiene salida a Internet y la descarga falla', 'Funciona igual, pero más seguro', 'Funciona, pero solo con IPv6'],
      why: 'Un NAT Gateway público necesita estar en una subred cuya ruta **0.0.0.0/0** vaya al Internet Gateway.',
      steps: [
        { at: 'ec2A', text: 'La EC2 pide sus parches.', msg: '¿parches?' },
        { at: 'natA', text: 'El tráfico llega al NAT, pero esta vez su subred no tiene ruta al Internet Gateway.', msg: '¿parches?', check: { kind: 'route', text: '0.0.0.0/0 → NAT Gateway', ok: true } },
        { at: 'igw', blocked: true, text: 'No hay camino hacia fuera. Solución: poner el NAT en una **subred pública** y apuntar a él la ruta de la subred privada.', msg: '¿parches?', check: { kind: 'route', text: 'No hay ruta a Internet Gateway', ok: false }, fail: 'sin ruta' },
      ],
    },
  },
  {
    id: 's3-endpoint', map: vpcS3Map,
    title: 'Llegar a S3 sin usar el NAT',
    summary: 'Un atajo privado y sin costo adicional para S3.',
    steps: [
      { at: 'ec2A', text: 'Tu EC2 privada guarda muchos archivos en S3.', msg: 'foto.jpg' },
      { at: 'endpoint', text: 'La tabla de rutas tiene una entrada para S3 que apunta al **Gateway Endpoint**.', msg: 'foto.jpg', check: { kind: 'route', text: 'Prefijos de S3 → Gateway Endpoint', ok: true } },
      { at: 's3', text: 'Los archivos llegan a S3 sin pasar por NAT ni por el Internet Gateway. El Gateway Endpoint **no tiene costo adicional**.', msg: 'foto.jpg', check: { kind: 'cost', text: 'Sin costo adicional', ok: true } },
      { at: 'ec2A', via: 'endpoint', text: 'La respuesta vuelve por el mismo camino. Los Gateway Endpoints sirven para **S3 y DynamoDB**.', msg: '200 OK' },
    ],
    whatIf: {
      question: '¿Qué pasa si no existe el endpoint, pero sí hay un NAT Gateway?',
      options: ['Funciona, pero pagas el procesamiento de datos del NAT', 'S3 rechaza la conexión', 'La EC2 pierde su IP privada'],
      why: 'Llega a S3 igual, pero dando una vuelta más cara. Es una pregunta clásica de **optimización de costos**.',
      steps: [
        { at: 'ec2A', text: 'La EC2 envía los archivos a S3. No hay una ruta específica para ese servicio.', msg: 'foto.jpg' },
        { at: 'natA', text: 'Se usa la ruta general 0.0.0.0/0. El **NAT cobra por cada GB** que procesa.', msg: 'foto.jpg', check: { kind: 'cost', text: 'Pagas por cada GB procesado', ok: false } },
        { at: 'igw', text: 'Sale por el Internet Gateway hacia la dirección pública de S3.', msg: 'foto.jpg', check: { kind: 'route', text: '0.0.0.0/0 → Internet Gateway', ok: true } },
        { at: 's3', text: 'Llega, pero gastaste de más. Solución: crear un **Gateway Endpoint** y asociarlo a la tabla de rutas.', msg: 'foto.jpg', check: { kind: 'cost', text: 'Llegó, pero salió más caro', ok: false } },
      ],
    },
  },
  {
    id: 'stateless-nacl', map: vpcMap,
    title: 'La NACL que olvida todo',
    summary: 'Por qué una respuesta necesita su propia regla.',
    steps: [
      { at: 'internet', text: 'Un usuario entra por HTTP, puerto 80. Su equipo espera la respuesta en un puerto temporal, por ejemplo el 50123.', msg: 'al puerto 80' },
      { at: 'igw', text: 'Antes de entrar en la subred pública, el tráfico pasa por la **Network ACL**.', msg: 'al puerto 80' },
      { at: 'alb', text: 'La regla de **entrada** permite el puerto 80. El ALB responde con una redirección a HTTPS.', msg: 'al puerto 80', check: { kind: 'nacl', text: 'Entrada: permite el puerto 80', ok: true } },
      { at: 'igw', text: 'La NACL es **stateless**: revisa la respuesta como si fuera tráfico nuevo. La regla de **salida** permite los puertos 1024-65535.', msg: 'al 50123', check: { kind: 'nacl', text: 'Salida: permite 1024-65535', ok: true } },
      { at: 'internet', text: 'La respuesta llega. Esos puertos temporales se llaman **ephemeral ports**.', msg: 'al 50123' },
    ],
    whatIf: {
      question: '¿Qué pasa si la NACL solo permite salida por el puerto 80?',
      options: ['La petición entra, pero la respuesta se bloquea', 'La petición no puede entrar', 'Funciona, porque la NACL recuerda la conexión'],
      why: 'La respuesta va al puerto **temporal** del usuario, no al 80. Una NACL necesita reglas en ambos sentidos.',
      steps: [
        { at: 'internet', text: 'El usuario envía su petición al puerto 80.', msg: 'al puerto 80' },
        { at: 'alb', via: 'igw', text: 'La regla de entrada la deja pasar. Todo parece ir bien.', msg: 'al puerto 80', check: { kind: 'nacl', text: 'Entrada: permite el puerto 80', ok: true } },
        { at: 'igw', blocked: true, text: 'La respuesta va al puerto 50123 y no hay una regla de salida para él. Solución: permitir la salida a los **ephemeral ports** 1024-65535.', msg: 'al 50123', check: { kind: 'nacl', text: 'Salida: solo permite el puerto 80', ok: false }, fail: 'bloqueada' },
      ],
    },
  },
  {
    id: 'zone-failure', map: vpcMap,
    title: 'Se cae una zona completa',
    summary: 'Cómo sobrevive una arquitectura repartida en dos zonas.',
    steps: [
      { at: 'internet', down: ['zoneA'], text: 'La zona de disponibilidad A deja de funcionar. Un usuario entra justo en ese momento.', msg: 'GET /' },
      { at: 'alb', via: 'igw', down: ['zoneA'], text: 'El ALB está en ambas zonas. Sus **health checks** detectan que EC2 A no responde.', msg: 'GET /', check: { kind: 'health', text: 'EC2 A no responde', ok: false } },
      { at: 'ec2B', down: ['zoneA'], text: 'Envía el tráfico solo a la EC2 sana, en la zona B.', msg: 'GET /', check: { kind: 'health', text: 'EC2 B responde', ok: true } },
      { at: 'rdsB', down: ['zoneA'], text: 'Con **RDS Multi-AZ**, la copia en espera pasa a ser la principal. El nombre DNS es el mismo, así que no cambias la app.', msg: 'SELECT' },
      { at: 'ec2B', down: ['zoneA'], text: 'Tras una breve interrupción por el failover, la app vuelve a tener datos.', msg: 'datos' },
      { at: 'internet', via: ['alb', 'igw'], down: ['zoneA'], text: 'El usuario ve la web. Eso es **alta disponibilidad**: ningún punto único de falla.', msg: '200 OK' },
    ],
    whatIf: {
      question: '¿Qué pasa si EC2 B usa un NAT zonal que está en la zona caída?',
      options: ['EC2 B sigue viva, pero pierde su salida a Internet', 'EC2 B también se apaga', 'AWS mueve ese NAT a la zona B'],
      why: 'Un NAT Gateway **zonal** vive en una sola zona. Para alta disponibilidad, crea uno por zona y enruta cada subred privada al suyo.',
      steps: [
        { at: 'ec2B', down: ['zoneA'], text: 'EC2 B funciona y quiere llamar a una API externa.', msg: '¿API?' },
        { at: 'natA', blocked: true, down: ['zoneA'], text: 'Su ruta apunta al NAT de la zona A, que está caído. Un ahorro terminó creando un **punto único de falla**.', msg: '¿API?', check: { kind: 'route', text: '0.0.0.0/0 → NAT A, caído', ok: false }, fail: 'sin salida' },
        { at: 'ec2B', jump: true, down: ['zoneA'], text: 'Cambiamos su tabla de rutas para que use el NAT B, en su propia zona.', msg: '¿API?', check: { kind: 'route', text: '0.0.0.0/0 → NAT B', ok: true } },
        { at: 'internet', via: ['natB', 'igw'], down: ['zoneA'], text: 'Ahora sí sale. Regla para el examen: **un NAT zonal por zona de disponibilidad**.', msg: '¿API?' },
      ],
    },
  },
];
