@echo off
title Stop Portfolio Local Services

echo =====================================================================
echo           STOPPING PORTFOLIO LOCAL SERVICES
echo =====================================================================
echo.

echo [*] Terminating local uvicorn backend on port 8000 ...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :8000 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>nul
)

echo [*] Terminating local vite frontend on port 5173 ...
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :5173 ^| findstr LISTENING') do (
    taskkill /F /PID %%a >nul 2>nul
)

echo [OK] All portfolio local background processes terminated.
echo.
pause
