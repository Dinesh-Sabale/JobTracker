# JobTracker

Track job applications, update interview status and view counts for your own account. This copy is adapted for deployment from [Dinesh-Sabale/JobTracker](https://github.com/Dinesh-Sabale/JobTracker), commit `2622cc0`.

## Deploy online

Follow [DEPLOY.md](DEPLOY.md) in order. You can deploy from GitHub without installing Java, Docker or PostgreSQL on your computer. Use this copy with the deployment files. The original repository points to localhost.

| Folder or file | Purpose |
| --- | --- |
| `frontend/` | React, Vite and Bootstrap, served by Vercel |
| `backend/` | Java 21 and Spring Boot, packaged for Render with Docker |
| `render.yaml` | Creates one free web service in Singapore |
| `frontend/vercel.json` | Vite build settings and page refreshes for React Router |

A fresh online database starts empty. Local users and jobs stay on your computer. This is a personal demo with public registration. Use sample data. Add abuse controls and review access before inviting real users.

## Run locally instead

You need Java 21, Maven 3.9+, Node.js 22 or 24 and PostgreSQL. The included Docker Compose file can start PostgreSQL for you. Keep the database password out of Git.

1. In PowerShell, open this folder and set a password for your local database. Replace the placeholder with your own value. For an existing PostgreSQL volume, use its existing password.

   ```powershell
   $env:DB_PASSWORD = "replace-with-your-local-database-password"
   docker compose up -d postgres
   cd backend
   mvn spring-boot:run
   ```

   If you have PostgreSQL running already, create a database called `jobtrack`, skip the Docker command and use your database login. The defaults are `DB_USERNAME=postgres` and `DB_URL=jdbc:postgresql://localhost:5432/jobtrack`. Spring reads the terminal's environment. The example file is a reference, and is not loaded automatically.

2. From a second PowerShell window in the project folder, run the frontend.

   ```powershell
   cd frontend
   npm ci
   npm run dev
   ```

3. Open [JobTracker](http://localhost:5173) and create a test account. Check the [API health endpoint](http://localhost:5566/api/health) if the form cannot connect.

## Sign-in and data

The frontend sends credentials at login using HTTP Basic over HTTPS on the hosted site. Subsequent requests use a temporary session ID in the `X-Auth-Token` header. The tab keeps that ID in session storage. Sessions expire after 30 minutes of inactivity. The backend hashes passwords with BCrypt and stores jobs and sessions in PostgreSQL. Sign out when finished.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check whether the API is running |
| POST | `/api/auth/register` | Create an account |
| GET | `/api/auth/me` | Sign in or check a session |
| POST | `/api/auth/logout` | End the session |
| GET, POST | `/api/jobs` | List jobs or add an application |
| GET, PUT, DELETE | `/api/jobs/{id}` | View, change or delete one application |
| GET | `/api/jobs/stats` | Count applications by status |
