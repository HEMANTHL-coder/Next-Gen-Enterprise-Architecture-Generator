# AutoArch AI – Automated System Architecture Generator 🚀

**AutoArch AI** is a production-ready, full-stack enterprise web application designed to convert natural language application descriptions into complete, interactive 2D system architectures, database designs, REST API specifications, cloud infrastructure manifests, and downloadable project ZIP codebases.

---

## 🌟 Key Features

- **Interactive 2D Diagramming (React Flow)**: Custom color-coded draggable nodes for Microservices, API Gateways, PostgreSQL, Redis, Kafka, RabbitMQ, S3, WebSockets, Load Balancers, and Auth services with protocol edges.
- **Natural Language AI Prompt Engine**: Dual-engine architecture supporting direct Google Gemini API integration along with an offline enterprise rule-based architecture processor.
- **Multi-View System Inspector**:
  - **2D Diagram Canvas**: Drag-and-drop node placement, zoom controls, mini-map.
  - **High & Low-Level Specifications**: Macro topology, service ports, and container boundaries.
  - **Database & ER Diagrams**: Auto-generated schema tables, primary/foreign keys, and DDL SQL export.
  - **REST API Flow & Testing Playground**: Interactive API endpoint specification and request/response tester.
  - **Deployment & Cloud Topology**: Production Docker Compose, Kubernetes manifests, and GitHub Actions CI/CD pipelines.
  - **Boilerplate Code Viewer & Exporter**: Generates full ready-to-run multi-file project archives across Spring Boot 3 (Java 21), Node.js Express, NestJS, Python FastAPI, and Next.js.
  - **Downloadable Project ZIP**: Client-side ZIP bundler for instant complete codebase download.
  - **Security & Cost Analyzer**: Cloud cost estimations, security audit best practices, and complexity ratings.
  - **AI Co-Pilot Chat Drawer**: Real-time architecture refinement assistant.
  - **Admin Analytics Dashboard**: System health metrics, technology usage distribution, and storage utilization.

---

## 🛠️ Technology Stack

### Frontend
- **Framework**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS + Custom Dark Mode Glassmorphism
- **Diagramming**: React Flow (`@xyflow/react`)
- **State Management**: Zustand
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **ZIP Bundling**: JSZip

### Backend (`/backend`)
- **Framework**: Spring Boot 3.2.3 (Java 21)
- **Security**: Spring Security + JWT
- **Data Access**: Spring Data JPA + Hibernate
- **Database**: PostgreSQL 16
- **Cache**: Redis Cluster
- **Documentation**: OpenAPI / Swagger UI (`springdoc-openapi-starter-webmvc-ui`)
- **Build Tool**: Maven

---

## 🚀 Running the Project Locally

### 1. Run Frontend Application
```bash
npm install
npm run dev
```
The application will launch at `http://localhost:5173`.

### 2. Run Spring Boot Backend (`/backend`)
```bash
cd backend
mvn spring-boot:run
```
Or using Docker Compose:
```bash
cd backend
docker-compose up -d
```
The Spring Boot backend will start at `http://localhost:8080` with Swagger documentation at `http://localhost:8080/swagger-ui.html`.

---

## 🔒 Security & Architecture Compliance
- **JWT Authentication**: Stateless token verification with BCrypt password hashing.
- **Input Validation & Sanitization**: Comprehensive DTO validations.
- **Rate Limiting**: Sliding window counter pattern.
- **Clean Architecture & SOLID Principles**: Clear separation between Controllers, Services, Repositories, DTOs, Entities, and Exception Handlers.

---

## 📄 License
MIT License. Created for enterprise system architecture generation.
