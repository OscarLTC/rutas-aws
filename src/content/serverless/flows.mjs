// Serverless and container scenarios. Step fields are described in ../vpc/flows.mjs.
const apiMap = {
  label: 'Mapa de una API serverless con una cola para el trabajo largo', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 84, w: 332, h: 78 }, { kind: 'private', x: 14, y: 178, w: 332, h: 78 }, { kind: 'private', x: 14, y: 296, w: 332, h: 84 }],
  tags: [[26, 155, 'Entrada'], [26, 249, 'Código'], [26, 373, 'Datos']],
  nodes: {
    user: { kind: 'person', x: 100, y: 30, label: 'Usuario' },
    api: { kind: 'apigw', x: 100, y: 116, label: 'API Gateway' },
    login: { kind: 'cognito', x: 280, y: 116, label: 'Cognito' },
    code: { kind: 'lambda', x: 100, y: 210, label: 'Lambda' },
    queue: { kind: 'sqs', x: 280, y: 210, label: 'Cola' },
    table: { kind: 'dynamodb', x: 100, y: 334, label: 'DynamoDB' },
    worker: { kind: 'lambda', x: 280, y: 334, label: 'Lambda 2' },
  },
  edges: [
    { from: 'user', to: 'api' }, { from: 'api', to: 'login' }, { from: 'api', to: 'code' }, { from: 'code', to: 'table' },
    { from: 'code', to: 'queue' }, { from: 'queue', to: 'worker' }, { from: 'worker', to: 'table' },
  ],
  info: [['coldStart', 'Cold start'], ['async', 'Asíncrono']],
};

const vpcMap = {
  label: 'Mapa de una función Lambda conectada a una VPC', height: 392,
  boxes: [{ kind: 'vpc', x: 8, y: 66, w: 344, h: 318 }, { kind: 'public', x: 18, y: 82, w: 324, h: 66 }, { kind: 'private', x: 18, y: 178, w: 324, h: 68 }, { kind: 'private', x: 18, y: 286, w: 324, h: 68 }],
  tags: [[28, 140, 'Pública'], [28, 239, 'Privada'], [28, 347, 'Privada: datos'], [20, 376, 'VPC']],
  nodes: {
    api: { kind: 'apigw', x: 80, y: 30, label: 'API' },
    internet: { kind: 'internet', x: 280, y: 30, label: 'Internet' },
    nat: { kind: 'nat', x: 280, y: 114, label: 'NAT' },
    code: { kind: 'lambda', x: 80, y: 208, label: 'Lambda' },
    proxy: { kind: 'proxy', x: 270, y: 208, label: 'RDS Proxy' },
    database: { kind: 'rds', x: 270, y: 318, label: 'RDS' },
  },
  edges: [
    { from: 'api', to: 'code' }, { from: 'code', to: 'proxy' }, { from: 'proxy', to: 'database' },
    { from: 'code', to: 'nat' }, { from: 'nat', to: 'internet' }, { from: 'code', to: 'internet', hidden: true, via: [[176, 112], [176, 30]] },
  ],
  info: [['eni', 'ENI'], ['endpoint', 'VPC endpoint']],
};

const containerMap = {
  label: 'Mapa de un contenedor desplegado con ECS y Fargate', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 256, w: 332, h: 70 }],
  tags: [[334, 319, 'Fargate', 'end']],
  nodes: {
    team: { kind: 'person', x: 80, y: 30, label: 'Equipo' },
    registry: { kind: 'ecr', x: 80, y: 112, label: 'ECR' },
    service: { kind: 'ecs', x: 80, y: 196, label: 'ECS' },
    visitor: { kind: 'internet', x: 276, y: 30, label: 'Visitas' },
    balancer: { kind: 'alb', x: 276, y: 112, label: 'ALB' },
    first: { kind: 'container', x: 80, y: 288, label: 'Tarea 1' },
    second: { kind: 'container', x: 276, y: 288, label: 'Tarea 2' },
    files: { kind: 's3', x: 180, y: 364, label: 'S3' },
  },
  edges: [
    { from: 'team', to: 'registry' }, { from: 'registry', to: 'service' }, { from: 'service', to: 'first' }, { from: 'service', to: 'second' },
    { from: 'visitor', to: 'balancer' }, { from: 'balancer', to: 'second' }, { from: 'balancer', to: 'first' }, { from: 'first', to: 'files' },
  ],
  info: [['fargate', 'Fargate'], ['image', 'Imagen'], ['role', 'Task role']],
};

