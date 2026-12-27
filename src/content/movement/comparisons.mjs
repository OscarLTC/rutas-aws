export const comparisons = [
  { id: 'kinesis-sqs', a: 'Data Streams', b: 'SQS', tip: '¿Varios leen **el mismo dato** o hay que releerlo? Streams. ¿Repartir **trabajos**? SQS.', facts: [
    { topic: 'Después de leer', a: 'El dato queda para otros lectores', b: 'El consumidor borra el mensaje al terminar' },
    { topic: 'Ejemplo', a: 'Clics y sensores en tiempo real', b: 'Pedidos que alguien debe procesar una vez' },
    { topic: 'Volver a leer', a: 'Sí, dentro del periodo de retención', b: 'No, una vez borrado' },
  ] },
  { id: 'streams-firehose', a: 'Data Streams', b: 'Firehose', tip: 'Streams es para **procesar tú mismo**. Firehose es para **entregar**.', facts: [
    { topic: 'Qué haces tú', a: 'Escribes los consumidores', b: 'Solo eliges el destino' },
    { topic: 'Velocidad', a: 'En tiempo real, en menos de un segundo', b: 'Casi en tiempo real: junta lotes antes de entregar' },
    { topic: 'Releer datos', a: 'Permite replay', b: 'No está pensado para volver a leer' },
  ] },
  { id: 'glue-emr', a: 'Glue', b: 'EMR', tip: 'ETL **sin servidores**: Glue. **Hadoop o Spark con control**: EMR.', facts: [
    { topic: 'Servidores', a: 'Ninguno que administrar', b: 'Puedes elegir y ajustar el cluster' },
    { topic: 'Pista del examen', a: 'Serverless ETL y data catalog', b: 'Hadoop, Hive o HBase existentes' },
    { topic: 'Ideal para', a: 'Limpiar y convertir archivos', b: 'Procesamiento enorme y muy personalizado' },
  ] },
  { id: 'documentdb-neptune', a: 'DocumentDB', b: 'Neptune', tip: '**MongoDB y JSON**: DocumentDB. **Relaciones entre cosas**: Neptune.', facts: [
    { topic: 'Modelo', a: 'Documentos JSON', b: 'Grafos: puntos y conexiones' },
    { topic: 'Ejemplo', a: 'Catálogos y perfiles con campos variables', b: 'Amigos de amigos o redes de fraude' },
    { topic: 'Compatible con', a: 'MongoDB', b: 'Gremlin, openCypher y SPARQL' },
  ] },
  { id: 'dms-mgn', a: 'DMS', b: 'MGN', tip: 'DMS mueve **bases de datos**. MGN mueve **servidores completos**.', facts: [
    { topic: 'Qué copia', a: 'Tablas y sus cambios', b: 'Los discos completos, bloque por bloque' },
    { topic: 'Pista del examen', a: 'Database migration con CDC', b: 'Rehost o lift-and-shift' },
    { topic: 'Resultado', a: 'Los datos en otra base, incluso de otro motor', b: 'El mismo servidor funcionando en EC2' },
  ] },
  { id: 'datasync-gateway', a: 'DataSync', b: 'Storage Gateway', tip: 'DataSync **traslada**. Storage Gateway **conecta** para el uso diario.', facts: [
    { topic: 'Para qué', a: 'Copiar o sincronizar muchos archivos', b: 'Seguir usando la nube desde la oficina' },
    { topic: 'Uso típico', a: 'Una mudanza o una copia programada', b: 'Una carpeta de trabajo con caché local' },
    { topic: 'Cuándo termina', a: 'Cuando acaba la tarea de copia', b: 'Se queda en uso de forma permanente' },
  ] },
];
