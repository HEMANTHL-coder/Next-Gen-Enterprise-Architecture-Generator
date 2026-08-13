import type { PromptTemplate } from '../types/architecture';

export const PROMPT_TEMPLATES: PromptTemplate[] = [
  {
    id: 'ecommerce-microservices',
    title: 'E-Commerce Enterprise Microservices',
    category: 'E-Commerce',
    description: 'High-scale e-commerce platform with Gateway, Auth, Product Catalog, Inventory, Payment, Order, Notification, Kafka messaging & Redis caching.',
    promptText: 'Create a high-scale e-commerce microservices application with API Gateway, Auth Service (JWT), Product Catalog Service (PostgreSQL), Inventory Service, Payment Gateway (Stripe integration), Order Service, Kafka Event Bus, Redis Cache, Docker deployment, and Kubernetes cluster configuration.',
    tags: ['Microservices', 'Kafka', 'Redis', 'Spring Boot', 'PostgreSQL', 'Stripe']
  },
  {
    id: 'fintech-banking',
    title: 'FinTech Payment & Banking System',
    category: 'FinTech',
    description: 'Secure financial transaction processor with Double-Entry ledger, Fraud detection, Rate Limiting, Audit logs & PostgreSQL HA.',
    promptText: 'Design a ultra-secure FinTech banking and digital wallet system featuring API Gateway with Rate Limiting, User Service, Ledger Service with double-entry accounting, Fraud Detection AI engine, Transaction Queue (RabbitMQ), Audit Logger, PostgreSQL with replication, and Redis lock manager.',
    tags: ['FinTech', 'Security', 'RabbitMQ', 'PostgreSQL', 'Vault', 'Docker']
  },
  {
    id: 'realtime-chat',
    title: 'Real-Time Collaboration & Messaging',
    category: 'Real-Time',
    description: 'Slack/Discord-like app with WebSockets, Presence service, Cassandra message store & S3 attachment storage.',
    promptText: 'Build a real-time chat and video collaboration system with WebSockets Gateway, User Presence Service, Messaging Service (Apache Cassandra), Media Storage (AWS S3), Notification Service, Redis Pub/Sub, and WebRTC signaling server.',
    tags: ['WebSockets', 'Cassandra', 'Redis Pub/Sub', 'S3', 'WebRTC']
  },
  {
    id: 'ai-saas-platform',
    title: 'AI SaaS Multi-Tenant Platform',
    category: 'AI & ML',
    description: 'LLM orchestrator with Vector DB (Pinecone/pgvector), Task queue (Celery/Redis), Billing & Rate limiters.',
    promptText: 'Generate an AI SaaS application architecture with Next.js Frontend, API Gateway, Auth & Subscription Manager, LLM Orchestrator Service, Vector Database (pgvector / Pinecone), Asynchronous Task Queue (Redis & Celery), AWS S3 file storage, and Prometheus monitoring.',
    tags: ['AI/LLM', 'Vector DB', 'Next.js', 'Python FastAPI', 'Celery']
  },
  {
    id: 'healthcare-iot',
    title: 'Healthcare IoT Remote Patient Monitoring',
    category: 'IoT',
    description: 'HIPAA-compliant telemetry ingestion pipeline with MQTT, TimescaleDB, Anomaly detector & Alert gateway.',
    promptText: 'Architect a HIPAA-compliant Healthcare IoT platform with MQTT Ingestion Gateway, Patient Telemetry Stream Processor (Kafka), Time-series Database (TimescaleDB), Anomaly Detection Service, Medical Alerts Manager, and PostgreSQL metadata store.',
    tags: ['IoT', 'MQTT', 'Kafka', 'TimescaleDB', 'HIPAA', 'Spring Boot']
  },
  {
    id: 'video-streaming',
    title: 'Global Video Streaming Platform (Netflix Scale)',
    category: 'Streaming',
    description: 'HLS video transcoding, Edge CDN, Recommendation engine & Distributed caching.',
    promptText: 'Design a global Netflix-style video streaming architecture with Cloudflare CDN, Video Ingestion & HLS Transcoding Service, User & Watchlist Service, AI Recommendation Engine, Redis Cluster, DynamoDB user metadata, and Kubernetes horizontal pod autoscaling.',
    tags: ['CDN', 'HLS Video', 'DynamoDB', 'Redis Cluster', 'K8s']
  }
];
