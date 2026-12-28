import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { expectedRedirects, redirectVariants, unicodeNearMisses } from './check-seo.mjs';

const production = 'https://www.ecphonoodlehousenc.com';
const query = '?utm_source=test';

// Read actual attributes, ignoring comments, script contents and lookalikes such as data-id.
function* elements(html) {
  const markup = html.replace(/<!--[\s\S]*?-->|<(script|style|title|textarea)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, '');
  for (const [, tag, text] of markup.matchAll(/<([a-z][\w:-]*)((?:[^<>"']|"[^"]*"|'[^']*')*)>/gi)) {
    const attrs = new Map();
    for (const [, key, double, single, bare] of text.matchAll(/\s+([^\s"'<>/=]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)) {
      attrs.set(key.toLowerCase(), double ?? single ?? bare);
    }
    yield { name: tag.toLowerCase(), attrs };
  }
}

async function checkPreview(origin) {
  const secret = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
  const headers = secret ? { 'x-vercel-protection-bypass': secret } : {};
  async function get(url, status) {
    assert.ok(url.origin === origin && !url.username && !url.password, 'Refusing non-Preview request');
    const path = url.pathname + url.search;
    let response;
    try {
      response = await fetch(url, { headers, redirect: 'manual', signal: AbortSignal.timeout(15000) });
    } catch {
      throw new Error('Preview request failed or timed out for ' + path);
    }
    assert.equal(response.status, status, path + ' must return HTTP ' + status);
    return response;
  }

  assert.equal(expectedRedirects.length, 21);
  let variants = 0;
  for (const { source, destination } of expectedRedirects) {
    const paths = redirectVariants(source, false).flatMap(path => [path, path + query]);
    for (const path of paths) {
      const request = new URL(path, origin);
      const redirect = await get(request, 301);
      const location = redirect.headers.get('location');
      await redirect.body?.cancel();
      assert.ok(location, path + ' missing Location');
      const target = new URL(location, request);
      const expected = new URL(destination, origin);
      expected.search = request.search;
      assert.ok(target.href === expected.href, path + ' must redirect directly to ' + expected.href);
      const anchor = target.hash.slice(1);
      target.hash = '';
      const page = await get(target, 200);
      if (anchor) {
        const html = await page.text();
        assert.ok(Array.from(elements(html)).some(({ attrs }) => attrs.get('id') === anchor),
          destination + ' missing exact id');
      } else {
        await page.body?.cancel();
      }
      variants++;
    }
  }
  assert.equal(variants, 62, 'Expected upper, lower and mixed hex with and without query');
  console.log('PASS 21 redirects, 62 cases, exact 301 Location, query before fragment, one hop to 200');

  const missingPaths = ['/job-opportunities', '/home-page/nonexistent', ...unicodeNearMisses];
  for (const path of missingPaths) {
    const missing = await get(new URL(path, origin), 404);
    assert.ok(!missing.headers.has('location'), path + ' must not redirect');
    await missing.body?.cancel();
  }
  console.log(`PASS ${missingPaths.length} missing paths return 404 without Location`);

  const xml = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
  const urls = Array.from(xml.matchAll(/<loc>\s*([^<]+?)\s*<\/loc>/g), match => match[1]);
  assert.equal(urls.length, 25, 'Expected 25 sitemap URLs');
  assert.equal(new Set(urls).size, 25, 'Duplicate sitemap URLs');
  for (const canonical of urls) {
    const url = new URL(canonical);
    assert.equal(production + url.pathname, canonical, 'Unexpected sitemap URL');
    const response = await get(new URL(url.pathname, origin), 200);
    const links = Array.from(elements(await response.text()))
      .filter(({ name, attrs }) => name === 'link' && attrs.get('rel')?.toLowerCase().split(/\s+/).includes('canonical'));
    assert.ok(links.length === 1 && links[0].attrs.get('href') === canonical,
      url.pathname + ' must have exactly one canonical pointing to ' + canonical);
  }
  console.log('PASS 25 sitemap URLs return 200 with one matching production canonical each');
}

const args = process.argv.slice(2);
if (!args.length) {
  console.log('PENDING Vercel Preview (HTTP only, no browser results, no requests sent)');
} else {
  assert.ok(args.length === 1 && /^https:\/\/(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+vercel\.app\/?$/i.test(args[0]),
    'Provide only an authorized https://<deployment>.vercel.app Preview origin');
  console.log('HTTP only, no browser results. Skipping noindex because Vercel sets X-Robots-Tag: noindex on Preview.');
  await checkPreview(new URL(args[0]).origin);
}
