# Code Knowledge Graph Overview

## Deliverables

- JSON graph: `docs/code-knowledge-graph/ecpho.code-knowledge-graph.json`
- Embedded data for standalone viewer: `docs/code-knowledge-graph/ecpho.code-knowledge-graph.data.js`
- Viewer: `docs/code-knowledge-graph/viewer.html`
- Regenerate command: `node scripts/generate-code-knowledge-graph.mjs`

## 1. Stack And Entry Points

- Stack: React 19, React Router 7, Vite 6, TypeScript, Tailwind CSS 4, Express 5 static/dev host.
- Entry points: `index.html`, `scripts/build.mjs`, `server.ts`, `src/entry-server.tsx`, `src/main.tsx`, `GET /` (declared in `src/App.tsx`).
- Architecture shape: static HTML prerendered by React, hydrated in the browser with lazy routes and local content modules.

## 2. Graph Schema

- Node shape: `{ id, label, type, path, parentId, language, extension, description, tags, technicalKinds, riskLevel, isEntryPoint, isSecurityRelated, isDatabaseRelated, hasManyDependencies, isOrphan, dependencyCount, dependentCount, learningNotes, suggestedTests, securityNotes, routePath?, httpMethod?, functionRole? }`
- Edge shape: `{ source, target, type, label, description, confidence }`
- Meta shape: `{ generatedAt, scannedRoot, graphVersion, totalFiles, totalFunctions, totalRoutes, highRiskNodeCount, orphanNodeCount, topFileDependencies, topNodeCalledMost, reviewAreas }`

## 3. Scan Heuristics

- Parse TS/JS/TSX/JSX with the TypeScript compiler API instead of regex for imports, definitions, call sites, JSX render edges, React Router routes, and Express routes.
- Scan HTML, CSS, and common config files (`package.json`, `vite.config.ts`, `tsconfig.json`, `vercel.json`, `_headers`, `robots.txt`, `sitemap.xml`, `.env.example`).
- Ignore build/vendor/cache directories including `dist`, `node_modules`, `.git`, and `.venv`.
- Infer `route -> handler -> helper/component/data` traces from `route_to_handler`, `calls`, `renders`, and `uses` edges.
- An orphan is a review hint. Verify dynamic imports, build inputs and public asset references before removing code.
- Risk heuristic: high for security-header config and server-authoritative nodes; medium for routes, security-related nodes, or dependency hubs; low for simple UI/style nodes.

## 4. Architecture Snapshot

- Router hub: `src/App.tsx` owns the full client route table and most URL-level behavior.
- Shared chrome: `src/layouts/BaseLayout.tsx` wraps nearly every page and renders header/footer/floating actions.
- SEO hub: `src/layouts/shared/SEOHead.tsx` plus `src/utils/schema.ts` and `src/data/business.ts` drive canonical/meta/schema output.
- Richest client logic: `src/pages/Menu.tsx` and `src/pages/BlogPostDetail.tsx` contain the most meaningful interactive or parsing behavior.
- Runtime/deploy entry: `server.ts`, `index.html`, and `vercel.json` cover local serving, the HTML template and Vercel deployment. See `scripts/build.mjs` and `src/entry-server.tsx` for prerendering.

## 5. Route Map

Express registers `[source]` for each redirect in `vercel.json`. Static files and 404 responses use middleware.

- server.ts: `GET [redirectSource(source)]` -> `GET [redirectSource(source)] handler`
- src/App.tsx: `GET *` -> `Fallback`
- src/App.tsx: `GET /` -> `Home`
- server.ts: `GET /blog` -> `GET /blog handler`
- src/App.tsx: `GET /blog` -> `Blog`
- src/App.tsx: `GET /blog/:slug` -> `BlogPostDetail`
- src/App.tsx: `GET /contact` -> `Contact`
- src/App.tsx: `GET /gallery` -> `Gallery`
- src/App.tsx: `GET /menu` -> `Menu`
- src/App.tsx: `GET /privacy` -> `Privacy`
- src/App.tsx: `GET /terms` -> `Terms`

## 6. Risk And Dead-Code Signals

- High-risk node count: 2
- Orphan node count: 0
- Top dependency hubs: `src/App.tsx` (33), `src/pages/Menu.tsx` (23), `src/components/sections/FeaturedDishes.tsx` (10), `src/pages/BlogPostDetail.tsx` (9), `server.ts` (8)
- Top called/rendered nodes: `Container` (13), `SEOHead` (8), `menu.ts` (5), `optimizedImageUrl` (5), `slugify` (5)

- High-risk nodes to read first: `public/_headers`, `vercel.json`
- No obvious orphan nodes detected.

## 7. How To Read This Project Fast

1. Start at `index.html`, `src/main.tsx`, and `src/App.tsx` to understand bootstrapping and the route table.
2. Read `src/layouts/BaseLayout.tsx` and shared layout components to learn the site-wide frame every route inherits.
3. Pick one simple route (`src/pages/Home.tsx`) and one richer route (`src/pages/Menu.tsx` or `src/pages/BlogPostDetail.tsx`) to see the normal page composition pattern.
4. Read `src/layouts/shared/SEOHead.tsx`, `src/utils/schema.ts`, and `src/data/business.ts` before touching SEO, metadata, business info, or social previews.
5. Review `server.ts`, `vercel.json`, and `public/_headers` before changing deployment, redirects, or browser security policy.

## 8. Review Areas

- Read src/main.tsx -> src/App.tsx first to trace hydration and full client route table.
- Read BaseLayout next because shared header, footer, floating actions, and route transitions are centralized there.
- Review Menu.tsx early for non-trivial client behavior: hash navigation, scrolling, and sticky categories.
- Review BlogPostDetail.tsx to understand route params, content parsing, and related-story rendering.
- Include SEOHead.tsx, utils/schema.ts, and data/business.ts in any SEO or security review because canonical/meta/schema generation converges there.
- Review server.ts with vercel.json/public/_headers for runtime entry, redirects and 404 handling, and browser security headers.
