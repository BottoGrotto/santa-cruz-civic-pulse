# Deployment

The project is designed to run locally from a downloaded ZIP and can also be deployed as a standard Next.js app.

## Docker

```bash
docker compose up --build
```

## Node

```bash
npm install
npm run build
npm start
```

## Hosting Notes

- No secrets are required.
- Public GIS requests are made to City ArcGIS endpoints.
- Make sure deployment pages continue to state that v0.1 is public GIS only and not official CRSP data.
