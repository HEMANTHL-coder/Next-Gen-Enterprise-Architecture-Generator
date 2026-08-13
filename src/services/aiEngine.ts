import type { GeneratedArchitecture, ServiceNode, ConnectionLink, DatabaseDesign, ApiEndpoint, TechnologyRecommendation, DeploymentConfig, ArchitectureMetrics, CodeBoilerplate } from '../types/architecture';
import { GoogleGenAI } from '@google/genai';

export async function generateArchitectureFromPrompt(
  promptText: string,
  apiKey?: string
): Promise<GeneratedArchitecture> {
  // If user provided a Gemini API Key in settings, attempt to use live Gemini API with structured JSON output fallback
  if (apiKey && apiKey.trim().length > 10) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `You are a Senior Principal System Architect. Analyze this prompt and return a valid JSON object matching system architecture specification:
Prompt: "${promptText}"

Required JSON format:
{
  "title": "Short title",
  "summary": "Architectural overview",
  "services": [ {"id": "auth", "name": "Auth Service", "type": "auth", "technology": "Spring Boot", "description": "JWT Security", "port": 8081} ],
  "connections": [ {"id": "c1", "source": "frontend", "target": "gateway", "protocol": "HTTP/REST", "animated": true} ]
}
`,
      });
      if (response.text) {
        // Try parsing JSON if valid
        const jsonMatch = response.text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          if (parsed.services && Array.isArray(parsed.services)) {
            // Integrate with full schema pipeline
            return enrichParsedArchitecture(promptText, parsed);
          }
        }
      }
    } catch (e) {
      console.warn('Gemini API call warning, falling back to Intelligent Local AI Architecture Processor:', e);
    }
  }

  // Fallback to our intelligent rule-based AI generator engine
  return buildIntelligentArchitecture(promptText);
}

function enrichParsedArchitecture(promptText: string, parsed: any): GeneratedArchitecture {
  const base = buildIntelligentArchitecture(promptText);
  return {
    ...base,
    title: parsed.title || base.title,
    services: parsed.services?.length ? parsed.services.map((s: any, idx: number) => ({
      ...s,
      x: s.x ?? (100 + (idx % 3) * 280),
      y: s.y ?? (100 + Math.floor(idx / 3) * 180),
    })) : base.services,
  };
}

