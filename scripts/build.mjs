import { build as bundle } from 'esbuild';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { build } from 'vite';

const checking = process.argv.includes('--check');
const scratch = await mkdtemp(resolve('.seo-build-'));
const outDir = checking ? join(scratch, 'site') : resolve('dist');

try {
  await build({ build: { outDir } });
  const nodeOptions = { bundle: true, platform: 'node', packages: 'external' };
  await bundle({
    ...nodeOptions,
    entryPoints: ['server.ts'],
    outfile: join(outDir, 'server.cjs'),
    format: 'cjs',
    define: { 'process.env.NODE_ENV': '"production"' },
    sourcemap: true,
  });

  // Keep the renderer out of the published directory. CSS is bundled by Vite.
  const renderer = join(scratch, 'render.mjs');
  await bundle({
    ...nodeOptions,
    entryPoints: ['src/entry-server.tsx'],
    outfile: renderer,
    format: 'esm',
    loader: { '.css': 'empty' },
    define: { 'import.meta.env.BASE_URL': '"/"' },
  });
  const site = await import(pathToFileURL(renderer).href);
  const template = await readFile(join(outDir, 'index.html'), 'utf8');
  const sitemap = await readFile(join(outDir, 'sitemap.xml'), 'utf8');
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  const expected = new Set(site.indexable.map(path => site.origin + path));
  if (expected.size !== site.indexable.length || urls.length !== expected.size ||
      urls.some(url => !expected.delete(url))) {
    throw new Error('Update public/sitemap.xml to match the public routes and blog posts.');
  }

  await mkdir(join(outDir, 'blog'), { recursive: true });
  const paths = [...site.indexable, '/privacy', '/terms', '/404'];
  for (const path of paths) {
    if (!/^\/(?:blog\/)?[a-z0-9-]*$/.test(path)) throw new Error(`Invalid route: ${path}`);
    const file = path === '/' ? 'index.html' : path.slice(1) + '.html';
    await writeFile(join(outDir, file), site.render(path, template));
  }
  console.log(`Prerendered ${paths.length} pages (${urls.length} sitemap URLs).`);
  if (checking) {
    const { checkSEO } = await import('./check-seo.mjs');
    await checkSEO(outDir, site);
  }
} finally {
  await rm(scratch, { recursive: true, force: true });
}
