import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

export async function checkSEO(outDir, { indexable, origin, dishCount }) {
  const { app } = await import(pathToFileURL(join(outDir, 'server.cjs')).href);
  const { redirects } = JSON.parse(await readFile('vercel.json', 'utf8'));
  const server = app.listen(0, '127.0.0.1');
  try {
    await once(server, 'listening');
    const base = `http://127.0.0.1:${server.address().port}`;
    const request = async (path, status = 200) => {
      const response = await fetch(base + path, { redirect: 'manual' });
      assert.equal(response.status, status, path);
      return response;
    };
    for (const [source, destination] of [['/menu/', '/menu'], ['/blog.html', '/blog'], ['/index.html', '/']]) {
      const clean = await request(source, 308);
      assert.equal(clean.headers.get('location'), destination);
    }
    const titles = new Set();
    const assets = new Set();
    const scriptSizes = new Map();
    for (const path of [...indexable, '/privacy', '/terms']) {
      const html = await (await request(path)).text();
      // Inline JavaScript is blocked by CSP. Each static page must be complete.
      assert.doesNotMatch(html, /<script\b(?![^>]*\b(?:src=|type="application\/ld\+json"))[^>]*>|<!--\$[?!]-->/i, path);
      const head = html.split('</head>')[0];
      assert.match(head, /<link rel="modulepreload" crossorigin href="\/assets\/[^"]+\.js">/, path);
      assert.match(head, /<script type="module"[^>]+src="\/assets\/[^"]+\.js"/, path);
      // Count the entry and every preloaded module, including shared dependencies.
      const modules = new Set(Array.from(head.matchAll(/(?:src|href)="(\/assets\/[^"]+\.js)"/g), m => m[1]));
      let bytes = 0;
      for (const url of modules) {
        if (!scriptSizes.has(url)) {
          const response = await request(url);
          assert.match(response.headers.get('content-type'), /javascript/, url);
          scriptSizes.set(url, (await response.arrayBuffer()).byteLength);
        }
        bytes += scriptSizes.get(url);
      }
      if (path === '/' || path === '/menu') {
        console.log(`Initial JS ${path}: ${bytes} bytes`);
        assert.ok(bytes < 500_000, `${path} loads ${bytes} bytes of JavaScript`);
      }
      const title = head.match(/<title>([^<]+)<\/title>/)?.[1];
      assert.ok(title && !titles.has(title), `Missing or duplicate title at ${path}`);
      titles.add(title);
      assert.equal(html.match(/<title>/g)?.length, 1, path);
      const main = html.match(/<main[^>]*>([\s\S]+?)<\/main>/)?.[1];
      assert.ok(main, path);
      assert.doesNotMatch(main, /style="[^"]*opacity:0[;"]/, path);
      assert.equal(html.match(/<h1[ >]/g)?.length, 1, path);
      assert.equal(html.match(/rel="canonical"/g)?.length, 1, path);
      assert.ok(head.includes(`rel="canonical" href="${origin}${path}"`), path);
      assert.ok(head.includes(`property="og:url" content="${origin}${path}"`), path);
      assert.match(head, /name="description" content="[^"]+"/, path);
      assert.doesNotMatch(head, /noindex/, path);
      const schemas = [...html.matchAll(/<script type="application\/ld\+json">(.+?)<\/script>/gs)]
        .map(match => JSON.parse(match[1]));
      for (const [, asset] of html.matchAll(/(?:src="|srcSet="|, )(\/images\/[^" ]+)/g)) {
        assets.add(asset);
      }
      if (path === '/') {
        assert.match(html, /<h1[^>]*>Phở.*Greenville, NC/);
        assert.doesNotMatch(html, /Verified Review/);
        assert.equal(schemas.find(s => s['@type'] === 'Restaurant')?.servesCuisine, 'Vietnamese');
        const gallery = html.match(/<section id="signature-masterpieces"[^]*?<\/section>/)?.[0];
        assert.ok(gallery, 'Missing Signature Masterpieces');
        const posters = [...gallery.matchAll(/<img [^>]*src="\/images\/signature-masterpieces\/480\/([^"]+\.webp)"[^>]*>/g)];
        const filenames = posters.map(([, file]) => file).sort();
        assert.ok(filenames.length > 0);
        for (const width of [480, 960]) {
          const files = await readdir(join(outDir, 'images', 'signature-masterpieces', String(width)));
          assert.deepEqual(filenames, files.filter(file => file.endsWith('.webp')).sort());
          for (const [image, file] of posters) {
            assert.ok(image.includes(`/images/signature-masterpieces/${width}/${file} ${width}w`), file);
          }
        }
        console.log(`Signature Masterpieces: ${filenames.length} posters in both sizes`);
      } else if (path === '/menu') {
        const sections = schemas.find(s => s['@type'] === 'Menu').hasMenuSection;
        assert.equal(sections.flatMap(section => section.hasMenuItem).length, dishCount);
        assert.equal(html.match(/class="ec-menu-item"/g)?.length, dishCount);
        assert.equal(html.match(/class="ec-menu-price"/g)?.length, dishCount);
        assert.match(html, /Vietnamese Egg Rolls/);
        assert.doesNotMatch(html, /src="\/images\/menu\//);
      } else if (path.startsWith('/blog/')) {
        assert.equal(schemas.find(s => s['@type'] === 'BlogPosting')?.mainEntityOfPage['@id'], origin + path);
        assert.match(html, /<article[ >]/);
      }
    }
    for (const asset of assets) {
      const image = await request(asset);
      await image.body.cancel();
    }
    for (const { source, destination } of redirects) {
      const redirect = await request(source + '?utm_source=test', 301);
      const target = new URL(redirect.headers.get('location'), base);
      assert.equal(target.pathname + target.hash, destination);
      assert.equal(target.search, '?utm_source=test');
      const html = await (await request(target.pathname)).text();
      if (target.hash) assert.ok(html.includes(`id="${target.hash.slice(1)}"`), destination);
    }
    for (const path of ['/does-not-exist', '/blog/no-such-post', '/menu/nonexistent']) {
      assert.match(await (await request(path, 404)).text(), /name="robots" content="noindex/);
    }
    console.log(`PASS ${base} | ${titles.size} unique pages, ${dishCount} dishes, ${assets.size} images, ${redirects.length} redirects, 3 missing URLs`);
    if (process.argv.includes('--preview')) {
      console.log('Press Enter to close the local preview.');
      await once(process.stdin, 'data');
      process.stdin.pause();
    }
  } finally {
    server.close();
    server.closeAllConnections();
  }
}
