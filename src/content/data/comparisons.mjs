export const comparisons = [
  { id: 'ebs-efs', a: 'EBS', b: 'EFS', tip: 'EBS es el **disco de una máquina**. EFS es una **carpeta compartida**.', facts: [
    { topic: 'Quién lo usa', a: 'Normalmente una sola EC2', b: 'Miles de clientes Linux a la vez' },
    { topic: 'Dónde vive', a: 'En una sola zona', b: 'Puede abarcar varias zonas de la región' },
    { topic: 'Espacio', a: 'Eliges el tamaño y pagas por él', b: 'Crece y se reduce solo; pagas lo que usas' },
  ] },
  { id: 'rds-dynamodb', a: 'RDS', b: 'DynamoDB', tip: '¿Relaciones y SQL complejo? **RDS o Aurora**. ¿Clave y valor a gran escala? **DynamoDB**.', facts: [
    { topic: 'Modelo', a: 'Tablas relacionadas, con SQL y joins', b: 'NoSQL: clave y valor o documentos' },
    { topic: 'Cómo crece', a: 'Instancia más grande o réplicas de lectura', b: 'Reparte los datos en particiones' },
    { topic: 'Servidores', a: 'Eliges el tipo de instancia', b: 'Serverless: no eliges instancias' },
  ] },
  { id: 'ia-glacier', a: 'Standard-IA', b: 'Glacier Flexible', tip: 'La pregunta clave es: **¿puedes esperar?**', facts: [
    { topic: 'Acceso', a: 'En milisegundos', b: 'De minutos a horas, tras restaurar' },
    { topic: 'Ejemplo', a: 'Copias que podrías necesitar ya mismo', b: 'Archivos históricos sin urgencia' },
    { topic: 'Mínimo que se cobra', a: '30 días', b: '90 días' },
  ] },
  { id: 'spot-savings', a: 'Spot', b: 'Savings Plan', tip: 'Spot pide **flexibilidad**. Savings Plan pide **compromiso**.', facts: [
    { topic: 'Qué das a cambio', a: 'Aceptas interrupciones', b: 'Te comprometes por 1 o 3 años' },
    { topic: 'Descuento', a: 'Hasta 90 %', b: 'Hasta 72 %' },
    { topic: 'Ideal para', a: 'Lotes y trabajo que puede repetirse', b: 'Consumo estable todo el año' },
  ] },
  { id: 'athena-redshift', a: 'Athena', b: 'Redshift', tip: 'Preguntas **de vez en cuando**: Athena. Reportes pesados **todo el día**: Redshift.', facts: [
    { topic: 'Qué es', a: 'Consultas SQL sobre archivos en S3', b: 'Un data warehouse' },
    { topic: 'Preparación', a: 'No cargas datos: los lee donde están', b: 'Sueles cargar los datos para consultarlos más rápido' },
    { topic: 'Ideal para', a: 'Consultas ocasionales', b: 'Joins complejos y tableros de uso constante' },
  ] },
];
