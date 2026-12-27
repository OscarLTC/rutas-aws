export const comparisons = [
  { id: 'latency-geolocation', a: 'Latency', b: 'Geolocation', tip: 'Latency busca **rapidez**. Geolocation cumple una **regla por país**.', facts: [
    { topic: 'Qué mira', a: 'Qué región responde más rápido', b: 'Desde qué país o continente preguntas' },
    { topic: 'Ejemplo', a: 'Un juego que necesita poca demora', b: 'Mostrar el contenido permitido en cada país' },
    { topic: 'Si no hay coincidencia', a: 'Siempre elige la de menor latencia', b: 'Necesita un registro predeterminado' },
  ] },
  { id: 'alias-cname', a: 'Alias', b: 'CNAME', tip: '¿Dominio raíz o recurso de AWS? **Alias**.', facts: [
    { topic: 'Dominio raíz (tienda.com)', a: 'Permitido', b: 'No permitido' },
    { topic: 'A dónde apunta', a: 'A recursos de AWS compatibles u otro registro de la misma zona', b: 'A cualquier nombre, incluso fuera de AWS' },
    { topic: 'Costo de las consultas', a: 'Gratis si apunta a recursos de AWS', b: 'Se cobran' },
  ] },
  { id: 'cluster-spread', a: 'Cluster', b: 'Spread', tip: 'Cluster: **velocidad**. Spread: **separar el riesgo**.', facts: [
    { topic: 'Ubicación', a: 'Muy juntas, en una sola zona', b: 'Cada una en un rack distinto' },
    { topic: 'Límite', a: 'No tiene el tope de siete por zona', b: 'Siete instancias por zona y grupo' },
    { topic: 'Ideal para', a: 'HPC y mucha comunicación entre servidores', b: 'Pocas instancias muy críticas' },
  ] },
  { id: 'beanstalk-cloudformation', a: 'Elastic Beanstalk', b: 'CloudFormation', tip: 'Beanstalk: **subo mi código**. CloudFormation: **describo toda la infraestructura**.', facts: [
    { topic: 'Qué entregas', a: 'El código de tu app', b: 'Una plantilla con todos los recursos' },
    { topic: 'Pensado para', a: 'Equipos de desarrollo que quieren publicar rápido', b: 'Definir cualquier arquitectura de AWS' },
    { topic: 'Quién decide los recursos', a: 'El servicio los crea por ti: EC2, ALB y Auto Scaling', b: 'Tú defines cada uno' },
  ] },
  { id: 'cloudwatch-cloudtrail', a: 'CloudWatch', b: 'CloudTrail', tip: 'CloudWatch: **¿cómo está?** CloudTrail: **¿quién lo hizo?**', facts: [
    { topic: 'Pregunta', a: '¿Está lento o falla?', b: '¿Quién borró el servidor?' },
    { topic: 'Qué guarda', a: 'Métricas, registros y alarmas', b: 'Llamadas a la API de AWS' },
    { topic: 'Uso típico', a: 'Avisar cuando la CPU pasa de 80 %', b: 'Investigar un cambio o una auditoría' },
  ] },
  { id: 'textract-rekognition', a: 'Textract', b: 'Rekognition', tip: 'Textract lee **documentos**. Rekognition mira **imágenes y videos**.', facts: [
    { topic: 'Entrada típica', a: 'Una factura escaneada', b: 'Una foto de la calle' },
    { topic: 'Resultado', a: 'Campos, tablas y texto', b: 'Objetos, rostros y escenas' },
    { topic: 'Pista del examen', a: 'Forms and tables', b: 'Content moderation' },
  ] },
];
