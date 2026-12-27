export const comparisons = [
  { id: 'lambda-fargate', a: 'Lambda', b: 'Fargate', tip: 'Tarea **corta que responde a un evento**: Lambda. Proceso **continuo o en contenedor largo**: Fargate.', facts: [
    { topic: 'Duración', a: 'Hasta 30 minutos por ejecución', b: 'Sin ese límite: puede estar siempre encendido' },
    { topic: 'Qué pagas', a: 'Peticiones y tiempo de ejecución', b: 'vCPU y memoria mientras la tarea está encendida' },
    { topic: 'Cómo escala', a: 'Crea una copia por cada petición simultánea', b: 'ECS o EKS agrega tareas o pods' },
  ] },
  { id: 'ecs-eks', a: 'ECS', b: 'EKS', tip: '¿Dice **Kubernetes**? EKS. ¿Solo contenedores y lo más simple? **ECS**.', facts: [
    { topic: 'Qué es', a: 'El orquestador propio de AWS', b: 'Kubernetes administrado' },
    { topic: 'Pista del examen', a: 'La opción más simple para contenedores en AWS', b: 'Open source, portable o manifiestos existentes' },
    { topic: 'Unidad que ejecuta', a: 'Task (tarea)', b: 'Pod' },
  ] },
  { id: 'rest-http', a: 'REST API', b: 'HTTP API', tip: 'HTTP API es **más barata y simple**. REST API tiene **más funciones**.', facts: [
    { topic: 'Límites por cliente', a: 'Tiene API keys y usage plans', b: 'No ofrece usage plans' },
    { topic: 'Precio', a: 'Más alto', b: 'Más bajo: la opción económica' },
    { topic: 'Caché y WAF', a: 'Permite caché propia y AWS WAF', b: 'No incluye caché ni WAF directo' },
  ] },
  { id: 'reserved-provisioned', a: 'Reserved concurrency', b: 'Provisioned concurrency', tip: 'Reserved pone un **límite**. Provisioned elimina la **espera**.', facts: [
    { topic: 'Para qué', a: 'Separar capacidad y poner un máximo de copias', b: 'Tener copias ya iniciadas' },
    { topic: 'Problema que resuelve', a: 'Una función que acapara o satura la base', b: 'Los cold starts' },
    { topic: 'Costo', a: 'No tiene costo adicional', b: 'Pagas por mantener las copias listas' },
  ] },
  { id: 'edge-functions', a: 'CloudFront Functions', b: 'Lambda@Edge', tip: 'Cambio **mínimo y masivo**: CloudFront Functions. Lógica **más pesada**: Lambda@Edge.', facts: [
    { topic: 'Tarea típica', a: 'Cambiar encabezados o redirigir en menos de un milisegundo', b: 'Leer el cuerpo de la petición o llamar a otros servicios' },
    { topic: 'Lenguajes', a: 'Solo JavaScript', b: 'Node.js y Python' },
    { topic: 'Dónde actúa', a: 'Solo entre el usuario y CloudFront', b: 'También entre CloudFront y el origen' },
  ] },
];
