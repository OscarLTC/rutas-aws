// The section order of the video course, mapped to the content of this app.
// flows go before the lectures; challenges and comparisons go after them; questions feed the section review.
// `note` is advice shown with the section, and `missing` names what the app does not cover yet. A test checks that every item has a section.
const section = (id, title, items = {}) => ({ id: String(id), title, flows: [], challenges: [], comparisons: [], questions: [], ...items });

export const course = [
  section(4, 'IAM y línea de comandos', { flows: ['policy-evaluation'], comparisons: ['user-role'], questions: ['root-user', 'explicit-deny', 'group-permissions'] }),
  section(5, 'EC2: lo básico', { flows: ['ec2-role', 'purchase-options'], challenges: ['cheap-batch'], comparisons: ['spot-savings'], questions: ['oversized-instances'] }),
  section(6, 'EC2: nivel arquitecto', { flows: ['placement-groups'], comparisons: ['cluster-spread'], questions: ['kafka-placement', 'eni-failover', 'fast-resume'] }),
  section(7, 'Discos y archivos de EC2', { comparisons: ['ebs-efs'], questions: ['high-iops', 'temporary-disk', 'shared-files'] }),
  section(8, 'Balanceo y escalado', { flows: ['scale-out'], comparisons: ['alb-nlb'], questions: ['known-peak', 'instance-minimum'] }),
  section(9, 'RDS, Aurora y ElastiCache', { flows: ['zone-failure', 'shared-session'], challenges: ['reports-database'], comparisons: ['multiaz-replica'], questions: ['repeated-queries', 'variable-database', 'lambda-connections', 'aurora-global', 'accidental-delete'] }),
  section(10, 'Route 53', { flows: ['dns-routing', 'region-failover'], challenges: ['apex-domain'], comparisons: ['latency-geolocation', 'alias-cname'], questions: ['weighted-release', 'multivalue-dns', 'private-dns'] }),
  section(11, 'Arquitecturas clásicas', { flows: ['web-request'], challenges: ['classic-web'] }),
  section(12, 'S3: introducción', { flows: ['storage-lifecycle'], comparisons: ['ia-glacier'], questions: ['unknown-pattern', 'legal-archive', 'recreatable-data', 'bucket-replication'] }),
  section(13, 'S3 avanzado', { flows: ['photo-event'], challenges: ['mass-encryption'], questions: ['far-uploads', 'fifo-from-bucket', 'requester-pays'] }),
  section(14, 'Seguridad de S3', { flows: ['kms-decrypt'], questions: ['public-bucket', 'private-content', 'write-once'] }),
  section(15, 'CloudFront y Global Accelerator', { flows: ['edge-cache'], challenges: ['private-static-site', 'global-failover'] }),
  section(16, 'Más almacenamiento', { flows: ['transfer-choice', 'file-gateway'], challenges: ['office-files', 'partner-sftp'], comparisons: ['datasync-gateway'], questions: ['windows-share', 'hpc-storage', 'tape-replacement', 'netapp-storage'] }),
  section(17, 'Desacoplar: SQS, SNS y Kinesis', { flows: ['queue-buffer', 'fan-out', 'click-stream'], challenges: ['order-spike', 'ordered-payments', 'legacy-broker'], comparisons: ['sqs-sns', 'standard-fifo', 'kinesis-sqs', 'streams-firehose'], questions: ['duplicate-processing', 'long-polling', 'worker-metric', 'stream-order'] }),
  section(18, 'Contenedores', { flows: ['container-deploy'], challenges: ['shared-containers', 'kubernetes-move'], comparisons: ['ecs-eks', 'lambda-fargate'], questions: ['fargate-discount', 'image-scan', 'eks-permissions'] }),
  section(19, 'Serverless', { flows: ['serverless-api', 'lambda-vpc', 'partition-key'], challenges: ['lambda-table', 'microsecond-reads', 'order-workflow', 'partner-limits'], comparisons: ['rest-http', 'reserved-provisioned', 'edge-functions'], questions: ['app-login', 'dynamodb-global', 'cold-starts', 'java-startup', 'lambda-limit', 'lambda-cpu', 'live-chat', 'express-workflow', 'human-approval', 'shared-code'] }),
  section(20, 'Arquitecturas serverless', { flows: ['order-saga'], challenges: ['mobile-upload', 'serverless-site'], questions: ['graphql-api'] }),
  section(21, 'Bases de datos en AWS', { comparisons: ['rds-dynamodb', 'documentdb-neptune'], questions: ['social-graph', 'managed-cassandra', 'sensor-series'] }),
  section(22, 'Datos y análisis', { flows: ['query-lake', 'lake-dashboard'], challenges: ['log-search', 'spark-cluster'], comparisons: ['athena-redshift', 'glue-emr'], questions: ['managed-kafka', 'stream-analytics', 'warehouse-lake', 'lake-permissions'] }),
  section(23, 'Machine learning', { flows: ['receipt-reader'], challenges: ['call-analysis'], comparisons: ['textract-rekognition'], questions: ['voice-assistant', 'own-model'] }),
  section(24, 'Monitoreo y auditoría', { comparisons: ['cloudwatch-cloudtrail'], questions: ['audit-api', 'config-compliance', 'event-routing', 'request-tracing'] }),
  section(25, 'IAM avanzado', { flows: ['cross-account'], challenges: ['workforce-sso', 'region-guardrail'], comparisons: ['scp-iam', 'identity-resource'], questions: ['scp-grants', 'external-id', 'permission-boundary'] }),
  section(26, 'Seguridad y cifrado', { flows: ['edge-protection'], challenges: ['password-rotation'], comparisons: ['secrets-parameters', 'guardduty-inspector'], questions: ['macie-pii', 'cloudfront-cert', 'dedicated-hsm'] }),
  section(27, 'Redes: VPC', { flows: ['nat-egress', 's3-endpoint', 'stateless-nacl'], challenges: ['private-updates', 'cheap-s3', 'many-vpcs', 'hybrid-backup'], comparisons: ['sg-nacl', 'igw-nat', 'endpoints', 'peering-tgw', 'vpn-dx'],
    questions: ['public-subnet', 'subnet-az', 'reserved-ips', 'vpc-size', 'block-ip', 'nat-ha', 'ipv6-egress', 'flow-logs', 'peering-cidr', 'sg-reference', 'custom-nacl', 'dx-encryption', 'private-admin', 'private-service', 'nat-s3-cost'] }),
  section(28, 'Recuperación y migraciones', { flows: ['database-migration'], challenges: ['lift-and-shift'], comparisons: ['rto-rpo', 'dms-mgn'], questions: ['pilot-light', 'lowest-rto', 'engine-change'] }),
  section(29, 'Más arquitecturas', { challenges: ['hpc-cluster'], questions: ['block-ip-edge'] }),
  section(30, 'Otros servicios', { flows: ['stack-rollback', 'session-access'], challenges: ['budget-alert', 'account-factory', 'nightly-hours'], comparisons: ['beanstalk-cloudformation'], questions: ['spending-analysis', 'manual-changes', 'fleet-patching', 'saas-import'] }),
  section(31, 'Buenas prácticas', { questions: ['account-advice', 'pillar-recovery'], note: 'Lee por encima el Well-Architected Framework. Basta con entender qué busca cada uno de sus seis pilares.' }),
  section(32, 'Preparar el examen', { note: 'Haz un simulacro completo, con tiempo. Anota los temas que fallaste y vuelve a sus secciones.' }),
];
