# Local Launch

## macOS/Linux

```bash
./launch.sh
```

## macOS Double Click

Open `launch.command`.

## Windows PowerShell

```powershell
.\launch.ps1
```

## Windows Double Click

Open `launch.bat`.

## Behavior

The launcher prefers Docker when available. If Docker is unavailable, it falls back to Node/npm. It opens http://localhost:3000 automatically and never asks for API keys.
