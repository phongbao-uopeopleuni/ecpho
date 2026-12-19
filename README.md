# EC Phở Vietnamese Noodle House

Production-ready static website for EC Phở, Greenville, NC.

## Documentation

📖 **[docs/README.md](./docs/README.md)** — chỉ mục toàn bộ tài liệu, phân loại kèm ngày tháng. Bắt đầu tra cứu từ đó.

Lối tắt hay dùng: [Changelog](./docs/CHANGELOG.md) · [Audit điều hướng](./docs/navigation-audit.md) · [Migration & URL](./docs/MIGRATION.md) · [Bảo mật](./SECURITY.md)

## Tech Stack
- React + Vite
- TypeScript
- Tailwind CSS
- React Router (client-side routing)
- React Helmet Async (SEO)
- Framer Motion (animations)

## Development

```bash
# Install dependencies
npm install

# Run dev server
npm run dev
```

## Build

```bash
# Build and check SEO in a temporary directory, preserving dist/
npm run test:seo

# Recreate dist/ for production
npm run build
```

## Deployment
Vercel runs the production build and serves the prerendered pages from `dist/`.
`vercel.json` defines clean URLs and permanent redirects. Unknown URLs use
`404.html`. Keep those rules when deploying to a different host.

When adding a blog post, update `public/sitemap.xml` alongside the post.
For other public pages, also update `src/App.tsx` and `src/entry-server.tsx`.
The build checks that the sitemap matches the public pages. Run
`npm run test:seo -- --preview` to inspect the temporary build on localhost.
Press Enter in the terminal to stop the preview and remove its files.

### Updating Information
- **Business Info**: `/src/data/business.ts` (Address, Hours, DoorDash link)
- **Menu Items**: `/src/data/menu.ts`
- **Gallery**: `/src/data/gallery.ts`
- **Blog Posts**: `/src/data/blog.ts`
- **SEO Metadata**: `/src/data/seo.ts`
- **Images**: Place in `/public/images/`

## Pre-launch Checklist
- [ ] Verify final address in `business.ts`
- [ ] Check DoorDash link
- [ ] Add real Google Maps iframe in `Contact.tsx`
- [ ] Replace Unsplash images with real food photography
- [ ] Audit SEO titles and meta descriptions
- [ ] Verify accessibility color contrast
- [ ] Check `canonicalBaseUrl` in `src/data/business.ts` and the sitemap
