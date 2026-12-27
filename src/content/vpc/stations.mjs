// What each place on the map is. `like` is the everyday analogy: the VPC is a gated neighborhood.
export const stations = {
  internet: { name: 'Internet', like: 'La ciudad: cualquiera puede pasar por ahí.', does: 'Todo lo que está fuera de tu red: usuarios, otras páginas y APIs.', exam: 'Si algo no debe estar expuesto, no debe ser accesible desde aquí.' },
  igw: { name: 'Internet Gateway', like: 'La puerta principal del condominio.', does: 'Conecta tu VPC con Internet, en ambos sentidos.', exam: 'Una subred es pública cuando su tabla de rutas apunta a él.' },
  nat: { name: 'NAT Gateway', like: 'Un mensajero que sale por ti y vuelve con el encargo.', does: 'Permite que los recursos privados salgan a Internet sin que nadie de fuera inicie una conexión hacia ellos.', exam: 'El NAT público va en una subred pública. Si es zonal, crea uno por zona.' },
  alb: { name: 'Application Load Balancer', like: 'El recepcionista: recibe a todos y los manda con quien esté libre.', does: 'Reparte las peticiones HTTP y HTTPS entre servidores sanos.', exam: 'Si piden enrutar según la URL o el dominio, piensa en ALB.' },
  ec2: { name: 'Amazon EC2', like: 'Una oficina con alguien trabajando dentro.', does: 'Es un servidor virtual donde corre tu aplicación.', exam: 'Ponla en una subred privada y deja que el balanceador dé la cara.' },
  rds: { name: 'Amazon RDS', like: 'La bóveda: solo entra quien tiene permiso.', does: 'Es una base de datos relacional administrada por AWS.', exam: 'Multi-AZ da disponibilidad. Las réplicas de lectura dan rendimiento.' },
  endpoint: { name: 'Gateway Endpoint', like: 'Un túnel privado directo al almacén.', does: 'Lleva el tráfico a S3 o DynamoDB sin NAT ni Internet Gateway.', exam: 'Acceso privado a S3 desde la VPC al menor costo: esta es la respuesta.' },
  s3: { name: 'Amazon S3', like: 'Un almacén enorme, fuera del condominio.', does: 'Guarda archivos de cualquier tipo. No vive dentro de tu VPC.', exam: 'Por estar fuera de la VPC, necesitas un camino para llegar a él.' },
  vpc: { name: 'VPC', like: 'Tu condominio cerrado dentro de la ciudad.', does: 'Es tu red privada en AWS. Abarca una región y tú decides quién entra.', exam: 'Elige un rango CIDR que no se superponga con otras redes.' },
  public: { icon: 'subnet', name: 'Subred pública', like: 'Los locales que dan a la calle.', does: 'Tiene una ruta al Internet Gateway. Aquí van el balanceador y el NAT.', exam: 'La hace pública su ruta, no su nombre.' },
  private: { icon: 'subnet', name: 'Subred privada', like: 'Las casas del interior, sin puerta a la calle.', does: 'No tiene ruta directa al Internet Gateway. Aquí van la app y los datos.', exam: 'Para salir a Internet por IPv4 necesita un NAT.' },
  zone: { name: 'Zona de disponibilidad', like: 'Dos condominios gemelos con luz independiente.', does: 'Son centros de datos separados dentro de una región. Si uno falla, el otro sigue.', exam: 'Alta disponibilidad casi siempre significa usar dos zonas o más.' },
};
