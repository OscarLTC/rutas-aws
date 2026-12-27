// DNS, operations, placement and AI scenarios. Step fields are described in ../vpc/flows.mjs.
const dnsMap = {
  label: 'Mapa de Route 53 eligiendo entre dos regiones', height: 392,
  boxes: [{ kind: 'private', x: 10, y: 196, w: 154, h: 84 }, { kind: 'public', x: 196, y: 196, w: 154, h: 84 }],
  tags: [[22, 272, 'EE. UU.'], [338, 272, 'Brasil', 'end']],
  nodes: {
    user: { kind: 'person', x: 180, y: 34, label: 'Lima' },
    dns: { kind: 'route53', x: 180, y: 126, label: 'Route 53' },
    virginia: { kind: 'ec2', x: 86, y: 232, label: 'Virginia' },
    brazil: { kind: 'ec2', x: 274, y: 232, label: 'São Paulo' },
    health: { kind: 'health', x: 180, y: 342, label: 'Health check' },
  },
  edges: [
    { from: 'user', to: 'dns' }, { from: 'dns', to: 'virginia' }, { from: 'dns', to: 'brazil' }, { from: 'health', to: 'virginia' }, { from: 'health', to: 'brazil' },
    { from: 'user', to: 'brazil', hidden: true, via: [[330, 34], [330, 176]] }, { from: 'user', to: 'virginia', hidden: true, via: [[30, 34], [30, 176]] },
  ],
  zones: { brazil: ['brazil'] },
  info: [['policies', 'Políticas'], ['ttl', 'TTL'], ['alias', 'Alias']],
};

const stackMap = {
  label: 'Mapa de una plantilla que crea una arquitectura', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 258, w: 332, h: 90 }],
  tags: [[26, 340, 'Un solo stack']],
  nodes: {
    team: { kind: 'person', x: 84, y: 44, label: 'Equipo' },
    template: { kind: 'file', x: 262, y: 44, label: 'Plantilla' },
    engine: { kind: 'cfn', x: 180, y: 160, label: 'CloudFormation' },
    network: { kind: 'vpc', x: 66, y: 294, label: 'VPC' },
    server: { kind: 'ec2', x: 180, y: 294, label: 'EC2' },
    database: { kind: 'rds', x: 294, y: 294, label: 'RDS' },
  },
  edges: [
    { from: 'team', to: 'template' }, { from: 'template', to: 'engine' }, { from: 'engine', to: 'network' }, { from: 'engine', to: 'server' }, { from: 'engine', to: 'database' },
  ],
  info: [['changeSet', 'Change set'], ['drift', 'Drift'], ['stackSets', 'StackSets']],
};

const sessionMap = {
  label: 'Mapa del acceso a una EC2 privada con Session Manager', height: 392,
  boxes: [{ kind: 'vpc', x: 14, y: 216, w: 200, h: 164 }, { kind: 'private', x: 24, y: 250, w: 180, h: 92 }],
  tags: [[26, 238, 'VPC'], [34, 334, 'Subred privada']],
  nodes: {
    admin: { kind: 'person', x: 80, y: 44, label: 'Ana' },
    iam: { kind: 'iam', x: 270, y: 44, label: 'IAM' },
    manager: { kind: 'session', x: 180, y: 150, label: 'Session Manager' },
    server: { kind: 'ec2', x: 112, y: 290, label: 'EC2' },
    log: { kind: 's3', x: 286, y: 290, label: 'Registro' },
  },
  edges: [
    { from: 'admin', to: 'iam' }, { from: 'iam', to: 'manager' }, { from: 'manager', to: 'server' }, { from: 'manager', to: 'log' },
  ],
  info: [['agent', 'SSM Agent'], ['patch', 'Patch Manager'], ['instanceRole', 'Rol de la instancia']],
};