function buildIntelligentArchitecture(promptText: string): GeneratedArchitecture {
  const p = promptText.toLowerCase();

  const isEcommerce = p.includes('e-commerce') || p.includes('commerce') || p.includes('store') || p.includes('inventory') || p.includes('payment');
  const isFintech = p.includes('bank') || p.includes('fintech') || p.includes('payment') || p.includes('wallet') || p.includes('ledger');
  const isRealtime = p.includes('chat') || p.includes('messaging') || p.includes('websocket') || p.includes('realtime') || p.includes('discord');
  const isIoT = p.includes('iot') || p.includes('telemetry') || p.includes('mqtt') || p.includes('sensor') || p.includes('healthcare');

  const title = isEcommerce
    ? 'E-Commerce Enterprise Microservices Architecture'
    : isFintech
    ? 'High-Security FinTech Transaction System Architecture'
    : isRealtime
    ? 'Real-Time Distributed Messaging & Collaboration Architecture'
    : isIoT
    ? 'Healthcare IoT Telemetry & Event Streaming Platform'
    : 'Enterprise Scalable System Architecture';

  const services: ServiceNode[] = [
    { id: 'web-client', name: 'React / Next.js Web App', type: 'frontend', technology: 'React, TypeScript, Vite, Tailwind', description: 'Single Page Application with responsive UI & state management', port: 3000, x: 100, y: 150 },
    { id: 'api-gateway', name: 'Spring Cloud API Gateway', type: 'api-gateway', technology: 'Spring Cloud Gateway, Resilience4j', description: 'Central routing, SSL termination, JWT validation & rate limiting', port: 8080, x: 380, y: 150 },
    { id: 'auth-service', name: 'Auth & Identity Service', type: 'auth', technology: 'Spring Boot 3, Spring Security JWT', description: 'User authentication, OAuth2, RBAC token issuance', port: 8081, x: 680, y: 60 },
    { id: 'user-service', name: 'User Management Service', type: 'microservice', technology: 'Spring Boot 3, Java 21', description: 'User profiles, preferences, and account metadata', port: 8082, x: 680, y: 180 },
    { id: 'main-service', name: isEcommerce ? 'Order & Inventory Service' : isFintech ? 'Ledger & Transaction Engine' : 'Core Processing Engine', type: 'microservice', technology: 'Spring Boot 3, Spring Data JPA', description: 'Core business domain logic and workflow processing', port: 8083, x: 680, y: 300 },
    { id: 'payment-service', name: 'Payment Gateway Integration', type: 'microservice', technology: 'Spring Boot 3, Stripe API', description: 'Processes secure credit card and crypto payments', port: 8084, x: 680, y: 420 },
    { id: 'postgres-db', name: 'PostgreSQL Relational DB', type: 'database', technology: 'PostgreSQL 16, Spring Data JPA', description: 'Primary ACID compliant database with replication', port: 5432, x: 1000, y: 180 },
    { id: 'redis-cache', name: 'Redis Distributed Cache', type: 'redis', technology: 'Redis Cluster 7.2', description: 'Session cache, API response caching & rate limit counters', port: 6379, x: 1000, y: 60 },
    { id: 'kafka-bus', name: 'Kafka Event Messaging Bus', type: 'kafka', technology: 'Apache Kafka, Zookeeper', description: 'Asynchronous event streaming bus for inter-service communication', port: 9092, x: 1000, y: 320 },
    { id: 'notification-service', name: 'Notification & Email Service', type: 'microservice', technology: 'Node.js Express, SendGrid', description: 'Consumes Kafka events to send SMS, Push & Email notifications', port: 8085, x: 680, y: 540 }
  ];

  const connections: ConnectionLink[] = [
    { id: 'c1', source: 'web-client', target: 'api-gateway', protocol: 'HTTP/REST', label: 'HTTPS / JSON', animated: true },
    { id: 'c2', source: 'api-gateway', target: 'auth-service', protocol: 'HTTP/REST', label: 'Validate Token', animated: false },
    { id: 'c3', source: 'api-gateway', target: 'user-service', protocol: 'HTTP/REST', label: 'Proxy /users', animated: true },
    { id: 'c4', source: 'api-gateway', target: 'main-service', protocol: 'HTTP/REST', label: 'Proxy /orders', animated: true },
    { id: 'c5', source: 'api-gateway', target: 'payment-service', protocol: 'HTTP/REST', label: 'Proxy /pay', animated: false },
    { id: 'c6', source: 'user-service', target: 'postgres-db', protocol: 'SQL Connection', label: 'JPA / JDBC', animated: false },
    { id: 'c7', source: 'user-service', target: 'redis-cache', protocol: 'Redis Cache', label: 'Cache lookup', animated: true },
    { id: 'c8', source: 'main-service', target: 'postgres-db', protocol: 'SQL Connection', label: 'ACID Tx', animated: false },
    { id: 'c9', source: 'main-service', target: 'kafka-bus', protocol: 'Kafka Event', label: 'Publish Event', animated: true },
    { id: 'c10', source: 'notification-service', target: 'kafka-bus', protocol: 'Kafka Event', label: 'Consume Event', animated: true }
  ];

  const databases: DatabaseDesign[] = [
    {
      serviceName: 'User & Auth Service',
      dbType: 'PostgreSQL',
      tables: [
        {
          name: 'users',
          description: 'Core user credentials and profiles',
          fields: [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'email', type: 'VARCHAR(255)', nullable: false },
            { name: 'password_hash', type: 'VARCHAR(255)', nullable: false },
            { name: 'first_name', type: 'VARCHAR(100)' },
            { name: 'last_name', type: 'VARCHAR(100)' },
            { name: 'role', type: 'VARCHAR(50)', nullable: false },
            { name: 'created_at', type: 'TIMESTAMP' }
          ]
        },
        {
          name: 'user_tokens',
          description: 'Refresh tokens & OAuth sessions',
          fields: [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'user_id', type: 'UUID', foreignKey: true },
            { name: 'refresh_token', type: 'TEXT', nullable: false },
            { name: 'expires_at', type: 'TIMESTAMP' }
          ]
        }
      ]
    },
    {
      serviceName: isEcommerce ? 'Order Service' : 'Core Business Service',
      dbType: 'PostgreSQL',
      tables: [
        {
          name: 'orders',
          description: 'Customer order transactions',
          fields: [
            { name: 'order_id', type: 'UUID', primaryKey: true },
            { name: 'user_id', type: 'UUID', foreignKey: true },
            { name: 'total_amount', type: 'DECIMAL(12,2)', nullable: false },
            { name: 'status', type: 'VARCHAR(50)', nullable: false },
            { name: 'payment_status', type: 'VARCHAR(50)' },
            { name: 'created_at', type: 'TIMESTAMP' }
          ]
        },
        {
          name: 'order_items',
          description: 'Line items within orders',
          fields: [
            { name: 'id', type: 'UUID', primaryKey: true },
            { name: 'order_id', type: 'UUID', foreignKey: true },
            { name: 'product_id', type: 'UUID' },
            { name: 'quantity', type: 'INTEGER' },
            { name: 'price', type: 'DECIMAL(10,2)' }
          ]
        }
      ]
    }
  ];

  const apiEndpoints: ApiEndpoint[] = [
    { id: 'api-1', service: 'Auth Service', method: 'POST', path: '/api/v1/auth/login', summary: 'Authenticate user & issue JWT tokens', authRequired: false, requestPayload: '{\n  "email": "user@autoarch.ai",\n  "password": "Password123!"\n}', responsePayload: '{\n  "accessToken": "eyJhbGciOi...",\n  "refreshToken": "d98f12...",\n  "expiresIn": 86400\n}' },
    { id: 'api-2', service: 'User Service', method: 'GET', path: '/api/v1/users/me', summary: 'Retrieve current authenticated user profile', authRequired: true, responsePayload: '{\n  "id": "u-9912",\n  "name": "Jane Doe",\n  "email": "jane@example.com",\n  "role": "ARCHITECT"\n}' },
    { id: 'api-3', service: isEcommerce ? 'Order Service' : 'Core Service', method: 'POST', path: '/api/v1/orders', summary: 'Create new transaction order & trigger Kafka event', authRequired: true, requestPayload: '{\n  "items": [{ "productId": "p-100", "quantity": 2 }],\n  "shippingAddress": "123 Tech Blvd"\n}', responsePayload: '{\n  "orderId": "ord-8831",\n  "status": "PROCESSING",\n  "totalAmount": 199.99\n}' },
    { id: 'api-4', service: 'Payment Service', method: 'POST', path: '/api/v1/payments/charge', summary: 'Process credit card charge via payment gateway', authRequired: true, requestPayload: '{\n  "orderId": "ord-8831",\n  "paymentMethodId": "pm_card_visa"\n}', responsePayload: '{\n  "chargeId": "ch_3M49...",\n  "status": "SUCCEEDED"\n}' }
  ];

  const techRecommendations: TechnologyRecommendation[] = [
    { category: 'Frontend', name: 'React 18 + Vite + TypeScript', reason: 'High rendering performance, strong type safety, and rich component ecosystem.', alternative: 'Next.js 14 App Router' },
    { category: 'Backend', name: 'Spring Boot 3 (Java 21)', reason: 'Enterprise-ready scalability, virtual threads (Project Loom), robust Spring Security.', alternative: 'Node.js Express / NestJS' },
    { category: 'Database', name: 'PostgreSQL 16', reason: 'ACID compliance, JSONB support, high transaction throughput with pgvector capability.', alternative: 'MongoDB Enterprise' },
    { category: 'Caching', name: 'Redis Cluster 7', reason: 'Sub-millisecond latency for session state, rate limiters, and frequent query results.', alternative: 'Memcached' },
    { category: 'Messaging', name: 'Apache Kafka', reason: 'Distributed event log capable of processing millions of events per second with replayability.', alternative: 'RabbitMQ' },
    { category: 'DevOps', name: 'Docker & Kubernetes (K8s)', reason: 'Containerization standard with automated autoscaling, self-healing pods, and zero-downtime rolling updates.', alternative: 'AWS ECS / Fargate' }
  ];

  const deployment: DeploymentConfig = {
    dockerCompose: `version: '3.8'

services:
  api-gateway:
    build: ./api-gateway
    ports:
      - "8080:8080"
    environment:
      - SPRING_PROFILES_ACTIVE=docker
    depends_on:
      - redis
      - kafka

  auth-service:
    build: ./auth-service
    ports:
      - "8081:8081"
    environment:
      - SPRING_DATASOURCE_URL=jdbc:postgresql://postgres:5432/autoarch
    depends_on:
      - postgres

  postgres:
    image: postgres:16-alpine
    environment:
      POSTGRES_DB: autoarch
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: secretpassword
    ports:
      - "5432:5432"
    volumes:
      - pgdata:/var/lib/postgresql/data

  redis:
    image: redis:7.2-alpine
    ports:
      - "6379:6379"

  kafka:
    image: confluentinc/cp-kafka:7.5.0
    ports:
      - "9092:9092"
    environment:
      KAFKA_NODE_ID: 1
      KAFKA_LISTENER_SECURITY_PROTOCOL_MAP: 'CONTROLLER:PLAINTEXT,PLAINTEXT:PLAINTEXT,PLAINTEXT_HOST:PLAINTEXT'
      KAFKA_ADVERTISED_LISTENERS: 'PLAINTEXT://kafka:29092,PLAINTEXT_HOST://localhost:9092'
      KAFKA_OFFSETS_TOPIC_REPLICATION_FACTOR: 1

volumes:
  pgdata:
`,
    k8sManifests: `apiVersion: apps/v1
kind: Deployment
metadata:
  name: api-gateway-deployment
  labels:
    app: api-gateway
spec:
  replicas: 3
  selector:
    matchLabels:
      app: api-gateway
  template:
    metadata:
      labels:
        app: api-gateway
    spec:
      containers:
      - name: api-gateway
        image: autoarch/api-gateway:latest
        ports:
        - containerPort: 8080
        resources:
          limits:
            cpu: "1000m"
            memory: "1024Mi"
          requests:
            cpu: "250m"
            memory: "256Mi"
---
apiVersion: v1
kind: Service
metadata:
  name: api-gateway-service
spec:
  type: LoadBalancer
  ports:
  - port: 80
    targetPort: 8080
  selector:
    app: api-gateway
`,
    cicdPipeline: `name: Enterprise CI/CD Build & Deploy

on:
  push:
    branches: [ "main" ]
  pull_request:
    branches: [ "main" ]

jobs:
  build-and-test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v4
    - name: Set up JDK 21
      uses: actions/setup-java@v4
      with:
        java-version: '21'
        distribution: 'temurin'
        cache: maven
    - name: Build Spring Boot Backend
      run: mvn -B clean package --file backend/pom.xml
    - name: Run Unit & Integration Tests
      run: mvn test --file backend/pom.xml
    - name: Log in to Docker Hub
      uses: docker/login-action@v3
      with:
        username: \${{ secrets.DOCKER_USERNAME }}
        password: \${{ secrets.DOCKER_PASSWORD }}
    - name: Build & Push Container Image
      run: |
        docker build -t autoarch/backend:latest ./backend
        docker push autoarch/backend:latest
`,
    cloudTopology: 'AWS Multi-AZ Setup: Route53 -> CloudFront CDN -> ALB -> ECS / EKS Cluster (Private Subnets) -> RDS PostgreSQL Multi-AZ + ElastiCache Redis.'
  };

  const metrics: ArchitectureMetrics = {
    complexityScore: 78,
    securityScore: 92,
    scalabilityScore: 95,
    estimatedCostUSD: 420,
    performanceScore: 89
  };

  const boilerplates: CodeBoilerplate[] = [
    {
      stack: 'Spring Boot',
      description: 'Production Spring Boot 3 + Java 21 REST backend with Spring Security JWT & JPA',
      files: [
        {
          path: 'pom.xml',
          language: 'xml',
          content: `<?xml version="1.0" encoding="UTF-8"?>
<project xmlns="http://maven.apache.org/POM/4.0.0"
         xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
         xsi:schemaLocation="http://maven.apache.org/POM/4.0.0 https://maven.apache.org/xsd/maven-4.0.0.xsd">
    <modelVersion>4.0.0</modelVersion>
    <parent>
        <groupId>org.springframework.boot</groupId>
        <artifactId>spring-boot-starter-parent</artifactId>
        <version>3.2.3</version>
        <relativePath/>
    </parent>
    <groupId>com.autoarch</groupId>
    <artifactId>system-generator-backend</artifactId>
    <version>1.0.0</version>
    <name>AutoArch AI Backend</name>
    <properties>
        <java.version>21</java.version>
    </properties>
    <dependencies>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-web</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-security</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-jpa</artifactId>
        </dependency>
        <dependency>
            <groupId>org.springframework.boot</groupId>
            <artifactId>spring-boot-starter-data-redis</artifactId>
        </dependency>
        <dependency>
            <groupId>org.postgresql</groupId>
            <artifactId>postgresql</artifactId>
            <scope>runtime</scope>
        </dependency>
        <dependency>
            <groupId>io.jsonwebtoken</groupId>
            <artifactId>jjwt-api</artifactId>
            <version>0.12.5</version>
        </dependency>
        <dependency>
            <groupId>org.springdoc</groupId>
            <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
            <version>2.3.0</version>
        </dependency>
    </dependencies>
</project>`
        },
        {
          path: 'src/main/java/com/autoarch/AutoArchApplication.java',
          language: 'java',
          content: `package com.autoarch;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class AutoArchApplication {
    public static void main(String[] args) {
        SpringApplication.run(AutoArchApplication.class, args);
        System.out.println("🚀 AutoArch AI Enterprise Backend Started Successfully on Port 8080!");
    }
}`
        },
        {
          path: 'src/main/java/com/autoarch/controller/ArchitectureController.java',
          language: 'java',
          content: `package com.autoarch.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/v1/architecture")
@CrossOrigin(origins = "*")
public class ArchitectureController {

    @PostMapping("/generate")
    public ResponseEntity<Map<String, Object>> generateArchitecture(@RequestBody Map<String, String> request) {
        String prompt = request.get("prompt");
        return ResponseEntity.ok(Map.of(
            "status", "SUCCESS",
            "message", "Architecture generated for prompt: " + prompt,
            "complexityScore", 85
        ));
    }
}`
        },
        {
          path: 'Dockerfile',
          language: 'dockerfile',
          content: `FROM eclipse-temurin:21-jdk-alpine as builder
WORKDIR /app
COPY . .
RUN ./mvnw clean package -DskipTests

FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=builder /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]`
        }
      ]
    },
    {
      stack: 'Node.js Express',
      description: 'TypeScript Node.js Express REST API server with JWT & CORS',
      files: [
        {
          path: 'package.json',
          language: 'json',
          content: `{\n  "name": "autoarch-node-backend",\n  "version": "1.0.0",\n  "scripts": {\n    "dev": "ts-node-dev src/server.ts",\n    "build": "tsc"\n  },\n  "dependencies": {\n    "express": "^4.19.2",\n    "cors": "^2.8.5",\n    "jsonwebtoken": "^9.0.2",\n    "dotenv": "^16.4.5"\n  }\n}`
        },
        {
          path: 'src/server.ts',
          language: 'typescript',
          content: `import express from 'express';
import cors from 'cors';

const app = express();
app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ status: 'UP', message: 'AutoArch Express Node Server operational' });
});

app.listen(5000, () => {
  console.log('⚡ Server running at http://localhost:5000');
});`
        }
      ]
    }
  ];

  return {
    id: 'arch-' + Date.now(),
    title,
    prompt: promptText,
    services,
    connections,
    databases,
    apiEndpoints,
    techRecommendations,
    deployment,
    metrics,
    boilerplates,
    createdAt: new Date().toISOString()
  };
}
