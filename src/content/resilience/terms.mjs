export const terms = [
  ['Decouple / loosely coupled', 'Desacoplar / poco acoplado', 'Pista para SQS, SNS o EventBridge.'],
  ['Scale out / scale in', 'Agregar / quitar servidores', 'Es escalado horizontal.'],
  ['Scale up / scale down', 'Usar uno más grande / más pequeño', 'Es escalado vertical.'],
  ['Fault tolerant', 'Tolerante a fallas', 'Sigue funcionando sin interrupción. Exige más que highly available.'],
  ['Traffic spike', 'Pico de tráfico', 'Piensa en Auto Scaling y en una cola.'],
  ['Asynchronous', 'Asíncrono', 'No esperas a que termine para continuar.'],
  ['At-least-once delivery', 'Entrega al menos una vez', 'Puede haber duplicados.'],
  ['Idempotent', 'Idempotente', 'Repetirlo da el mismo resultado que hacerlo una vez.'],
  ['Backlog', 'Trabajo pendiente', 'Los mensajes que esperan en la cola.'],
  ['Disaster recovery (DR)', 'Recuperación ante desastres', 'El plan para volver después de una falla grave.'],
  ['Active-passive', 'Activo-pasivo', 'Uno trabaja y el otro espera.'],
  ['Minimal downtime', 'Mínimo tiempo sin servicio', 'Pide un RTO bajo.'],
];