const rackMap = {
  label: 'Mapa de servidores en un mismo rack y en racks separados', height: 392,
  boxes: [
    { kind: 'private', x: 14, y: 168, w: 154, h: 212, zone: 'together' },
    { kind: 'public', x: 192, y: 168, w: 154, h: 60, zone: 'one' }, { kind: 'public', x: 192, y: 244, w: 154, h: 60, zone: 'two' }, { kind: 'public', x: 192, y: 320, w: 154, h: 60, zone: 'three' },
  ],
  tags: [[26, 372, 'Un rack']],
  nodes: {
    app: { kind: 'person', x: 180, y: 34, label: 'Tu equipo' },
    cluster: { kind: 'placement', x: 90, y: 122, label: 'Cluster' },
    spread: { kind: 'placement', x: 270, y: 122, label: 'Spread' },
    near1: { kind: 'ec2', x: 90, y: 198, label: 'EC2 1' }, near2: { kind: 'ec2', x: 90, y: 266, label: 'EC2 2' }, near3: { kind: 'ec2', x: 90, y: 334, label: 'EC2 3' },
    far1: { kind: 'ec2', x: 270, y: 198, label: 'Rack 1' }, far2: { kind: 'ec2', x: 270, y: 274, label: 'Rack 2' }, far3: { kind: 'ec2', x: 270, y: 350, label: 'Rack 3' },
  },
  edges: [
    { from: 'app', to: 'cluster' }, { from: 'app', to: 'spread' }, { from: 'cluster', to: 'near1' }, { from: 'near1', to: 'near2' }, { from: 'near2', to: 'near3' },
    { from: 'spread', to: 'far1' }, { from: 'far1', to: 'far2' }, { from: 'far2', to: 'far3' },
  ],
  zones: { together: ['near1', 'near2', 'near3'], one: ['far1'], two: ['far2'], three: ['far3'] },
  info: [['partitionGroup', 'Partition'], ['efa', 'EFA'], ['hibernate', 'Hibernación']],
};

const receiptMap = {
  label: 'Mapa de un recibo leído por servicios de IA', height: 392,
  boxes: [{ kind: 'public', x: 196, y: 86, w: 150, h: 176 }],
  tags: [[334, 254, 'Servicios de IA', 'end']],
  nodes: {
    client: { kind: 'person', x: 88, y: 34, label: 'Cliente' },
    bucket: { kind: 's3', x: 88, y: 122, label: 'Recibos' },
    code: { kind: 'lambda', x: 88, y: 214, label: 'Lambda' },
    textract: { kind: 'textract', x: 272, y: 122, label: 'Textract' },
    comprehend: { kind: 'comprehend', x: 272, y: 214, label: 'Comprehend' },
    review: { kind: 'eye', x: 272, y: 340, label: 'Revisión' },
    table: { kind: 'dynamodb', x: 88, y: 340, label: 'DynamoDB' },
  },
  edges: [
    { from: 'client', to: 'bucket' }, { from: 'bucket', to: 'code' }, { from: 'code', to: 'textract' }, { from: 'code', to: 'comprehend' },
    { from: 'code', to: 'review' }, { from: 'code', to: 'table' }, { from: 'review', to: 'table' },
  ],
  info: [['rekognition', 'Rekognition'], ['voices', 'Voz y chat'], ['sagemaker', 'SageMaker AI']],
};

const check = (kind, title, text, ok = true) => ({ kind, title, text, ok });