const sagaMap = {
  label: 'Mapa de un pedido coordinado por Step Functions', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 176, w: 332, h: 78 }],
  tags: [[26, 247, 'Pasos del pedido']],
  nodes: {
    client: { kind: 'person', x: 180, y: 30, label: 'Cliente' },
    machine: { kind: 'stepfn', x: 180, y: 112, label: 'Step Functions' },
    pay: { kind: 'lambda', x: 68, y: 208, label: 'Cobrar' },
    stock: { kind: 'lambda', x: 182, y: 208, label: 'Reservar' },
    ship: { kind: 'lambda', x: 294, y: 208, label: 'Enviar' },
    refund: { kind: 'lambda', x: 90, y: 330, label: 'Reembolsar' },
    notice: { kind: 'sns', x: 278, y: 330, label: 'Aviso' },
  },
  edges: [
    { from: 'client', to: 'machine' }, { from: 'machine', to: 'pay' }, { from: 'machine', to: 'stock' }, { from: 'machine', to: 'ship' },
    { from: 'stock', to: 'refund' }, { from: 'ship', to: 'notice' }, { from: 'refund', to: 'notice' },
  ],
  info: [['saga', 'Patrón saga'], ['workflow', 'Standard y Express']],
};

const photoMap = {
  label: 'Mapa de una foto procesada por un evento de S3', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 84, w: 332, h: 78 }],
  tags: [[26, 155, 'Buckets de S3']],
  nodes: {
    user: { kind: 'person', x: 84, y: 30, label: 'Usuario' },
    source: { kind: 's3', x: 84, y: 116, label: 'Originales' },
    result: { kind: 's3', x: 272, y: 116, label: 'Miniaturas' },
    code: { kind: 'lambda', x: 180, y: 232, label: 'Lambda' },
    alarm: { kind: 'cloudwatch', x: 84, y: 340, label: 'Alarma' },
    failed: { kind: 'dlq', x: 272, y: 340, label: 'Fallidos' },
  },
  edges: [
    { from: 'user', to: 'source' }, { from: 'source', to: 'code' }, { from: 'code', to: 'result' }, { from: 'code', to: 'alarm' }, { from: 'code', to: 'failed' },
  ],
  info: [['trigger', 'Evento'], ['async', 'Asíncrono']],
};

const check = (kind, title, text, ok = true) => ({ kind, title, text, ok });

