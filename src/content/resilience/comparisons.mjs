export const comparisons = [
  { id: 'sqs-sns', a: 'SQS', b: 'SNS', tip: 'SQS es una **fila de trabajo**. SNS es un **altavoz**.', facts: [
    { topic: 'Quién recibe', a: 'Un solo consumidor procesa cada mensaje', b: 'Cada suscriptor recibe una copia' },
    { topic: 'Cómo llega', a: 'El consumidor pide los mensajes', b: 'Empuja los mensajes a los suscriptores' },
    { topic: 'Si nadie escucha', a: 'El mensaje espera hasta 14 días', b: 'Un suscriptor nuevo no recibe los mensajes anteriores' },
  ] },
  { id: 'multiaz-replica', a: 'RDS Multi-AZ', b: 'Read replica', tip: 'Multi-AZ es para **sobrevivir**. La réplica es para **leer más**. Aquí hablamos de Multi-AZ con una copia en espera.', facts: [
    { topic: 'Para qué', a: 'Alta disponibilidad', b: 'Más rendimiento de lectura' },
    { topic: 'Copia', a: 'Síncrona', b: 'Asíncrona: puede ir un poco atrasada' },
    { topic: 'Lecturas', a: 'La copia en espera no atiende consultas', b: 'Tiene su propia dirección para consultas' },
    { topic: 'Si falla la principal', a: 'Cambio automático, con el mismo nombre DNS', b: 'Debes promoverla' },
  ] },
  { id: 'standard-fifo', a: 'SQS estándar', b: 'SQS FIFO', tip: 'Si leen **orden** o **exactly-once**, piensa en FIFO. Si leen **máximo volumen**, estándar.', facts: [
    { topic: 'Orden', a: 'Intenta mantenerlo, sin garantía', b: 'Garantizado dentro de cada grupo' },
    { topic: 'Duplicados', a: 'Puede entregar un mensaje más de una vez', b: 'Descarta duplicados enviados en 5 minutos' },
    { topic: 'Volumen', a: 'Casi ilimitado', b: 'Con un límite por segundo' },
  ] },
  { id: 'alb-nlb', a: 'ALB', b: 'NLB', tip: 'El ALB **lee la petición**. El NLB **solo la pasa**, muy rápido.', facts: [
    { topic: 'Capa', a: 'Capa 7: HTTP y HTTPS', b: 'Capa 4: TCP, UDP y TLS' },
    { topic: 'Puede enrutar por', a: 'Ruta de la URL, dominio o cabeceras', b: 'Puerto y protocolo' },
    { topic: 'Dirección', a: 'Usa un nombre DNS; sus IP pueden cambiar', b: 'Admite una IP fija por zona' },
  ] },
  { id: 'rto-rpo', a: 'RTO', b: 'RPO', tip: 'RTO: **T de tiempo** sin servicio. RPO: **P de pérdida** de datos.', facts: [
    { topic: 'Qué mide', a: 'Cuánto puedes estar sin servicio', b: 'Cuántos datos puedes perder' },
    { topic: 'Hacia dónde mira', a: 'Desde la falla hacia adelante', b: 'Desde la falla hacia atrás' },
    { topic: 'Se reduce con', a: 'Infraestructura ya encendida en otro lugar', b: 'Copias más frecuentes o replicación' },
  ] },
];
