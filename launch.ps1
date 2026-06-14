$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "Starting Santa Cruz Civic Pulse at http://localhost:3000"
Write-Host "No API keys or secrets are required."

function Open-CivicPulse {
  Start-Process "http://localhost:3000"
}

$docker = Get-Command docker -ErrorAction SilentlyContinue
if ($docker) {
  try {
    docker info *> $null
    Write-Host "Docker detected. Building and starting the app..."
    docker compose up --build -d
    Open-CivicPulse
    Write-Host "App is starting. Visit http://localhost:3000"
    exit 0
  } catch {
    Write-Host "Docker is installed but not available. Falling back to Node/npm..."
  }
}

$npm = Get-Command npm -ErrorAction SilentlyContinue
if (-not $npm) {
  Write-Host "Docker is unavailable and npm was not found."
  Write-Host "Install Docker Desktop or Node.js 20+, then run this launcher again."
  exit 1
}

npm install
Open-CivicPulse
npm run dev
