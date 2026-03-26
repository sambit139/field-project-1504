#!/bin/bash

echo "========================================"
echo "Dr Agarwal Eye Hospital Management System"
echo "========================================"
echo ""

# Check if node is installed
if ! command -v node &> /dev/null; then
    echo "[ERROR] Node.js is not installed!"
    echo ""
    echo "Please install Node.js from: https://nodejs.org/"
    echo "After installation, restart this script."
    echo ""
    exit 1
fi

echo "[OK] Node.js is installed"
node --version
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "[INFO] Installing dependencies..."
    echo "This may take 5-10 minutes on first run."
    echo ""
    
    # Try pnpm first, fallback to npm
    if command -v pnpm &> /dev/null; then
        echo "Using pnpm..."
        pnpm install
    else
        echo "pnpm not found, using npm..."
        npm install
    fi
    
    if [ $? -ne 0 ]; then
        echo ""
        echo "[ERROR] Failed to install dependencies!"
        echo ""
        exit 1
    fi
    
    echo ""
    echo "[OK] Dependencies installed successfully!"
    echo ""
fi

echo "========================================"
echo "Starting development server..."
echo "========================================"
echo ""
echo "The app will open at: http://localhost:5173"
echo ""
echo "Test Credentials:"
echo "  Patient: patient@test.com / password123"
echo "  Doctor: doctor@test.com / password123"
echo ""
echo "Press Ctrl+C to stop the server"
echo "========================================"
echo ""

# Start the dev server
if command -v pnpm &> /dev/null; then
    pnpm dev
else
    npm run dev
fi
