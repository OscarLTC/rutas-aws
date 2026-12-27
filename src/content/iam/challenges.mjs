export const challenges = [
  {
    id: 'lambda-table', title: 'Lambda lee una tabla',
    brief: 'Una función Lambda debe leer una sola tabla de DynamoDB. No puede haber claves guardadas.',
    stations: ['Función Lambda', { answer: 'Rol de ejecución' }, { answer: 'Política de lectura para esa tabla' }, 'Tabla de DynamoDB'],
    decoys: ['Access keys en variables de entorno', 'Política AdministratorAccess'],
    why: 'El rol entrega credenciales temporales y la política sigue **least privilege**: solo lectura y solo esa tabla.',
  },
  {
    id: 'workforce-sso', title: 'Un acceso para 30 cuentas',
    brief: 'Los empleados están en Active Directory y deben entrar a 30 cuentas de AWS con un solo inicio de sesión.',
    stations: ['Active Directory', { answer: 'IAM Identity Center' }, { answer: 'Permission sets' }, '30 cuentas de AWS'],
    decoys: ['Un usuario IAM en cada cuenta', 'Amazon Cognito'],
    why: '**IAM Identity Center** centraliza el acceso de los empleados. **Cognito** es para los usuarios de tu aplicación.',
  },
  {
    id: 'mobile-upload', title: 'Fotos desde una app móvil',
    brief: 'Miles de usuarios inician sesión en tu app y suben fotos directamente a su carpeta en S3.',
    stations: ['Usuario de la app', { answer: 'Cognito user pool' }, { answer: 'Cognito identity pool' }, { answer: 'Credenciales temporales' }, 'S3'],
    decoys: ['Un usuario IAM por persona', 'IAM Identity Center'],
    why: 'El **user pool** comprueba quién es. El **identity pool** cambia ese inicio de sesión por credenciales temporales de AWS.',
  },
  {
    id: 'region-guardrail', title: 'Prohibir otras regiones',
    brief: 'Nadie en las cuentas de desarrollo debe crear servidores fuera de una región, ni siquiera sus administradores.',
    stations: ['AWS Organizations', { answer: 'OU de desarrollo' }, { answer: 'SCP con Deny por región' }, 'Cuentas de desarrollo'],
    decoys: ['Grupo de IAM', 'Security Group'],
    why: 'Una **SCP** pone un límite a toda la OU, incluidos sus administradores. No afecta a la **management account**.',
  },
  {
    id: 'password-rotation', title: 'Contraseña que cambia sola',
    brief: 'Una app en ECS usa RDS. La contraseña debe rotar automáticamente y no puede estar en la imagen.',
    stations: ['App en ECS', { answer: 'Rol de la tarea' }, { answer: 'Secrets Manager con rotación' }, 'RDS'],
    decoys: ['Contraseña en el Dockerfile', 'Archivo público en S3'],
    why: 'La app usa su rol para leer el secreto. **Secrets Manager** cambia la contraseña en RDS y guarda la nueva.',
  },
];
