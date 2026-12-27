export const challenges = [
  {
    id: 'apex-domain', title: 'Tu dominio sin www',
    brief: 'Quieres que tienda.com, sin www, abra una web estática rápida en todo el mundo.',
    stations: ['tienda.com', { answer: 'Registro alias de Route 53' }, { answer: 'Amazon CloudFront' }, 'Bucket S3 privado'],
    decoys: ['Registro CNAME', 'Servidor DNS en EC2'],
    why: 'En el dominio raíz no puedes crear un CNAME. El **alias** sí funciona y apunta directo a CloudFront.',
  },
  {
    id: 'mass-encryption', title: 'Cambiar millones de objetos',
    brief: 'Debes volver a cifrar millones de objetos que ya están en S3, sin escribir un programa propio.',
    stations: ['Bucket con millones de objetos', { answer: 'Lista con S3 Inventory' }, { answer: 'S3 Batch Operations' }, 'Objetos con el nuevo cifrado'],
    decoys: ['S3 Transfer Acceleration', 'Amazon Macie'],
    why: '**Inventory** crea la lista y **Batch Operations** aplica la acción a todos, con reintentos e informe final.',
  },
  {
    id: 'account-factory', title: 'Cincuenta cuentas con las mismas reglas',
    brief: 'La empresa crea cuentas de AWS cada mes. Todas deben nacer con reglas de seguridad y los mismos recursos base.',
    stations: ['Pedido de cuenta nueva', { answer: 'AWS Control Tower' }, { answer: 'CloudFormation StackSets' }, 'Cuenta lista para usar'],
    decoys: ['AWS Elastic Beanstalk', 'Un usuario root compartido'],
    why: '**Control Tower** crea cuentas con controles. **StackSets** despliega los recursos base en todas.',
  },
  {
    id: 'hpc-cluster', title: 'Una simulación a toda velocidad',
    brief: 'Cien servidores calculan juntos el clima e intercambian datos todo el tiempo. La red es el cuello de botella.',
    stations: ['Programa de simulación', { answer: 'Cluster placement group' }, { answer: 'Elastic Fabric Adapter' }, 'Archivos en FSx for Lustre'],
    decoys: ['Spread placement group', 'NAT Gateway'],
    why: '**Cluster** los pone cerca y **EFA** acelera la comunicación. **Lustre** entrega los archivos a gran velocidad.',
  },
  {
    id: 'call-analysis', title: 'Entender miles de llamadas',
    brief: 'Quieres saber cuántos clientes terminan molestos, a partir de las grabaciones de tu central telefónica.',
    stations: ['Llamadas grabadas', { answer: 'Amazon Transcribe' }, { answer: 'Amazon Comprehend' }, 'Reporte de satisfacción'],
    decoys: ['Amazon Polly', 'Amazon Rekognition'],
    why: '**Transcribe** convierte la voz en texto y **Comprehend** detecta el sentimiento.',
  },
];
