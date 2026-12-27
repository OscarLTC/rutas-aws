// Storage, database and cost scenarios. Step fields are described in ../vpc/flows.mjs.
const lifecycleMap = {
  label: 'Mapa de las clases de almacenamiento de S3, de la más usada a la menos usada', height: 392,
  boxes: [
    { kind: 'public', x: 14, y: 68, w: 332, h: 74 },
    { kind: 'private', x: 14, y: 150, w: 332, h: 62 },
    { kind: 'private', x: 14, y: 220, w: 332, h: 162 },
  ],
  tags: [[334, 86, 'Se lee a diario', 'end'], [28, 204, 'De vez en cuando'], [28, 374, 'Casi nunca']],
  nodes: {
    user: { kind: 'person', x: 90, y: 28, label: 'Usuario' },
    standard: { kind: 's3', x: 90, y: 112, label: 'Standard' },
    rule: { kind: 'lifecycle', x: 268, y: 112, label: 'Lifecycle' },
    ia: { kind: 'ia', x: 268, y: 180, label: 'Standard-IA' },
    glacier: { kind: 'glacier', x: 90, y: 256, label: 'Glacier' },
    deep: { kind: 'archive', x: 264, y: 334, label: 'Deep Archive' },
  },
  edges: [
    { from: 'user', to: 'standard' }, { from: 'standard', to: 'rule' }, { from: 'standard', to: 'ia' },
    { from: 'ia', to: 'glacier' }, { from: 'glacier', to: 'deep' },
    { from: 'standard', to: 'glacier', hidden: true }, { from: 'user', to: 'glacier', hidden: true, via: [[22, 28], [22, 256]] },
  ],
  info: [['tiering', 'Intelligent-Tiering'], ['durability', 'Durabilidad']],
};

const deliveryMap = {
  label: 'Mapa de una entrega con CloudFront', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 92, w: 332, h: 92 }, { kind: 'private', x: 14, y: 288, w: 332, h: 92 }],
  tags: [[26, 176, 'Cerca de ti'], [26, 372, 'Región de origen']],
  nodes: {
    lima: { kind: 'person', x: 84, y: 32, label: 'Lima' },
    cusco: { kind: 'person', x: 276, y: 32, label: 'Cusco' },
    edge: { kind: 'cloudfront', x: 180, y: 136, label: 'CloudFront' },
    origin: { kind: 's3', x: 180, y: 332, label: 'S3' },
  },
  edges: [{ from: 'lima', to: 'edge' }, { from: 'cusco', to: 'edge' }, { from: 'edge', to: 'origin' }],
  info: [['edge', 'Edge location'], ['ttl', 'TTL']],
};

const partitionMap = {
  label: 'Mapa de una tabla de DynamoDB y sus particiones', height: 392,
  boxes: [{ kind: 'vpc', x: 8, y: 138, w: 344, h: 246 }, { kind: 'private', x: 16, y: 256, w: 328, h: 88 }],
  tags: [[340, 160, 'DynamoDB', 'end'], [26, 336, 'Particiones']],
  nodes: {
    clients: { kind: 'person', x: 180, y: 28, label: 'Clientes' },
    app: { kind: 'ec2', x: 180, y: 100, label: 'App' },
    key: { kind: 'hash', x: 180, y: 192, label: 'Partition key' },
    first: { kind: 'partition', x: 68, y: 296, label: 'Part. 1' },
    second: { kind: 'partition', x: 180, y: 296, label: 'Part. 2' },
    third: { kind: 'partition', x: 292, y: 296, label: 'Part. 3' },
  },
  edges: [
    { from: 'clients', to: 'app' }, { from: 'app', to: 'key' },
    { from: 'key', to: 'first' }, { from: 'key', to: 'second' }, { from: 'key', to: 'third' },
  ],
  info: [['dynamodb', 'DynamoDB'], ['cardinality', 'High cardinality']],
};

