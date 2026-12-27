export const challenges = [
  {
    id: 'private-static-site', title: 'Sitio estático y privado',
    brief: 'Un sitio estático debe cargar rápido en todo el mundo, sin que nadie pueda abrir el bucket directamente.',
    stations: ['Usuarios', { answer: 'CloudFront' }, { answer: 'Origin access control' }, 'Bucket S3 privado'],
    decoys: ['Bucket con acceso público', 'EC2 con un servidor web'],
    why: '**CloudFront** acerca el contenido y **origin access control** permite que solo esa distribución lea el bucket.',
  },
  {
    id: 'microsecond-reads', title: 'Lecturas en microsegundos',
    brief: 'Un juego usa DynamoDB. Necesita lecturas en microsegundos y su tráfico es imposible de predecir.',
    stations: ['Servidor del juego', { answer: 'DynamoDB Accelerator (DAX)' }, { answer: 'Tabla en modo on-demand' }, 'Millones de jugadores guardados'],
    decoys: ['Tabla con capacidad fija', 'RDS Multi-AZ'],
    why: '**DAX** es una caché hecha para DynamoDB. El modo **on-demand** se adapta al tráfico sin planificar capacidad.',
  },
  {
    id: 'cheap-batch', title: 'Procesar imágenes barato',
    brief: 'Cada noche procesas miles de imágenes. Puede tardar y repetirse, pero debe costar lo mínimo.',
    stations: ['Imágenes en S3', { answer: 'Cola de trabajos en SQS' }, { answer: 'Auto Scaling group con Spot' }, 'Resultados en S3'],
    decoys: ['Dedicated Hosts', 'On-Demand encendidas todo el día'],
    why: 'Si una instancia **Spot** se interrumpe, el mensaje vuelve a la cola y otra continúa.',
  },
  {
    id: 'office-files', title: 'Mudar los archivos de la oficina',
    brief: 'Debes copiar un servidor NFS a AWS por la red. Varias EC2 Linux compartirán después esos archivos.',
    stations: ['Servidor NFS', { answer: 'AWS DataSync' }, { answer: 'Amazon EFS' }, 'EC2 Linux en varias zonas'],
    decoys: ['Un volumen EBS', 'Amazon Athena'],
    why: '**DataSync** acelera y verifica la copia. **EFS** ofrece archivos compartidos por NFS entre zonas.',
  },
  {
    id: 'budget-alert', title: 'Que la factura no te sorprenda',
    brief: 'El equipo quiere un aviso cuando se prevea que el gasto del mes superará su límite.',
    stations: ['Gasto de la cuenta', { answer: 'AWS Budgets' }, { answer: 'Topic de SNS' }, 'Aviso al equipo'],
    decoys: ['AWS Shield', 'Amazon Macie'],
    why: '**Budgets** compara el gasto real o previsto con tu límite y avisa. **Cost Explorer** sirve para analizarlo.',
  },
];
