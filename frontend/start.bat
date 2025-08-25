@echo off
echo 🚀 Starting Gulzor Frontend...

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    npm install
)

REM Start development server
echo 🌐 Starting development server...
npm run dev

pause
