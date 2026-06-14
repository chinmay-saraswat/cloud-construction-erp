# Construction ERP Document Center

A robust, production-ready full-stack document repository application designed to manage construction project files. This system represents a clean architecture tailored to teach production deployments, Docker container orchestration, reverse proxy routing, and cloud infrastructure transitions.

## 🏗️ Architecture Overview

The deployment model leverages Nginx as a single ingress reverse-proxy serving the React static assets and routing API requests to the Java Spring Boot REST service.

```
                  Internet
                      │
                      ▼
               ┌──────────────┐
               │  Nginx (80)  │
               └──────┬───────┘
                      │
        ┌─────────────┴─────────────┐
        ▼                           ▼
┌──────────────┐            ┌──────────────┐
│ React Assets │            │ Spring API   │
│ (Vite Build) │            │ (Port 8080)  │
└──────────────┘            └──────┬───────┘
                                   │
                                   ▼
                            ┌──────────────┐
                            │ MySQL (3306) │
                            └──────────────┘
```

---

## 📂 Directory Layout

```
d:\cloud_construction/
├── backend/                  # Java 21 Spring Boot 3 & Maven
│   ├── src/main/java/...     # Clean controllers, repositories, DTOs, and services
│   ├── src/main/resources/   # YAML app config mapping to environment variables
│   └── Dockerfile            # Multi-stage JVM compilation and runtime configuration
├── frontend/                 # React 19, Vite, Tailwind CSS, & Axios
│   ├── src/components/       # Reusable components (Navbar, Stats Cards, etc.)
│   ├── src/pages/            # Dashboard, Projects page, Upload documents forms, etc.
│   ├── src/services/         # Axios wrapper and API queries
│   ├── nginx.conf            # Nginx server mapping rules for frontend container
│   └── Dockerfile            # Compile Node build and serve within Nginx alpine container
├── docker-compose.yml        # Main multi-container composer definition
├── .env.example              # Template containing all parameters
└── README.md                 # Project guide and instructions
```

---

## 🚀 Setup & Installation

Ensure you have [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed on your local host.

### 🐳 Quick Start: Run Everything with Docker

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd d/cloud_construction
   ```
2. **Copy the environment template**:
   ```bash
   cp .env.example .env
   ```
3. **Build and spin up the Docker containers**:
   ```bash
   docker compose up --build
   ```
4. **Access the application**:
   - Frontend Application Dashboard: [http://localhost](http://localhost) (Port 80)
   - Spring Boot Swagger/API: [http://localhost:8080](http://localhost:8080)
   - MySQL Database: `localhost:3306` (Credentials: `root` / `root`)

---

### 💻 Local Host Development Setup (Non-Docker)

#### 1. Database Configuration
Run a local MySQL server and create a database schema named `construction_erp`:
```sql
CREATE DATABASE construction_erp;
```

#### 2. Start the Backend API
Navigate to the backend, compile dependencies, and boot the application:
```bash
cd backend
# Compile and package jar
mvn clean package -DskipTests
# Run Spring Boot (Ensure DB variables match your local MySQL settings)
java -jar target/erp-0.0.1-SNAPSHOT.jar
```
*Alternatively, you can load the Maven POM directly inside IntelliJ IDEA, Eclipse, or VS Code.*

#### 3. Start the Frontend React App
Navigate to the frontend, install node packages, and launch Vite dev server:
```bash
cd frontend
npm install
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser. The dev server features an automatic API reverse proxy forwarding request patterns from `/api/*` to your backend at `http://localhost:8080`.

---

## 🔌 API Documentation

### Projects
| Method | Endpoint | Description | Request Body |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/projects` | Creates a new project profile | `{ "name": "string", "description": "string" }` |
| **GET** | `/api/projects` | Lists all active projects | *None* |
| **GET** | `/api/projects/{id}` | Retrieves a project detailing its files list | *None* |
| **DELETE** | `/api/projects/{id}` | Deletes a project and all associated files | *None* |

### Documents
| Method | Endpoint | Description | Parameters / Payload |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/documents/upload` | Uploads and associates image/PDF file | `file` (Multipart), `projectId` (Long) |
| **GET** | `/api/documents` | Lists all documents | *None* |
| **GET** | `/api/documents/project/{projectId}` | Lists all documents for a project | *None* |
| **DELETE** | `/api/documents/{id}` | Deletes document record and storage file | *None* |
| **GET** | `/api/documents/download/{fileName}` | Streams document inline (PNG/JPG/PDF preview) | *None* |

---

## ☁️ Future AWS S3 Migration Path

This application decouples physical storage logic using the custom [FileStorageService](file:///d:/cloud_construction/backend/src/main/java/com/construction/erp/service/FileStorageService.java) interface. 

To replace local filesystem storage with Amazon S3:
1. Implement the interface (e.g. `S3FileStorageServiceImpl`):
   ```java
   @Service
   @Primary // Add this to override the local storage implementation
   public class S3FileStorageServiceImpl implements FileStorageService {
       // Implement storeFile, loadFileAsResource, and deleteFile using AWS S3 SDK
   }
   ```
2. Update the `fileUrl` generated in [DocumentServiceImpl](file:///d:/cloud_construction/backend/src/main/java/com/construction/erp/service/impl/DocumentServiceImpl.java) from a local `/api/documents/download/{fileName}` relative path to your S3 bucket public URL or an AWS presigned URL.
3. Inject the AWS region, bucket name, access key, and secret keys through your environment.
