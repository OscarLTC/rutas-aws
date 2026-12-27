// A station is a fixed string or { answer }. Decoys are mixed with the answers in the tray.
export const challenges = [
  {
    id: 'classic-web', title: 'Web de tres capas',
    brief: 'Publica una web sin exponer ni los servidores ni la base de datos.',
    stations: ['Usuario', { answer: 'Internet Gateway' }, { answer: 'ALB en subred pública' }, { answer: 'EC2 en subred privada' }, 'RDS en subred privada'],
    decoys: ['NAT Gateway', 'EC2 en subred pública'],
    why: 'Solo el balanceador queda en la subred pública. El NAT Gateway es para tráfico de **salida**, no recibe usuarios.',
  },
  {
    id: 'private-updates', title: 'Parches para servidores privados',
    brief: 'Las EC2 privadas deben descargar parches por IPv4, pero nadie debe poder iniciar una conexión hacia ellas.',
    stations: ['EC2 en subred privada', { answer: 'Ruta 0.0.0.0/0 al NAT' }, { answer: 'NAT Gateway en subred pública' }, { answer: 'Internet Gateway' }, 'Internet'],
    decoys: ['NAT Gateway en subred privada', 'Egress-only Internet Gateway'],
    why: 'El NAT debe estar en una subred **pública**. El Egress-only Internet Gateway resuelve lo mismo, pero para **IPv6**.',
  },
  {
    id: 'cheap-s3', title: 'Bajar la factura de S3',
    brief: 'Una app privada sube terabytes a S3 en la misma región y el costo del NAT se disparó.',
    stations: ['EC2 en subred privada', { answer: 'Ruta a la lista de prefijos de S3' }, { answer: 'Gateway Endpoint' }, 'S3'],
    decoys: ['NAT Gateway', 'Interface Endpoint'],
    why: 'El **Gateway Endpoint** no tiene costo adicional y se usa desde la tabla de rutas. El Interface Endpoint también llega a S3, pero cobra por hora y por GB.',
  },
  {
    id: 'many-vpcs', title: 'Conectar 20 VPC y tu oficina',
    brief: 'Todas las VPC deben comunicarse entre sí y con la oficina, con la menor gestión posible.',
    stations: ['Oficina', { answer: 'Site-to-Site VPN' }, { answer: 'Transit Gateway' }, '20 VPC'],
    decoys: ['VPC Peering', 'NAT Gateway'],
    why: '**Transit Gateway** es un punto central. Con peering necesitarías 190 conexiones, porque **no es transitivo**.',
  },
  {
    id: 'hybrid-backup', title: 'Conexión híbrida con respaldo',
    brief: 'La empresa necesita una red dedicada y estable hacia AWS, más un respaldo económico.',
    stations: ['Centro de datos', { answer: 'Principal: Direct Connect' }, { answer: 'Respaldo: Site-to-Site VPN' }, 'VPC'],
    decoys: ['Principal: VPC Peering', 'Respaldo: Internet Gateway'],
    why: '**Direct Connect** da un rendimiento constante. Una **VPN** por Internet es un respaldo rápido de instalar y más barato que un segundo enlace dedicado.',
  },
];
