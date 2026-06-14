$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (Get-Command docker -ErrorAction SilentlyContinue) {
  docker compose down
}

Write-Host "Santa Cruz Civic Pulse stopped."
