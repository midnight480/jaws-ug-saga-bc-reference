export interface PatternStep {
  name: string;
  icon: string;
}

export interface ArchPattern {
  id: string;
  name: string;
  flow: PatternStep[];
  description: string;
}

export const patterns: ArchPattern[] = [
  {
    id: 'static-site',
    name: '静的サイト配信',
    flow: [
      { name: 'S3', icon: 'Arch_Amazon-Simple-Storage-Service_64.svg' },
      { name: 'CloudFront', icon: 'Arch_Amazon-CloudFront_64.svg' },
    ],
    description: '最小構成でWebサイトを配信。S3に静的ファイルを置き、CloudFrontでCDN配信する。',
  },
  {
    id: 'serverless-api',
    name: 'サーバーレスAPI',
    flow: [
      { name: 'API Gateway', icon: 'Arch_Amazon-API-Gateway_64.svg' },
      { name: 'Lambda', icon: 'Arch_AWS-Lambda_64.svg' },
      { name: 'DynamoDB', icon: 'Arch_Amazon-DynamoDB_64.svg' },
    ],
    description: 'サーバー管理不要のAPI。リクエストに応じてLambdaが実行され、DynamoDBにデータを保存する。',
  },
  {
    id: 'scalable-web',
    name: 'スケーラブルWeb',
    flow: [
      { name: 'Route 53', icon: 'Arch_Amazon-Route-53_64.svg' },
      { name: 'ELB', icon: 'Arch_Elastic-Load-Balancing_64.svg' },
      { name: 'EC2', icon: 'Arch_Amazon-EC2_64.svg' },
      { name: 'RDS', icon: 'Arch_Amazon-RDS_64.svg' },
    ],
    description: '負荷に応じてスケールする王道Web構成。Route 53でDNS、ELBで負荷分散、EC2でアプリ実行。',
  },
  {
    id: 'event-driven',
    name: 'イベント駆動非同期',
    flow: [
      { name: 'EventBridge', icon: 'Arch_Amazon-EventBridge_64.svg' },
      { name: 'SQS', icon: 'Arch_Amazon-Simple-Queue-Service_64.svg' },
      { name: 'Lambda', icon: 'Arch_AWS-Lambda_64.svg' },
      { name: 'SNS', icon: 'Arch_Amazon-Simple-Notification-Service_64.svg' },
    ],
    description: 'イベントをトリガーに非同期処理。疎結合で障害に強い構成。',
  },
  {
    id: 'container',
    name: 'コンテナ実行',
    flow: [
      { name: 'ECS/EKS', icon: 'Arch_Amazon-Elastic-Container-Service_64.svg' },
      { name: 'Fargate', icon: 'Arch_AWS-Fargate_64.svg' },
      { name: 'Aurora', icon: 'Arch_Amazon-Aurora_64.svg' },
    ],
    description: 'コンテナでアプリを実行。Fargateでサーバーレスにコンテナを動かし、Auroraでデータ永続化。',
  },
];
