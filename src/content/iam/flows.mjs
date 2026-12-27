// Security scenarios. Step fields are described in ../vpc/flows.mjs.
const accountMap = {
  label: 'Mapa de una cuenta de AWS: identidad, decisión y recursos', height: 392,
  boxes: [
    { kind: 'vpc', x: 8, y: 72, w: 336, h: 314 },
    { kind: 'public', x: 20, y: 100, w: 320, h: 76 },
    { kind: 'private', x: 20, y: 192, w: 320, h: 78 },
    { kind: 'private', x: 20, y: 286, w: 320, h: 80 },
  ],
  tags: [[338, 92, 'Cuenta de AWS', 'end'], [28, 170, 'Identidad'], [28, 264, 'Decisión'], [28, 360, 'Recursos']],
  nodes: {
    ana: { kind: 'person', x: 80, y: 24, label: 'Ana' },
    hacker: { kind: 'hacker', x: 276, y: 24, label: 'Atacante' },
    iam: { kind: 'iam', x: 80, y: 136, label: 'IAM' },
    sts: { kind: 'sts', x: 180, y: 136, label: 'STS' },
    ec2: { kind: 'ec2', x: 280, y: 136, label: 'EC2' },
    policy: { kind: 'policy', x: 180, y: 230, label: 'Políticas' },
    s3: { kind: 's3', x: 98, y: 328, label: 'S3' },
    kms: { kind: 'kms', x: 262, y: 328, label: 'KMS' },
  },
  edges: [
    { from: 'ana', to: 'iam' }, { from: 'iam', to: 'policy' }, { from: 'sts', to: 'ec2' }, { from: 'ec2', to: 'policy' },
    { from: 'policy', to: 's3' }, { from: 's3', to: 'kms' },
    { from: 'hacker', to: 'policy', hidden: true, via: [[352, 24], [352, 230]] },
  ],
  info: [['authn', 'Autenticación'], ['authz', 'Autorización'], ['account', 'Cuenta de AWS']],
};

const crossAccountMap = {
  label: 'Mapa de dos cuentas de AWS conectadas por STS', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 14, w: 332, h: 126 }, { kind: 'private', x: 14, y: 244, w: 332, h: 134 }],
  tags: [[334, 38, 'Cuenta A', 'end'], [334, 266, 'Cuenta B', 'end']],
  nodes: {
    dev: { kind: 'person', x: 80, y: 84, label: 'Dev' },
    sts: { kind: 'sts', x: 80, y: 193, label: 'STS' },
    role: { kind: 'role', x: 80, y: 316, label: 'Rol' },
    s3: { kind: 's3', x: 270, y: 316, label: 'S3' },
  },
  edges: [{ from: 'dev', to: 'sts' }, { from: 'sts', to: 'role' }, { from: 'dev', to: 's3' }],
  info: [['account', 'Cuenta de AWS'], ['trust', 'Trust policy']],
};

const edgeMap = {
  label: 'Mapa de una web protegida desde el borde de AWS', height: 392,
  boxes: [{ kind: 'public', x: 14, y: 58, w: 332, h: 134 }, { kind: 'vpc', x: 14, y: 212, w: 196, h: 170 }],
  tags: [[26, 184, 'Borde de AWS'], [26, 374, 'Tu VPC']],
  nodes: {
    client: { kind: 'person', x: 84, y: 24, label: 'Clienta' },
    hacker: { kind: 'hacker', x: 276, y: 24, label: 'Atacante' },
    cloudfront: { kind: 'cloudfront', x: 180, y: 92, label: 'CloudFront' },
    waf: { kind: 'waf', x: 180, y: 158, label: 'WAF' },
    alb: { kind: 'alb', x: 112, y: 248, label: 'ALB' },
    app: { kind: 'ec2', x: 112, y: 334, label: 'App' },
    secrets: { kind: 'secrets', x: 284, y: 334, label: 'Secrets' },
  },
  edges: [
    { from: 'client', to: 'cloudfront' }, { from: 'hacker', to: 'cloudfront' }, { from: 'cloudfront', to: 'waf' },
    { from: 'waf', to: 'alb' }, { from: 'alb', to: 'app' }, { from: 'app', to: 'secrets' },
  ],
  info: [['shield', 'AWS Shield'], ['vpc', 'VPC']],
};

