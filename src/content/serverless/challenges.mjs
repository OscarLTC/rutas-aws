export const challenges = [
  {
    id: 'serverless-site', title: 'Una web completa sin servidores',
    brief: 'Una startup quiere una web con login y datos propios. No quiere administrar servidores ni pagar cuando nadie la usa.',
    stations: ['Web en S3 con CloudFront', { answer: 'Amazon API Gateway' }, { answer: 'AWS Lambda' }, 'Tabla de DynamoDB'],
    decoys: ['Application Load Balancer', 'EC2 Auto Scaling group'],
    why: '**API Gateway** recibe las llamadas y **Lambda** ejecuta el código. Todo escala solo y se paga por uso.',
  },
  {
    id: 'shared-containers', title: 'Contenedores que comparten archivos',
    brief: 'Un sistema en contenedores necesita una carpeta común para todas sus copias. El equipo no quiere administrar servidores.',
    stations: ['Application Load Balancer', { answer: 'ECS con Fargate' }, { answer: 'Amazon EFS' }, 'Archivos comunes en varias zonas'],
    decoys: ['ECS sobre EC2', 'Instance store'],
    why: '**Fargate** quita los servidores y **EFS** ofrece la misma carpeta a todas las tareas.',
  },
  {
    id: 'kubernetes-move', title: 'Mudar Kubernetes sin reescribir',
    brief: 'Una empresa ya usa Kubernetes en su oficina. Quiere pasar a AWS y conservar sus herramientas y archivos de configuración.',
    stations: ['Imágenes de la oficina', { answer: 'Amazon ECR' }, { answer: 'Amazon EKS' }, 'Los mismos manifiestos'],
    decoys: ['Amazon ECS', 'AWS Elastic Beanstalk'],
    why: '**EKS** es Kubernetes administrado, así que los manifiestos siguen sirviendo. **ECR** guarda las imágenes.',
  },
  {
    id: 'nightly-hours', title: 'Un cálculo de cinco horas',
    brief: 'Cada noche corre un cálculo en contenedor que tarda cinco horas. Debe iniciarse solo y no dejar servidores encendidos.',
    stations: ['Todos los días a las 2 a. m.', { answer: 'EventBridge Scheduler' }, { answer: 'AWS Batch' }, 'Resultado en S3'],
    decoys: ['Una función Lambda', 'Amazon API Gateway'],
    why: '**Batch** enciende la capacidad, ejecuta el trabajo y la apaga. Cinco horas superan el límite de una función Lambda.',
  },
  {
    id: 'partner-limits', title: 'Socios con límite de uso',
    brief: 'Varios socios usan tu API. Cada uno tiene su propio límite y nadie debe saturar una base de datos antigua.',
    stations: ['Socios externos', { answer: 'REST API con usage plans' }, { answer: 'Lambda con reserved concurrency' }, 'Base de datos antigua'],
    decoys: ['HTTP API', 'Lambda con provisioned concurrency'],
    why: 'Los **usage plans** limitan a cada socio. **Reserved concurrency** pone un máximo de copias frente a la base.',
  },
];
