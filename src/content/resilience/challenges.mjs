export const challenges = [
  {
    id: 'order-spike', title: 'Pedidos en hora punta',
    brief: 'En las ofertas se pierden pedidos porque el procesamiento no da abasto. Nada debe perderse.',
    stations: ['Tienda web', { answer: 'Cola SQS' }, { answer: 'Workers que escalan con la cola' }, 'RDS'],
    decoys: ['Un servidor más grande', 'Amazon CloudFront'],
    why: 'La cola guarda los pedidos y los workers aumentan cuando esta crece. Un servidor más grande también tiene un límite.',
  },
  {
    id: 'ordered-payments', title: 'Pagos en orden',
    brief: 'Los movimientos de cada cliente deben procesarse en orden y sin duplicados en la cola.',
    stations: ['App de pagos', { answer: 'Cola SQS FIFO' }, { answer: 'Message group ID por cliente' }, 'Procesador de pagos'],
    decoys: ['Cola SQS estándar', 'Topic de SNS estándar'],
    why: '**FIFO** conserva el orden dentro de cada grupo. Con un grupo por cliente, distintos clientes avanzan en paralelo.',
  },
  {
    id: 'reports-database', title: 'Reportes que no estorban',
    brief: 'La base de datos debe sobrevivir a la caída de una zona y los reportes no deben volverla lenta.',
    stations: ['App', { answer: 'RDS principal con Multi-AZ' }, { answer: 'Read replica' }, 'Reportes'],
    decoys: ['RDS en una sola zona', 'Backup diario'],
    why: '**Multi-AZ** aporta disponibilidad. La **read replica** atiende las lecturas pesadas de los reportes.',
  },
  {
    id: 'order-workflow', title: 'Un pedido con varios pasos',
    brief: 'Cada pedido nuevo debe cobrar, reservar y enviar, con reintentos y un camino distinto si falla el pago.',
    stations: ['Evento: pedido nuevo', { answer: 'Regla de EventBridge' }, { answer: 'Step Functions' }, 'Funciones Lambda'],
    decoys: ['Un cron en EC2', 'Una sola Lambda con todo'],
    why: '**EventBridge** reacciona al evento y **Step Functions** coordina los pasos, los reintentos y las ramas.',
  },
  {
    id: 'global-failover', title: 'Dos regiones, mismas IP',
    brief: 'Usuarios de todo el mundo necesitan IP fijas y un cambio rápido de región si una falla.',
    stations: ['Usuarios', { answer: 'Global Accelerator' }, { answer: 'ALB en dos regiones' }, { answer: 'Auto Scaling en varias zonas' }, 'Aurora Global Database'],
    decoys: ['EC2 con una IP elástica', 'NAT Gateway'],
    why: '**Global Accelerator** da IP fijas y no depende de que venza la caché de DNS para cambiar de región.',
  },
];
