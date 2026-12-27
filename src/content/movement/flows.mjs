// Streaming, analytics and migration scenarios. Step fields are described in ../vpc/flows.mjs.
const streamMap = {
  label: 'Mapa de un flujo de clics con dos consumidores', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 84, w: 332, h: 74 }, { kind: 'private', x: 14, y: 188, w: 332, h: 78 }],
  tags: [[26, 151, 'Stream'], [26, 259, 'Lectores']],
  nodes: {
    app: { kind: 'person', x: 180, y: 30, label: 'Clientes' },
    stream: { kind: 'stream', x: 180, y: 118, label: 'Data Streams' },
    code: { kind: 'lambda', x: 84, y: 222, label: 'Lambda' },
    firehose: { kind: 'firehose', x: 272, y: 222, label: 'Firehose' },
    notice: { kind: 'sns', x: 84, y: 334, label: 'Avisos' },
    lake: { kind: 's3', x: 272, y: 334, label: 'S3' },
  },
  edges: [
    { from: 'app', to: 'stream' }, { from: 'stream', to: 'code' }, { from: 'stream', to: 'firehose' }, { from: 'code', to: 'notice' }, { from: 'firehose', to: 'lake' },
  ],
  zones: { alerts: ['code'] },
  info: [['shard', 'Shard'], ['retention', 'Retención'], ['flink', 'Apache Flink']],
};

const lakeMap = {
  label: 'Mapa de datos crudos convertidos en un tablero', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 20, w: 332, h: 76 }, { kind: 'private', x: 14, y: 216, w: 332, h: 72 }],
  tags: [[26, 88, 'Preparar'], [26, 281, 'Consultar']],
  nodes: {
    raw: { kind: 's3', x: 84, y: 50, label: 'Crudos' },
    glue: { kind: 'glue', x: 278, y: 50, label: 'Glue' },
    clean: { kind: 's3', x: 278, y: 152, label: 'Limpios' },
    permissions: { kind: 'lake', x: 96, y: 248, label: 'Lake Formation' },
    athena: { kind: 'athena', x: 278, y: 248, label: 'Athena' },
    chart: { kind: 'chart', x: 270, y: 346, label: 'Quick Sight' },
    analyst: { kind: 'person', x: 84, y: 346, label: 'Analista' },
  },
  edges: [
    { from: 'raw', to: 'glue' }, { from: 'glue', to: 'clean' }, { from: 'clean', to: 'athena' }, { from: 'permissions', to: 'athena' },
    { from: 'athena', to: 'chart' }, { from: 'chart', to: 'analyst' },
  ],
  info: [['etl', 'ETL'], ['spice', 'SPICE']],
};

const databaseMap = {
  label: 'Mapa de una base de datos que se muda con DMS', height: 392,
  boxes: [{ kind: 'private', x: 10, y: 96, w: 150, h: 84 }, { kind: 'public', x: 200, y: 96, w: 150, h: 84 }],
  tags: [[22, 172, 'Oficina'], [210, 110, 'AWS']],
  nodes: {
    app: { kind: 'person', x: 180, y: 34, label: 'Tu app' },
    source: { kind: 'rds', x: 84, y: 130, label: 'Oracle' },
    target: { kind: 'rds', x: 276, y: 130, label: 'Aurora' },
    dms: { kind: 'dms', x: 180, y: 240, label: 'DMS' },
    schema: { kind: 'schema', x: 180, y: 340, label: 'Schema Conversion' },
  },
  edges: [
    { from: 'app', to: 'source' }, { from: 'app', to: 'target' }, { from: 'source', to: 'dms' }, { from: 'dms', to: 'target' },
    { from: 'schema', to: 'target', via: [[322, 340], [322, 152]] },
  ],
  info: [['cdc', 'CDC'], ['heterogeneous', 'Heterogénea']],
};

const transferMap = {
  label: 'Mapa de dos formas de llevar archivos a AWS', height: 392,
  boxes: [{ kind: 'private', x: 14, y: 14, w: 332, h: 70 }, { kind: 'public', x: 14, y: 300, w: 332, h: 78 }],
  tags: [[334, 76, 'Oficina', 'end'], [26, 370, 'AWS']],
  nodes: {
    office: { kind: 'office', x: 180, y: 44, label: 'Archivos' },
    sync: { kind: 'datasync', x: 84, y: 140, label: 'DataSync' },
    internet: { kind: 'internet', x: 84, y: 232, label: 'Internet' },
    truck: { kind: 'truck', x: 274, y: 140, label: 'Discos' },
    terminal: { kind: 'terminal', x: 274, y: 232, label: 'Terminal' },
    bucket: { kind: 's3', x: 180, y: 336, label: 'S3' },
  },
  edges: [
    { from: 'office', to: 'sync' }, { from: 'sync', to: 'internet' }, { from: 'internet', to: 'bucket' },
    { from: 'office', to: 'truck' }, { from: 'truck', to: 'terminal' }, { from: 'terminal', to: 'bucket' },
  ],
  info: [['snow', 'Snowball'], ['bandwidth', 'Ancho de banda']],
};

