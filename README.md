# JobTrack – Job Application Management System

A beginner-friendly full-stack Java project built with Spring Boot, Spring Data JPA, Hibernate, PostgreSQL, Spring Security, React, Vite and Bootstrap.

## Features
- User registration and login
- BCrypt password hashing
- HTTP Basic authentication with Spring Security
- User-specific job application CRUD
- Status tracking and dashboard statistics
- Search and status filtering
- Responsive React interface

## Requirements
- Java 21
- Maven 3.9+
- Node.js 20+
- PostgreSQL 15+

## 1. Create the PostgreSQL database
Open pgAdmin or psql and run:
```sql
CREATE DATABASE jobtrack;
```
The default local database settings are:
- Database: `jobtrack`
- Username: `postgres`
- Password: `postgres`

If your PostgreSQL password is different, set environment variables before starting the backend:
- Windows PowerShell:
```powershell
$env:DB_USERNAME="postgres"
$env:DB_PASSWORD="your_actual_password"
```
- macOS/Linux:
```bash
export DB_USERNAME=postgres
export DB_PASSWORD=your_actual_password
```

The backend uses `spring.jpa.hibernate.ddl-auto=update` to create/update tables automatically.

## 2. Start the backend
Open a terminal:
```bash
cd backend
mvn spring-boot:run
```
Backend URL: http://localhost:8080

## 3. Start the frontend
Open a second terminal:
```bash
cd frontend
npm install
npm run dev
```
Frontend URL: http://localhost:5173

## 4. Use the application
1. Open http://localhost:5173
2. Select **Create an account**.
3. Register with your name, email and a password of at least 6 characters.
4. Sign in and add job applications.

## API endpoints
| Method | Endpoint | Authentication |
|---|---|---|
| POST | `/api/auth/register` | Public |
| GET | `/api/auth/me` | Required |
| GET | `/api/jobs` | Required |
| GET | `/api/jobs/{id}` | Required |
| POST | `/api/jobs` | Required |
| PUT | `/api/jobs/{id}` | Required |
| DELETE | `/api/jobs/{id}` | Required |
| GET | `/api/jobs/stats` | Required |

## Security note
This starter uses HTTP Basic authentication to keep the security implementation easy to understand. The browser sends credentials with API requests; use HTTPS in deployment. For a production public deployment, replace this starter authentication with a carefully configured session or token-based flow, add rate limiting, stronger validation and security headers. Do not deploy the default database credentials.

## Project structure
- `backend`: Spring Boot REST API and persistence layer
- `frontend`: React user interface

## Troubleshooting
- **Connection refused:** Ensure PostgreSQL is running.
- **Password authentication failed:** Set `DB_PASSWORD` to your local PostgreSQL password.
- **mvn not recognized:** Install Maven and add it to PATH.
- **npm not recognized:** Install Node.js 20+.
- **Port in use:** Stop the process using port 8080 or 5173.