export const flows = [
  {
    id: 'policy-evaluation', map: accountMap,
    title: 'Ana pide un archivo',
    summary: 'Primero quién eres, después qué puedes hacer.',
    steps: [
      { at: 'ana', msg: 'informe.pdf', text: 'Ana quiere abrir un informe guardado en S3. AWS empieza con la puerta cerrada: es el **implicit deny**.' },
      { at: 'iam', msg: 'soy Ana', text: 'Ana demuestra quién es con su contraseña y un código **MFA**. Eso es **autenticación**.', check: { kind: 'mfa', text: 'Contraseña y código correctos', ok: true } },
      { at: 'policy', msg: 'informe.pdf', text: 'AWS reúne todas las políticas que se aplican. Primero busca un **Deny explícito**.', check: { kind: 'policy', text: 'No hay ningún Deny', ok: true } },
      { at: 'policy', jump: true, msg: 'informe.pdf', text: 'Después busca un permiso. El grupo de Ana tiene uno para leer esos informes.', check: { kind: 'policy', text: 'Allow s3:GetObject en informes/*', ok: true } },
      { at: 's3', msg: '200 OK', text: 'Sin Deny y con un Allow, la petición pasa. Decidir qué puede hacer Ana es **autorización**.' },
    ],
    whatIf: {
      question: '¿Qué pasa si Ana es administradora, pero la política del bucket le niega el acceso?',
      options: ['Se bloquea: un Deny explícito siempre gana', 'Entra, porque ser administradora pesa más', 'Entra, pero solo para leer'],
      why: 'El orden es: **Deny explícito**, luego **Allow** y, si no hay nada, **Deny implícito**.',
      steps: [
        { at: 'ana', msg: 'informe.pdf', text: 'Ana tiene la política AdministratorAccess y pide el informe.' },
        { at: 'policy', via: 'iam', msg: 'informe.pdf', text: 'Su política de identidad le permite todo. Pero AWS también revisa la política del bucket.', check: { kind: 'policy', text: 'Allow * en su identidad', ok: true } },
        { at: 's3', blocked: true, msg: 'informe.pdf', fail: 'AccessDenied', text: 'La **bucket policy** tiene un Deny para Ana. Agregar más Allow no sirve. Solución: quitar o acotar ese **Deny**.', check: { kind: 'policy', text: 'Deny s3:GetObject para Ana', ok: false } },
      ],
    },
  },
  {
    id: 'ec2-role', map: accountMap,
    title: 'Una EC2 usa un rol',
    summary: 'Leer S3 sin guardar ninguna contraseña en el servidor.',
    steps: [
      { at: 'ec2', msg: '¿fotos?', text: 'Tu app en EC2 necesita leer fotos de S3. No tiene ninguna clave guardada.' },
      { at: 'sts', msg: '¿credenciales?', text: 'La EC2 tiene un **rol de IAM**. Con él se obtienen credenciales del servicio **STS**.', check: { kind: 'trust', text: 'El rol confía en ec2.amazonaws.com', ok: true } },
      { at: 'ec2', msg: 'pase temporal', text: 'La app recibe **credenciales temporales**. Se renuevan solas antes de vencer.' },
      { at: 'policy', msg: 'foto.jpg', text: 'Ahora pide la foto usando ese pase. AWS revisa los permisos del rol.', check: { kind: 'policy', text: 'Allow s3:GetObject en fotos/*', ok: true } },
      { at: 's3', msg: '200 OK', text: 'La foto se entrega. Si roban el pase, vence pronto. Si el examen dice **EC2 necesita acceso a…**, piensa en un **rol**.' },
    ],
    whatIf: {
      question: '¿Qué pasa si guardas access keys en el código y alguien las copia?',
      options: ['Puede usarlas hasta que las desactives', 'Dejan de funcionar fuera de tu EC2', 'Vencen solas después de una hora'],
      why: 'Las access keys de un usuario IAM son **de larga duración**: no vencen solas y, por defecto, funcionan desde cualquier lugar.',
      steps: [
        { at: 'ec2', msg: 'claves fijas', text: 'La app funciona con access keys escritas en el código. Parece que todo va bien.' },
        { at: 'hacker', jump: true, msg: 'claves copiadas', text: 'El código termina en un repositorio público y alguien copia las claves.', check: { kind: 'alert', text: 'Claves expuestas', ok: false } },
        { at: 'policy', msg: 'claves copiadas', text: 'Para AWS, la petición es válida: está firmada con **tus** claves.', check: { kind: 'alert', text: 'Claves válidas, persona equivocada', ok: false } },
        { at: 's3', msg: 'tus fotos', text: 'Descarga tus archivos. Solución: **desactiva las claves**, revisa CloudTrail y usa un **rol**.', check: { kind: 'alert', text: 'Datos expuestos', ok: false } },
      ],
    },
  },
  {
    id: 'cross-account', map: crossAccountMap,
    title: 'Entrar en otra cuenta',
    summary: 'Un pase de visita en lugar de otro usuario.',
    steps: [
      { at: 'dev', msg: '¿puedo entrar?', text: 'Un desarrollador de la cuenta A necesita un bucket de la cuenta B. No hace falta crearle otro usuario.' },
      { at: 'sts', msg: 'AssumeRole', text: 'Pide asumir un rol de la cuenta B con **sts:AssumeRole**. Su propia cuenta debe permitírselo.', check: { kind: 'policy', text: 'Cuenta A: Allow sts:AssumeRole', ok: true } },
      { at: 'role', msg: 'AssumeRole', text: 'El rol tiene una **trust policy**: la lista de quién puede usarlo.', check: { kind: 'trust', text: 'Confía en la cuenta A', ok: true } },
      { at: 'dev', via: 'sts', msg: 'pase temporal', text: 'STS le entrega un pase temporal. Mientras lo usa, tiene los permisos **del rol**, no los suyos.' },
      { at: 's3', msg: '200 OK', text: 'Entra al bucket de la cuenta B. Cuando el pase vence, se acabó la visita.', check: { kind: 'policy', text: 'El rol permite s3:GetObject', ok: true } },
    ],
    whatIf: {
      question: '¿Qué pasa si la trust policy del rol no incluye a la cuenta A?',
      options: ['STS rechaza la petición', 'Funciona, porque la cuenta A sí lo permite', 'Entra con permisos de solo lectura'],
      why: 'Entre cuentas hacen falta **los dos lados**: A permite pedir el rol y B confía en A.',
      steps: [
        { at: 'dev', msg: 'AssumeRole', text: 'El desarrollador pide el rol de la cuenta B.' },
        { at: 'sts', msg: 'AssumeRole', text: 'En su cuenta tiene permiso para pedirlo. La primera mitad está bien.', check: { kind: 'policy', text: 'Cuenta A: Allow sts:AssumeRole', ok: true } },
        { at: 'role', blocked: true, msg: 'AssumeRole', fail: 'AccessDenied', text: 'La cuenta B no lo reconoce. Solución: agregar la cuenta A como **Principal** en la **trust policy** del rol.', check: { kind: 'trust', text: 'La cuenta A no está en la lista', ok: false } },
      ],
    },
  },
  {
    id: 'kms-decrypt', map: accountMap,
    title: 'Abrir un archivo cifrado',
    summary: 'S3 guarda la caja y KMS cuida la llave.',
    steps: [
      { at: 'ec2', msg: 'contrato.pdf', text: 'Tu app quiere leer un contrato guardado en S3 y cifrado con **SSE-KMS**.' },
      { at: 'policy', msg: 'contrato.pdf', text: 'Primer permiso: leer el objeto.', check: { kind: 'policy', text: 'Allow s3:GetObject', ok: true } },
      { at: 's3', msg: 'está cifrado', text: 'S3 encuentra el contrato, pero está cerrado. A su lado guarda una **data key**, también cifrada.' },
      { at: 'kms', msg: 'data key', text: 'S3 le pide a KMS que abra la data key. Segundo permiso: KMS comprueba que **la app** pueda usar la clave.', check: { kind: 'kms', text: 'Allow kms:Decrypt', ok: true } },
      { at: 's3', msg: 'data key abierta', text: 'KMS devuelve la data key lista para usar. La **clave principal** nunca sale de KMS sin cifrar.' },
      { at: 'ec2', via: 'policy', msg: 'contrato.pdf', text: 'S3 descifra el contrato y lo entrega. El uso de la clave queda registrado en **CloudTrail**.' },
    ],
    whatIf: {
      question: '¿Qué pasa si el rol puede leer el bucket, pero no usar la clave de KMS?',
      options: ['Recibe AccessDenied', 'Recibe el archivo todavía cifrado', 'S3 lo descifra con otra clave'],
      why: 'Con SSE-KMS necesitas **dos permisos**: uno para el objeto y otro para la clave.',
      steps: [
        { at: 'ec2', msg: 'contrato.pdf', text: 'La app pide el contrato con su rol.' },
        { at: 's3', via: 'policy', msg: 'contrato.pdf', text: 'Puede leer el bucket. Por eso este error confunde tanto.', check: { kind: 'policy', text: 'Allow s3:GetObject', ok: true } },
        { at: 'kms', blocked: true, msg: 'data key', fail: 'AccessDenied', text: 'KMS no permite usar la clave. Solución: dar **kms:Decrypt** al rol y revisar la política de la clave.', check: { kind: 'kms', text: 'Falta kms:Decrypt', ok: false } },
      ],
    },
  },
  {
    id: 'edge-protection', map: edgeMap,
    title: 'Una web con varias capas',
    summary: 'Cada capa detiene un tipo distinto de problema.',
    steps: [
      { at: 'client', msg: 'GET /', text: 'Una clienta entra a tu tienda. Su petición llega al punto de AWS más cercano.' },
      { at: 'cloudfront', msg: 'GET /', text: '**CloudFront** recibe el tráfico lejos de tus servidores. **Shield Standard** ya lo protege de los DDoS más comunes, sin costo adicional.', check: { kind: 'shield', text: 'Tráfico normal', ok: true } },
      { at: 'waf', msg: 'GET /', text: '**AWS WAF** lee el contenido de la petición web y lo compara con tus reglas.', check: { kind: 'waf', text: 'Ninguna regla la bloquea', ok: true } },
      { at: 'alb', msg: 'GET /', text: 'El balanceador la recibe por HTTPS. **ACM** entrega y renueva el certificado.', check: { kind: 'cert', text: 'Cifrado en tránsito', ok: true } },
      { at: 'app', msg: '¿contraseña?', text: 'La app debe consultar la base de datos, pero la contraseña no está en el código.' },
      { at: 'secrets', msg: '¿contraseña?', text: 'Se la pide a **Secrets Manager** usando su rol. Ese servicio también puede **rotarla** automáticamente.', check: { kind: 'policy', text: 'Allow secretsmanager:GetSecretValue', ok: true } },
      { at: 'client', via: ['app', 'alb', 'waf', 'cloudfront'], msg: '200 OK', text: 'La clienta ve la tienda. Varias capas pequeñas forman una **defense in depth**.' },
    ],
    whatIf: {
      question: '¿Qué pasa si alguien intenta una SQL injection y WAF tiene una regla para eso?',
      options: ['WAF la bloquea antes de que llegue a tu app', 'La detiene el Security Group', 'La elimina Shield Standard'],
      why: 'El Security Group mira **puertos y orígenes**, no el contenido. Shield se ocupa de los **DDoS**. WAF lee la petición web.',
      steps: [
        { at: 'hacker', msg: "' OR 1=1", text: 'Un atacante escribe código SQL en el buscador de tu tienda.' },
        { at: 'cloudfront', msg: "' OR 1=1", text: 'Es una sola petición, no una avalancha. Para Shield no hay nada raro.', check: { kind: 'shield', text: 'No es un ataque DDoS', ok: true } },
        { at: 'waf', blocked: true, msg: "' OR 1=1", fail: '403', text: 'WAF reconoce el patrón y la bloquea. Tu app ni se entera. En el examen: **SQL injection** o **XSS** apuntan a **WAF**.', check: { kind: 'waf', text: 'Coincide con la regla de SQL injection', ok: false } },
      ],
    },
  },
];
