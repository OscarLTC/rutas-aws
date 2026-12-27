// The section order of the video course, mapped to the content of this app.
// flows go before the lectures; challenges and comparisons go after them; questions feed the section review.
// `missing` names what the section covers and the app does not. A test checks that every item has a section.
const section = (id, title, items = {}) => ({ id: String(id), title, flows: [], challenges: [], comparisons: [], questions: [], ...items });

export const course = [
  section(4, 'IAM y línea de comandos', { flows: ['policy-evaluation'], comparisons: ['user-role'], questions: ['root-user', 'explicit-deny', 'group-permissions'] }),
  section(5, 'EC2: lo básico', { flows: ['ec2-role', 'purchase-options'], challenges: ['cheap-batch'], comparisons: ['spot-savings'], questions: ['oversized-instances'] }),
  section(6, 'EC2: nivel arquitecto', { missing: 'placement groups, interfaces de red (ENI) e hibernación' }),
  section(7, 'Discos y archivos de EC2', { comparisons: ['ebs-efs'], questions: ['high-iops', 'temporary-disk', 'shared-files'] }),
  section(8, 'Balanceo y escalado', { flows: ['scale-out'], comparisons: ['alb-nlb'], questions: ['known-peak', 'instance-minimum'] }),
  section(9, 'RDS, Aurora y ElastiCache', { flows: ['zone-failure', 'shared-session'], challenges: ['reports-database'], comparisons: ['multiaz-replica'], questions: ['repeated-queries', 'variable-database', 'lambda-connections', 'aurora-global', 'accidental-delete'] }),
  section(10, 'Route 53', { flows: ['region-failover'], missing: 'las políticas de enrutamiento de Route 53, una por una' }),
  section(11, 'Arquitecturas clásicas', { flows: ['web-request'], challenges: ['classic-web'] }),
  section(12, 'S3: introducción', { flows: ['storage-lifecycle'], comparisons: ['ia-glacier'], questions: ['unknown-pattern', 'legal-archive', 'recreatable-data', 'bucket-replication'] }),
  section(13, 'S3 avanzado', { questions: ['far-uploads'], missing: 'los eventos de S3 y S3 Batch Operations' }),
  section(14, 'Seguridad de S3', { flows: ['kms-decrypt'], questions: ['public-bucket', 'private-content', 'write-once'] }),
  section(15, 'CloudFront y Global Accelerator', { flows: ['edge-cache'], challenges: ['private-static-site', 'global-failover'] }),
  section(16, 'Más almacenamiento', { challenges: ['office-files'], questions: ['windows-share', 'hpc-storage'], missing: 'Snow Family, Storage Gateway y Transfer Family' }),
  section(17, 'Desacoplar: SQS, SNS y Kinesis', { flows: ['queue-buffer', 'fan-out'], challenges: ['order-spike', 'ordered-payments'], comparisons: ['sqs-sns', 'standard-fifo'], questions: ['duplicate-processing', 'long-polling', 'worker-metric'], missing: 'Kinesis y Amazon MQ' }),
  section(18, 'Contenedores', { missing: 'ECS, Fargate, ECR y EKS' }),
  section(19, 'Serverless', { flows: ['partition-key'], challenges: ['lambda-table', 'microsecond-reads', 'order-workflow'], questions: ['app-login', 'dynamodb-global'], missing: 'API Gateway y Lambda a fondo' }),
  section(20, 'Arquitecturas serverless', { challenges: ['mobile-upload'], missing: 'un sitio y una app serverless completos' }),
  section(21, 'Bases de datos en AWS', { comparisons: ['rds-dynamodb'], missing: 'Neptune, DocumentDB y Keyspaces' }),
  section(22, 'Datos y análisis', { flows: ['query-lake'], comparisons: ['athena-redshift'], missing: 'EMR, OpenSearch, QuickSight y Lake Formation' }),
  section(23, 'Machine learning', { missing: 'Rekognition, Comprehend, Textract y SageMaker AI' }),
  section(24, 'Monitoreo y auditoría', { questions: ['audit-api', 'config-compliance', 'event-routing'] }),
  section(25, 'IAM avanzado', { flows: ['cross-account'], challenges: ['workforce-sso', 'region-guardrail'], comparisons: ['scp-iam', 'identity-resource'], questions: ['scp-grants', 'external-id', 'permission-boundary'] }),
  section(26, 'Seguridad y cifrado', { flows: ['edge-protection'], challenges: ['password-rotation'], comparisons: ['secrets-parameters', 'guardduty-inspector'], questions: ['macie-pii', 'cloudfront-cert', 'dedicated-hsm'] }),
  section(27, 'Redes: VPC', { flows: ['nat-egress', 's3-endpoint', 'stateless-nacl'], challenges: ['private-updates', 'cheap-s3', 'many-vpcs', 'hybrid-backup'], comparisons: ['sg-nacl', 'igw-nat', 'endpoints', 'peering-tgw', 'vpn-dx'],
    questions: ['public-subnet', 'subnet-az', 'reserved-ips', 'vpc-size', 'block-ip', 'nat-ha', 'ipv6-egress', 'flow-logs', 'peering-cidr', 'sg-reference', 'custom-nacl', 'dx-encryption', 'private-admin', 'private-service', 'nat-s3-cost'] }),
  section(28, 'Recuperación y migraciones', { comparisons: ['rto-rpo'], questions: ['pilot-light', 'lowest-rto'], missing: 'DMS y Application Migration Service' }),
  section(29, 'Más arquitecturas', { missing: 'los casos de eventos, caché y HPC de esta sección' }),
  section(30, 'Otros servicios', { challenges: ['budget-alert'], questions: ['spending-analysis'], missing: 'CloudFormation, Systems Manager y otros servicios cortos' }),
  section(31, 'Buenas prácticas', { missing: 'los seis pilares del Well-Architected Framework' }),
  section(32, 'Preparar el examen', { note: 'Haz un simulacro completo, con tiempo. Anota los temas que fallaste y vuelve a sus secciones.' }),
];