const pricingMap = {
  label: 'Mapa de cargas de trabajo y formas de pagar EC2', height: 392,
  boxes: [{ kind: 'private', x: 10, y: 24, w: 146, h: 344 }, { kind: 'public', x: 190, y: 24, w: 152, h: 344 }],
  tags: [[22, 360, 'Trabajo'], [330, 360, 'Forma de pago', 'end']],
  nodes: {
    web: { kind: 'ec2', x: 82, y: 64, label: 'Web 24/7' },
    batch: { kind: 'worker', x: 82, y: 146, label: 'Lotes' },
    campaign: { kind: 'ec2', x: 82, y: 228, label: 'Campaña' },
    database: { kind: 'rds', x: 82, y: 310, label: 'Base en EC2' },
    savings: { kind: 'savings', x: 266, y: 64, label: 'Savings Plan' },
    spot: { kind: 'spot', x: 266, y: 146, label: 'Spot' },
    onDemand: { kind: 'ondemand', x: 266, y: 228, label: 'On-Demand' },
  },
  edges: [
    { from: 'web', to: 'savings' }, { from: 'batch', to: 'spot' }, { from: 'campaign', to: 'onDemand' },
    { from: 'database', to: 'spot', hidden: true },
    { from: 'database', to: 'savings', hidden: true, via: [[351, 310], [351, 64]] },
  ],
  zones: { database: ['database'] },
  info: [['reserved', 'Reserved Instances'], ['rightsizing', 'Right-sizing']],
};

const analyticsMap = {
  label: 'Mapa de un análisis de archivos en S3 con Athena', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 88, w: 332, h: 84 }, { kind: 'private', x: 14, y: 196, w: 332, h: 84 }],
  tags: [[334, 164, 'Datos', 'end'], [26, 272, 'Consulta']],
  nodes: {
    app: { kind: 'ec2', x: 86, y: 30, label: 'App' },
    lake: { kind: 's3', x: 86, y: 128, label: 'S3' },
    catalog: { kind: 'glue', x: 264, y: 128, label: 'Glue Catalog' },
    athena: { kind: 'athena', x: 180, y: 236, label: 'Athena' },
    analyst: { kind: 'person', x: 180, y: 338, label: 'Analista' },
  },
  edges: [
    { from: 'app', to: 'lake' }, { from: 'lake', to: 'catalog' }, { from: 'lake', to: 'athena' },
    { from: 'catalog', to: 'athena' }, { from: 'athena', to: 'analyst' },
  ],
  info: [['dataLake', 'Data lake'], ['parquet', 'Parquet']],
};

const cost = (text, ok = true) => ({ kind: 'cost', text, ok });
const cdn = (text, ok) => ({ kind: 'cloudfront', title: 'Caché de CloudFront', text, ok });
const split = (text, ok) => ({ kind: 'partition', title: 'Reparto del trabajo', text, ok });

