export type Category =
  | 'compute'
  | 'storage'
  | 'database'
  | 'network'
  | 'integration'
  | 'analytics'
  | 'management'
  | 'security'
  | 'devtools'
  | 'financial';

export interface ServiceCard {
  id: string;
  name: string;
  category: Category;
  count: number;
  hasCost: boolean;
  credit: number;
  icon: string;
}

export const categoryLabels: Record<Category, string> = {
  compute: 'コンピューティング',
  storage: 'ストレージ',
  database: 'データベース',
  network: 'ネットワーク',
  integration: 'アプリケーション統合',
  analytics: '分析',
  management: '管理・ガバナンス',
  security: 'セキュリティ',
  devtools: '開発者ツール',
  financial: 'クラウド財務管理',
};

export const categoryColors: Record<Category, string> = {
  compute: '#ed7100',
  storage: '#7aa116',
  database: '#c925d1',
  network: '#8c4fff',
  integration: '#e7157b',
  analytics: '#3b48cc',
  management: '#555f6d',
  security: '#dd344c',
  devtools: '#4d27aa',
  financial: '#1d8102',
};

export const cards: ServiceCard[] = [
  { id: 'ec2', name: 'Amazon EC2', category: 'compute', count: 8, hasCost: false, credit: 2, icon: 'Arch_Amazon-EC2_64.svg' },
  { id: 'lambda', name: 'AWS Lambda', category: 'compute', count: 6, hasCost: false, credit: 1, icon: 'Arch_AWS-Lambda_64.svg' },
  { id: 'fargate', name: 'AWS Fargate', category: 'compute', count: 2, hasCost: false, credit: 3, icon: 'Arch_AWS-Fargate_64.svg' },
  { id: 'ecs', name: 'Amazon ECS', category: 'compute', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Elastic-Container-Service_64.svg' },
  { id: 'eks', name: 'Amazon EKS', category: 'compute', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Elastic-Kubernetes-Service_64.svg' },
  { id: 'ec2-auto-scaling', name: 'EC2 Auto Scaling', category: 'compute', count: 2, hasCost: true, credit: 2, icon: 'Arch_Amazon-EC2-Auto-Scaling_64.svg' },
  { id: 'marketplace', name: 'AWS Marketplace', category: 'management', count: 2, hasCost: false, credit: 1, icon: '' },
  { id: 's3', name: 'Amazon S3', category: 'storage', count: 4, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Storage-Service_64.svg' },
  { id: 'efs', name: 'Amazon EFS', category: 'storage', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-EFS_64.svg' },
  { id: 'dynamodb', name: 'Amazon DynamoDB', category: 'database', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-DynamoDB_64.svg' },
  { id: 'rds', name: 'Amazon RDS', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-RDS_64.svg' },
  { id: 'aurora', name: 'Amazon Aurora', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Aurora_64.svg' },
  { id: 'elasticache', name: 'Amazon ElastiCache', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-ElastiCache_64.svg' },
  { id: 'sns', name: 'Amazon SNS', category: 'integration', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Notification-Service_64.svg' },
  { id: 'sqs', name: 'Amazon SQS', category: 'integration', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Queue-Service_64.svg' },
  { id: 'eventbridge', name: 'Amazon EventBridge', category: 'integration', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-EventBridge_64.svg' },
  { id: 'step-functions', name: 'AWS Step Functions', category: 'integration', count: 2, hasCost: false, credit: 1, icon: 'Arch_AWS-Step-Functions_64.svg' },
  { id: 'api-gateway', name: 'Amazon API Gateway', category: 'integration', count: 2, hasCost: false, credit: 1, icon: 'Arch_Amazon-API-Gateway_64.svg' },
  { id: 'route53', name: 'Amazon Route 53', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Route-53_64.svg' },
  { id: 'vpc', name: 'Amazon VPC', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Virtual-Private-Cloud_64.svg' },
  { id: 'elb', name: 'Elastic Load Balancing', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Elastic-Load-Balancing_64.svg' },
  { id: 'cloudfront', name: 'Amazon CloudFront', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CloudFront_64.svg' },
  { id: 'kinesis-data-streams', name: 'Kinesis Data Streams', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Kinesis-Data-Streams_64.svg' },
  { id: 'data-firehose', name: 'Amazon Data Firehose', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Data-Firehose_64.svg' },
  { id: 'redshift', name: 'Amazon Redshift', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Redshift_64.svg' },
  { id: 'athena', name: 'Amazon Athena', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Athena_64.svg' },
  { id: 'opensearch', name: 'OpenSearch Service', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-OpenSearch-Service_64.svg' },
  { id: 'cloudtrail', name: 'AWS CloudTrail', category: 'management', count: 2, hasCost: false, credit: 2, icon: 'Arch_AWS-CloudTrail_64.svg' },
  { id: 'cloudwatch', name: 'Amazon CloudWatch', category: 'management', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CloudWatch_64.svg' },
  { id: 'systems-manager', name: 'AWS Systems Manager', category: 'management', count: 3, hasCost: true, credit: 2, icon: 'Arch_AWS-Systems-Manager_64.svg' },
  { id: 'cloudformation', name: 'AWS CloudFormation', category: 'management', count: 2, hasCost: true, credit: 2, icon: 'Arch_AWS-CloudFormation_64.svg' },
  { id: 'well-architected', name: 'Well-Architected Tool', category: 'management', count: 2, hasCost: true, credit: 1, icon: 'Arch_AWS-Well-Architected-Tool_64.svg' },
  { id: 'cloud-financial', name: 'Cloud Financial Mgmt', category: 'financial', count: 2, hasCost: true, credit: 2, icon: 'Arch_AWS-Cost-Explorer_64.svg' },
  { id: 'iam-identity-center', name: 'IAM Identity Center', category: 'security', count: 4, hasCost: false, credit: 2, icon: 'Arch_AWS-IAM-Identity-Center_64.svg' },
  { id: 'cdk', name: 'AWS CDK', category: 'devtools', count: 3, hasCost: true, credit: 1, icon: 'Arch_AWS-Cloud-Development-Kit_64.svg' },
  { id: 'codecatalyst', name: 'Amazon CodeCatalyst', category: 'devtools', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CodeCatalyst_64.svg' },
];

export function getCardsByCategory(category: Category): ServiceCard[] {
  return cards.filter((c) => c.category === category);
}

export function getTotalCards(): number {
  return cards.reduce((sum, c) => sum + c.count, 0);
}
