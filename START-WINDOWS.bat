@echo off
if not defined DB_PASSWORD (
    echo Set the DB_PASSWORD environment variable in the current terminal first.
    echo See README.md for local setup.
    exit /b 1
)
docker compose up -d postgres
if errorlevel 1 exit /b 1
echo Run the backend in this same terminal so it can use DB_PASSWORD.
echo cd backend
echo mvn spring-boot:run
echo Then open a new terminal in the project folder and run these commands.
echo cd frontend
echo npm ci
echo npm run dev
