@echo off
echo Starting PostgreSQL with Docker Compose...
docker compose up -d postgres
echo.
echo In another terminal, run:
echo cd backend ^&^& mvn spring-boot:run
echo.
echo In another terminal, run:
echo cd frontend ^&^& npm install ^&^& npm run dev
pause
