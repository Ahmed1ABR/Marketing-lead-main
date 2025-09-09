# Local Development Startup Script
# This script helps you start the cybersecurity landing page locally

Write-Host "🚀 Starting Local Development Environment..." -ForegroundColor Green
Write-Host ""

# Check if Python is available
$pythonAvailable = $false
try {
    $pythonVersion = python --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $pythonAvailable = $true
        Write-Host "✅ Python found: $pythonVersion" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️ Python not found" -ForegroundColor Yellow
}

# Check if Node.js is available
$nodeAvailable = $false
try {
    $nodeVersion = node --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $nodeAvailable = $true
        Write-Host "✅ Node.js found: $nodeVersion" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️ Node.js not found" -ForegroundColor Yellow
}

# Check if Azure Functions Core Tools is available
$funcAvailable = $false
try {
    $funcVersion = func --version 2>&1
    if ($LASTEXITCODE -eq 0) {
        $funcAvailable = $true
        Write-Host "✅ Azure Functions Core Tools found: $funcVersion" -ForegroundColor Green
    }
} catch {
    Write-Host "⚠️ Azure Functions Core Tools not found" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "📋 Available Options:" -ForegroundColor Cyan
Write-Host ""

if ($pythonAvailable) {
    Write-Host "1️⃣ Frontend Only (Python):" -ForegroundColor Yellow
    Write-Host "   cd cybersecurity-update-15MAY25-v2" -ForegroundColor White
    Write-Host "   python -m http.server 8000" -ForegroundColor White
    Write-Host "   Then open: http://localhost:8000" -ForegroundColor Green
    Write-Host ""
}

if ($nodeAvailable) {
    Write-Host "2️⃣ Frontend Only (Node.js):" -ForegroundColor Yellow
    Write-Host "   cd cybersecurity-update-15MAY25-v2" -ForegroundColor White
    Write-Host "   npx serve ." -ForegroundColor White
    Write-Host "   Then open the URL shown in terminal" -ForegroundColor Green
    Write-Host ""
}

if ($funcAvailable) {
    Write-Host "3️⃣ Full Stack (Frontend + API):" -ForegroundColor Yellow
    Write-Host "   Terminal 1 (API):" -ForegroundColor White
    Write-Host "   cd api && func start" -ForegroundColor White
    Write-Host "   Terminal 2 (Frontend):" -ForegroundColor White
    Write-Host "   cd cybersecurity-update-15MAY25-v2 && python -m http.server 8000" -ForegroundColor White
    Write-Host ""
}

Write-Host "4️⃣ VS Code Live Server:" -ForegroundColor Yellow
Write-Host "   Install 'Live Server' extension" -ForegroundColor White
Write-Host "   Right-click index.html → 'Open with Live Server'" -ForegroundColor White
Write-Host ""

if (-not $pythonAvailable -and -not $nodeAvailable) {
    Write-Host "❌ No web server found. Please install Python or Node.js:" -ForegroundColor Red
    Write-Host "   Python: https://www.python.org/downloads/" -ForegroundColor White
    Write-Host "   Node.js: https://nodejs.org/" -ForegroundColor White
    Write-Host ""
}

if (-not $funcAvailable) {
    Write-Host "⚠️ For full functionality, install Azure Functions Core Tools:" -ForegroundColor Yellow
    Write-Host "   npm install -g azure-functions-core-tools@4 --unsafe-perm true" -ForegroundColor White
    Write-Host ""
}

Write-Host "🎯 Quick Start (Recommended):" -ForegroundColor Green
if ($pythonAvailable) {
    Write-Host "   cd cybersecurity-update-15MAY25-v2" -ForegroundColor Cyan
    Write-Host "   python -m http.server 8000" -ForegroundColor Cyan
    Write-Host "   Open: http://localhost:8000" -ForegroundColor Cyan
} elseif ($nodeAvailable) {
    Write-Host "   cd cybersecurity-update-15MAY25-v2" -ForegroundColor Cyan
    Write-Host "   npx serve ." -ForegroundColor Cyan
}
