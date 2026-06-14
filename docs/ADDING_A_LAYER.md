# Adding a Layer

1. Add the layer declaration to `src/lib/layers/registry.ts`.
2. Include the public source URL.
3. Choose a privacy classification:
   - `exact-public-asset`
   - `generalized`
   - `aggregated`
   - `metadata-only`
4. Do not put source URLs directly inside React map components.
5. Run tests:

```bash
npm test
npm run typecheck
```

Sensitive complaint-style data must be generalized or aggregated before display.
