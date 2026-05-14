@echo off
echo Starting Backend Server on port 5000...
start cmd /k "cd backend && npm start || node index.js"

echo Starting Vite React Frontend...
start cmd /k "cd frontend && npm run dev"

echo Both processes started! Press any key to exit this script.
pause >nul
