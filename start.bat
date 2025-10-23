@echo off
echo Starting Personal Finance Application...
echo.

echo Starting Backend Server (Java Spring Boot)...
start "Backend Server" cmd /k "mvn spring-boot:run"

echo Waiting for backend to start...
timeout /t 10 /nobreak > nul

echo Starting Frontend Server (Node.js)...
start "Frontend Server" cmd /k "node serve.js"

echo.
echo Application is starting up...
echo Backend will be available at: http://localhost:8080
echo Frontend will be available at: http://localhost:3000
echo.
echo Press any key to exit...
pause > nul
