// Availability and decoupling scenarios. Step fields are described in ../vpc/flows.mjs.
const scalingMap = {
  label: 'Mapa de un Auto Scaling group detrás de un balanceador', height: 392,
  boxes: [
    { kind: 'vpc', x: 8, y: 60, w: 336, h: 322 },
    { kind: 'public', x: 20, y: 140, w: 320, h: 92 },
    { kind: 'private', x: 20, y: 284, w: 320, h: 84 },
  ],
  tags: [[334, 80, 'Región', 'end'], [22, 132, 'Auto Scaling'], [28, 360, 'Control']],
  nodes: {
    users: { kind: 'person', x: 180, y: 24, label: 'Usuarios' },
    alb: { kind: 'alb', x: 180, y: 92, label: 'ALB' },
    ec2A: { kind: 'ec2', x: 70, y: 190, label: 'EC2 1' },
    ec2B: { kind: 'ec2', x: 180, y: 190, label: 'EC2 2' },
    ec2C: { kind: 'ec2', x: 290, y: 190, label: 'EC2 3' },
    cloudwatch: { kind: 'cloudwatch', x: 98, y: 322, label: 'CloudWatch' },
    asg: { kind: 'asg', x: 262, y: 322, label: 'Auto Scaling' },
  },
  edges: [
    { from: 'users', to: 'alb' }, { from: 'alb', to: 'ec2A' }, { from: 'alb', to: 'ec2B' }, { from: 'alb', to: 'ec2C' },
    { from: 'ec2A', to: 'cloudwatch' }, { from: 'ec2B', to: 'cloudwatch' }, { from: 'cloudwatch', to: 'asg' },
    { from: 'ec2B', to: 'asg' }, { from: 'ec2C', to: 'asg' },
  ],
  zones: { one: ['ec2A'] },
  info: [['zone', 'Zona'], ['healthCheck', 'Health check'], ['scaling', 'Escalar']],
};

const queueMap = {
  label: 'Mapa de una tienda que procesa pedidos con una cola', height: 392,
  boxes: [
    { kind: 'public', x: 14, y: 60, w: 332, h: 64 },
    { kind: 'private', x: 14, y: 140, w: 332, h: 72 },
    { kind: 'public', x: 14, y: 228, w: 332, h: 150 },
  ],
  tags: [[24, 116, 'Recibe'], [24, 204, 'Espera'], [24, 370, 'Procesa']],
  nodes: {
    users: { kind: 'person', x: 180, y: 24, label: 'Clientes' },
    shop: { kind: 'ec2', x: 180, y: 92, label: 'Tienda' },
    sqs: { kind: 'sqs', x: 180, y: 176, label: 'SQS' },
    dlq: { kind: 'dlq', x: 300, y: 176, label: 'DLQ' },
    workerA: { kind: 'worker', x: 80, y: 264, label: 'Worker 1' },
    workerB: { kind: 'worker', x: 280, y: 264, label: 'Worker 2' },
    db: { kind: 'rds', x: 180, y: 346, label: 'RDS' },
  },
  edges: [
    { from: 'users', to: 'shop' }, { from: 'shop', to: 'sqs' }, { from: 'sqs', to: 'dlq' }, { from: 'sqs', to: 'workerA' },
    { from: 'sqs', to: 'workerB' }, { from: 'workerA', to: 'db' }, { from: 'workerB', to: 'db' },
  ],
  zones: { workerA: ['workerA'] },
  info: [['visibility', 'Visibility timeout'], ['decoupling', 'Desacoplar']],
};

