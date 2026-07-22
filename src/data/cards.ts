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
  description: string;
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
  { id: 'ec2', name: 'Amazon EC2', category: 'compute', count: 8, hasCost: false, credit: 2, icon: 'Arch_Amazon-EC2_64.svg', description: '仮想サーバー。OS やミドルウェアを自由に選べる汎用コンピューティング基盤。スケールアウトや冗長構成の軸になる。' },
  { id: 'lambda', name: 'AWS Lambda', category: 'compute', count: 6, hasCost: false, credit: 1, icon: 'Arch_AWS-Lambda_64.svg', description: 'サーバーレスの関数実行環境。イベント駆動で動き、使った分だけ課金。API や非同期処理に最適。' },
  { id: 'fargate', name: 'AWS Fargate', category: 'compute', count: 2, hasCost: false, credit: 3, icon: 'Arch_AWS-Fargate_64.svg', description: 'サーバーレスのコンテナ実行環境。EC2 インスタンスの管理不要で、コンテナだけに集中できる。' },
  { id: 'ecs', name: 'Amazon ECS', category: 'compute', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Elastic-Container-Service_64.svg', description: 'AWS ネイティブのコンテナオーケストレーション。Docker コンテナのデプロイ・管理・スケールを行う。' },
  { id: 'eks', name: 'Amazon EKS', category: 'compute', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Elastic-Kubernetes-Service_64.svg', description: 'マネージド Kubernetes サービス。K8s エコシステムをそのまま使いたい場合に選択する。' },
  { id: 'ec2-auto-scaling', name: 'EC2 Auto Scaling', category: 'compute', count: 2, hasCost: true, credit: 2, icon: 'Arch_Amazon-EC2-Auto-Scaling_64.svg', description: 'EC2 の台数を負荷に応じて自動増減。ELB と組み合わせることで高可用性を実現する。' },
  { id: 'marketplace', name: 'AWS Marketplace', category: 'management', count: 2, hasCost: false, credit: 1, icon: '', description: 'サードパーティ製ソフトウェアを簡単に検索・購入・デプロイできるオンラインストア。' },
  { id: 's3', name: 'Amazon S3', category: 'storage', count: 4, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Storage-Service_64.svg', description: 'オブジェクトストレージ。容量無制限で高耐久。静的サイトホスティングやデータレイクの基盤に使える。' },
  { id: 'efs', name: 'Amazon EFS', category: 'storage', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-EFS_64.svg', description: 'マネージド NFS ファイルシステム。複数の EC2 から同時にマウントして共有できる。' },
  { id: 'dynamodb', name: 'Amazon DynamoDB', category: 'database', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-DynamoDB_64.svg', description: 'フルマネージド NoSQL データベース。ミリ秒レベルのレイテンシで、どんなスケールでも一貫した性能を発揮する。' },
  { id: 'rds', name: 'Amazon RDS', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-RDS_64.svg', description: 'マネージドリレーショナル DB。MySQL, PostgreSQL 等に対応。バックアップやパッチ適用を自動化。' },
  { id: 'aurora', name: 'Amazon Aurora', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Aurora_64.svg', description: 'AWS 独自の高性能リレーショナル DB。MySQL/PostgreSQL 互換で、標準の最大5倍のスループット。' },
  { id: 'elasticache', name: 'Amazon ElastiCache', category: 'database', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-ElastiCache_64.svg', description: 'インメモリキャッシュサービス（Redis / Memcached）。DB の前段に置いてレスポンスを高速化する。' },
  { id: 'sns', name: 'Amazon SNS', category: 'integration', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Notification-Service_64.svg', description: 'Pub/Sub 型メッセージング。1つのメッセージを複数の宛先（Lambda, SQS, メール等）へ同時配信できる。' },
  { id: 'sqs', name: 'Amazon SQS', category: 'integration', count: 3, hasCost: false, credit: 2, icon: 'Arch_Amazon-Simple-Queue-Service_64.svg', description: 'フルマネージドメッセージキュー。システム間を疎結合にし、非同期処理や負荷平準化を実現する。' },
  { id: 'eventbridge', name: 'Amazon EventBridge', category: 'integration', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-EventBridge_64.svg', description: 'サーバーレスイベントバス。スケジュール実行やイベントルーティングの起点として使う。' },
  { id: 'step-functions', name: 'AWS Step Functions', category: 'integration', count: 2, hasCost: false, credit: 1, icon: 'Arch_AWS-Step-Functions_64.svg', description: 'サーバーレスワークフロー。複数の Lambda や AWS サービスを順序立てて実行・分岐・並列処理できる。' },
  { id: 'api-gateway', name: 'Amazon API Gateway', category: 'integration', count: 2, hasCost: false, credit: 1, icon: 'Arch_Amazon-API-Gateway_64.svg', description: 'API の作成・公開・管理を行うフルマネージドサービス。Lambda と組み合わせてサーバーレス API を構築。' },
  { id: 'route53', name: 'Amazon Route 53', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Route-53_64.svg', description: 'スケーラブルな DNS サービス。ドメイン登録からヘルスチェック・ルーティングまで一括管理。' },
  { id: 'vpc', name: 'Amazon VPC', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Virtual-Private-Cloud_64.svg', description: '仮想ネットワーク。サブネット、ルートテーブル、セキュリティグループで AWS リソースを論理的に隔離する。' },
  { id: 'elb', name: 'Elastic Load Balancing', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Elastic-Load-Balancing_64.svg', description: '負荷分散サービス。受信トラフィックを複数のターゲットに分散し、高可用性を実現する。' },
  { id: 'cloudfront', name: 'Amazon CloudFront', category: 'network', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CloudFront_64.svg', description: 'グローバル CDN。世界中のエッジロケーションからコンテンツを低レイテンシで配信する。' },
  { id: 'kinesis-data-streams', name: 'Kinesis Data Streams', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Kinesis-Data-Streams_64.svg', description: 'リアルタイムストリーミングデータの収集・処理基盤。ログ、IoT、クリックストリーム等を即時処理。' },
  { id: 'data-firehose', name: 'Amazon Data Firehose', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Data-Firehose_64.svg', description: 'ストリーミングデータを S3, Redshift 等へ自動配信。ETL 処理も組み込める。' },
  { id: 'redshift', name: 'Amazon Redshift', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Redshift_64.svg', description: 'ペタバイト規模のデータウェアハウス。大量データの集計・分析を高速 SQL で実行する。' },
  { id: 'athena', name: 'Amazon Athena', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-Athena_64.svg', description: 'S3 上のデータを直接 SQL で分析できるサーバーレスクエリサービス。インフラ管理不要。' },
  { id: 'opensearch', name: 'OpenSearch Service', category: 'analytics', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-OpenSearch-Service_64.svg', description: 'ログ分析・全文検索・ダッシュボード可視化を行うマネージド検索サービス。' },
  { id: 'cloudtrail', name: 'AWS CloudTrail', category: 'management', count: 2, hasCost: false, credit: 2, icon: 'Arch_AWS-CloudTrail_64.svg', description: 'AWS API コールを記録する監査ログサービス。誰が何をいつ行ったかを追跡できる。' },
  { id: 'cloudwatch', name: 'Amazon CloudWatch', category: 'management', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CloudWatch_64.svg', description: 'モニタリング・ログ・アラームの統合サービス。リソースの状態を可視化し、異常を検知する。' },
  { id: 'systems-manager', name: 'AWS Systems Manager', category: 'management', count: 3, hasCost: true, credit: 2, icon: 'Arch_AWS-Systems-Manager_64.svg', description: 'EC2 やオンプレサーバーの運用管理ツール群。パッチ適用、コマンド実行、構成管理を一元化。' },
  { id: 'cloudformation', name: 'AWS CloudFormation', category: 'management', count: 2, hasCost: true, credit: 2, icon: 'Arch_AWS-CloudFormation_64.svg', description: 'テンプレートで AWS リソースをコード化。インフラを宣言的に定義し、再現可能にデプロイする。' },
  { id: 'well-architected', name: 'Well-Architected Tool', category: 'management', count: 2, hasCost: true, credit: 1, icon: 'Arch_AWS-Well-Architected-Tool_64.svg', description: 'アーキテクチャのベストプラクティスに基づくレビューツール。改善ポイントを可視化する。' },
  { id: 'cloud-financial', name: 'Cloud Financial Mgmt', category: 'financial', count: 2, hasCost: true, credit: 2, icon: 'Arch_AWS-Cost-Explorer_64.svg', description: 'AWS 利用コストの可視化・分析・最適化ツール。予算管理やコスト配分タグで費用を管理する。' },
  { id: 'iam-identity-center', name: 'IAM Identity Center', category: 'security', count: 4, hasCost: false, credit: 2, icon: 'Arch_AWS-IAM-Identity-Center_64.svg', description: '複数 AWS アカウントへのシングルサインオン(SSO)を提供。ユーザーとアクセス権限を一元管理する。' },
  { id: 'cdk', name: 'AWS CDK', category: 'devtools', count: 3, hasCost: true, credit: 1, icon: 'Arch_AWS-Cloud-Development-Kit_64.svg', description: 'TypeScript や Python 等のプログラミング言語でインフラを定義する IaC フレームワーク。' },
  { id: 'codecatalyst', name: 'Amazon CodeCatalyst', category: 'devtools', count: 2, hasCost: false, credit: 2, icon: 'Arch_Amazon-CodeCatalyst_64.svg', description: 'ソフトウェア開発の統合サービス。リポジトリ、CI/CD、Issue 管理、開発環境を一箇所に集約。' },
];

export function getCardsByCategory(category: Category): ServiceCard[] {
  return cards.filter((c) => c.category === category);
}

export function getTotalCards(): number {
  return cards.reduce((sum, c) => sum + c.count, 0);
}
