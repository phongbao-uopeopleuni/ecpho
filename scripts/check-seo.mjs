import assert from 'node:assert/strict';
import { once } from 'node:events';
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

// Independent of vercel.json, which also drives the local Express routes.
export const expectedRedirects = [
  ['/home-page', '/'],
  ['/blogs', '/blog'],
  ['/appetizers', '/menu#appetizers'],
  ['/salads', '/menu#salads'],
  ['/pho', '/menu#noodle-soups-pho'],
  ['/bun', '/menu#vermicelli-bun'],
  ['/rice-plates', '/menu#rice-plates'],
  ['/fried-rice', '/menu#fried-rice'],
  ['/drinks', '/menu#drinks'],
  ['/specials', '/menu#house-specials'],
  ['/our-gallery', '/gallery'],
  ['/contact-us', '/contact'],
  ['/call-1-252-756-7272', '/contact'],
  ['/home-page/beef-noodle-soupsph\u1edf', '/menu#noodle-soups-pho'],
  ['/home-page/salads', '/menu#salads'],
  ['/home-page/rice-plates-c\u01a1m-d\u0129a', '/menu#rice-plates'],
  ['/home-page/ec-vegetarian-options', '/menu#vegetarian'],
  ['/home-page/fried-rice-c\u01a1m-chi\u00ean', '/menu#fried-rice'],
  ['/home-page/vermicelli-noodle-b\u00fan', '/menu#vermicelli-bun'],
  ['/home-page/specials', '/menu#house-specials'],
  ['/home-page/drinks\u0111\u1ed3-u\u1ed1ng', '/menu#drinks'],
].map(([source, destination]) => ({ source: encodeURI(source), destination, statusCode: 301 }));

export async function checkSEO(outDir, { indexable, origin, dishCount }) {
  const { app } = await import(pathToFileURL(join(outDir, 'server.cjs')).href);
  const { redirects } = JSON.parse(await readFile('vercel.json', 'utf8'));
  const normalize = path => decodeURI(path).replace(/\/+$/, '').toLowerCase() || '/';
  const retiredPaths = new Set(redirects.map(rule => normalize(rule.source)));
  assert.equal(retiredPaths.size, redirects.length, 'Duplicate redirect source');
  assert.equal(redirects.length, 21, 'Expected exactly 21 redirects');
  assert.deepEqual(redirects.filter(rule => rule.destination === '/').map(rule => rule.source),
    ['/home-page'], 'Only /home-page may redirect to /');
  for (const expected of expectedRedirects) {
    assert.deepEqual(redirects.find(rule => rule.source === expected.source), expected, expected.source);
  }
  assert.ok(!retiredPaths.has('/job-opportunities'), 'No replacement for the retired jobs page');
  const ownHosts = new Set([new URL(origin).hostname, new URL(origin).hostname.replace(/^www\./, '')]);
  let phoneCount = 0;
  let internalLinkCount = 0;
  function checkLinks(html, page) {
    let pagePhones = 0;
    for (const [, href] of html.matchAll(/<a\b[^>]*?\shref="([^"]+)"/gi)) {
      const url = new URL(href, origin + page);
      if (url.protocol === 'tel:') {
        assert.equal(href, 'tel:+12527567272', `Invalid call link on ${page}`);
        pagePhones++;
      } else if (ownHosts.has(url.hostname)) {
        const path = normalize(url.pathname);
        assert.ok(!retiredPaths.has(path) && !path.endsWith('/index.html') &&
          path !== '/job-opportunities', `Stale link on ${page}: ${href}`);
        internalLinkCount++;
      }
    }
    assert.ok(pagePhones > 0, `Missing direct phone link on ${page}`);
    phoneCount += pagePhones;
  }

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
      const page = await request(path);
      assert.doesNotMatch(page.headers.get('x-robots-tag') ?? '', /noindex/i, path);
      const html = await page.text();
      checkLinks(html, path);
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
      assert.doesNotMatch(head, /noindex/i, path);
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
    for (const { source, destination } of expectedRedirects) {
      // Request each exact encoded source with and without query parameters.
      for (const query of ['', '?utm_source=test']) {
        const redirect = await request(source + query, 301);
        const target = new URL(redirect.headers.get('location'), base);
        assert.equal(target.origin, base, source);
        assert.equal(target.pathname + target.hash, destination, source);
        assert.equal(target.search, query, source);
        assert.ok(!retiredPaths.has(normalize(target.pathname)), `Redirect chain: ${source}`);
        // A manual fetch peels exactly one hop: any chain or loop fails as non-200.
        const html = await (await request(target.pathname + target.search)).text();
        if (target.hash) assert.ok(html.includes(`id="${target.hash.slice(1)}"`), destination);
      }
    }
    const missingPaths = ['/does-not-exist', '/blog/no-such-post', '/menu/nonexistent',
      '/job-opportunities', '/home-page/nonexistent'];
    for (const path of missingPaths) {
      const missing = await request(path, 404);
      assert.equal(missing.headers.get('location'), null, path);
      const html = await missing.text();
      assert.match(html, /name="robots" content="noindex/);
      checkLinks(html, path);
    }
    console.log(`PASS sitemap: ${indexable.length}/${indexable.length} HTTP 200, self-canonical, no noindex`);
    console.log(`PASS links: ${internalLinkCount} internal links, ${phoneCount} direct tel:+12527567272 links, no retired URL links`);
    console.log(`PASS redirects: ${expectedRedirects.length}/${redirects.length} HTTP 301, exact targets/anchors, query preserved, one hop`);
    console.log(`PASS HTTP 404: ${missingPaths.length}/${missingPaths.length}, no redirect, noindex; jobs page retained as 404`);
    console.log(`PASS ${base} | ${titles.size} unique pages, ${dishCount} dishes, ${assets.size} images, ${redirects.length} redirects, ${missingPaths.length} missing URLs`);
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