const gatewayMap = {
  label: 'Mapa de una carpeta de oficina guardada en S3', height: 392,
  boxes: [{ kind: 'private', x: 14, y: 14, w: 332, h: 162 }, { kind: 'public', x: 14, y: 294, w: 332, h: 84 }],
  tags: [[334, 168, 'Oficina', 'end'], [26, 370, 'AWS']],
  nodes: {
    team: { kind: 'person', x: 92, y: 46, label: 'Equipo' },
    gateway: { kind: 'gateway', x: 92, y: 132, label: 'File Gateway' },
    cache: { kind: 'disk', x: 268, y: 132, label: 'Caché local' },
    link: { kind: 'office', x: 92, y: 232, label: 'Conexión' },
    bucket: { kind: 's3', x: 92, y: 330, label: 'S3' },
    frozen: { kind: 'glacier', x: 276, y: 330, label: 'Glacier' },
  },
  edges: [
    { from: 'team', to: 'gateway' }, { from: 'gateway', to: 'cache' }, { from: 'gateway', to: 'link' }, { from: 'link', to: 'bucket' }, { from: 'bucket', to: 'frozen' },
  ],
  info: [['protocols', 'NFS y SMB'], ['gatewayTypes', 'Tipos de gateway']],
};

const check = (kind, title, text, ok = true) => ({ kind, title, text, ok });

