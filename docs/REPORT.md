# Documentation Report - Employee Management System

## 1. Project Title

Employee Management System (Group 3)

## 2. Objective

Develop a CRUD-based web application with Docker containerization and CI/CD pipeline implementation.

## 3. Team Assignment Scope

- Add Employee
- Update Employee
- Delete Employee
- View Employee Records

## 4. Technologies Used

- Backend: Node.js, Express
- Frontend: Next.js (React)
- Database: PostgreSQL
- Version Control: Git + GitHub
- Containerization: Docker, Docker Compose
- CI/CD: GitHub Actions

## 5. System Architecture

- Frontend container serves Next.js app on port 3000
- Backend container serves REST API on port 5000
- PostgreSQL container stores employee data on port 5432
- Docker Compose orchestrates all services

## 6. Database Design

Table: employees

- id (SERIAL PRIMARY KEY)
- name (VARCHAR)
- email (VARCHAR UNIQUE)
- position (VARCHAR)
- salary (NUMERIC)
- created_at (TIMESTAMP)
- updated_at (TIMESTAMP)

## 7. Implementation Details

### Backend

- Health route: GET /api/health
- CRUD routes under /api/employees
- Input validation and duplicate email checks
- Auto table initialization at startup

### Frontend

- Dashboard page with form and employee table
- Client-side API calls for CRUD operations
- Status messages for success and errors
- Responsive layout for desktop and mobile

## 8. Docker Implementation

- backend/Dockerfile: Builds and runs Node API service
- frontend/Dockerfile: Builds and serves production Next.js app
- docker-compose.yml: Runs db, backend, frontend with service dependencies

## 9. CI/CD Implementation

GitHub Actions workflow:

- Validates backend syntax
- Builds frontend
- Builds Docker images
- Pushes Docker images to Docker Hub on main branch (if secrets are configured)

## 10. Testing and Demo Plan

1. Run docker compose up --build
2. Open frontend at http://localhost:3000
3. Add employee record
4. Update employee record
5. Delete employee record
6. Show data persistence in PostgreSQL container
7. Show CI/CD workflow execution in GitHub Actions tab

## 11. Challenges and Solutions

- Challenge: Multi-service startup order
  - Solution: PostgreSQL healthcheck and backend depends_on condition
- Challenge: Duplicate records
  - Solution: Unique email constraint and conflict response

## 12. Conclusion

The project satisfies all core requirements: CRUD features, Dockerized deployment, and CI/CD automation pipeline suitable for class test and final presentation.

## 13. PDF Export Guidance

Export this file as PDF from VS Code or any Markdown-to-PDF tool for final submission.
