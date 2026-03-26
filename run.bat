@echo off
echo ========================================
echo Dr Agarwal Eye Hospital Management System
echo ========================================
echo.

REM Check if node is installed
where node >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo After installation, restart this script.
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js is installed
node --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo [INFO] Installing dependencies...
    echo This may take 5-10 minutes on first run.
    echo.
    
    REM Try pnpm first, fallback to npm
    where pnpm >nul 2>nul
    if %errorlevel% equ 0 (
        echo Using pnpm...
        call pnpm install
    ) else (
        echo pnpm not found, using npm...
        call npm install
    )
    
    if %errorlevel% neq 0 (
        echo.
        echo [ERROR] Failed to install dependencies!
        echo.
        pause
        exit /b 1
    )
    
    echo.
    echo [OK] Dependencies installed successfully!
    echo.
)

echo ========================================
echo Starting development server...
echo ========================================
echo.
echo The app will open at: http://localhost:5173
echo.
echo Test Credentials:
echo   Patient: patient@test.com / password123
echo   Doctor: doctor@test.com / password123
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

REM Start the dev server
where pnpm >nul 2>nul
if %errorlevel% equ 0 (
    call pnpm dev
) else (
    call npm run dev
)
