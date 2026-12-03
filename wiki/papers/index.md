# Papers

| Paper | Description |
|---|---|
| [Proposal](./proposal) | NOVA: Non-connected Object Vision and Actuation for Proactive Smart Homes, as built for December 4, 2026: motivation, requirements, development environment, specifications, architecture and implementation, use cases, installation guide and discussion (IEEE format, 21 pages), with the presentation slides. This is the reference document for the whole wiki |

## Add a paper

1. Put the PDF at the repo root (above `wiki/`) and add it to `wiki/scripts/copy-docs.mjs`, which copies it to `public/papers/<name>.pdf` at build time.
2. Create `papers/<name>.md` with the viewer:

   ```md
   <PdfViewer src="/papers/<name>.pdf" title="Paper title" />
   ```

3. Add a row above and a sidebar item in `.vitepress/config.mts`.
