export type NodeType =
  | 'frontend'
  | 'backend'
  | 'api-gateway'
  | 'load-balancer'
  | 'microservice'
  | 'database'
  | 'redis'
  | 'kafka'
  | 'rabbitmq'
  | 's3'
  | 'cdn'
  | 'external-api'
  | 'auth'
  | 'monitoring';

export interface ServiceNode {
  id: string;
  name: string;
  type: NodeType;
  technology: string;
  description: string;
  port?: number;
  instances?: number;
  x?: number;
  y?: number;
}

export interface ConnectionLink {
  id: string;
  source: string;
  target: string;
  protocol: 'HTTP/REST' | 'gRPC' | 'Kafka Event' | 'AMQP' | 'WebSocket' | 'SQL Connection' | 'Redis Cache';
  label?: string;
  animated?: boolean;
}

export interface DatabaseField {
  name: string;
  type: string;
  primaryKey?: boolean;
  foreignKey?: boolean;
  nullable?: boolean;
}

export interface DatabaseTable {
  name: string;
  description?: string;
  fields: DatabaseField[];
}

export interface DatabaseDesign {
  serviceName: string;
  dbType: 'PostgreSQL' | 'MongoDB' | 'Redis' | 'MySQL' | 'DynamoDB' | 'Cassandra';
  tables: DatabaseTable[];
}

export interface ApiEndpoint {
  id: string;
  service: string;
  method: 'GET' | 'POST' | 'PUT' | 'DELETE' | 'PATCH';
  path: string;
  summary: string;
  authRequired: boolean;
  requestPayload?: string;
  responsePayload?: string;
}

export interface DeploymentConfig {
  dockerCompose: string;
  k8sManifests: string;
  cicdPipeline: string;
  cloudTopology: string;
}

export interface ArchitectureMetrics {
  complexityScore: number; // 1 - 100
  securityScore: number; // 1 - 100
  scalabilityScore: number; // 1 - 100
  estimatedCostUSD: number; // monthly
  performanceScore: number;
}

export interface TechnologyRecommendation {
  category: 'Frontend' | 'Backend' | 'Database' | 'Caching' | 'Messaging' | 'DevOps' | 'Security';
  name: string;
  reason: string;
  alternative: string;
}

export interface CodeFile {
  path: string;
  language: 'java' | 'typescript' | 'javascript' | 'python' | 'yaml' | 'json' | 'markdown' | 'dockerfile' | 'xml';
  content: string;
}

export interface CodeBoilerplate {
  stack: 'Spring Boot' | 'Node.js Express' | 'NestJS' | 'Python FastAPI' | 'React' | 'Next.js';
  description: string;
  files: CodeFile[];
}

export interface GeneratedArchitecture {
  id: string;
  title: string;
  prompt: string;
  services: ServiceNode[];
  connections: ConnectionLink[];
  databases: DatabaseDesign[];
  apiEndpoints: ApiEndpoint[];
  techRecommendations: TechnologyRecommendation[];
  deployment: DeploymentConfig;
  metrics: ArchitectureMetrics;
  boilerplates: CodeBoilerplate[];
  createdAt: string;
}

export interface PromptTemplate {
  id: string;
  title: string;
  category: 'E-Commerce' | 'FinTech' | 'Real-Time' | 'IoT' | 'AI & ML' | 'Streaming' | 'Microservices';
  description: string;
  promptText: string;
  tags: string[];
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  role: 'User' | 'Admin' | 'Architect';
  avatar?: string;
  geminiApiKey?: string;
}

export interface AdminAnalytics {
  totalPromptsGenerated: number;
  activeUsersCount: number;
  storageUsedMB: number;
  popularTechnologies: { name: string; percentage: number }[];
  dailyUsageHistory: { date: string; prompts: number; apiCalls: number }[];
  systemHealth: {
    aiLatencyMs: number;
    dbConnections: number;
    memoryUsagePercent: number;
    uptimePercent: number;
  };
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'ai';
  text: string;
  timestamp: string;
}
