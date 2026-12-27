export const terms = [
  ['Least privilege', 'Privilegio mínimo', 'Dar solo los permisos necesarios. Suele ser la respuesta correcta.'],
  ['Authentication / Authorization', 'Autenticación / autorización', 'Quién eres / qué puedes hacer.'],
  ['Assume a role', 'Asumir un rol', 'Usar sus permisos por un tiempo.'],
  ['Trust policy', 'Política de confianza', 'Dice quién puede asumir un rol.'],
  ['Explicit deny', 'Denegación explícita', 'Un Deny escrito en una política. Siempre gana.'],
  ['Principal', 'Quien hace la petición', 'Una persona, un rol, una cuenta o un servicio.'],
  ['Guardrail', 'Límite de seguridad', 'Suele apuntar a SCP y AWS Organizations.'],
  ['Encryption at rest / in transit', 'Cifrado en reposo / en tránsito', 'Datos guardados (KMS) / datos en camino (TLS).'],
  ['Long-term credentials', 'Credenciales de larga duración', 'Las access keys. Evítalas si puedes usar un rol.'],
  ['Workforce identities', 'Identidades de empleados', 'Pista para IAM Identity Center.'],
  ['Compliance', 'Cumplimiento de normas', 'Para revisar configuraciones, piensa en AWS Config.'],
  ['Defense in depth', 'Defensa por capas', 'Varios controles, por si uno falla.'],
];
