# Santa Cruz Civic Pulse

Public data, mapped for civic accountability.

**Release:** v0.1.0 - Public GIS Prototype  
**GitHub target:** https://github.com/bottogrotto/santa-cruz-civic-pulse

Santa Cruz Civic Pulse is an open-source civic transparency map for Santa Cruz, California. The first release visualizes public City GIS layers only. It does not claim access to City CRSP service-request data, and it does not infer or fake CRSP records.

## Launch Locally

Download the repo ZIP, unzip it, then run one launcher:

- macOS/Linux: `./launch.sh`
- macOS double-click: `launch.command`
- Windows PowerShell: `.\launch.ps1`
- Windows double-click helper: `launch.bat`

The launcher prefers Docker when available and falls back to Node/npm. No API keys or secrets are required.

## What v0.1 Shows

- Sidewalk hazards
- Sharps pickup locations
- Sharps pickup data table metadata
- Water main leaks
- Pavement condition
- Residential refuse routes
- City-maintained streetlights
- Code cases in aggregated/privacy-safe form

## Project Status

This is a public GIS prototype. CRSP-ready types and privacy rules are included for future official service-request data if the City provides an API, export, or public feed.

## Development

```bash
npm install
npm run dev
npm test
npm run lint
npm run typecheck
```

Open http://localhost:3000.

## License

MIT. See [LICENSE](LICENSE).