export const flows = [
  {
    id: 'serverless-api', map: apiMap,
    title: 'Una API sin servidores',
    summary: 'Pides algo, el código aparece, responde y se va.',
    steps: [
      { at: 'user', msg: 'mis pedidos', text: 'Abres una app y pides ver tus compras. Detrás no hay ningún servidor encendido esperándote.' },
      { at: 'api', msg: 'mis pedidos', text: '**API Gateway** es la puerta: recibe la petición, limita abusos y sabe a quién enviarla.' },
      { at: 'login', msg: 'token', text: 'Primero comprueba tu sesión. El token fue emitido por **Cognito**, que administra a los usuarios de la app.', check: check('cognito', 'Sesión', 'Token válido') },
      { at: 'code', from: 'api', msg: 'mis pedidos', text: '**Lambda** ejecuta tu código. Pagas por las peticiones y por el tiempo que trabaja.' },
      { at: 'table', msg: '¿pedidos?', text: 'Lambda busca los datos en **DynamoDB**, que tampoco tiene servidores que administrar.' },
      { at: 'user', via: ['code', 'api'], msg: '3 pedidos', text: 'Recibes la respuesta. Con mil personas a la vez, Lambda crea más copias por su cuenta.' },
    ],
    whatIf: {
      question: 'Tu código tarda dos minutos en crear un reporte. ¿Qué ve quien lo pidió?',
      options: ['Un error: API Gateway deja de esperar', 'El reporte, dos minutos después', 'Nada: Lambda no permite dos minutos'],
      why: 'Lambda puede seguir trabajando, pero API Gateway espera **29 segundos** como máximo de forma predeterminada.',
      steps: [
        { at: 'code', via: 'api', msg: 'reporte anual', text: 'La petición llega a Lambda, que empieza un reporte de dos minutos.' },
        { at: 'user', from: 'api', blocked: true, msg: 'espera…', fail: 'timeout', text: 'A los 29 segundos, **API Gateway** se cansa de esperar y devuelve un error.', check: check('clock', 'Tiempo de espera', 'Superó los 29 segundos', false) },
        { at: 'queue', from: 'code', msg: 'reporte', text: 'Solución: Lambda deja el trabajo en una **cola** y responde enseguida: «lo estamos preparando».', check: check('sqs', 'Cola SQS', 'Trabajo guardado') },
        { at: 'worker', msg: 'reporte', text: 'Otra función lo procesa con calma. Nadie se queda esperando con la pantalla abierta.' },
        { at: 'table', msg: 'listo', text: 'Guarda el resultado y la app lo muestra cuando está listo. Pista del examen: **asynchronous processing**.' },
      ],
    },
  },
  {
    id: 'lambda-vpc', map: vpcMap,
    title: 'Lambda entra a tu red privada',
    summary: 'Llegar a una base privada sin perder la salida a Internet.',
    steps: [
      { at: 'api', msg: 'nueva venta', text: 'Llega una venta. Hay que guardarla en una base de datos que vive en una subred privada.' },
      { at: 'code', msg: 'nueva venta', text: 'Por defecto, Lambda no ve tu VPC. Al **conectarla a tus subredes privadas**, obtiene una interfaz de red (ENI) allí.', check: check('sg', 'Security Group', 'Lambda ya tiene el suyo') },
      { at: 'proxy', msg: 'nueva venta', text: '**RDS Proxy** comparte unas pocas conexiones entre cientos de copias de Lambda.', check: check('proxy', 'Conexiones', 'Reutilizadas, no una por copia') },
      { at: 'database', msg: 'nueva venta', text: 'La base guarda la venta sin ahogarse en conexiones y sin exponerse a Internet.' },
      { at: 'api', via: ['proxy', 'code'], msg: 'guardada', text: 'La respuesta vuelve por el mismo camino.' },
    ],
    whatIf: {
      question: 'Lambda también debe llamar a un servicio de pagos en Internet. ¿Basta con ponerla en una subred pública?',
      options: ['No: necesita una subred privada con NAT', 'Sí: toda subred pública da Internet', 'Sí, si le asignas una Elastic IP'],
      why: 'La interfaz de Lambda **no recibe IP pública**, ni siquiera en una subred pública. Sale mediante un NAT Gateway.',
      steps: [
        { at: 'code', msg: 'cobrar', text: 'Conectas Lambda a una subred pública, como harías con una EC2.' },
        { at: 'internet', from: 'code', blocked: true, msg: 'cobrar', fail: 'sin salida', text: 'La llamada nunca sale: Lambda no tiene **IP pública** dentro de la VPC.', check: check('route', 'Salida a Internet', 'No tiene IP pública', false) },
        { at: 'nat', from: 'code', msg: 'cobrar', text: 'Solución: déjala en una subred **privada** cuya ruta apunte a un NAT Gateway.', check: check('route', 'Tabla de rutas', '0.0.0.0/0 va al NAT') },
        { at: 'internet', msg: 'cobrar', text: 'Ahora sí llega al servicio de pagos. Para S3 o DynamoDB, un **gateway endpoint** evita pagar el NAT.' },
      ],
    },
  },
  {
    id: 'container-deploy', map: containerMap,
    title: 'Un contenedor zarpa a producción',
    summary: 'De tu computadora a varias zonas, siempre igual.',
    steps: [
      { at: 'team', msg: 'mi app', text: 'Empaquetas tu app con todo lo que necesita. Ese paquete se llama **imagen** y funciona igual en cualquier lugar.' },
      { at: 'registry', msg: 'imagen v1', text: 'La guardas en **ECR**, el depósito privado de imágenes de AWS.' },
      { at: 'service', msg: 'imagen v1', text: '**ECS** es quien organiza. Le dices: «quiero dos copias siempre encendidas».' },
      { at: 'first', also: [['service', 'second']], msg: 'encender', text: 'ECS enciende dos **tareas** en **Fargate**. No hay servidores que elegir ni parchar.', check: check('ecs', 'Servicio de ECS', '2 de 2 tareas activas') },
      { at: 'visitor', jump: true, msg: 'visita', text: 'Alguien abre tu web.' },
      { at: 'second', via: 'balancer', msg: 'visita', text: 'El **ALB** reparte las visitas entre las tareas. Si una se cae, ECS enciende otra.' },
    ],
    whatIf: {
      question: 'La tarea arrancó bien, pero recibe Access Denied al leer un archivo de S3. ¿Qué revisas?',
      options: ['El task role', 'El task execution role', 'El listener del ALB'],
      why: 'El **task role** es para tu código. El **task execution role** es para arrancar: bajar la imagen y enviar registros.',
      steps: [
        { at: 'service', from: 'registry', msg: 'imagen v1', text: 'La imagen baja sin problemas: el **task execution role** tiene permiso para eso.', check: check('role', 'Task execution role', 'Puede leer la imagen') },
        { at: 'first', msg: 'encender', text: 'La tarea arranca y tu código intenta abrir un archivo.' },
        { at: 'files', blocked: true, msg: '¿archivo?', fail: 'sin permiso', text: 'S3 lo rechaza. El código usa otra identidad, el **task role**, y nadie le dio permiso.', check: check('role', 'Task role', 'Falta s3:GetObject', false) },
        { at: 'files', from: 'first', msg: '¿archivo?', text: 'Solución: agregar el permiso al **task role**. Así cada servicio tiene solo lo que necesita.', check: check('role', 'Task role', 'Permite s3:GetObject') },
      ],
    },
  },
  {
    id: 'order-saga', map: sagaMap,
    title: 'Un pedido que sabe deshacerse',
    summary: 'Varios pasos en orden y un plan por si algo falla.',
    steps: [
      { at: 'client', msg: 'comprar', text: 'Compras una bicicleta. Detrás hay tres pasos: cobrar, reservar y enviar.' },
      { at: 'machine', msg: 'comprar', text: '**Step Functions** dirige todo. Recuerda en qué paso vas y qué sigue.' },
      { at: 'pay', msg: 'cobrar', text: 'Primero llama a la función que cobra. Si falla por un momento, puede **reintentar** sola.', check: check('lambda', 'Paso 1', 'Cobro correcto') },
      { at: 'stock', via: 'machine', msg: 'reservar', text: 'Con el pago listo, reserva la bicicleta en el almacén.', check: check('lambda', 'Paso 2', 'Bicicleta reservada') },
      { at: 'ship', via: 'machine', msg: 'enviar', text: 'Después prepara el envío. Ninguna función necesita conocer a las otras.', check: check('lambda', 'Paso 3', 'Envío creado') },
      { at: 'notice', msg: '¡en camino!', text: 'Por último, recibes un aviso. En la consola se ve el recorrido completo, paso por paso.' },
    ],
    whatIf: {
      question: 'Ya cobraste, pero no quedan bicicletas. ¿Cómo lo resuelve un buen flujo?',
      options: ['Ejecuta un paso que devuelve el dinero', 'Repite el cobro hasta que haya stock', 'Borra el pedido y no avisa a nadie'],
      why: 'Entre varios servicios no hay un «deshacer» automático. El patrón **saga** agrega un paso que compensa cada acción.',
      steps: [
        { at: 'pay', via: 'machine', msg: 'cobrar', text: 'El cobro funciona. El dinero ya salió de tu cuenta.', check: check('lambda', 'Paso 1', 'Cobro correcto') },
        { at: 'stock', via: 'machine', msg: 'reservar', text: 'Pero al reservar, el almacén está vacío.', check: check('alert', 'Paso 2', 'No hay bicicletas', false) },
        { at: 'refund', msg: 'devolver', text: 'Step Functions atrapa el error (**Catch**) y va al paso que **compensa**: el reembolso.', check: check('lambda', 'Compensación', 'Dinero devuelto') },
        { at: 'notice', msg: 'lo sentimos', text: 'Te avisa y termina en orden. Pista del examen: **saga pattern** o coordinar varios pasos con reintentos.' },
      ],
    },
  },
  {
    id: 'photo-event', map: photoMap,
    title: 'Una foto que se procesa sola',
    summary: 'S3 avisa, Lambda trabaja y nadie está pendiente.',
    steps: [
      { at: 'user', msg: 'foto', text: 'Subes una foto de perfil de 8 MB. La app necesita también una versión pequeña.' },
      { at: 'source', msg: 'foto', text: 'La foto llega al bucket de originales. Eso genera un **evento de S3**.' },
      { at: 'code', msg: 'hay foto', text: 'El evento despierta a **Lambda**, que crea la miniatura. Nadie tuvo que revisar el bucket cada minuto.' },
      { at: 'result', msg: 'miniatura', text: 'Guarda el resultado en **otro bucket**, listo para mostrarse.', check: check('s3', 'Destino', 'Un bucket distinto') },
      { at: 'failed', from: 'code', msg: 'foto dañada', text: 'Si una foto está dañada, Lambda reintenta dos veces. Después la envía a una **cola de fallidos** para revisarla.' },
    ],
    whatIf: {
      question: '¿Qué pasa si Lambda guarda la miniatura en el mismo bucket que la activa?',
      options: ['Puede activarse a sí misma una y otra vez', 'S3 rechaza la miniatura', 'S3 borra la foto original'],
      why: 'Cada archivo nuevo crea otro evento. Usa **otro bucket** o filtra el evento por carpeta.',
      steps: [
        { at: 'code', from: 'source', msg: 'hay foto', text: 'Llega una foto y Lambda crea la miniatura.' },
        { at: 'source', msg: 'miniatura', text: 'La guarda en el mismo bucket. Para S3, es **otro archivo nuevo**.', check: check('trigger', 'Evento de S3', 'Se dispara otra vez', false) },
        { at: 'code', msg: 'hay foto', text: 'Lambda despierta de nuevo y hace la miniatura de la miniatura.', check: check('cost', 'Costo', 'Pagas cada vuelta', false) },
        { at: 'alarm', msg: '¡muchas!', text: 'AWS puede detectar y frenar algunos bucles, pero no conviene depender de eso.', check: check('alert', 'Alerta', 'Demasiadas invocaciones', false) },
        { at: 'result', from: 'code', msg: 'miniatura', text: 'Solución: guardar en **otro bucket**, o activar el evento solo para la carpeta de originales.', check: check('s3', 'Destino', 'Sin repetir el evento') },
      ],
    },
  },
];
