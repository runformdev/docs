# Contributing to Runform Docs

Thank you for helping improve the public documentation at [docs.runform.dev](https://docs.runform.dev).

## Adding an End-to-End Example

All pages under `src/content/docs/examples/` are automatically added to the **Examples** section of the sidebar.

1. Create a new `.mdx` or `.md` file under `src/content/docs/examples/` (for example, `src/content/docs/examples/invoice-pdf-pipeline.mdx`).
2. Add frontmatter with `title`, `description`, and optional `sidebar.order`:

```yaml
---
title: Invoice HTML to PDF
description: Render an HTML invoice to PDF and upload it to BYO R2 storage.
sidebar:
  order: 2
---
```

3. Use obviously fake placeholder values in every snippet:
   - API keys: `runform_live_EXAMPLE`, `runform_agent_EXAMPLE`
   - IDs: `job_EXAMPLE`, `upl_EXAMPLE`, `conn_EXAMPLE`
   - Emails & hosts: `you@example.com`, `https://app.example.com/...`
   - IP examples: `192.0.2.0/24`
4. Always include `Idempotency-Key` on job submission examples and verify your build locally:

```bash
npm run check
npm run build
npm run lint:copy
```

## Public Copy Standards

- Describe customer-facing guarantees, limits, parameters, and pricing—not internal infrastructure mechanisms.
- Use `https://api.runform.dev` and `https://mcp.runform.dev/mcp` in examples; never include non-production hostnames or real credentials.
- In `.astro` and `.mdx` files, prefer `{/* ... */}` comments over HTML `<!-- ... -->` comments so comments are stripped from production output.