export const flows = [
  {
    id: 'click-stream', map: streamMap,
    title: 'Un río de clics',
    summary: 'Miles de datos por segundo y varios lectores a la vez.',
    steps: [
      { at: 'app', msg: 'clic', text: 'Hay una gran oferta. Miles de personas hacen clic al mismo tiempo en tu tienda.' },
      { at: 'stream', msg: 'clics', text: 'Cada clic entra a **Kinesis Data Streams**, un río dividido en carriles llamados **shards**.' },
      { at: 'code', msg: 'clics', text: 'Lambda lee el río y busca algo raro, como cien compras en un minuto con la misma tarjeta.' },
      { at: 'notice', msg: '¡revisar!', text: 'Si encuentra un posible fraude, avisa en segundos.', check: check('sns', 'Alerta', 'Enviada casi al instante') },
      { at: 'firehose', from: 'stream', msg: 'clics', text: 'Los **mismos clics** también van a **Firehose**. Leer del río no borra nada para los demás.' },
      { at: 'lake', msg: 'un lote', text: 'Firehose los junta y los guarda en **S3** por lotes. Sin escribir código, quedan listos para analizar.' },
    ],
    whatIf: {
      question: 'El lector de fraudes se apaga durante tres horas. ¿Se pierden esos clics?',
      options: ['No: siguen guardados en el stream', 'Sí: el stream solo los entrega una vez', 'Sí: Firehose los borra al leerlos'],
      why: 'Data Streams guarda los datos **24 horas** por defecto y hasta 365 días si lo configuras.',
      steps: [
        { at: 'code', via: 'stream', down: ['alerts'], msg: 'clics', text: 'El lector de fraudes falla. Los clics siguen llegando al río.', check: check('alert', 'Lector de fraudes', 'Apagado', false) },
        { at: 'stream', down: ['alerts'], msg: 'esperan', text: 'El stream los **conserva** en orden dentro de cada shard. Nadie tiene que enviarlos de nuevo.', check: check('stream', 'Retención', 'Guardados 24 horas o más') },
        { at: 'code', msg: 'clics viejos', text: 'Tres horas después, el lector vuelve y **sigue desde donde se quedó**.' },
        { at: 'notice', msg: '¡revisar!', text: 'Las alertas llegan tarde, pero llegan. Pista del examen: **replay** o varios lectores del mismo dato.' },
      ],
    },
  },
  {
    id: 'lake-dashboard', map: lakeMap,
    title: 'De datos sueltos a un tablero',
    summary: 'Limpiar, consultar y mostrar, con permiso por columna.',
    steps: [
      { at: 'raw', msg: 'ventas.csv', text: 'Cada tienda envía sus ventas a S3. Unas usan CSV, otras JSON, y las fechas no coinciden.' },
      { at: 'glue', msg: 'ventas.csv', text: '**AWS Glue** lee los archivos, corrige los formatos y los une. Ese trabajo se llama **ETL**.' },
      { at: 'clean', msg: 'Parquet', text: 'Guarda el resultado limpio en **Parquet**, que ocupa menos y se consulta más rápido.' },
      { at: 'athena', msg: 'Parquet', text: '**Athena** puede consultarlo con SQL.' },
      { at: 'permissions', msg: '¿permiso?', text: '**Lake Formation** decide quién ve cada tabla, columna o fila del data lake.', check: check('policy', 'Lake Formation', 'Puede ver ventas') },
      { at: 'chart', via: 'athena', msg: 'ventas', text: '**Quick Sight** convierte los datos en gráficos. Antes se llamaba QuickSight y así aparece en muchos cursos.' },
      { at: 'analyst', msg: 'tablero', text: 'La persona que analiza abre el tablero y entiende el día de un vistazo.' },
    ],
    whatIf: {
      question: 'Alguien de ventas consulta la columna de sueldos, que no le corresponde. ¿Qué ocurre?',
      options: ['Lake Formation no le muestra esa columna', 'La ve, porque Athena no tiene permisos', 'Glue borra la columna para todos'],
      why: 'Lake Formation da permisos **por columna y por fila** en un solo lugar, sin copiar los datos.',
      steps: [
        { at: 'analyst', msg: '¿sueldos?', text: 'La persona de ventas pide la tabla de empleados con los sueldos.' },
        { at: 'athena', via: 'chart', msg: '¿sueldos?', text: 'La consulta llega a Athena.' },
        { at: 'permissions', blocked: true, msg: '¿sueldos?', fail: 'sin permiso', text: 'Lake Formation revisa: puede ver nombres y tiendas, pero **no la columna de sueldos**.', check: check('policy', 'Lake Formation', 'Columna no permitida', false) },
        { at: 'analyst', via: ['athena', 'chart'], from: 'permissions', msg: 'sin sueldos', text: 'Recibe solo lo permitido. Pista del examen: **column-level** o **fine-grained access** en un data lake.' },
      ],
    },
  },
  {
    id: 'database-migration', map: databaseMap,
    title: 'Mudar una base sin cerrar la tienda',
    summary: 'Los datos viajan mientras la app sigue vendiendo.',
    steps: [
      { at: 'source', from: 'app', msg: 'venta', text: 'Tu tienda usa Oracle en la oficina. Quieres pasar a Aurora, pero no puedes cerrar todo un fin de semana.' },
      { at: 'target', from: 'schema', msg: 'tablas', text: 'Oracle y Aurora son motores distintos. **DMS Schema Conversion** traduce las tablas y parte del código.', check: check('schema', 'Esquema', 'Convertido a Aurora') },
      { at: 'dms', from: 'source', msg: 'todo', text: '**AWS DMS** copia los datos que ya existen. Mientras tanto, la tienda sigue vendiendo.' },
      { at: 'target', msg: 'todo', text: 'Los datos llegan a Aurora. A esta etapa se le llama **full load**.' },
      { at: 'target', from: 'source', via: 'dms', msg: 'cambios', text: 'Las ventas nuevas también viajan, gracias a **CDC**. Ambas bases quedan casi iguales.', check: check('dms', 'Replicación', 'Cambios al día') },
      { at: 'target', from: 'app', msg: 'venta', text: 'Eliges un momento tranquilo y apuntas la app a Aurora. La pausa dura muy poco.' },
    ],
    whatIf: {
      question: 'Copias toda la base una vez y cambias al día siguiente, sin CDC. ¿Qué falta?',
      options: ['Las ventas hechas después de la copia', 'Las tablas más antiguas', 'Nada: la copia se actualiza sola'],
      why: 'Una copia es una foto. Para llevar también lo nuevo necesitas **CDC**: change data capture.',
      steps: [
        { at: 'target', from: 'source', via: 'dms', msg: 'copia', text: 'El viernes por la noche copias toda la base a Aurora.', check: check('dms', 'Full load', 'Copia terminada') },
        { at: 'source', from: 'app', msg: '40 ventas', text: 'El sábado la tienda sigue abierta. Entran 40 ventas a Oracle.' },
        { at: 'target', from: 'app', msg: '¿mi compra?', text: 'El domingo cambias a Aurora. Los clientes del sábado no encuentran su compra.', check: check('alert', 'Datos', 'Faltan 40 ventas', false) },
        { at: 'target', from: 'source', via: 'dms', msg: '40 ventas', text: 'Solución: usar **full load + CDC** y cambiar solo cuando la replicación esté al día.', check: check('dms', 'Replicación', 'Sin ventas pendientes') },
      ],
    },
  },
  {
    id: 'transfer-choice', map: transferMap,
    title: '¿Por cable o en camión?',
    summary: 'A veces la red es más lenta que la carretera.',
    steps: [
      { at: 'office', msg: '2 TB', text: 'Tienes 2 TB de archivos en la oficina y una conexión de 1 Gbps. Quieres llevarlos a S3.' },
      { at: 'sync', msg: '2 TB', text: '**DataSync** copia varios archivos a la vez y comprueba que lleguen completos.', check: check('datasync', 'DataSync', 'Copia verificada') },
      { at: 'internet', msg: '2 TB', text: 'Con esa conexión bastan unas horas. También puedes limitar la velocidad para no dejar a la oficina sin Internet.' },
      { at: 'bucket', msg: '2 TB', text: 'Los archivos llegan a **S3**. Después puedes programar DataSync para enviar solo lo que cambie.' },
    ],
    whatIf: {
      question: 'Ahora son 100 TB, tu conexión es de 100 Mbps y tienes una semana. ¿Qué haces?',
      options: ['Llevar los datos en discos', 'Usar DataSync por esa conexión', 'Crear un NAT Gateway'],
      why: 'Por esa conexión tardarían unos **tres meses**. Haz siempre esta cuenta: datos ÷ velocidad.',
      steps: [
        { at: 'sync', from: 'office', msg: '100 TB', text: 'Intentas enviarlos por la red.' },
        { at: 'internet', blocked: true, msg: '100 TB', fail: '3 meses', text: '100 TB a 100 Mbps son unos **93 días**, sin contar otros usos de la conexión.', check: check('clock', 'Plazo', 'No llega en una semana', false) },
        { at: 'truck', from: 'office', msg: '100 TB', text: 'Mejor por carretera: copias todo en tus propios discos.' },
        { at: 'terminal', msg: '100 TB', text: 'Los llevas a un **AWS Data Transfer Terminal**, un local con conexión muy rápida a AWS.' },
        { at: 'bucket', msg: '100 TB', text: 'Suben en poco tiempo. En el examen aún puede salir **Snowball** para este caso, aunque AWS ya no lo ofrece a clientes nuevos.' },
      ],
    },
  },
  {
    id: 'file-gateway', map: gatewayMap,
    title: 'La carpeta de la oficina sin fondo',
    summary: 'Parece un disco local, pero los archivos viven en S3.',
    steps: [
      { at: 'team', msg: 'plano.pdf', text: 'El equipo guarda un plano en la carpeta de siempre. El disco de la oficina está casi lleno.' },
      { at: 'gateway', msg: 'plano.pdf', text: 'La carpeta ahora la ofrece **S3 File Gateway**, dentro de la oficina. Nadie cambia su forma de trabajar.' },
      { at: 'cache', msg: 'plano.pdf', text: 'Guarda una copia en su **caché local**, así lo reciente se abre rápido.' },
      { at: 'bucket', from: 'gateway', via: 'link', msg: 'plano.pdf', text: 'Y lo sube a **S3** como un objeto normal. El espacio deja de ser un problema.' },
      { at: 'frozen', msg: 'planos viejos', text: 'Con una regla de lifecycle, los planos que nadie abre pasan a **Glacier** y cuestan menos.', check: check('cost', 'Costo', 'Guardar cuesta menos') },
    ],
    whatIf: {
      question: 'Alguien abre un plano que ya pasó a Glacier Flexible Retrieval. ¿Qué sucede?',
      options: ['Da error hasta que se restaure en S3', 'Se abre igual, solo un poco más lento', 'El gateway lo borra de la carpeta'],
      why: 'El gateway muestra el archivo, pero no puede leerlo mientras esté archivado. Para lectura inmediata, usa **Standard-IA**.',
      steps: [
        { at: 'gateway', from: 'team', msg: '¿plano 2019?', text: 'El plano de 2019 aparece en la carpeta como cualquier otro.' },
        { at: 'cache', msg: '¿plano 2019?', text: 'Ya no está en la caché: hace años que nadie lo abre.', check: check('disk', 'Caché local', 'No está aquí', false) },
        { at: 'bucket', from: 'gateway', via: 'link', msg: '¿plano 2019?', text: 'El gateway lo pide a S3.' },
        { at: 'frozen', blocked: true, msg: '¿plano 2019?', fail: 'archivado', text: 'Está congelado. La persona ve un error al abrirlo.', check: check('glacier', 'Glacier Flexible', 'Hay que restaurarlo', false) },
        { at: 'bucket', jump: true, msg: 'a Standard-IA', text: 'Solución: mover a **Standard-IA** o **Glacier Instant Retrieval** lo que alguien pueda abrir sin avisar.' },
      ],
    },
  },
];
