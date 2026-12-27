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

export const modules = [
  { id: 'vpc', title: 'Redes y VPC', short: 'Redes', intro: 'Mira cómo viaja cada petición y luego ponte a prueba.', ...vpcFlows, ...vpcStations, ...vpcChallenges, ...vpcComparisons, ...vpcQuestions, ...vpcTerms, ...vpcScenes },
  { id: 'iam', title: 'IAM y seguridad', short: 'Seguridad', intro: 'Descubre quién puede entrar, con qué permiso y qué lo detiene.', ...iamFlows, ...iamStations, ...iamChallenges, ...iamComparisons, ...iamQuestions, ...iamTerms, ...iamScenes },
  { id: 'resilience', title: 'Alta disponibilidad', short: 'Disponibilidad', intro: 'Aprende a resistir picos y fallas sin perder nada.', ...resilienceFlows, ...resilienceStations, ...resilienceChallenges, ...resilienceComparisons, ...resilienceQuestions, ...resilienceTerms, ...resilienceScenes },
  { id: 'data', title: 'Datos y costos', short: 'Datos y costos', intro: 'Elige dónde guardar cada dato y cuánto pagar por él.', ...dataFlows, ...dataStations, ...dataChallenges, ...dataComparisons, ...dataQuestions, ...dataTerms, ...dataScenes },
];
