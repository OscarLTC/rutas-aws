export const challenges = [
  {
    id: 'legacy-broker', title: 'Mensajería sin cambiar el código',
    brief: 'Una app antigua usa ActiveMQ. Debe pasar a AWS sin reescribirla y resistir la caída de una zona.',
    stations: ['App con ActiveMQ', { answer: 'Amazon MQ' }, { answer: 'Broker activo y standby en dos zonas' }, 'Los mismos consumidores'],
    decoys: ['Amazon SQS', 'Kinesis Data Streams'],
    why: '**Amazon MQ** habla los mismos protocolos que ActiveMQ y RabbitMQ. SQS exigiría cambiar el código.',
  },
  {
    id: 'lift-and-shift', title: 'Mudar servidores tal como están',
    brief: 'Debes pasar 60 servidores a AWS sin rediseñarlos y con muy poca interrupción.',
    stations: ['Servidores de la oficina', { answer: 'Application Migration Service (MGN)' }, { answer: 'Instancias de prueba' }, 'Cambio final a EC2'],
    decoys: ['AWS DMS', 'AWS Glue'],
    why: '**MGN** copia los discos de forma continua. Pruebas primero y haces el cambio cuando todo está al día.',
  },
  {
    id: 'partner-sftp', title: 'Socios que solo usan SFTP',
    brief: 'Tus socios envían archivos por SFTP y no van a cambiar. Tú quieres recibirlos en AWS sin administrar servidores.',
    stations: ['Socios con SFTP', { answer: 'AWS Transfer Family' }, { answer: 'Bucket de Amazon S3' }, 'Proceso con Lambda'],
    decoys: ['AWS DataSync', 'Volume Gateway'],
    why: '**Transfer Family** ofrece SFTP, FTPS, FTP y AS2 administrados, con destino en S3 o EFS.',
  },
  {
    id: 'log-search', title: 'Buscar entre millones de registros',
    brief: 'Quieres escribir una palabra y encontrarla entre los registros de hoy en pocos segundos.',
    stations: ['Registros de la app', { answer: 'Amazon Data Firehose' }, { answer: 'Amazon OpenSearch Service' }, 'Búsqueda y gráficos'],
    decoys: ['Amazon Neptune', 'AWS Transfer Family'],
    why: '**OpenSearch** busca texto y crea tableros. **Firehose** le entrega los registros sin escribir código.',
  },
  {
    id: 'spark-cluster', title: 'Un gran trabajo con Spark',
    brief: 'El equipo ya tiene programas de Spark para procesar petabytes. Quiere control del cluster y el menor costo.',
    stations: ['Datos en S3', { answer: 'Amazon EMR' }, { answer: 'Nodos task en Spot' }, 'Resultados en S3'],
    decoys: ['Amazon Athena', 'Nodo primario en Spot'],
    why: '**EMR** ejecuta Spark y Hadoop. Los nodos **task** no guardan datos, así que toleran las interrupciones de Spot.',
  },
];
