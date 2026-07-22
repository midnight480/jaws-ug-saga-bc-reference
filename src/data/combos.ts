export interface ComboService {
  name: string;
  icon: string;
}

export interface Combo {
  services: ComboService[];
  description: string;
}

export interface HubCard {
  id: string;
  name: string;
  icon: string;
  count: number;
  subtitle: string;
  combos: Combo[];
}

export const hubCards: HubCard[] = [
  {
    id: 'ec2',
    name: 'Amazon EC2',
    icon: 'Arch_Amazon-EC2_64.svg',
    count: 8,
    subtitle: '仮想サーバー。「サーバーに何を足すと強くなるか」で考える',
    combos: [
      {
        services: [
          { name: 'ELB', icon: 'Arch_Elastic-Load-Balancing_64.svg' },
          { name: 'Auto Scaling', icon: 'Arch_Amazon-EC2-Auto-Scaling_64.svg' },
        ],
        description: '負荷分散＋自動増減。EC2の王道強化セット',
      },
      {
        services: [
          { name: 'RDS', icon: 'Arch_Amazon-RDS_64.svg' },
          { name: 'Aurora', icon: 'Arch_Amazon-Aurora_64.svg' },
        ],
        description: 'アプリサーバー＋DBの基本2層構成',
      },
      {
        services: [{ name: 'EFS', icon: 'Arch_Amazon-EFS_64.svg' }],
        description: '複数EC2で同じファイルを共有。水平スケール時の定番',
      },
      {
        services: [{ name: 'ElastiCache', icon: 'Arch_Amazon-ElastiCache_64.svg' }],
        description: 'DBの手前にキャッシュを置いて高速化',
      },
      {
        services: [
          { name: 'VPC', icon: 'Arch_Amazon-Virtual-Private-Cloud_64.svg' },
          { name: 'Systems Manager', icon: 'Arch_AWS-Systems-Manager_64.svg' },
        ],
        description: 'ネットワークに収容し、SSHレスで安全に運用',
      },
    ],
  },
  {
    id: 'lambda',
    name: 'AWS Lambda',
    icon: 'Arch_AWS-Lambda_64.svg',
    count: 6,
    subtitle: 'イベントで動く関数。「何をきっかけに動くか」で考える',
    combos: [
      {
        services: [
          { name: 'API Gateway', icon: 'Arch_Amazon-API-Gateway_64.svg' },
          { name: 'DynamoDB', icon: 'Arch_Amazon-DynamoDB_64.svg' },
        ],
        description: 'サーバーレスAPIの黄金トリオ',
      },
      {
        services: [{ name: 'S3', icon: 'Arch_Amazon-Simple-Storage-Service_64.svg' }],
        description: 'アップロードをトリガーに自動処理（サムネイル生成など）',
      },
      {
        services: [
          { name: 'SQS', icon: 'Arch_Amazon-Simple-Queue-Service_64.svg' },
          { name: 'SNS', icon: 'Arch_Amazon-Simple-Notification-Service_64.svg' },
        ],
        description: 'キューから受けて処理、結果を通知。疎結合の基本',
      },
      {
        services: [{ name: 'EventBridge', icon: 'Arch_Amazon-EventBridge_64.svg' }],
        description: 'スケジュール実行・イベントルーティングの起点',
      },
      {
        services: [{ name: 'Step Functions', icon: 'Arch_AWS-Step-Functions_64.svg' }],
        description: '複数のLambdaをワークフローとして束ねる',
      },
      {
        services: [{ name: 'Kinesis Data Streams', icon: 'Arch_Amazon-Kinesis-Data-Streams_64.svg' }],
        description: 'ストリームデータをリアルタイム処理',
      },
    ],
  },
  {
    id: 's3',
    name: 'Amazon S3',
    icon: 'Arch_Amazon-Simple-Storage-Service_64.svg',
    count: 4,
    subtitle: 'オブジェクトストレージ。「データの置き場所」として繋ぐ',
    combos: [
      {
        services: [{ name: 'CloudFront', icon: 'Arch_Amazon-CloudFront_64.svg' }],
        description: '静的サイト配信の最小構成。まずはこの2枚から',
      },
      {
        services: [{ name: 'Athena', icon: 'Arch_Amazon-Athena_64.svg' }],
        description: 'S3上のデータをSQLで直接分析',
      },
      {
        services: [
          { name: 'Data Firehose', icon: 'Arch_Amazon-Data-Firehose_64.svg' },
          { name: 'Kinesis', icon: 'Arch_Amazon-Kinesis-Data-Streams_64.svg' },
        ],
        description: 'ストリームをS3へ自動配信してデータレイク化',
      },
      {
        services: [
          { name: 'Redshift', icon: 'Arch_Amazon-Redshift_64.svg' },
          { name: 'OpenSearch', icon: 'Arch_Amazon-OpenSearch-Service_64.svg' },
        ],
        description: '溜めたデータをDWH分析・全文検索へ展開',
      },
      {
        services: [
          { name: 'CloudTrail', icon: 'Arch_AWS-CloudTrail_64.svg' },
          { name: 'CloudWatch', icon: 'Arch_Amazon-CloudWatch_64.svg' },
        ],
        description: '監査ログの保存先＋監視。どの構成にも後乗せ可',
      },
    ],
  },
];
