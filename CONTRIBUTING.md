# Contributing

Thanks for helping improve Santa Cruz Civic Pulse.

## Ground Rules

- Do not add fabricated CRSP data.
- Public GIS layers must declare their source URL in the layer registry.
- Sensitive complaint-style data must be generalized or aggregated.
- Do not commit secrets, tokens, requester contact details, private notes, APNs, owner names, or staff comments.
- Keep the app runnable from a downloaded ZIP.

## Local Checks

Run these before opening a pull request:

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

## Adding Layers

Read [docs/ADDING_A_LAYER.md](docs/ADDING_A_LAYER.md). New layers should include source documentation, privacy classification, and tests if they affect normalization or aggregation.
