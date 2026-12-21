# Task Management System

A beginner-friendly full-stack **Task Management System** built specifically for practising local setup and cloud application deployment.

- **Frontend:** React.js (Vite), Bootstrap 5, Axios, separate CSS files
- **Backend:** Java 17, Spring Boot 4.2.0, Maven, Spring Web MVC, Spring Data JPA, Hibernate, Lombok
- **Database:** MySQL 8
- **API Docs:** Swagger UI (`springdoc-openapi`)

---

## Folder Structure

```text
fordeployment/
├── .gitignore
├── README.md
├── backend/
│   ├── pom.xml
│   ├── .env.example
│   └── src/main/
│       ├── java/com/taskmanager/
│       │   ├── TaskManagerApplication.java
│       │   ├── config/
│       │   │   ├── CorsConfig.java
│       │   │   └── OpenApiConfig.java
│       │   ├── controller/
│       │   │   └── TaskController.java
│       │   ├── dto/
│       │   │   ├── TaskRequestDTO.java
│       │   │   └── TaskResponseDTO.java
│       │   ├── entity/
│       │   │   ├── Task.java
│       │   │   └── TaskStatus.java
│       │   ├── exception/
│       │   │   ├── ErrorResponse.java
│       │   │   ├── GlobalExceptionHandler.java
│       │   │   ├── InvalidTaskStatusException.java
│       │   │   └── ResourceNotFoundException.java
│       │   ├── repository/
│       │   │   └── TaskRepository.java
│       │   └── service/
│       │       ├── ITaskService.java
│       │       └── impl/
│       │           └── TaskServiceImpl.java
│       └── resources/
│           └── application.properties
└── frontend/
    ├── .env.example
    ├── index.html
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── services/
        │   └── taskService.js
        └── components/
            ├── AlertMessage.jsx
            ├── Navbar.jsx
            ├── Navbar.css
            ├── StatusFilter.jsx
            ├── StatusFilter.css
            ├── SummaryCards.jsx
            ├── SummaryCards.css
            ├── TaskForm.jsx
            ├── TaskForm.css
            ├── TaskTable.jsx
            └── TaskTable.css
```

---

## Prerequisites

Install the following on your machine:

1. **Java 17** (JDK 17)
2. **Maven 3.8+**
3. **Node.js 18+** and **npm**
4. **MySQL 8** (running locally or on a cloud database provider)

---

## Environment Variables

No credentials are hardcoded in the source code.

### Backend (`backend/.env.example`)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `DB_URL` | Yes | — | JDBC URL for MySQL |
| `DB_USERNAME` | Yes | — | MySQL username |
| `DB_PASSWORD` | Yes | — | MySQL password |
| `PORT` | No | `8080` | Server port (cloud hosts often set this automatically) |
| `CORS_ALLOWED_ORIGINS` | No | `http://localhost:5173` | Comma-separated list of allowed frontend URLs |
| `JPA_DDL_AUTO` | No | `update` | Hibernate schema mode (`update`, `validate`, etc.) |
| `JPA_SHOW_SQL` | No | `false` | Log generated SQL statements |

### Frontend (`frontend/.env.example`)

| Variable | Required | Default | Description |
| --- | --- | --- | --- |
| `VITE_API_BASE_URL` | Yes (for cloud) | `http://localhost:8080/api` | Base URL of the Spring Boot API (no trailing slash) |

---

## Running Locally

### 1. Start MySQL

Make sure your MySQL server is running. The example `DB_URL` includes `createDatabaseIfNotExist=true`, so `task_management_db` is created automatically on first run (or you can run `CREATE DATABASE task_management_db;` manually).

### 2. Run the Backend

Open a terminal in `backend/`, set the environment variables, and start Spring Boot:

**Windows (PowerShell):**

```powershell
cd backend
$env:DB_URL="jdbc:mysql://localhost:3306/task_management_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
$env:CORS_ALLOWED_ORIGINS="http://localhost:5173"
mvn spring-boot:run
```

**macOS / Linux (Bash):**

```bash
cd backend
export DB_URL="jdbc:mysql://localhost:3306/task_management_db?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true&serverTimezone=UTC"
export DB_USERNAME="root"
export DB_PASSWORD="your_mysql_password"
export CORS_ALLOWED_ORIGINS="http://localhost:5173"
mvn spring-boot:run
```

The backend runs at `http://localhost:8080`.
Swagger UI is available at `http://localhost:8080/swagger-ui.html`.

### 3. Run the Frontend

Open a second terminal in `frontend/`:

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

*(On Windows PowerShell, use `copy .env.example .env` instead of `cp`.)*

The frontend runs at `http://localhost:5173`.

---

## REST API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/tasks` | Create a new task |
| `GET` | `/api/tasks` | Get all tasks |
| `GET` | `/api/tasks/{id}` | Get a task by ID |
| `PUT` | `/api/tasks/{id}` | Update a task by ID |
| `DELETE` | `/api/tasks/{id}` | Delete a task by ID |
| `GET` | `/api/tasks/status/{status}` | Filter tasks by status (`PENDING`, `IN_PROGRESS`, `COMPLETED`) |

---

## Cloud Deployment Checklist

When you deploy to a cloud platform later (without changing code):

1. **Database:** Provision a MySQL database and copy its JDBC URL, username, and password.
2. **Backend:**
   - Build command: `mvn clean package -DskipTests`
   - Start command: `java -jar target/task-management-backend-1.0.0.jar`
   - Set environment variables: `DB_URL`, `DB_USERNAME`, `DB_PASSWORD`, `CORS_ALLOWED_ORIGINS` (your deployed frontend URL, e.g., `https://your-app.vercel.app`), and optionally `PORT` if your host requires a custom port.
3. **Frontend:**
   - Build command: `npm run build` (outputs to `frontend/dist/`)
   - Set environment variable: `VITE_API_BASE_URL` to your deployed backend URL ending in `/api` (e.g., `https://your-backend.onrender.com/api`).
   - Rebuild the frontend after changing `VITE_API_BASE_URL`, because Vite embeds `VITE_*` variables at build time.
