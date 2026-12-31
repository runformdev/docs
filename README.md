# Runform Documentation

Public documentation for **Runform** (`https://docs.runform.dev`), built with [Astro Starlight](https://starlight.astro.build/) and deployed to Cloudflare Workers Static Assets.

## Local Development

```bash
npm install
npm run dev
```

Open `http://localhost:4321` to preview locally.

## Checks & Production Build

```bash
npm run check       # Astro & TypeScript diagnostics
npm run build       # Static build + Pagefind search index into dist/
npm run lint:copy   # Scan dist/ against public copy rules
```

## Contributing Examples & Docs

See [CONTRIBUTING.md](./CONTRIBUTING.md) for guidelines on adding end-to-end examples under `src/content/docs/examples/` and keeping public docs aligned with Runform's copy standards.