export const flows = [
  {
    id: 'storage-lifecycle', map: lifecycleMap,
    title: 'Una foto que envejece',
    summary: 'Pagar menos a medida que un archivo se usa menos.',
    steps: [
      { at: 'user', msg: 'foto.jpg', text: 'Un usuario sube una foto. Durante las primeras semanas la verá mucha gente.' },
      { at: 'standard', msg: 'foto.jpg', text: 'Se guarda en **S3 Standard**: disponible al instante y copiada en al menos tres zonas.', check: cost('Leerla no tiene cargo de recuperación') },
      { at: 'rule', msg: '30 días', text: 'Pasa un mes y casi nadie la abre. Una **lifecycle rule** mira la edad del archivo y decide moverlo.' },
      { at: 'ia', from: 'standard', msg: '30 días', text: 'Pasa a **Standard-IA**. Guardarla cuesta menos, pero pagas cada vez que la recuperas.', check: cost('Guardar baja, leer se cobra') },
      { at: 'glacier', msg: '90 días', text: 'A los tres meses va a **Glacier Flexible Retrieval**. Recuperarla toma de minutos a horas.' },
      { at: 'deep', msg: '1 año', text: 'Al año termina en **Glacier Deep Archive**. Es ideal para lo que guardas por ley: recuperarlo suele tomar unas 12 horas.', check: cost('El menor precio por guardar') },
    ],
    whatIf: {
      question: '¿Qué pasa si mueves a Glacier Flexible Retrieval unas fotos que se ven a diario?',
      options: ['Hay que restaurarlas y esperar', 'Se ven igual de rápido y cuestan menos', 'S3 las regresa solas a Standard'],
      why: 'El precio de guardar es solo una parte. También cuentan **la frecuencia de lectura** y **el tiempo de espera**.',
      steps: [
        { at: 'standard', msg: 'ahorremos', text: 'Quieres bajar la factura y mueves todas las fotos, incluso las más vistas.' },
        { at: 'glacier', msg: 'ahorremos', text: 'Guardarlas ahora cuesta mucho menos. Parece una gran idea.', check: cost('Guardar cuesta menos') },
        { at: 'user', jump: true, msg: '¿foto?', text: 'Un minuto después, alguien abre su álbum.' },
        { at: 'glacier', blocked: true, msg: '¿foto?', fail: 'a esperar', text: 'La foto está archivada. Hay que **restaurarla** antes de poder leerla.', check: { kind: 'clock', title: 'Tiempo de espera', text: 'De minutos a horas', ok: false } },
        { at: 'standard', jump: true, msg: 'aquí mejor', text: 'Solución: lo de uso diario va en **Standard**. Si no conoces el patrón, usa **Intelligent-Tiering**. Si se lee poco pero al instante, **Glacier Instant Retrieval**.' },
      ],
    },
  },
  {
    id: 'edge-cache', map: deliveryMap,
    title: 'Un video a la vuelta de la esquina',
    summary: 'La primera visita viaja lejos; las siguientes, no.',
    steps: [
      { at: 'lima', msg: '¿video?', text: 'Una persona en Lima abre un video. El original está en un bucket al otro lado del continente.' },
      { at: 'edge', msg: '¿video?', text: 'La petición llega a la **edge location** más conveniente. Es la primera vez que alguien lo pide.', check: cdn('Cache miss: no está aquí', false) },
      { at: 'origin', msg: '¿video?', text: 'CloudFront lo busca en el origen, S3. Este es el viaje largo.' },
      { at: 'edge', msg: 'video', text: 'CloudFront guarda una copia durante un tiempo, el **TTL**.', check: cdn('Copia guardada', true) },
      { at: 'lima', msg: 'video', text: 'El video empieza a reproducirse en Lima.' },
      { at: 'cusco', jump: true, msg: '¿video?', text: 'Poco después, alguien en Cusco pide el mismo video.' },
      { at: 'edge', msg: '¿video?', text: 'Esta vez la copia ya está cerca.', check: cdn('Cache hit: está aquí', true) },
      { at: 'cusco', msg: 'video', text: 'Llega casi al instante y S3 no trabajó. Menos **latencia** y menos carga en el origen.' },
    ],
    whatIf: {
      question: '¿Qué pasa si reemplazas logo.png en S3 y usas el mismo nombre?',
      options: ['Algunos seguirán viendo el anterior', 'CloudFront lo actualiza al instante', 'CloudFront borra toda su caché'],
      why: 'CloudFront usa su copia hasta que vence el **TTL**. No vigila los cambios del bucket.',
      steps: [
        { at: 'origin', msg: 'logo nuevo', text: 'Subes el logo nuevo con el mismo nombre. En S3 ya está actualizado.' },
        { at: 'lima', jump: true, msg: '¿logo?', text: 'Alguien en Lima visita tu página.' },
        { at: 'edge', msg: '¿logo?', text: 'CloudFront todavía tiene una copia válida, así que no pregunta a S3.', check: cdn('Copia antigua, aún vigente', false) },
        { at: 'lima', msg: 'logo viejo', text: 'Ve el logo anterior. Solución: usar **nombres con versión**, como logo-v2.png, o crear una **invalidation**.' },
      ],
    },
  },
  {
    id: 'partition-key', map: partitionMap,
    title: 'Una tabla que reparte el trabajo',
    summary: 'La clave que eliges decide si DynamoDB vuela o se atasca.',
    steps: [
      { at: 'clients', msg: '3 pedidos', text: 'Muchos clientes compran al mismo tiempo.' },
      { at: 'app', msg: '3 pedidos', text: 'La app guarda cada pedido en **DynamoDB**, una base NoSQL sin servidores que administrar.' },
      { at: 'key', msg: 'ID de cliente', text: 'DynamoDB usa la **partition key** para decidir dónde guardar cada dato. Aquí es el ID del cliente.' },
      { at: 'second', also: [['key', 'first'], ['key', 'third']], msg: 'cliente 27', text: 'Como hay muchos clientes distintos, los pedidos se reparten entre las particiones.', check: split('Todas trabajan parejo', true) },
      { at: 'app', via: 'key', msg: 'guardado', text: 'La respuesta llega en **milisegundos**, con cien pedidos o con millones.' },
    ],
    whatIf: {
      question: '¿Qué pasa si la partition key es la fecha del día?',
      options: ['Una partición recibe casi todo el trabajo', 'Los datos se reparten todavía mejor', 'DynamoDB elige otra clave por ti'],
      why: 'Todos los pedidos de hoy comparten clave. DynamoDB intenta adaptarse, pero **cada partición tiene un límite**.',
      steps: [
        { at: 'clients', msg: '3 pedidos', text: 'Llegan muchos pedidos el mismo día.' },
        { at: 'key', via: 'app', msg: '27 de dic.', text: 'Todos tienen la misma partition key: la fecha de hoy.' },
        { at: 'first', msg: '27 de dic.', text: 'Todos van a la partición 1. Las otras dos no hacen nada: es una **hot partition**.', check: split('Todo cae en la partición 1', false) },
        { at: 'first', from: 'key', blocked: true, msg: '27 de dic.', fail: 'throttling', text: 'La partición llega a su límite y rechaza peticiones: aparece el **throttling**.', check: split('Límite alcanzado', false) },
        { at: 'second', from: 'key', also: [['key', 'first'], ['key', 'third']], msg: 'cliente 27', text: 'Solución: una clave con muchos valores distintos, como el ID del cliente. Eso es **high cardinality**.', check: split('Repartido otra vez', true) },
      ],
    },
  },
  {
    id: 'purchase-options', map: pricingMap,
    title: 'Tres trabajos, tres precios',
    summary: 'La misma EC2 puede costar mucho menos si la pagas bien.',
    steps: [
      { at: 'web', msg: 'siempre activa', text: 'Tu web funciona todo el día, todo el año. Su consumo es **estable y predecible**.' },
      { at: 'savings', msg: '1 o 3 años', text: 'Con un **Savings Plan** te comprometes a un gasto por hora a cambio de un descuento.', check: cost('Hasta 72 % menos') },
      { at: 'batch', jump: true, msg: 'puedo parar', text: 'Cada noche procesas imágenes por lotes. Si se interrumpe, puedes **repetirlo sin problema**.' },
      { at: 'spot', msg: 'puedo parar', text: 'Las **Spot Instances** usan capacidad libre de AWS. A cambio, pueden quitártela con dos minutos de aviso.', check: cost('Hasta 90 % menos') },
      { at: 'campaign', jump: true, msg: '2 semanas', text: 'Una campaña nueva dura dos semanas. No sabes cuánto tráfico tendrá y no puede interrumpirse.' },
      { at: 'onDemand', msg: '2 semanas', text: 'Usa **On-Demand**: precio completo, sin compromiso. Lo habitual es **combinar** las tres opciones.', check: cost('Pagas solo mientras la usas') },
    ],
    whatIf: {
      question: '¿Qué pasa si pones tu única base de datos en una Spot Instance?',
      options: ['Puede apagarse con dos minutos de aviso', 'Funciona igual, solo que más barata', 'AWS la pasa a On-Demand si hace falta'],
      why: 'Spot es para trabajo que **tolera interrupciones**. Una base de datos única no las tolera.',
      steps: [
        { at: 'database', msg: 'quiero ahorrar', text: 'Tu base de datos corre en una sola EC2 y ves el gran descuento de Spot.' },
        { at: 'spot', msg: 'quiero ahorrar', text: 'La mueves. La primera semana todo va bien y pagas mucho menos.', check: cost('Un gran descuento') },
        { at: 'spot', jump: true, msg: 'quedan 2 min', text: 'AWS necesita esa capacidad y envía un aviso de interrupción.', check: { kind: 'alert', text: 'Interrupción de Spot', ok: false } },
        { at: 'database', down: ['database'], msg: 'apagada', text: 'La base de datos se detiene y tu app con ella.', check: { kind: 'alert', text: 'App fuera de servicio', ok: false } },
        { at: 'savings', msg: '1 año', text: 'Solución: trabajo constante e importante va con **Savings Plan** o **Reserved Instances**.', check: cost('Descuento sin interrupciones de Spot') },
      ],
    },
  },
  {
    id: 'query-lake', map: analyticsMap,
    title: 'Preguntarle a tus archivos',
    summary: 'SQL sobre S3, sin encender ningún servidor.',
    steps: [
      { at: 'app', msg: 'ventas', text: 'Tu app genera registros de ventas todos los días.' },
      { at: 'lake', msg: 'ventas', text: 'Los guarda como archivos en S3. Ese gran depósito de datos se llama **data lake**.' },
      { at: 'catalog', msg: 'columnas', text: 'Un crawler de **AWS Glue** descubre qué columnas hay y las anota en un catálogo.' },
      { at: 'analyst', jump: true, msg: 'SELECT', text: 'Una analista quiere saber cuánto se vendió hoy. Escribe una consulta SQL.' },
      { at: 'athena', msg: 'SELECT', text: '**Athena** recibe la consulta. No hay servidores que encender ni datos que cargar.' },
      { at: 'lake', msg: 'SELECT', text: 'Lee los archivos directamente en S3, guiada por el catálogo.', check: cost('Pagas por los datos leídos') },
      { at: 'analyst', via: 'athena', msg: 'resultado', text: 'La respuesta llega en segundos. Para consultas **ocasionales** sobre S3, piensa en Athena.' },
    ],
    whatIf: {
      question: '¿Qué pasa si guardas todo en CSV, en una sola carpeta?',
      options: ['Cada consulta lee y cobra de más', 'Athena no puede leer archivos CSV', 'El precio es igual para cualquier formato'],
      why: 'Athena cobra según **los datos que lee**. Si no puede saltarse archivos ni columnas, los lee todos.',
      steps: [
        { at: 'analyst', msg: '¿ventas hoy?', text: 'La analista solo pregunta por las ventas de hoy.' },
        { at: 'lake', via: 'athena', msg: '¿ventas hoy?', text: 'Athena no sabe en qué archivo está ese día, así que revisa los de todos los años.', check: cost('Lee todos los archivos', false) },
        { at: 'analyst', via: 'athena', msg: 'lento y caro', text: 'La respuesta es correcta, pero tardó más y costó más.' },
        { at: 'lake', jump: true, msg: 'Parquet', text: 'Solución: convertir a **Parquet**, que guarda por columnas, y crear **particiones** por fecha.', check: cost('Lee solo la fecha y columnas pedidas') },
        { at: 'analyst', via: 'athena', msg: 'más barato', text: 'La misma pregunta ahora lee una parte pequeña. Pista del examen: **reduce the data scanned**.' },
      ],
    },
  },
];
