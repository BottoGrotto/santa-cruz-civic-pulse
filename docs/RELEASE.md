# Release

## v0.1.0 - Public GIS Prototype

Release checklist:

- `npm test`
- `npm run lint`
- `npm run typecheck`
- `npm run build`
- Verify local launch scripts.
- Confirm README and app UI say public GIS only.
- Confirm no CRSP data is faked or bundled.
- Confirm repository URL points to `bottogrotto/santa-cruz-civic-pulse`.

## GitHub Release

Tag the first public release:

```bash
git tag v0.1.0
git push origin main --tags
```

The release package workflow creates a ZIP artifact.
