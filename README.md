# Employee Management System (Group 3)

A full-stack CRUD web application for managing employee records.

## Project Stack

- Backend: Node.js + Express
- Frontend: Next.js (React)
- Database: PostgreSQL
- Containerization: Docker + Docker Compose
- CI/CD: GitHub Actions (build + Docker image deploy)

## Folder Structure

- backend: Express API and PostgreSQL integration
- frontend: Next.js user interface
- .github/workflows: CI/CD pipeline
- docker-compose.yml: Multi-container local setup

## Features

- Add employee
- Update employee
- Delete employee
- View all employees
- Health check endpoint

## API Endpoints

Base URL: http://localhost:5000/api

- GET /health
  - Returns backend status
- GET /employees
  - Returns all employees
- GET /employees/:id
  - Returns one employee by ID
- POST /employees
  - Creates new employee
  - Body:
    {
    "name": "John Doe",
    "email": "john@example.com",
    "position": "Software Engineer",
    "salary": 60000
    }
- PUT /employees/:id
  - Updates an employee
- DELETE /employees/:id
  - Deletes an employee

## Run Without Docker

### 1. Start PostgreSQL

Create a PostgreSQL database named employee_db and ensure user/password match backend env values.

### 2. Run Backend

1. Open terminal in backend
2. Install dependencies:
   npm install
3. Copy environment file and update values if needed:
   copy .env.example .env
4. Start backend:
   npm run dev

Backend will run on http://localhost:5000

### 3. Run Frontend

1. Open terminal in frontend
2. Install dependencies:
   npm install
3. Copy environment file:
   copy .env.example .env
4. Start frontend:
   npm run dev

Frontend will run on http://localhost:3000

## Run With Docker (Recommended for Demo)

From repository root:

1. Build and run services:
   docker compose up --build
2. Open frontend:
   http://localhost:3000
3. Stop containers:
   docker compose down

## Docker Images

Build manually:

- Backend image:
  docker build -t employee-management-backend ./backend
- Frontend image:
  docker build -t employee-management-frontend ./frontend

## CI/CD Pipeline

Workflow file: .github/workflows/ci-cd.yml

### CI stages

1. Install backend dependencies
2. Validate backend source syntax
3. Install frontend dependencies
4. Build frontend
5. Build backend and frontend Docker images

### CD stage

On push to main branch, if Docker Hub secrets are configured, workflow:

1. Logs into Docker Hub
2. Builds and pushes backend image
3. Builds and pushes frontend image

Required repository secrets:

- DOCKERHUB_USERNAME
- DOCKERHUB_TOKEN

## Submission Checklist Mapping

- GitHub Repository: This project structure is ready to push
- Documentation (PDF): Convert this README and docs/REPORT.md to PDF
- Docker Image or instructions: Dockerfiles + compose instructions provided
- Presentation with live demo: Use presentation plan in docs/REPORT.md
