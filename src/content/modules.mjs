// Every module exposes the same shape. To add one, create its folder and list it here.
import * as vpcFlows from './vpc/flows.mjs';
import * as vpcStations from './vpc/stations.mjs';
import * as vpcChallenges from './vpc/challenges.mjs';
import * as vpcComparisons from './vpc/comparisons.mjs';
import * as vpcQuestions from './vpc/questions.mjs';
import * as vpcTerms from './vpc/terms.mjs';
import * as vpcScenes from './vpc/scenes.mjs';
import * as iamFlows from './iam/flows.mjs';
import * as iamStations from './iam/stations.mjs';
import * as iamChallenges from './iam/challenges.mjs';
import * as iamComparisons from './iam/comparisons.mjs';
import * as iamQuestions from './iam/questions.mjs';
import * as iamTerms from './iam/terms.mjs';
import * as iamScenes from './iam/scenes.mjs';
import * as resilienceFlows from './resilience/flows.mjs';
import * as resilienceStations from './resilience/stations.mjs';
import * as resilienceChallenges from './resilience/challenges.mjs';
import * as resilienceComparisons from './resilience/comparisons.mjs';
import * as resilienceQuestions from './resilience/questions.mjs';
import * as resilienceTerms from './resilience/terms.mjs';
import * as resilienceScenes from './resilience/scenes.mjs';
import * as dataFlows from './data/flows.mjs';
import * as dataStations from './data/stations.mjs';
import * as dataChallenges from './data/challenges.mjs';
import * as dataComparisons from './data/comparisons.mjs';
import * as dataQuestions from './data/questions.mjs';
import * as dataTerms from './data/terms.mjs';
import * as dataScenes from './data/scenes.mjs';
import * as serverlessFlows from './serverless/flows.mjs';
import * as serverlessStations from './serverless/stations.mjs';
import * as serverlessChallenges from './serverless/challenges.mjs';
import * as serverlessComparisons from './serverless/comparisons.mjs';
import * as serverlessQuestions from './serverless/questions.mjs';
import * as serverlessTerms from './serverless/terms.mjs';
import * as serverlessScenes from './serverless/scenes.mjs';
import * as movementFlows from './movement/flows.mjs';
import * as movementStations from './movement/stations.mjs';
import * as movementChallenges from './movement/challenges.mjs';
import * as movementComparisons from './movement/comparisons.mjs';
import * as movementQuestions from './movement/questions.mjs';
import * as movementTerms from './movement/terms.mjs';
import * as movementScenes from './movement/scenes.mjs';
import * as operationsFlows from './operations/flows.mjs';
import * as operationsStations from './operations/stations.mjs';
import * as operationsChallenges from './operations/challenges.mjs';
import * as operationsComparisons from './operations/comparisons.mjs';
import * as operationsQuestions from './operations/questions.mjs';
import * as operationsTerms from './operations/terms.mjs';
import * as operationsScenes from './operations/scenes.mjs';

export const modules = [
  { id: 'vpc', title: 'Redes y VPC', short: 'Redes', intro: 'Mira cómo viaja cada petición y luego ponte a prueba.', ...vpcFlows, ...vpcStations, ...vpcChallenges, ...vpcComparisons, ...vpcQuestions, ...vpcTerms, ...vpcScenes },
  { id: 'iam', title: 'IAM y seguridad', short: 'Seguridad', intro: 'Descubre quién puede entrar, con qué permiso y qué lo detiene.', ...iamFlows, ...iamStations, ...iamChallenges, ...iamComparisons, ...iamQuestions, ...iamTerms, ...iamScenes },
  { id: 'resilience', title: 'Alta disponibilidad', short: 'Disponibilidad', intro: 'Aprende a resistir picos y fallas sin perder nada.', ...resilienceFlows, ...resilienceStations, ...resilienceChallenges, ...resilienceComparisons, ...resilienceQuestions, ...resilienceTerms, ...resilienceScenes },
  { id: 'data', title: 'Datos y costos', short: 'Datos y costos', intro: 'Elige dónde guardar cada dato y cuánto pagar por él.', ...dataFlows, ...dataStations, ...dataChallenges, ...dataComparisons, ...dataQuestions, ...dataTerms, ...dataScenes },
  { id: 'serverless', title: 'Serverless y contenedores', short: 'Serverless', intro: 'Tu código aparece cuando hace falta y luego se va.', ...serverlessFlows, ...serverlessStations, ...serverlessChallenges, ...serverlessComparisons, ...serverlessQuestions, ...serverlessTerms, ...serverlessScenes },
  { id: 'movement', title: 'Datos en movimiento', short: 'Movimiento', intro: 'Lleva datos de un lugar a otro sin detener tu negocio.', ...movementFlows, ...movementStations, ...movementChallenges, ...movementComparisons, ...movementQuestions, ...movementTerms, ...movementScenes },
  { id: 'operations', title: 'Operación y arquitectura', short: 'Operación', intro: 'Dirige, repara y repite tus sistemas sin sobresaltos.', ...operationsFlows, ...operationsStations, ...operationsChallenges, ...operationsComparisons, ...operationsQuestions, ...operationsTerms, ...operationsScenes },
];
