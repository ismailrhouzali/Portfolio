@echo off
setlocal

set "PYTHONPATH=%~dp0backend;%PYTHONPATH%"

title Portfolio Local Environment Launcher

echo =====================================================================
echo           ISMAIL RHOUZALI - LOCAL PORTFOLIO AND ADMIN LAUNCHER
echo =====================================================================
echo.

:: 1. Verify Node.js
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not found in PATH.
    echo Please install Node.js ^(version 18+^) from https://nodejs.org/
    pause
    exit /b 1
)

:: 2. Verify Python
where python >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Python is not found in PATH.
    echo Please install Python ^(version 3.10+^) from https://python.org/
    pause
    exit /b 1
)

:: 3. Setup Python Virtual Environment if missing
if not exist "backend\.venv\Scripts\python.exe" (
    echo [*] Creating Python virtual environment in backend\.venv ...
    python -m venv backend\.venv
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to create Python virtual environment.
        pause
        exit /b 1
    )
    echo [*] Installing backend dependencies ...
    backend\.venv\Scripts\python.exe -m pip install -r backend\requirements.txt
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install backend requirements.
        pause
        exit /b 1
    )
)

:: 4. Verify/Install Node Dependencies
if not exist "node_modules" (
    echo [*] Installing frontend npm packages ...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] npm install failed.
        pause
        exit /b 1
    )
)

:: 5. Initialize & Seed SQLite Database if needed
echo [*] Checking SQLite database initialization ...
backend\.venv\Scripts\python.exe backend\app\seed.py
if %errorlevel% neq 0 (
    echo [ERROR] Database initialization failed.
    pause
    exit /b 1
)

echo.
echo =====================================================================
echo  Starting Local Services:
echo   - Backend:  http://127.0.0.1:8000 (FastAPI + SQLite + Local Storage)
echo   - Frontend: http://localhost:5173 (React + TypeScript + Tailwind)
echo   - Admin:    http://localhost:5173/#/admin
echo =====================================================================
echo.
echo Default Admin Credentials:
echo   Username: admin
echo   Password: adminLocalSecure2026!
echo.
echo [!] To STOP services at any time:
echo     Close the spawned terminal windows or run stop-local.bat
echo =====================================================================
echo.

:: 6. Launch Backend in dedicated window
start "Portfolio Backend (FastAPI)" cmd /k "cd backend && .venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 8000 --reload"

:: 7. Launch Frontend in dedicated window
start "Portfolio Frontend (Vite)" cmd /k "npm run dev"

echo [*] Services launched successfully in background terminal windows.
echo [*] You may now open your browser at: http://localhost:5173
echo.
pause