const fanoutMap = {
  label: 'Mapa de un aviso que se copia a tres colas', height: 392,
  boxes: [{ kind: 'private', x: 14, y: 160, w: 332, h: 76 }, { kind: 'public', x: 14, y: 260, w: 332, h: 82 }],
  tags: [[84, 230, 'Colas SQS'], [24, 334, 'Servicios']],
  nodes: {
    orders: { kind: 'ec2', x: 180, y: 28, label: 'Pedidos' },
    sns: { kind: 'sns', x: 180, y: 104, label: 'SNS' },
    queueA: { kind: 'sqs', x: 66, y: 194, label: 'Cola 1' },
    queueB: { kind: 'sqs', x: 180, y: 194, label: 'Cola 2' },
    queueC: { kind: 'sqs', x: 294, y: 194, label: 'Cola 3' },
    billing: { kind: 'worker', x: 66, y: 298, label: 'Cobro' },
    shipping: { kind: 'worker', x: 180, y: 298, label: 'Envío' },
    mail: { kind: 'worker', x: 294, y: 298, label: 'Correo' },
  },
  edges: [
    { from: 'orders', to: 'sns' }, { from: 'sns', to: 'queueA' }, { from: 'sns', to: 'queueB' }, { from: 'sns', to: 'queueC' },
    { from: 'queueA', to: 'billing' }, { from: 'queueB', to: 'shipping' }, { from: 'queueC', to: 'mail' },
    { from: 'orders', to: 'queueB', hidden: true, via: [[246, 28], [246, 194]] },
    { from: 'queueB', to: 'billing', hidden: true },
  ],
  zones: { mail: ['mail'] },
  info: [['fanout', 'Fan-out'], ['decoupling', 'Desacoplar']],
};

const sessionMap = {
  label: 'Mapa de dos servidores que comparten sesiones', height: 392,
  boxes: [
    { kind: 'vpc', x: 8, y: 60, w: 336, h: 322 },
    { kind: 'public', x: 20, y: 150, w: 320, h: 96 },
    { kind: 'private', x: 20, y: 270, w: 320, h: 98 },
  ],
  tags: [[334, 80, 'Región', 'end'], [28, 240, 'Servidores'], [28, 360, 'Sesiones']],
  nodes: {
    client: { kind: 'person', x: 180, y: 24, label: 'Clienta' },
    alb: { kind: 'alb', x: 180, y: 92, label: 'ALB' },
    ec2A: { kind: 'ec2', x: 80, y: 196, label: 'EC2 1' },
    ec2B: { kind: 'ec2', x: 280, y: 196, label: 'EC2 2' },
    cache: { kind: 'cache', x: 180, y: 318, label: 'ElastiCache' },
  },
  edges: [
    { from: 'client', to: 'alb' }, { from: 'alb', to: 'ec2A' }, { from: 'alb', to: 'ec2B' },
    { from: 'ec2A', to: 'cache' }, { from: 'ec2B', to: 'cache' },
  ],
  zones: { one: ['ec2A'] },
  info: [['stateless', 'Stateless'], ['scaling', 'Escalar']],
};

const recoveryMap = {
  label: 'Mapa de una aplicación en dos regiones', height: 392,
  boxes: [
    { kind: 'public', x: 14, y: 134, w: 158, h: 248, zone: 'virginia' },
    { kind: 'private', x: 188, y: 134, w: 158, h: 248 },
  ],
  tags: [[24, 374, 'Virginia'], [336, 374, 'Ohio', 'end']],
  nodes: {
    users: { kind: 'person', x: 180, y: 24, label: 'Usuarios' },
    route53: { kind: 'route53', x: 180, y: 92, label: 'Route 53' },
    appA: { kind: 'ec2', x: 94, y: 196, label: 'App A' },
    appB: { kind: 'ec2', x: 266, y: 196, label: 'App B' },
    dbA: { kind: 'rds', x: 94, y: 270, label: 'Datos A' },
    dbB: { kind: 'rds', x: 266, y: 270, label: 'Datos B' },
    backup: { kind: 'backup', x: 266, y: 338, label: 'Backup' },
  },
  edges: [
    { from: 'users', to: 'route53' }, { from: 'route53', to: 'appA' }, { from: 'route53', to: 'appB' },
    { from: 'appA', to: 'dbA' }, { from: 'appB', to: 'dbB' }, { from: 'dbA', to: 'dbB' },
    { from: 'dbA', to: 'backup' }, { from: 'dbB', to: 'backup' },
  ],
  zones: { virginia: ['appA', 'dbA'] },
  info: [['rto', 'RTO'], ['rpo', 'RPO'], ['region', 'Región']],
};