export const flows = [
  {
    id: 'dns-routing', map: dnsMap,
    title: '¿A qué servidor te mando?',
    summary: 'Route 53 elige la dirección antes de que llegues.',
    steps: [
      { at: 'user', msg: '¿tienda.com?', text: 'Desde Lima escribes el nombre de una tienda. Tu dispositivo necesita saber su **dirección IP**.' },
      { at: 'dns', msg: '¿tienda.com?', text: 'La pregunta llega a **Route 53**, el servicio de nombres de AWS.' },
      { at: 'brazil', msg: '¿tardas poco?', text: 'La tienda usa la política **latency**: Route 53 elige la región que te responde más rápido. Aquí, São Paulo.', check: check('route53', 'Política latency', 'São Paulo es más rápida para ti') },
      { at: 'user', from: 'dns', msg: 'IP de Brasil', text: 'Te devuelve la dirección. Route 53 **solo responde la pregunta**: tus datos no pasan por él.' },
      { at: 'brazil', from: 'user', msg: 'ver tienda', text: 'Con la dirección en la mano, vas directo a São Paulo.' },
      { at: 'dns', jump: true, msg: 'otras reglas', text: 'Hay más políticas: **weighted** reparte por porcentaje, **failover** usa un respaldo y **geolocation** mira tu país.' },
    ],
    whatIf: {
      question: 'São Paulo se cae y Route 53 lo detecta. ¿Por qué algunas personas siguen yendo ahí?',
      options: ['Guardaron la dirección hasta que venza el TTL', 'Route 53 nunca cambia sus respuestas', 'Virginia rechaza a quien no es de EE. UU.'],
      why: 'Los dispositivos guardan la respuesta del DNS durante el **TTL**. Un TTL corto acelera el cambio.',
      steps: [
        { at: 'brazil', from: 'health', down: ['brazil'], msg: '¿estás bien?', text: 'El **health check** pregunta y São Paulo no responde.', check: check('health', 'Health check', 'São Paulo no responde', false) },
        { at: 'brazil', from: 'user', down: ['brazil'], blocked: true, msg: 'ver tienda', fail: 'no responde', text: 'Tu teléfono aún recuerda la dirección anterior, así que insiste con São Paulo.', check: check('clock', 'TTL', 'La copia sigue vigente', false) },
        { at: 'dns', from: 'user', down: ['brazil'], msg: '¿tienda.com?', text: 'Cuando vence el TTL, tu teléfono vuelve a preguntar.', check: check('route53', 'Route 53', 'Ahora responde Virginia') },
        { at: 'virginia', from: 'user', down: ['brazil'], msg: 'ver tienda', text: 'Llegas a Virginia y la tienda abre. Usa un **TTL corto** si necesitas cambios rápidos.' },
      ],
    },
  },
  {
    id: 'stack-rollback', map: stackMap,
    title: 'Una arquitectura escrita en un archivo',
    summary: 'La creas igual cien veces y, si falla, vuelve atrás.',
    steps: [
      { at: 'team', msg: 'una web', text: 'Necesitas la misma arquitectura para pruebas y producción. Crearla a mano dos veces invita a cometer errores.' },
      { at: 'template', msg: 'YAML', text: 'La describes en una **plantilla**: una red, un servidor y una base de datos.' },
      { at: 'engine', msg: 'crear', text: '**CloudFormation** lee la plantilla y decide el orden. Al conjunto que crea lo llama **stack**.' },
      { at: 'network', msg: 'crear', text: 'Empieza por la red, porque los demás la necesitan.', check: check('cfn', 'Stack', 'VPC creada') },
      { at: 'server', via: 'engine', also: [['engine', 'database']], msg: 'crear', text: 'Después crea el servidor y la base. Para tener otra copia, usas la misma plantilla.', check: check('cfn', 'Stack', 'Todo creado') },
    ],
    whatIf: {
      question: 'La red y el servidor se crean, pero la base de datos falla. ¿Qué hace CloudFormation por defecto?',
      options: ['Deshace lo que había creado', 'Deja todo a medias', 'Sigue intentando para siempre'],
      why: 'Al fallar la creación hace **rollback**. Así no te quedas pagando una arquitectura incompleta.',
      steps: [
        { at: 'network', from: 'engine', also: [['engine', 'server']], msg: 'crear', text: 'La red y el servidor se crean sin problemas.', check: check('cfn', 'Stack', '2 de 3 listos') },
        { at: 'database', from: 'engine', blocked: true, msg: 'crear', fail: 'error', text: 'La base falla: la plantilla pide un tipo de instancia que no existe en esa región.', check: check('alert', 'Stack', 'Falló la base de datos', false) },
        { at: 'engine', jump: true, ghost: ['network', 'server', 'database'], msg: 'deshacer', text: 'CloudFormation borra la red y el servidor. Todo queda como al principio.', check: check('lifecycle', 'Rollback', 'Sin restos que pagar') },
        { at: 'engine', from: 'template', msg: 'corregido', text: 'Corriges la plantilla y la lanzas otra vez. Antes de cambiar algo en uso, revisa un **change set**.' },
      ],
    },
  },
  {
    id: 'session-access', map: sessionMap,
    title: 'Entrar a un servidor sin abrir la puerta',
    summary: 'Sin puerto 22, sin claves SSH y con registro de todo.',
    steps: [
      { at: 'admin', msg: 'entrar', text: 'Ana debe revisar un servidor que está en una subred privada, sin IP pública.' },
      { at: 'iam', msg: 'soy Ana', text: 'Entra con su identidad de siempre. **IAM** decide a qué servidores puede acceder.', check: check('policy', 'Permiso de IAM', 'Ana puede iniciar sesión') },
      { at: 'manager', msg: 'abrir sesión', text: '**Session Manager** prepara la conexión. Forma parte de AWS Systems Manager.' },
      { at: 'server', msg: 'comandos', text: 'El servidor ya estaba en contacto con AWS mediante un agente. No hubo que abrir **ningún puerto de entrada**.', check: check('sg', 'Security Group', 'Sin reglas de entrada') },
      { at: 'log', from: 'manager', msg: 'lo que hizo', text: 'Si lo activas, lo que Ana escribe queda guardado en S3 o CloudWatch Logs. Ideal para auditorías.' },
    ],
    whatIf: {
      question: 'Un servidor nuevo no aparece en Session Manager. ¿Qué falta más a menudo?',
      options: ['El rol de la instancia', 'Abrir el puerto 22', 'Una Elastic IP'],
      why: 'Necesita tres cosas: el **agente**, un **rol** con permiso para Systems Manager y una **salida** hacia AWS.',
      steps: [
        { at: 'manager', via: 'iam', from: 'admin', msg: 'abrir sesión', text: 'Ana busca el servidor nuevo en la lista.' },
        { at: 'server', blocked: true, msg: '¿estás ahí?', fail: 'no aparece', text: 'No está. El agente funciona, pero el servidor no tiene permiso para hablar con Systems Manager.', check: check('role', 'Rol de la instancia', 'Falta el rol', false) },
        { at: 'server', from: 'manager', msg: '¿estás ahí?', text: 'Solución: darle un rol con la política **AmazonSSMManagedInstanceCore**.', check: check('role', 'Rol de la instancia', 'Puede usar Systems Manager') },
        { at: 'log', from: 'manager', msg: 'lo que hizo', text: 'Ya funciona. Si la subred no tiene NAT, agrega **VPC endpoints** para que el agente llegue a AWS.' },
      ],
    },
  },
  {
    id: 'placement-groups', map: rackMap,
    title: '¿Juntos o separados?',
    summary: 'Dónde poner tus servidores: velocidad o seguridad.',
    steps: [
      { at: 'app', msg: 'dos casos', text: 'Tienes dos sistemas: una simulación que intercambia datos sin parar y tres servidores críticos.' },
      { at: 'cluster', msg: 'simulación', text: 'Para la simulación usas un placement group **cluster**: servidores muy cerca, en la misma zona.' },
      { at: 'near3', via: ['near1', 'near2'], msg: 'datos', text: 'Los datos viajan rapidísimo entre ellos. Es la opción para **HPC** y baja latencia.', check: check('placement', 'Cluster', 'Máxima velocidad de red') },
      { at: 'spread', from: 'app', msg: 'críticos', text: 'Para los críticos usas **spread**: cada uno va en un rack distinto.' },
      { at: 'far3', via: ['far1', 'far2'], msg: 'separados', text: 'Cada rack tiene su propia energía y red. El límite es de **siete instancias por zona**.', check: check('placement', 'Spread', 'Hardware separado') },
    ],
    whatIf: {
      question: 'Falla la energía de un rack. ¿Qué grupo pierde más?',
      options: ['Cluster: puede perder todo', 'Spread: pierde los tres', 'Ambos pierden lo mismo'],
      why: 'Cluster gana velocidad, pero **comparte el riesgo**. Spread limita el daño a una instancia.',
      steps: [
        { at: 'near1', jump: true, down: ['together'], msg: 'sin energía', text: 'Se apaga el rack del cluster. Los tres servidores caen juntos.', check: check('alert', 'Cluster', '0 de 3 activos', false) },
        { at: 'far1', jump: true, down: ['together', 'one'], msg: 'sin energía', text: 'En el otro sistema también falla un rack, pero solo se lleva a un servidor.', check: check('health', 'Spread', '2 de 3 activos') },
        { at: 'far2', jump: true, down: ['together', 'one'], msg: 'seguimos', text: 'Los demás continúan. Para sistemas enormes como Kafka o HDFS existe **partition**, que separa por grupos de racks.' },
      ],
    },
  },
  {
    id: 'receipt-reader', map: receiptMap,
    title: 'Un recibo que se lee solo',
    summary: 'Elegir el servicio de IA correcto para cada tarea.',
    steps: [
      { at: 'client', msg: 'recibo.jpg', text: 'Un cliente envía la foto de un recibo con un comentario: «me cobraron de más».' },
      { at: 'bucket', msg: 'recibo.jpg', text: 'La foto llega a S3 y ese evento activa el proceso.' },
      { at: 'code', msg: 'recibo.jpg', text: 'Lambda coordina. No necesitas entrenar ningún modelo: usarás servicios ya listos.' },
      { at: 'textract', msg: 'recibo.jpg', text: '**Textract** lee el documento y extrae fecha, montos y tablas.', check: check('textract', 'Textract', 'Total: S/ 120') },
      { at: 'comprehend', from: 'code', msg: 'comentario', text: '**Comprehend** entiende el texto y detecta que el cliente está molesto.', check: check('comprehend', 'Comprehend', 'Sentimiento: negativo') },
      { at: 'table', from: 'code', msg: 'caso urgente', text: 'El caso queda guardado como urgente, con los datos ya completos.' },
    ],
    whatIf: {
      question: 'Textract lee el monto con solo 55 % de confianza. ¿Qué haces?',
      options: ['Pedir que una persona lo revise', 'Guardarlo como si fuera correcto', 'Usar Rekognition para sumar el monto'],
      why: 'Cada resultado trae un nivel de **confianza**. Si es bajo, lo revisa una persona.',
      steps: [
        { at: 'textract', from: 'code', msg: 'recibo.jpg', text: 'La foto salió borrosa. Textract duda entre 120 y 720.', check: check('textract', 'Confianza', 'Solo 55 %', false) },
        { at: 'review', from: 'code', msg: '¿120 o 720?', text: 'Lambda compara con tu mínimo, por ejemplo 90 %, y lo envía a **revisión humana**.' },
        { at: 'table', msg: '120', text: 'Una persona confirma el monto y se guarda el dato correcto.', check: check('eye', 'Revisión humana', 'Monto confirmado') },
      ],
    },
  },
];
