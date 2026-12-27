export const comparisons = [
  { id: 'user-role', a: 'Usuario IAM', b: 'Rol IAM', tip: 'El usuario tiene **su propia llave**. El rol es un **pase prestado** que vence.', facts: [
    { topic: 'Credenciales', a: 'Contraseña o access keys de larga duración', b: 'Credenciales temporales de STS' },
    { topic: 'Quién lo usa', a: 'Una sola persona o aplicación', b: 'Quien la trust policy permita' },
    { topic: 'Cuándo', a: 'Casos puntuales que no admiten credenciales temporales', b: 'Servicios de AWS y acceso entre cuentas' },
  ] },
  { id: 'identity-resource', a: 'Política de identidad', b: 'Política de recurso', tip: 'Una va **en el pase** de la persona. La otra está pegada **en la puerta**.', facts: [
    { topic: 'Dónde se pone', a: 'En un usuario, grupo o rol', b: 'En el recurso, como un bucket o una cola' },
    { topic: 'Principal', a: 'No lleva Principal: es quien tiene la política', b: 'Lleva Principal: indica quién puede entrar' },
    { topic: 'Pregunta que responde', a: '¿Qué puede hacer esta identidad?', b: '¿Quién puede usar este recurso?' },
  ] },
  { id: 'scp-iam', a: 'SCP', b: 'Política de IAM', tip: 'La SCP es un **techo**: limita, pero nunca da permisos.', facts: [
    { topic: 'Alcance', a: 'Cuentas u OU de una organización', b: 'Un usuario, grupo o rol' },
    { topic: 'Permisos', a: 'Solo marca el máximo permitido', b: 'Puede conceder permisos' },
    { topic: 'Usuario root', a: 'Limita al root de las cuentas miembro', b: 'No puede limitar al root' },
  ] },
  { id: 'secrets-parameters', a: 'Secrets Manager', b: 'Parameter Store', tip: '¿Piden **rotación automática**? Secrets Manager. ¿Configuración simple y barata? Parameter Store.', facts: [
    { topic: 'Rotación', a: 'Rotación automática integrada', b: 'Sin rotación integrada' },
    { topic: 'Precio', a: 'Cobra por cada secreto y por las llamadas', b: 'Su nivel estándar no tiene costo adicional' },
    { topic: 'Pensado para', a: 'Credenciales, como la contraseña de RDS', b: 'Configuración general, también con valores cifrados' },
  ] },
  { id: 'guardduty-inspector', a: 'GuardDuty', b: 'Inspector', tip: 'GuardDuty es la **cámara** que ve algo raro. Inspector es el **técnico** que encuentra una cerradura rota.', facts: [
    { topic: 'Qué busca', a: 'Actividad sospechosa', b: 'Vulnerabilidades conocidas en el software' },
    { topic: 'Qué analiza', a: 'CloudTrail, VPC Flow Logs y consultas DNS', b: 'EC2, imágenes de contenedor y Lambda' },
    { topic: 'Ejemplo', a: 'Una EC2 habla con un servidor malicioso', b: 'Una librería necesita un parche' },
  ] },
];
