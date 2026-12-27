// Each fact belongs to exactly one side ('a' or 'b') and doubles as a review card.
export const comparisons = [
  { id: 'sg-nacl', a: 'Security Group', b: 'Network ACL', tip: 'El grupo protege a la **instancia** y recuerda. La ACL protege a la **subred** y olvida.', facts: [
    { topic: 'Estado', a: 'Stateful: recuerda la conexión', b: 'Stateless: revisa ida y vuelta' },
    { topic: 'Dónde actúa', a: 'En la interfaz de red del recurso', b: 'En el borde de la subred' },
    { topic: 'Reglas', a: 'Solo permite', b: 'Permite y también deniega' },
    { topic: 'Evaluación', a: 'Evalúa todas las reglas', b: 'Por número; gana la primera que coincide' },
  ] },
  { id: 'igw-nat', a: 'Internet Gateway', b: 'NAT Gateway', tip: 'El IGW es la **puerta**. El NAT es un **mensajero** que solo sale a hacer encargos.', facts: [
    { topic: 'Dirección', a: 'Permite conexiones iniciadas desde fuera', b: 'Solo conexiones iniciadas desde dentro' },
    { topic: 'Para quién', a: 'Recursos con IP pública', b: 'Recursos privados que necesitan salir' },
    { topic: 'Precio', a: 'Sin cargo por hora', b: 'Cobra por hora y por GB procesado' },
  ] },
  { id: 'endpoints', a: 'Gateway Endpoint', b: 'Interface Endpoint', tip: 'Si es **S3 o DynamoDB** desde la VPC y piden bajo costo, piensa en Gateway.', facts: [
    { topic: 'Servicios', a: 'Solo S3 y DynamoDB', b: 'La mayoría de los servicios de AWS' },
    { topic: 'Cómo funciona', a: 'Una entrada en la tabla de rutas', b: 'Una interfaz con IP privada en tu subred' },
    { topic: 'Precio', a: 'Sin costo adicional', b: 'Cobra por hora y por GB' },
    { topic: 'Desde la oficina', a: 'No se usa desde fuera de la VPC', b: 'Accesible por VPN o Direct Connect' },
  ] },
  { id: 'peering-tgw', a: 'VPC Peering', b: 'Transit Gateway', tip: 'Pocas VPC: **peering**. Muchas VPC o redes híbridas: **Transit Gateway**.', facts: [
    { topic: 'Forma', a: 'Conexión directa entre dos VPC', b: 'Punto central para miles de redes' },
    { topic: 'Transitividad', a: 'Si A ve a B y B ve a C, A no ve a C', b: 'Puede enrutar entre todas las redes conectadas' },
    { topic: 'Precio', a: 'Sin cargo por hora de conexión', b: 'Cobra por conexión y por GB' },
  ] },
  { id: 'vpn-dx', a: 'Site-to-Site VPN', b: 'Direct Connect', tip: 'Rápido y cifrado: **VPN**. Constante y dedicado: **Direct Connect**.', facts: [
    { topic: 'Camino', a: 'Túneles sobre Internet', b: 'Enlace físico dedicado' },
    { topic: 'Cifrado', a: 'Cifrado con IPsec', b: 'Sin cifrado por defecto' },
    { topic: 'Puesta en marcha', a: 'Lista en minutos u horas', b: 'Suele tardar semanas o más' },
    { topic: 'Rendimiento', a: 'Variable, depende de Internet', b: 'Latencia y ancho de banda constantes' },
  ] },
];
