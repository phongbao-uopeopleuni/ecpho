# EC Phở — Security notes

**Updated:** 2026-12-19

**Scope:** React/Vite static website deployed on Vercel

**Status:** Current architecture; dated verification is linked below.

The website presents restaurant information, a menu and food articles. Online ordering links to DoorDash. The current application does not implement customer accounts, payment processing, a database, booking/review submissions or a Gemini API integration. Earlier versions of this document described validators and services that are absent from the current source; those claims have been removed.

## Browser protections

`vercel.json` defines the deployed response headers. `public/_headers` carries the same CSP for hosts that support that file; verify the response on each host. Express does not load these policies automatically. Use the [CSP comparison and GA4 verification steps](docs/OPERATIONS.md) after changes.

- Scripts can load from this origin and Google Tag Manager. Inline script and `eval` are blocked.
- `script-src-attr 'none'` blocks inline event attributes such as `onclick`.
- `object-src 'none'`, `base-uri 'self'`, `form-action 'self'` and `frame-ancestors 'none'` constrain plugins, base URLs, form destinations and framing.
- Google Fonts, restaurant images, Google Maps frames and Google Analytics endpoints have explicit allowances. Same-origin connections support Vercel Analytics.
- Inline **styles** remain allowed for the existing animation/rendering code. This does not allow inline JavaScript.
- X-Frame-Options, nosniff, Referrer-Policy and Permissions-Policy remain configured. Vercel also supplies HSTS; inspect the live response when verifying deployment.

This is an origin allowlist CSP, not a nonce/hash-based strict CSP. It is a supplementary defense: a compromised same-origin script or hosting account can still affect the site. React text escaping does not make arbitrary HTML injection safe. Do not introduce untrusted HTML rendering, `eval`, script-bearing URLs or client-side secrets.

JSON-LD uses non-executable `application/ld+json` script elements. Verify that Restaurant, Blog and BlogPosting schemas remain present when changing the policy.

## Dependency maintenance and verification

Use the committed lockfile with `npm ci`. Review compatible security updates and run TypeScript checks, a production build, the package audit and browser checks before publishing. Test CSP using production headers: Vite development refresh code has different inline-script requirements.

The December 2026 lockfile uses Vite 6.4.6, React Router 7.18.8 and semver 6.3.2. Repeat the audit as advisories change. Development traffic and hot reloading share the same listener on 127.0.0.1. The HOST variable only applies to the production server.

Use `npm run test:seo` for a temporary production build with HTTP checks. Local `npm run build` replaces `dist/`. Stop temporary servers after testing and record changes to ignored build/cache files.

## Accounts and repository controls

Keep Dependabot alerts and security updates enabled. Require an up-to-date pull request and the GitHub Actions check `EC Pho verification` on main, including for administrators. Coordinate check name changes with branch protection settings.

The verification job uses read access for a clean install, a high-severity audit gate, TypeScript and the SEO tests. Only the deployment job on main gets Pages and OIDC write permissions. Pin each action to a full commit SHA and review the release before changing the pin.

The owner reports two-factor authentication enabled on GitHub and Vercel. This was not independently verified.

## Dated evidence

- [Baseline security review](docs/security-review-2026-10-25.md)
- [Dependency and CSP remediation](docs/security-fix-2026-10-25.md)
- [Release ledger and verification links](docs/CHANGELOG.md)
- [Documentation index](docs/README.md)