export const flows = [
  {
    id: 'scale-out', map: scalingMap,
    title: 'Llega una avalancha de visitas',
    summary: 'El sistema agrega servidores solo cuando hacen falta.',
    steps: [
      { at: 'users', ghost: ['ec2C'], msg: 'x10 visitas', text: 'Empieza una oferta y llegan diez veces más visitas de lo normal.' },
      { at: 'alb', ghost: ['ec2C'], msg: 'x10 visitas', text: 'El ALB las reparte entre dos instancias, cada una en una **zona distinta**.', check: { kind: 'health', text: 'EC2 1 y EC2 2 responden', ok: true } },
      { at: 'ec2B', also: [['alb', 'ec2A']], ghost: ['ec2C'], msg: 'CPU 85 %', text: 'Las dos trabajan casi al límite. Todavía responden, pero cada vez más lento.' },
      { at: 'cloudwatch', also: [['ec2A', 'cloudwatch']], ghost: ['ec2C'], msg: 'CPU 85 %', text: 'Ambas envían sus métricas a **CloudWatch**. El promedio supera el objetivo y salta una alarma.', check: { kind: 'cloudwatch', text: 'CPU en 85 %, objetivo 50 %', ok: false } },
      { at: 'asg', ghost: ['ec2C'], msg: 'falta ayuda', text: 'Con **target tracking**, el Auto Scaling group calcula cuántas instancias necesita para volver al objetivo.', check: { kind: 'asg', text: 'Capacidad deseada: de 2 a 3', ok: true } },
      { at: 'ec2C', msg: 'nueva', text: 'Lanza otra a partir de una **launch template**. No recibe visitas hasta pasar el health check.', check: { kind: 'health', text: 'EC2 3 responde', ok: true } },
      { at: 'alb', msg: 'CPU 55 %', text: 'El ALB ya reparte entre tres. Cuando termina la oferta, el grupo vuelve a dos y **dejas de pagar** la extra.' },
    ],
    whatIf: {
      question: '¿Qué pasa si la app de EC2 1 se cuelga y el grupo solo usa los health checks de EC2?',
      options: ['El grupo la conserva, porque la máquina sigue encendida', 'El grupo la reemplaza de inmediato', 'El ALB le sigue enviando visitas'],
      why: 'El health check de **EC2** mira la máquina. El de **ELB** mira si la aplicación responde.',
      steps: [
        { at: 'users', ghost: ['ec2C'], msg: 'GET /', text: 'La app de EC2 1 se colgó, pero la máquina sigue encendida.' },
        { at: 'alb', down: ['one'], ghost: ['ec2C'], msg: 'GET /', text: 'El ALB nota que no responde y deja de enviarle visitas.', check: { kind: 'health', text: 'EC2 1 no responde', ok: false } },
        { at: 'ec2B', down: ['one'], ghost: ['ec2C'], msg: 'todo aquí', text: 'EC2 2 recibe todo el tráfico sola. Tu capacidad bajó a la mitad.' },
        { at: 'asg', jump: true, down: ['one'], ghost: ['ec2C'], msg: '¿todo bien?', text: 'El Auto Scaling group no hace nada: para él, EC2 1 está encendida y sana.', check: { kind: 'health', text: 'Solo revisa la máquina', ok: false } },
        { at: 'ec2C', down: ['one'], msg: 'reemplazo', text: 'Solución: activar los **ELB health checks** en el grupo. Así elimina la instancia colgada y lanza otra.', check: { kind: 'health', text: 'Ahora revisa la aplicación', ok: true } },
      ],
    },
  },
  {
    id: 'queue-buffer', map: queueMap,
    title: 'Una cola que aguanta todo',
    summary: 'Recibir pedidos rápido y procesarlos con calma.',
    steps: [
      { at: 'users', msg: 'pedido 27', text: 'Es hora punta. Llegan muchos más pedidos de los que puedes procesar en el momento.' },
      { at: 'shop', msg: 'pedido 27', text: 'La tienda acepta el pedido, pero no lo procesa. Solo lo anota.' },
      { at: 'sqs', msg: 'pedido 27', text: 'Lo deja en **SQS** y responde al cliente enseguida. Si hay un pico, crece la cola; la tienda no se cae.', check: { kind: 'sqs', text: 'Guardado en varias zonas', ok: true } },
      { at: 'workerA', msg: 'pedido 27', text: 'Un worker **pide** trabajo a la cola. Mientras lo procesa, el mensaje queda oculto para los demás: es el **visibility timeout**.', check: { kind: 'sqs', text: 'Oculto durante 30 segundos', ok: true } },
      { at: 'db', msg: 'guardado', text: 'El worker termina y guarda el resultado en la base de datos.' },
      { at: 'sqs', via: 'workerA', msg: 'borrar 27', text: 'Por último, el worker **borra** el mensaje de la cola. SQS no lo borra solo por haberlo leído.', check: { kind: 'sqs', text: 'Pedido 27 terminado', ok: true } },
    ],
    whatIf: {
      question: '¿Qué pasa si el worker se apaga a mitad de un pedido?',
      options: ['El mensaje reaparece y otro worker lo toma', 'El mensaje se pierde', 'La cola deja de funcionar'],
      why: 'Como nadie borró el mensaje, vuelve a ser visible. Por eso tu proceso debe ser **idempotente**: repetirlo no debe causar daño.',
      steps: [
        { at: 'sqs', msg: 'pedido 27', text: 'El pedido 27 espera en la cola.' },
        { at: 'workerA', msg: 'pedido 27', text: 'El Worker 1 lo toma y empieza. El mensaje queda oculto, pero no borrado.' },
        { at: 'workerA', jump: true, down: ['workerA'], msg: 'a medias', text: 'El Worker 1 se apaga antes de terminar.', check: { kind: 'alert', text: 'Pedido sin terminar', ok: false } },
        { at: 'sqs', jump: true, down: ['workerA'], msg: 'pedido 27', text: 'Vence el **visibility timeout** y el mensaje vuelve a aparecer.', check: { kind: 'sqs', text: 'Visible otra vez', ok: true } },
        { at: 'workerB', down: ['workerA'], msg: 'pedido 27', text: 'El Worker 2 lo toma y lo completa. El cliente no se entera.' },
        { at: 'dlq', jump: true, msg: 'pedido roto', text: '¿Y si un mensaje falla siempre? Tras varios intentos, SQS lo aparta en una **dead-letter queue** para que lo revises.', check: { kind: 'sqs', text: 'Máximo de intentos alcanzado', ok: false } },
      ],
    },
  },
  {
    id: 'fan-out', map: fanoutMap,
    title: 'Un aviso para tres equipos',
    summary: 'SNS hace las copias y cada servicio va a su ritmo.',
    steps: [
      { at: 'orders', msg: 'pedido 27', text: 'Un pedido nuevo interesa a tres servicios: cobro, envío y correo.' },
      { at: 'sns', msg: 'pedido 27', text: 'La app publica **un solo mensaje** en un topic de SNS. No necesita saber quién escucha.' },
      { at: 'queueB', also: [['sns', 'queueA'], ['sns', 'queueC']], msg: 'copia', text: 'SNS entrega una copia a cada cola suscrita, todas a la vez. Este patrón se llama **fan-out**.', check: { kind: 'sns', text: '3 copias entregadas', ok: true } },
      { at: 'shipping', also: [['queueA', 'billing'], ['queueC', 'mail']], msg: 'copia', text: 'Cada servicio lee de su propia cola, a su propio ritmo.' },
      { at: 'queueC', jump: true, down: ['mail'], msg: 'espera', text: 'Si Correo se cae, cobro y envío siguen trabajando. La copia de Correo lo espera en su cola.', check: { kind: 'sqs', text: 'Nada se pierde', ok: true } },
    ],
    whatIf: {
      question: '¿Qué pasa si los tres servicios leen de una misma cola SQS?',
      options: ['Solo uno de ellos procesa cada mensaje', 'Los tres reciben su propia copia', 'SQS crea dos colas más'],
      why: 'En una cola, cada mensaje es **trabajo para uno**. Para que varios reciban lo mismo, usa **SNS con varias colas**.',
      steps: [
        { at: 'orders', msg: 'pedido 27', text: 'La app envía el pedido directamente a una única cola.' },
        { at: 'queueB', msg: 'pedido 27', text: 'Cobro, envío y correo consultan esa misma cola.' },
        { at: 'billing', msg: 'pedido 27', text: 'Cobro lo toma primero, lo procesa y pide borrarlo.' },
        { at: 'queueB', msg: 'borrar 27', text: 'El mensaje desaparece de la cola.' },
        { at: 'shipping', blocked: true, msg: '¿pedido?', fail: 'cola vacía', text: 'Envío nunca se entera: cobraste, pero no enviaste. Solución: un topic de **SNS** y una cola por servicio.', check: { kind: 'sqs', text: 'No quedan mensajes', ok: false } },
      ],
    },
  },
  {
    id: 'shared-session', map: sessionMap,
    title: 'El carrito que no se pierde',
    summary: 'Servidores que puedes quitar sin que nadie lo note.',
    steps: [
      { at: 'client', msg: 'carrito: 2', text: 'Una clienta agrega dos productos a su carrito.' },
      { at: 'ec2A', via: 'alb', msg: 'carrito: 2', text: 'El ALB envía su petición a EC2 1.' },
      { at: 'cache', msg: 'carrito: 2', text: 'EC2 1 guarda la sesión fuera de sí misma, en **ElastiCache**. El servidor queda **stateless**: no recuerda nada importante.', check: { kind: 'cache', text: 'Sesión guardada aparte', ok: true } },
      { at: 'alb', jump: true, down: ['one'], msg: 'pagar', text: 'Baja el tráfico y Auto Scaling elimina EC2 1. Justo entonces, la clienta decide pagar.', check: { kind: 'health', text: 'EC2 1 ya no está', ok: false } },
      { at: 'ec2B', down: ['one'], msg: 'pagar', text: 'El ALB envía la petición a EC2 2, que nunca había visto a esta clienta.' },
      { at: 'cache', down: ['one'], msg: '¿carrito?', text: 'EC2 2 busca la sesión en ElastiCache y encuentra el carrito completo.', check: { kind: 'cache', text: 'Sesión encontrada', ok: true } },
      { at: 'client', via: ['ec2B', 'alb'], down: ['one'], msg: 'carrito: 2', text: 'Puede pagar sin notar nada. **DynamoDB** también sirve para guardar sesiones.' },
    ],
    whatIf: {
      question: '¿Qué pasa si la sesión vive en la memoria de EC2 1 y esa instancia se elimina?',
      options: ['La clienta pierde su carrito', 'El ALB copia la sesión a EC2 2', 'Las sticky sessions la recuperan'],
      why: 'Las **sticky sessions** solo envían al mismo usuario a la misma instancia. Si esa instancia desaparece, la sesión también.',
      steps: [
        { at: 'client', msg: 'carrito: 2', text: 'La clienta agrega dos productos.' },
        { at: 'ec2A', via: 'alb', msg: 'carrito: 2', text: 'EC2 1 guarda el carrito en su propia memoria. Es simple, pero frágil.' },
        { at: 'alb', jump: true, down: ['one'], msg: 'pagar', text: 'Auto Scaling elimina EC2 1. El carrito se va con ella.', check: { kind: 'cache', text: 'Sesión perdida', ok: false } },
        { at: 'ec2B', down: ['one'], msg: '¿carrito?', text: 'EC2 2 recibe la petición, pero no sabe nada de ese carrito.', check: { kind: 'cache', text: 'Sesión no encontrada', ok: false } },
        { at: 'client', via: 'alb', down: ['one'], msg: 'carrito: 0', text: 'El carrito aparece vacío. Solución: guardar las sesiones en **ElastiCache** o **DynamoDB**.' },
      ],
    },
  },
  {
    id: 'region-failover', map: recoveryMap,
    title: 'Se cae una región entera',
    summary: 'Otra región lista para tomar el relevo.',
    steps: [
      { at: 'users', msg: '¿tienda.com?', text: 'Tu tienda funciona en Virginia. En Ohio tienes una versión pequeña, ya encendida: es un **warm standby**.' },
      { at: 'route53', msg: '¿tienda.com?', text: '**Route 53** responde con la dirección de la región principal mientras esté sana.', check: { kind: 'health', text: 'Virginia responde', ok: true } },
      { at: 'dbA', via: 'appA', msg: 'compra', text: 'La compra se guarda en la base de datos de Virginia.' },
      { at: 'dbB', msg: 'copia', text: 'Los datos se copian a Ohio con unos segundos de retraso. Lo que podrías perder en ese margen es el **RPO**.' },
      { at: 'route53', jump: true, down: ['virginia'], msg: '¿tienda.com?', text: 'Virginia deja de responder. Route 53 lo detecta con sus health checks.', check: { kind: 'health', text: 'Virginia no responde', ok: false } },
      { at: 'appB', down: ['virginia'], msg: '¿tienda.com?', text: 'Con **failover routing**, envía a los usuarios a Ohio. Allí, Auto Scaling agrega servidores.' },
      { at: 'dbB', down: ['virginia'], msg: 'compra', text: 'La réplica pasa a ser la principal y vuelves a vender. El tiempo que estuviste sin servicio se compara con tu **RTO**.', check: { kind: 'rds', text: 'Réplica promovida', ok: true } },
    ],
    whatIf: {
      question: '¿Qué pasa si en Ohio solo guardas backups?',
      options: ['Te recuperas, pero tardas bastante más', 'Route 53 restaura los datos por ti', 'No hay forma de recuperarse'],
      why: '**Backup and restore** es la estrategia más barata, pero la de mayor **RTO** y **RPO**.',
      steps: [
        { at: 'dbA', ghost: ['appB', 'dbB'], msg: 'copia 3:00', text: 'Cada noche guardas una copia de la base de datos.' },
        { at: 'backup', ghost: ['appB', 'dbB'], msg: 'copia 3:00', text: 'La copia llega a Ohio. Allí no hay nada encendido, así que casi no pagas.' },
        { at: 'route53', jump: true, down: ['virginia'], ghost: ['appB', 'dbB'], msg: '¿tienda.com?', text: 'A las 15:00 se cae Virginia.', check: { kind: 'health', text: 'Virginia no responde', ok: false } },
        { at: 'appB', blocked: true, down: ['virginia'], ghost: ['appB', 'dbB'], msg: '¿tienda.com?', fail: 'nada aquí', text: 'No hay servidores en Ohio. Tienes que crearlos y restaurar los datos.', check: { kind: 'alert', text: 'Tienda fuera de servicio', ok: false } },
        { at: 'dbB', from: 'backup', down: ['virginia'], ghost: ['appB'], msg: 'copia 3:00', text: 'Restauras la copia. Faltan todas las compras desde las 3:00: doce horas de datos.' },
        { at: 'appB', down: ['virginia'], msg: 'listo', text: 'Horas después, la tienda vuelve. Si el examen pide **el menor costo** y acepta esperar horas, esta es la respuesta.' },
      ],
    },
  },
];
