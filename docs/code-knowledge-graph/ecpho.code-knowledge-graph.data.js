window.__GRAPH_DATA__ = {
  "nodes": [
    {
      "parentId": null,
      "description": "Configuration or deployment file .env.example.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "config:.env.example",
      "label": ".env.example",
      "type": "config",
      "path": ".env.example",
      "language": "text",
      "extension": ".example"
    },
    {
      "parentId": null,
      "description": "HTML shell or template index.html.",
      "tags": [
        "spa-shell"
      ],
      "technicalKinds": [
        "html-shell"
      ],
      "riskLevel": "low",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 0,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "template:index.html",
      "label": "index.html",
      "type": "template",
      "path": "index.html",
      "language": "html",
      "extension": ".html"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file metadata.json.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:metadata.json",
      "label": "metadata.json",
      "type": "config",
      "path": "metadata.json",
      "language": "json",
      "extension": ".json"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file package.json.",
      "tags": [
        "scripts"
      ],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "config:package.json",
      "label": "package.json",
      "type": "config",
      "path": "package.json",
      "language": "json",
      "extension": ".json"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file public/_headers.",
      "tags": [
        "security-headers"
      ],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "high",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [
        "Read this early during security review to check browser-facing headers for the target host."
      ],
      "suggestedTests": [
        "Verify CSP, frame, and referrer headers are present in deployed responses.",
        "Add regression coverage before changing this node."
      ],
      "securityNotes": [
        "Changes here can silently relax CSP or clickjacking protections.",
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "config:public/_headers",
      "label": "_headers",
      "type": "config",
      "path": "public/_headers",
      "language": "text",
      "extension": ""
    },
    {
      "parentId": null,
      "description": "Source file public/analytics.js.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:public/analytics.js",
      "label": "analytics.js",
      "type": "file",
      "path": "public/analytics.js",
      "language": "javascript",
      "extension": ".js"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file public/robots.txt.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:public/robots.txt",
      "label": "robots.txt",
      "type": "config",
      "path": "public/robots.txt",
      "language": "text",
      "extension": ".txt"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file public/sitemap.xml.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:public/sitemap.xml",
      "label": "sitemap.xml",
      "type": "config",
      "path": "public/sitemap.xml",
      "language": "xml",
      "extension": ".xml"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file run.cmd.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:run.cmd",
      "label": "run.cmd",
      "type": "config",
      "path": "run.cmd",
      "language": "batch",
      "extension": ".cmd"
    },
    {
      "parentId": null,
      "description": "Source file scripts/build.mjs.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "low",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 1,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:scripts/build.mjs",
      "label": "build.mjs",
      "type": "file",
      "path": "scripts/build.mjs",
      "language": "javascript",
      "extension": ".mjs"
    },
    {
      "parentId": null,
      "description": "Source file scripts/check-seo-preview.mjs.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:scripts/check-seo-preview.mjs",
      "label": "check-seo-preview.mjs",
      "type": "file",
      "path": "scripts/check-seo-preview.mjs",
      "language": "javascript",
      "extension": ".mjs"
    },
    {
      "parentId": null,
      "description": "Source file scripts/check-seo.mjs.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 6,
      "dependentCount": 3,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "file:scripts/check-seo.mjs",
      "label": "check-seo.mjs",
      "type": "file",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs"
    },
    {
      "parentId": null,
      "description": "Express runtime entry for local dev and production static serving.",
      "tags": [],
      "technicalKinds": [
        "server"
      ],
      "riskLevel": "medium",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 8,
      "dependentCount": 1,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow.",
        "This is the runtime bridge between Vite dev middleware and production static serving.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "file:server.ts",
      "label": "server.ts",
      "type": "file",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Source file src/App.tsx.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 33,
      "dependentCount": 3,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "file:src/App.tsx",
      "label": "App.tsx",
      "type": "file",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Component module src/components/ScrollToTop.tsx.",
      "tags": [],
      "technicalKinds": [
        "component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/ScrollToTop.tsx",
      "label": "ScrollToTop.tsx",
      "type": "file",
      "path": "src/components/ScrollToTop.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Homepage or section component module src/components/sections/FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "section"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 10,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/sections/FeaturedDishes.tsx",
      "label": "FeaturedDishes.tsx",
      "type": "file",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Homepage or section component module src/components/sections/Hero.tsx.",
      "tags": [],
      "technicalKinds": [
        "section"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/sections/Hero.tsx",
      "label": "Hero.tsx",
      "type": "file",
      "path": "src/components/sections/Hero.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Reusable UI component module src/components/ui/Button.tsx.",
      "tags": [],
      "technicalKinds": [
        "ui"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 6,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/ui/Button.tsx",
      "label": "Button.tsx",
      "type": "file",
      "path": "src/components/ui/Button.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Reusable UI component module src/components/ui/Card.tsx.",
      "tags": [],
      "technicalKinds": [
        "ui"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/ui/Card.tsx",
      "label": "Card.tsx",
      "type": "file",
      "path": "src/components/ui/Card.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Reusable UI component module src/components/ui/Container.tsx.",
      "tags": [],
      "technicalKinds": [
        "ui"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 12,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/components/ui/Container.tsx",
      "label": "Container.tsx",
      "type": "file",
      "path": "src/components/ui/Container.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/blog.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 6,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/blog.ts",
      "label": "blog.ts",
      "type": "file",
      "path": "src/data/blog.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/business.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 35,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/business.ts",
      "label": "business.ts",
      "type": "file",
      "path": "src/data/business.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/dishStories.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/dishStories.ts",
      "label": "dishStories.ts",
      "type": "file",
      "path": "src/data/dishStories.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/gallery.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/gallery.ts",
      "label": "gallery.ts",
      "type": "file",
      "path": "src/data/gallery.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/menu.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 9,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/menu.ts",
      "label": "menu.ts",
      "type": "file",
      "path": "src/data/menu.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Static data module src/data/seo.ts.",
      "tags": [],
      "technicalKinds": [
        "data"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/data/seo.ts",
      "label": "seo.ts",
      "type": "file",
      "path": "src/data/seo.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Source file src/entry-server.tsx.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "medium",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 6,
      "dependentCount": 0,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/entry-server.tsx",
      "label": "entry-server.tsx",
      "type": "file",
      "path": "src/entry-server.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Style sheet src/index.css.",
      "tags": [],
      "technicalKinds": [
        "styles"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "style:src/index.css",
      "label": "index.css",
      "type": "style",
      "path": "src/index.css",
      "language": "css",
      "extension": ".css"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/BaseLayout.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/layouts/BaseLayout.tsx",
      "label": "BaseLayout.tsx",
      "type": "file",
      "path": "src/layouts/BaseLayout.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Style sheet src/layouts/shared/AnnouncementBar.css.",
      "tags": [],
      "technicalKinds": [
        "styles"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "style:src/layouts/shared/AnnouncementBar.css",
      "label": "AnnouncementBar.css",
      "type": "style",
      "path": "src/layouts/shared/AnnouncementBar.css",
      "language": "css",
      "extension": ".css"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/shared/AnnouncementBar.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/layouts/shared/AnnouncementBar.tsx",
      "label": "AnnouncementBar.tsx",
      "type": "file",
      "path": "src/layouts/shared/AnnouncementBar.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/shared/FloatingActions.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/layouts/shared/FloatingActions.tsx",
      "label": "FloatingActions.tsx",
      "type": "file",
      "path": "src/layouts/shared/FloatingActions.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/shared/Footer.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/layouts/shared/Footer.tsx",
      "label": "Footer.tsx",
      "type": "file",
      "path": "src/layouts/shared/Footer.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/shared/Header.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 7,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/layouts/shared/Header.tsx",
      "label": "Header.tsx",
      "type": "file",
      "path": "src/layouts/shared/Header.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Layout module src/layouts/shared/SEOHead.tsx.",
      "tags": [],
      "technicalKinds": [
        "layout"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 8,
      "learningNotes": [
        "This is the SEO hub. Canonical URL and schema issues usually funnel through here.",
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [
        "Assert canonical tags, Open Graph tags, and JSON-LD payloads for key routes."
      ],
      "securityNotes": [
        "Review injected schema payloads and ensure only trusted structured data reaches Helmet.",
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "file:src/layouts/shared/SEOHead.tsx",
      "label": "SEOHead.tsx",
      "type": "file",
      "path": "src/layouts/shared/SEOHead.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Source file src/main.tsx.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "low",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 1,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/main.tsx",
      "label": "main.tsx",
      "type": "file",
      "path": "src/main.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Blog.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 7,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Blog.tsx",
      "label": "Blog.tsx",
      "type": "file",
      "path": "src/pages/Blog.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/BlogPostDetail.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 9,
      "dependentCount": 1,
      "learningNotes": [
        "This route shows route-param handling and content parsing in one place.",
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [
        "Verify missing slugs render the noindex 404 page and content blocks render expected quote/list/heading variants."
      ],
      "securityNotes": [],
      "id": "file:src/pages/BlogPostDetail.tsx",
      "label": "BlogPostDetail.tsx",
      "type": "file",
      "path": "src/pages/BlogPostDetail.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Contact.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 5,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Contact.tsx",
      "label": "Contact.tsx",
      "type": "file",
      "path": "src/pages/Contact.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Gallery.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 6,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Gallery.tsx",
      "label": "Gallery.tsx",
      "type": "file",
      "path": "src/pages/Gallery.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Home.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 8,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Home.tsx",
      "label": "Home.tsx",
      "type": "file",
      "path": "src/pages/Home.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Style sheet src/pages/Menu.css.",
      "tags": [],
      "technicalKinds": [
        "styles"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "style:src/pages/Menu.css",
      "label": "Menu.css",
      "type": "style",
      "path": "src/pages/Menu.css",
      "language": "css",
      "extension": ".css"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 23,
      "dependentCount": 1,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "file:src/pages/Menu.tsx",
      "label": "Menu.tsx",
      "type": "file",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Privacy.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Privacy.tsx",
      "label": "Privacy.tsx",
      "type": "file",
      "path": "src/pages/Privacy.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Page module src/pages/Terms.tsx.",
      "tags": [],
      "technicalKinds": [
        "page"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/pages/Terms.tsx",
      "label": "Terms.tsx",
      "type": "file",
      "path": "src/pages/Terms.tsx",
      "language": "typescript",
      "extension": ".tsx"
    },
    {
      "parentId": null,
      "description": "Utility module src/utils/assets.ts.",
      "tags": [],
      "technicalKinds": [
        "utility"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 5,
      "dependentCount": 7,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/utils/assets.ts",
      "label": "assets.ts",
      "type": "file",
      "path": "src/utils/assets.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Utility module src/utils/format.ts.",
      "tags": [],
      "technicalKinds": [
        "utility"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 7,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/utils/format.ts",
      "label": "format.ts",
      "type": "file",
      "path": "src/utils/format.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Utility module src/utils/menuSchema.ts.",
      "tags": [],
      "technicalKinds": [
        "utility"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/utils/menuSchema.ts",
      "label": "menuSchema.ts",
      "type": "file",
      "path": "src/utils/menuSchema.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Utility module src/utils/redirectSource.ts.",
      "tags": [],
      "technicalKinds": [
        "utility"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/utils/redirectSource.ts",
      "label": "redirectSource.ts",
      "type": "file",
      "path": "src/utils/redirectSource.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Utility module src/utils/schema.ts.",
      "tags": [],
      "technicalKinds": [
        "utility"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 5,
      "dependentCount": 2,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/utils/schema.ts",
      "label": "schema.ts",
      "type": "file",
      "path": "src/utils/schema.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Source file src/vite-env.d.ts.",
      "tags": [],
      "technicalKinds": [
        "source"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "file:src/vite-env.d.ts",
      "label": "vite-env.d.ts",
      "type": "file",
      "path": "src/vite-env.d.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file tsconfig.json.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:tsconfig.json",
      "label": "tsconfig.json",
      "type": "config",
      "path": "tsconfig.json",
      "language": "json",
      "extension": ".json"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file vercel.json.",
      "tags": [
        "security-headers"
      ],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "high",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [
        "Read this early during security review to check browser-facing headers for the target host."
      ],
      "suggestedTests": [
        "Verify CSP, frame, and referrer headers are present in deployed responses.",
        "Add regression coverage before changing this node."
      ],
      "securityNotes": [
        "Changes here can silently relax CSP or clickjacking protections.",
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "config:vercel.json",
      "label": "vercel.json",
      "type": "config",
      "path": "vercel.json",
      "language": "json",
      "extension": ".json"
    },
    {
      "parentId": null,
      "description": "Configuration or deployment file vite.config.ts.",
      "tags": [],
      "technicalKinds": [
        "configuration"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 0,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "config:vite.config.ts",
      "label": "vite.config.ts",
      "type": "config",
      "path": "vite.config.ts",
      "language": "typescript",
      "extension": ".ts"
    },
    {
      "parentId": "file:scripts/build.mjs",
      "description": "pagePreloads is a local function in build.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/build.mjs#pagePreloads",
      "label": "pagePreloads",
      "type": "function",
      "path": "scripts/build.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "rendering"
    },
    {
      "parentId": "function:scripts/build.mjs#pagePreloads",
      "description": "visit is a local function in build.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/build.mjs#visit",
      "label": "visit",
      "type": "function",
      "path": "scripts/build.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "helper"
    },
    {
      "parentId": "file:scripts/check-seo-preview.mjs",
      "description": "elements is a local function in check-seo-preview.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo-preview.mjs#elements",
      "label": "elements",
      "type": "function",
      "path": "scripts/check-seo-preview.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "helper"
    },
    {
      "parentId": "file:scripts/check-seo-preview.mjs",
      "description": "checkPreview is a local function in check-seo-preview.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo-preview.mjs#checkPreview",
      "label": "checkPreview",
      "type": "function",
      "path": "scripts/check-seo-preview.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "rendering"
    },
    {
      "parentId": "function:scripts/check-seo-preview.mjs#checkPreview",
      "description": "get is a local function in check-seo-preview.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo-preview.mjs#get",
      "label": "get",
      "type": "function",
      "path": "scripts/check-seo-preview.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "db"
    },
    {
      "parentId": "file:scripts/check-seo.mjs",
      "description": "redirectVariants is a local function in check-seo.mjs.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo.mjs#redirectVariants",
      "label": "redirectVariants",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "helper"
    },
    {
      "parentId": "file:scripts/check-seo.mjs",
      "description": "expectedRuleSource is a local function in check-seo.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo.mjs#expectedRuleSource",
      "label": "expectedRuleSource",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:scripts/check-seo.mjs",
      "description": "checkSEO is a local function in check-seo.mjs.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 5,
      "dependentCount": 1,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "function:scripts/check-seo.mjs#checkSEO",
      "label": "checkSEO",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "validation"
    },
    {
      "parentId": "function:scripts/check-seo.mjs#checkSEO",
      "description": "normalize is a function assigned in check-seo.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo.mjs#normalize",
      "label": "normalize",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "helper"
    },
    {
      "parentId": "function:scripts/check-seo.mjs#checkSEO",
      "description": "checkLinks is a local function in check-seo.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo.mjs#checkLinks",
      "label": "checkLinks",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "rendering"
    },
    {
      "parentId": "function:scripts/check-seo.mjs#checkSEO",
      "description": "request is a function assigned in check-seo.mjs.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:scripts/check-seo.mjs#request",
      "label": "request",
      "type": "function",
      "path": "scripts/check-seo.mjs",
      "language": "javascript",
      "extension": ".mjs",
      "functionRole": "db"
    },
    {
      "parentId": "file:server.ts",
      "description": "Server route GET [redirectSource(source)] declared in server.ts.",
      "tags": [],
      "technicalKinds": [
        "server-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler.",
        "This is the runtime bridge between Vite dev middleware and production static serving."
      ],
      "suggestedTests": [
        "Verify GET [redirectSource(source)] reaches the expected handler.",
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "api_route:server.ts#GET:[redirectSource(source)]",
      "label": "GET [redirectSource(source)]",
      "type": "api_route",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts",
      "routePath": "[redirectSource(source)]",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:server.ts",
      "description": "Inline handler for route GET [redirectSource(source)].",
      "tags": [
        "inline-handler"
      ],
      "technicalKinds": [
        "route-handler"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This is the runtime bridge between Vite dev middleware and production static serving.",
        "This handler sits directly behind a route, so route regressions will surface here first."
      ],
      "suggestedTests": [
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "function:server.ts#GET:[redirectSource(source)]:handler",
      "label": "GET [redirectSource(source)] handler",
      "type": "function",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:server.ts",
      "description": "startServer is a local function in server.ts.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 1,
      "learningNotes": [
        "This is the runtime bridge between Vite dev middleware and production static serving."
      ],
      "suggestedTests": [
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "function:server.ts#startServer",
      "label": "startServer",
      "type": "function",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:server.ts",
      "description": "Server route GET /blog declared in server.ts.",
      "tags": [],
      "technicalKinds": [
        "server-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler.",
        "This is the runtime bridge between Vite dev middleware and production static serving."
      ],
      "suggestedTests": [
        "Verify GET /blog reaches the expected handler.",
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "api_route:server.ts#GET:/blog",
      "label": "GET /blog",
      "type": "api_route",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts",
      "routePath": "/blog",
      "httpMethod": "GET"
    },
    {
      "parentId": "function:server.ts#startServer",
      "description": "Inline handler for route GET /blog.",
      "tags": [
        "inline-handler"
      ],
      "technicalKinds": [
        "route-handler"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This is the runtime bridge between Vite dev middleware and production static serving.",
        "This handler sits directly behind a route, so route regressions will surface here first."
      ],
      "suggestedTests": [
        "Smoke test dev middleware mode and production clean URLs, redirects and 404.html."
      ],
      "securityNotes": [
        "Wildcard static serving is simple, but production headers rely on deployment config rather than Express middleware."
      ],
      "id": "function:server.ts#GET:/blog:handler",
      "label": "GET /blog handler",
      "type": "function",
      "path": "server.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Fallback component renders part of the UI.",
      "tags": [],
      "technicalKinds": [
        "local",
        "component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 2,
      "learningNotes": [
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/App.tsx#Fallback",
      "label": "Fallback",
      "type": "component",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "NotFound component renders part of the UI.",
      "tags": [],
      "technicalKinds": [
        "local",
        "component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/App.tsx#NotFound",
      "label": "NotFound",
      "type": "component",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route / declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": true,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Start here to understand runtime bootstrapping and request flow.",
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET / reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/",
      "label": "GET /",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /menu declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /menu reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/menu",
      "label": "GET /menu",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/menu",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /gallery declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /gallery reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/gallery",
      "label": "GET /gallery",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/gallery",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /blog declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /blog reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/blog",
      "label": "GET /blog",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/blog",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /blog/:slug declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /blog/:slug reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/blog/:slug",
      "label": "GET /blog/:slug",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/blog/:slug",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /contact declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /contact reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/contact",
      "label": "GET /contact",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/contact",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /privacy declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /privacy reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/privacy",
      "label": "GET /privacy",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/privacy",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route /terms declared in App.tsx.",
      "tags": [],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET /terms reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:/terms",
      "label": "GET /terms",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "/terms",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "Client route * declared in App.tsx.",
      "tags": [
        "not-found"
      ],
      "technicalKinds": [
        "client-route"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "Use this route as an anchor for tracing URL to component handler."
      ],
      "suggestedTests": [
        "Verify GET * reaches the expected handler."
      ],
      "securityNotes": [],
      "id": "api_route:src/App.tsx#GET:*",
      "label": "GET *",
      "type": "api_route",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "routePath": "*",
      "httpMethod": "GET"
    },
    {
      "parentId": "file:src/App.tsx",
      "description": "App component renders part of the UI.",
      "tags": [],
      "technicalKinds": [
        "local",
        "component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/App.tsx#App",
      "label": "App",
      "type": "component",
      "path": "src/App.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/components/ScrollToTop.tsx",
      "description": "ScrollToTop is a function assigned in ScrollToTop.tsx.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/ScrollToTop.tsx#ScrollToTop",
      "label": "ScrollToTop",
      "type": "function",
      "path": "src/components/ScrollToTop.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/components/sections/FeaturedDishes.tsx",
      "description": "signatureImage is a function assigned in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#signatureImage",
      "label": "signatureImage",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/components/sections/FeaturedDishes.tsx",
      "description": "moveGallery is a local function in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#moveGallery",
      "label": "moveGallery",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/components/sections/FeaturedDishes.tsx",
      "description": "dragGallery is a local function in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "label": "dragGallery",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "description": "move is a function assigned in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#move",
      "label": "move",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "description": "end is a function assigned in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#end",
      "label": "end",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/components/sections/FeaturedDishes.tsx",
      "description": "FeaturedDishes component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "section-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 2,
      "learningNotes": [
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "label": "FeaturedDishes",
      "type": "component",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "description": "schedule is a function assigned in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#schedule",
      "label": "schedule",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "description": "scrollGallery is a function assigned in FeaturedDishes.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/components/sections/FeaturedDishes.tsx#scrollGallery",
      "label": "scrollGallery",
      "type": "function",
      "path": "src/components/sections/FeaturedDishes.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/components/sections/Hero.tsx",
      "description": "Hero component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "section-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/components/sections/Hero.tsx#Hero",
      "label": "Hero",
      "type": "component",
      "path": "src/components/sections/Hero.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/components/ui/Card.tsx",
      "description": "Card component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "ui-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/components/ui/Card.tsx#Card",
      "label": "Card",
      "type": "component",
      "path": "src/components/ui/Card.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/components/ui/Container.tsx",
      "description": "Container component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "ui-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 14,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/components/ui/Container.tsx#Container",
      "label": "Container",
      "type": "component",
      "path": "src/components/ui/Container.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/entry-server.tsx",
      "description": "pageModule is a local function in entry-server.tsx.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/entry-server.tsx#pageModule",
      "label": "pageModule",
      "type": "function",
      "path": "src/entry-server.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/entry-server.tsx",
      "description": "render is a local function in entry-server.tsx.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/entry-server.tsx#render",
      "label": "render",
      "type": "function",
      "path": "src/entry-server.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/layouts/BaseLayout.tsx",
      "description": "BaseLayout component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 2,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "label": "BaseLayout",
      "type": "component",
      "path": "src/layouts/BaseLayout.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/layouts/shared/AnnouncementBar.tsx",
      "description": "AnnouncementBar component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 2,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "label": "AnnouncementBar",
      "type": "component",
      "path": "src/layouts/shared/AnnouncementBar.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "description": "measure is a function assigned in AnnouncementBar.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/layouts/shared/AnnouncementBar.tsx#measure",
      "label": "measure",
      "type": "function",
      "path": "src/layouts/shared/AnnouncementBar.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/layouts/shared/FloatingActions.tsx",
      "description": "FloatingActions component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/layouts/shared/FloatingActions.tsx#FloatingActions",
      "label": "FloatingActions",
      "type": "component",
      "path": "src/layouts/shared/FloatingActions.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/layouts/shared/Footer.tsx",
      "description": "Footer component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 2,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/layouts/shared/Footer.tsx#Footer",
      "label": "Footer",
      "type": "component",
      "path": "src/layouts/shared/Footer.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/layouts/shared/Header.tsx",
      "description": "Header component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 6,
      "dependentCount": 2,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "component:src/layouts/shared/Header.tsx#Header",
      "label": "Header",
      "type": "component",
      "path": "src/layouts/shared/Header.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "component:src/layouts/shared/Header.tsx#Header",
      "description": "handleScroll is a function assigned in Header.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/layouts/shared/Header.tsx#handleScroll",
      "label": "handleScroll",
      "type": "function",
      "path": "src/layouts/shared/Header.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/layouts/shared/SEOHead.tsx",
      "description": "SEOHead component renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "layout-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": true,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 9,
      "learningNotes": [
        "This layout is cross-cutting and affects most routes through shared chrome or transitions.",
        "This is the SEO hub. Canonical URL and schema issues usually funnel through here.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Assert canonical tags, Open Graph tags, and JSON-LD payloads for key routes."
      ],
      "securityNotes": [
        "Review injected schema payloads and ensure only trusted structured data reaches Helmet.",
        "Review trust boundaries, external URLs, and header/canonical behavior before modifying this node."
      ],
      "id": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "label": "SEOHead",
      "type": "component",
      "path": "src/layouts/shared/SEOHead.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Blog.tsx",
      "description": "Blog page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 7,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Blog.tsx#Blog",
      "label": "Blog",
      "type": "component",
      "path": "src/pages/Blog.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/BlogPostDetail.tsx",
      "description": "parseContent is a function assigned in BlogPostDetail.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This route shows route-param handling and content parsing in one place."
      ],
      "suggestedTests": [
        "Verify missing slugs render the noindex 404 page and content blocks render expected quote/list/heading variants."
      ],
      "securityNotes": [],
      "id": "function:src/pages/BlogPostDetail.tsx#parseContent",
      "label": "parseContent",
      "type": "function",
      "path": "src/pages/BlogPostDetail.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/pages/BlogPostDetail.tsx",
      "description": "BlogPostDetail page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 9,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This route shows route-param handling and content parsing in one place.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets.",
        "Verify missing slugs render the noindex 404 page and content blocks render expected quote/list/heading variants."
      ],
      "securityNotes": [],
      "id": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "label": "BlogPostDetail",
      "type": "component",
      "path": "src/pages/BlogPostDetail.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Contact.tsx",
      "description": "Contact page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 4,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Contact.tsx#Contact",
      "label": "Contact",
      "type": "component",
      "path": "src/pages/Contact.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Gallery.tsx",
      "description": "Gallery page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 6,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Gallery.tsx#Gallery",
      "label": "Gallery",
      "type": "component",
      "path": "src/pages/Gallery.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "component:src/pages/Gallery.tsx#Gallery",
      "description": "handleTabClick is a function assigned in Gallery.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/pages/Gallery.tsx#handleTabClick",
      "label": "handleTabClick",
      "type": "function",
      "path": "src/pages/Gallery.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Home.tsx",
      "description": "ValuePropositions page renders part of the UI.",
      "tags": [],
      "technicalKinds": [
        "local",
        "page-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Home.tsx#ValuePropositions",
      "label": "ValuePropositions",
      "type": "component",
      "path": "src/pages/Home.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Home.tsx",
      "description": "Home page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 8,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Home.tsx#Home",
      "label": "Home",
      "type": "component",
      "path": "src/pages/Home.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Menu.tsx",
      "description": "prefersReducedMotion is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#prefersReducedMotion",
      "label": "prefersReducedMotion",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/pages/Menu.tsx",
      "description": "Menu page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "medium",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": true,
      "isOrphan": false,
      "dependencyCount": 18,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "This node is a hub. Small changes here likely have wide UI or routing impact.",
        "This handler sits directly behind a route, so route regressions will surface here first.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets.",
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Menu.tsx#Menu",
      "label": "Menu",
      "type": "component",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "destination is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#destination",
      "label": "destination",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "animateScroll is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 1,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#animateScroll",
      "label": "animateScroll",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "measure is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#measure",
      "label": "measure",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "onScroll is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#onScroll",
      "label": "onScroll",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "interruptScroll is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 3,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#interruptScroll",
      "label": "interruptScroll",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "onKeyDown is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#onKeyDown",
      "label": "onKeyDown",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "followHash is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#followHash",
      "label": "followHash",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "revealActiveCategory is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#revealActiveCategory",
      "label": "revealActiveCategory",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "component:src/pages/Menu.tsx#Menu",
      "description": "categoryLinks is a function assigned in Menu.tsx.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 2,
      "learningNotes": [
        "This page contains the richest client-side behavior: hash sync, scrolling, and category state.",
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [
        "Verify category navigation syncs scroll position and URL hash on mobile and desktop."
      ],
      "securityNotes": [],
      "id": "function:src/pages/Menu.tsx#categoryLinks",
      "label": "categoryLinks",
      "type": "function",
      "path": "src/pages/Menu.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/pages/Privacy.tsx",
      "description": "Privacy page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This handler sits directly behind a route, so route regressions will surface here first."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Privacy.tsx#Privacy",
      "label": "Privacy",
      "type": "component",
      "path": "src/pages/Privacy.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/pages/Terms.tsx",
      "description": "Terms page renders part of the UI.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported",
        "page-component"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 3,
      "learningNotes": [
        "Read this page after App.tsx to understand a full user-facing route.",
        "This handler sits directly behind a route, so route regressions will surface here first."
      ],
      "suggestedTests": [
        "Render the page and verify SEO tags, content sections, and link targets."
      ],
      "securityNotes": [],
      "id": "component:src/pages/Terms.tsx#Terms",
      "label": "Terms",
      "type": "component",
      "path": "src/pages/Terms.tsx",
      "language": "typescript",
      "extension": ".tsx",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/assets.ts",
      "description": "assetUrl is a local function in assets.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 5,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/assets.ts#assetUrl",
      "label": "assetUrl",
      "type": "function",
      "path": "src/utils/assets.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/assets.ts",
      "description": "optimizedImageUrl is a local function in assets.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 6,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/assets.ts#optimizedImageUrl",
      "label": "optimizedImageUrl",
      "type": "function",
      "path": "src/utils/assets.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/assets.ts",
      "description": "optimizedImageSrcSet is a local function in assets.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 5,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "label": "optimizedImageSrcSet",
      "type": "function",
      "path": "src/utils/assets.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/assets.ts",
      "description": "absoluteAssetUrl is a local function in assets.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/assets.ts#absoluteAssetUrl",
      "label": "absoluteAssetUrl",
      "type": "function",
      "path": "src/utils/assets.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/format.ts",
      "description": "cn is a local function in format.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 5,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/format.ts#cn",
      "label": "cn",
      "type": "function",
      "path": "src/utils/format.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/format.ts",
      "description": "formatPrice is a local function in format.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/format.ts#formatPrice",
      "label": "formatPrice",
      "type": "function",
      "path": "src/utils/format.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/format.ts",
      "description": "slugify is a local function in format.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 6,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/format.ts#slugify",
      "label": "slugify",
      "type": "function",
      "path": "src/utils/format.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/format.ts",
      "description": "legacySlugify is a local function in format.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/format.ts#legacySlugify",
      "label": "legacySlugify",
      "type": "function",
      "path": "src/utils/format.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "helper"
    },
    {
      "parentId": "file:src/utils/menuSchema.ts",
      "description": "generateMenuSchema is a local function in menuSchema.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 3,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "label": "generateMenuSchema",
      "type": "function",
      "path": "src/utils/menuSchema.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/redirectSource.ts",
      "description": "redirectSource is a local function in redirectSource.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 3,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/redirectSource.ts#redirectSource",
      "label": "redirectSource",
      "type": "function",
      "path": "src/utils/redirectSource.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/schema.ts",
      "description": "to24h is a local function in schema.ts.",
      "tags": [],
      "technicalKinds": [
        "local"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 0,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/schema.ts#to24h",
      "label": "to24h",
      "type": "function",
      "path": "src/utils/schema.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/schema.ts",
      "description": "generateRestaurantSchema is a function assigned in schema.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 2,
      "dependentCount": 2,
      "learningNotes": [
        "Trace outgoing helper calls here to understand downstream behavior quickly."
      ],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/schema.ts#generateRestaurantSchema",
      "label": "generateRestaurantSchema",
      "type": "function",
      "path": "src/utils/schema.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/schema.ts",
      "description": "generateFAQSchema is a function assigned in schema.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/schema.ts#generateFAQSchema",
      "label": "generateFAQSchema",
      "type": "function",
      "path": "src/utils/schema.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    },
    {
      "parentId": "file:src/utils/schema.ts",
      "description": "generateBreadcrumbSchema is a function assigned in schema.ts.",
      "tags": [
        "exported"
      ],
      "technicalKinds": [
        "exported"
      ],
      "riskLevel": "low",
      "isEntryPoint": false,
      "isSecurityRelated": false,
      "isDatabaseRelated": false,
      "hasManyDependencies": false,
      "isOrphan": false,
      "dependencyCount": 1,
      "dependentCount": 2,
      "learningNotes": [],
      "suggestedTests": [],
      "securityNotes": [],
      "id": "function:src/utils/schema.ts#generateBreadcrumbSchema",
      "label": "generateBreadcrumbSchema",
      "type": "function",
      "path": "src/utils/schema.ts",
      "language": "typescript",
      "extension": ".ts",
      "functionRole": "rendering"
    }
  ],
  "edges": [
    {
      "confidence": "high",
      "source": "template:index.html",
      "target": "file:public/analytics.js",
      "type": "uses",
      "label": "uses",
      "description": "index.html bootstraps analytics.js."
    },
    {
      "confidence": "high",
      "source": "template:index.html",
      "target": "file:src/main.tsx",
      "type": "uses",
      "label": "uses",
      "description": "index.html bootstraps main.tsx."
    },
    {
      "confidence": "high",
      "source": "config:package.json",
      "target": "file:server.ts",
      "type": "configures",
      "label": "configures",
      "description": "package.json script references server.ts."
    },
    {
      "confidence": "high",
      "source": "config:package.json",
      "target": "file:scripts/build.mjs",
      "type": "configures",
      "label": "configures",
      "description": "package.json script references scripts/build.mjs."
    },
    {
      "confidence": "high",
      "source": "config:package.json",
      "target": "file:scripts/check-seo-preview.mjs",
      "type": "configures",
      "label": "configures",
      "description": "package.json script references scripts/check-seo-preview.mjs."
    },
    {
      "confidence": "high",
      "source": "file:scripts/build.mjs",
      "target": "function:scripts/build.mjs#pagePreloads",
      "type": "defines",
      "label": "defines",
      "description": "build.mjs defines pagePreloads."
    },
    {
      "confidence": "high",
      "source": "file:scripts/build.mjs",
      "target": "function:scripts/build.mjs#visit",
      "type": "defines",
      "label": "defines",
      "description": "build.mjs defines visit."
    },
    {
      "confidence": "high",
      "source": "file:scripts/build.mjs",
      "target": "file:scripts/check-seo.mjs",
      "type": "imports",
      "label": "import()",
      "description": "scripts/build.mjs dynamically imports scripts/check-seo.mjs."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo-preview.mjs",
      "target": "file:scripts/check-seo.mjs",
      "type": "imports",
      "label": "imports",
      "description": "check-seo-preview.mjs imports check-seo.mjs."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo-preview.mjs",
      "target": "function:scripts/check-seo-preview.mjs#elements",
      "type": "defines",
      "label": "defines",
      "description": "check-seo-preview.mjs defines elements."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo-preview.mjs",
      "target": "function:scripts/check-seo-preview.mjs#checkPreview",
      "type": "defines",
      "label": "defines",
      "description": "check-seo-preview.mjs defines checkPreview."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo-preview.mjs",
      "target": "function:scripts/check-seo-preview.mjs#get",
      "type": "defines",
      "label": "defines",
      "description": "check-seo-preview.mjs defines get."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#redirectVariants",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines redirectVariants."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#expectedRuleSource",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines expectedRuleSource."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#checkSEO",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines checkSEO."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#normalize",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines normalize."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#checkLinks",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines checkLinks."
    },
    {
      "confidence": "high",
      "source": "file:scripts/check-seo.mjs",
      "target": "function:scripts/check-seo.mjs#request",
      "type": "defines",
      "label": "defines",
      "description": "check-seo.mjs defines request."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "config:vercel.json",
      "type": "imports",
      "label": "imports",
      "description": "server.ts imports vercel.json."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "file:src/utils/redirectSource.ts",
      "type": "imports",
      "label": "imports",
      "description": "server.ts imports redirectSource.ts."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "api_route:server.ts#GET:[redirectSource(source)]",
      "type": "defines",
      "label": "defines",
      "description": "server.ts defines GET [redirectSource(source)]."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "function:server.ts#GET:[redirectSource(source)]:handler",
      "type": "defines",
      "label": "defines",
      "description": "server.ts defines GET [redirectSource(source)] handler."
    },
    {
      "confidence": "high",
      "source": "api_route:server.ts#GET:[redirectSource(source)]",
      "target": "function:server.ts#GET:[redirectSource(source)]:handler",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET [redirectSource(source)] is handled by GET [redirectSource(source)] handler."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "function:server.ts#startServer",
      "type": "defines",
      "label": "defines",
      "description": "server.ts defines startServer."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "api_route:server.ts#GET:/blog",
      "type": "defines",
      "label": "defines",
      "description": "server.ts defines GET /blog."
    },
    {
      "confidence": "high",
      "source": "file:server.ts",
      "target": "function:server.ts#GET:/blog:handler",
      "type": "defines",
      "label": "defines",
      "description": "server.ts defines GET /blog handler."
    },
    {
      "confidence": "high",
      "source": "api_route:server.ts#GET:/blog",
      "target": "function:server.ts#GET:/blog:handler",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /blog is handled by GET /blog handler."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/layouts/BaseLayout.tsx",
      "type": "imports",
      "label": "imports",
      "description": "App.tsx imports BaseLayout.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "style:src/pages/Menu.css",
      "type": "imports",
      "label": "imports",
      "description": "App.tsx imports Menu.css."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "config:vercel.json",
      "type": "imports",
      "label": "imports",
      "description": "App.tsx imports vercel.json."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/components/ScrollToTop.tsx",
      "type": "imports",
      "label": "imports",
      "description": "App.tsx imports ScrollToTop.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/utils/redirectSource.ts",
      "type": "imports",
      "label": "imports",
      "description": "App.tsx imports redirectSource.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/App.tsx#Fallback",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines Fallback."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/App.tsx#NotFound",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines NotFound."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Home.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Home.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Menu.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Menu.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Gallery.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Gallery.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Blog.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Blog.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/BlogPostDetail.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/BlogPostDetail.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Contact.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Contact.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Privacy.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Privacy.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "file:src/pages/Terms.tsx",
      "type": "imports",
      "label": "import()",
      "description": "src/App.tsx dynamically imports src/pages/Terms.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/menu",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /menu."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/gallery",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /gallery."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/blog",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /blog."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/blog/:slug",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /blog/:slug."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/contact",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /contact."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/privacy",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /privacy."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:/terms",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET /terms."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "api_route:src/App.tsx#GET:*",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines GET *."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/App.tsx#App",
      "type": "defines",
      "label": "defines",
      "description": "App.tsx defines App."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ScrollToTop.tsx",
      "target": "function:src/components/ScrollToTop.tsx#ScrollToTop",
      "type": "defines",
      "label": "defines",
      "description": "ScrollToTop.tsx defines ScrollToTop."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "FeaturedDishes.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "FeaturedDishes.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#signatureImage",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines signatureImage."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#moveGallery",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines moveGallery."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines dragGallery."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#move",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines move."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#end",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines end."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines FeaturedDishes."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#schedule",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines schedule."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/FeaturedDishes.tsx",
      "target": "function:src/components/sections/FeaturedDishes.tsx#scrollGallery",
      "type": "defines",
      "label": "defines",
      "description": "FeaturedDishes.tsx defines scrollGallery."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/Hero.tsx",
      "target": "file:src/components/ui/Button.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Hero.tsx imports Button.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/Hero.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Hero.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/Hero.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Hero.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/components/sections/Hero.tsx",
      "target": "component:src/components/sections/Hero.tsx#Hero",
      "type": "defines",
      "label": "defines",
      "description": "Hero.tsx defines Hero."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ui/Button.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "Button.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ui/Card.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "Card.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ui/Card.tsx",
      "target": "component:src/components/ui/Card.tsx#Card",
      "type": "defines",
      "label": "defines",
      "description": "Card.tsx defines Card."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ui/Container.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "Container.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/components/ui/Container.tsx",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "defines",
      "label": "defines",
      "description": "Container.tsx defines Container."
    },
    {
      "confidence": "high",
      "source": "file:src/data/blog.ts",
      "target": "file:src/data/dishStories.ts",
      "type": "imports",
      "label": "imports",
      "description": "blog.ts imports dishStories.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/data/dishStories.ts",
      "target": "file:src/data/blog.ts",
      "type": "imports",
      "label": "imports",
      "description": "dishStories.ts imports blog.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/App.tsx",
      "type": "imports",
      "label": "imports",
      "description": "entry-server.tsx imports App.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/blog.ts",
      "type": "imports",
      "label": "imports",
      "description": "entry-server.tsx imports blog.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "entry-server.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/menu.ts",
      "type": "imports",
      "label": "imports",
      "description": "entry-server.tsx imports menu.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "function:src/entry-server.tsx#pageModule",
      "type": "defines",
      "label": "defines",
      "description": "entry-server.tsx defines pageModule."
    },
    {
      "confidence": "high",
      "source": "file:src/entry-server.tsx",
      "target": "function:src/entry-server.tsx#render",
      "type": "defines",
      "label": "defines",
      "description": "entry-server.tsx defines render."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/BaseLayout.tsx",
      "target": "file:src/layouts/shared/Header.tsx",
      "type": "imports",
      "label": "imports",
      "description": "BaseLayout.tsx imports Header.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/BaseLayout.tsx",
      "target": "file:src/layouts/shared/Footer.tsx",
      "type": "imports",
      "label": "imports",
      "description": "BaseLayout.tsx imports Footer.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/BaseLayout.tsx",
      "target": "file:src/layouts/shared/FloatingActions.tsx",
      "type": "imports",
      "label": "imports",
      "description": "BaseLayout.tsx imports FloatingActions.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/BaseLayout.tsx",
      "target": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "type": "defines",
      "label": "defines",
      "description": "BaseLayout.tsx defines BaseLayout."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/AnnouncementBar.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "AnnouncementBar.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/AnnouncementBar.tsx",
      "target": "style:src/layouts/shared/AnnouncementBar.css",
      "type": "imports",
      "label": "imports",
      "description": "AnnouncementBar.tsx imports AnnouncementBar.css."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/AnnouncementBar.tsx",
      "target": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "type": "defines",
      "label": "defines",
      "description": "AnnouncementBar.tsx defines AnnouncementBar."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/AnnouncementBar.tsx",
      "target": "function:src/layouts/shared/AnnouncementBar.tsx#measure",
      "type": "defines",
      "label": "defines",
      "description": "AnnouncementBar.tsx defines measure."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/FloatingActions.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "FloatingActions.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/FloatingActions.tsx",
      "target": "component:src/layouts/shared/FloatingActions.tsx#FloatingActions",
      "type": "defines",
      "label": "defines",
      "description": "FloatingActions.tsx defines FloatingActions."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Footer.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Footer.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Footer.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Footer.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Footer.tsx",
      "target": "component:src/layouts/shared/Footer.tsx#Footer",
      "type": "defines",
      "label": "defines",
      "description": "Footer.tsx defines Footer."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Header.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Header.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "Header.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "Header.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "file:src/layouts/shared/AnnouncementBar.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Header.tsx imports AnnouncementBar.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "component:src/layouts/shared/Header.tsx#Header",
      "type": "defines",
      "label": "defines",
      "description": "Header.tsx defines Header."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/Header.tsx",
      "target": "function:src/layouts/shared/Header.tsx#handleScroll",
      "type": "defines",
      "label": "defines",
      "description": "Header.tsx defines handleScroll."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/SEOHead.tsx",
      "target": "file:src/data/seo.ts",
      "type": "imports",
      "label": "imports",
      "description": "SEOHead.tsx imports seo.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/SEOHead.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "SEOHead.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/SEOHead.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "SEOHead.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/layouts/shared/SEOHead.tsx",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "defines",
      "label": "defines",
      "description": "SEOHead.tsx defines SEOHead."
    },
    {
      "confidence": "high",
      "source": "file:src/main.tsx",
      "target": "file:src/App.tsx",
      "type": "imports",
      "label": "imports",
      "description": "main.tsx imports App.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/main.tsx",
      "target": "style:src/index.css",
      "type": "imports",
      "label": "imports",
      "description": "main.tsx imports index.css."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/components/ui/Card.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports Card.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/data/blog.ts",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports blog.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Blog.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Blog.tsx",
      "target": "component:src/pages/Blog.tsx#Blog",
      "type": "defines",
      "label": "defines",
      "description": "Blog.tsx defines Blog."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/data/blog.ts",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports blog.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/data/menu.ts",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports menu.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "BlogPostDetail.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "function:src/pages/BlogPostDetail.tsx#parseContent",
      "type": "defines",
      "label": "defines",
      "description": "BlogPostDetail.tsx defines parseContent."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/BlogPostDetail.tsx",
      "target": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "type": "defines",
      "label": "defines",
      "description": "BlogPostDetail.tsx defines BlogPostDetail."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Contact.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Contact.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Contact.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Contact.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Contact.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Contact.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Contact.tsx",
      "target": "file:src/components/ui/Button.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Contact.tsx imports Button.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Contact.tsx",
      "target": "component:src/pages/Contact.tsx#Contact",
      "type": "defines",
      "label": "defines",
      "description": "Contact.tsx defines Contact."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Gallery.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Gallery.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "file:src/data/gallery.ts",
      "type": "imports",
      "label": "imports",
      "description": "Gallery.tsx imports gallery.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "Gallery.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "component:src/pages/Gallery.tsx#Gallery",
      "type": "defines",
      "label": "defines",
      "description": "Gallery.tsx defines Gallery."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Gallery.tsx",
      "target": "function:src/pages/Gallery.tsx#handleTabClick",
      "type": "defines",
      "label": "defines",
      "description": "Gallery.tsx defines handleTabClick."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/components/sections/FeaturedDishes.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports FeaturedDishes.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/components/sections/Hero.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports Hero.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "file:src/utils/schema.ts",
      "type": "imports",
      "label": "imports",
      "description": "Home.tsx imports schema.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "component:src/pages/Home.tsx#ValuePropositions",
      "type": "defines",
      "label": "defines",
      "description": "Home.tsx defines ValuePropositions."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Home.tsx",
      "target": "component:src/pages/Home.tsx#Home",
      "type": "defines",
      "label": "defines",
      "description": "Home.tsx defines Home."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/components/ui/Button.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports Button.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/data/menu.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports menu.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/data/gallery.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports gallery.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/utils/schema.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports schema.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/utils/menuSchema.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports menuSchema.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/utils/assets.ts",
      "type": "imports",
      "label": "imports",
      "description": "Menu.tsx imports assets.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#prefersReducedMotion",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines prefersReducedMotion."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "component:src/pages/Menu.tsx#Menu",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines Menu."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#destination",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines destination."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#animateScroll",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines animateScroll."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#measure",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines measure."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#onScroll",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines onScroll."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#interruptScroll",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines interruptScroll."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#onKeyDown",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines onKeyDown."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#followHash",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines followHash."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#revealActiveCategory",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines revealActiveCategory."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/pages/Menu.tsx#categoryLinks",
      "type": "defines",
      "label": "defines",
      "description": "Menu.tsx defines categoryLinks."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Privacy.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Privacy.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Privacy.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Privacy.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Privacy.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Privacy.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Privacy.tsx",
      "target": "component:src/pages/Privacy.tsx#Privacy",
      "type": "defines",
      "label": "defines",
      "description": "Privacy.tsx defines Privacy."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Terms.tsx",
      "target": "file:src/layouts/shared/SEOHead.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Terms.tsx imports SEOHead.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Terms.tsx",
      "target": "file:src/components/ui/Container.tsx",
      "type": "imports",
      "label": "imports",
      "description": "Terms.tsx imports Container.tsx."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Terms.tsx",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "Terms.tsx imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/pages/Terms.tsx",
      "target": "component:src/pages/Terms.tsx#Terms",
      "type": "defines",
      "label": "defines",
      "description": "Terms.tsx defines Terms."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/assets.ts",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "assets.ts imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/assets.ts",
      "target": "function:src/utils/assets.ts#assetUrl",
      "type": "defines",
      "label": "defines",
      "description": "assets.ts defines assetUrl."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/assets.ts",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "defines",
      "label": "defines",
      "description": "assets.ts defines optimizedImageUrl."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/assets.ts",
      "target": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "type": "defines",
      "label": "defines",
      "description": "assets.ts defines optimizedImageSrcSet."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/assets.ts",
      "target": "function:src/utils/assets.ts#absoluteAssetUrl",
      "type": "defines",
      "label": "defines",
      "description": "assets.ts defines absoluteAssetUrl."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/format.ts",
      "target": "function:src/utils/format.ts#cn",
      "type": "defines",
      "label": "defines",
      "description": "format.ts defines cn."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/format.ts",
      "target": "function:src/utils/format.ts#formatPrice",
      "type": "defines",
      "label": "defines",
      "description": "format.ts defines formatPrice."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/format.ts",
      "target": "function:src/utils/format.ts#slugify",
      "type": "defines",
      "label": "defines",
      "description": "format.ts defines slugify."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/format.ts",
      "target": "function:src/utils/format.ts#legacySlugify",
      "type": "defines",
      "label": "defines",
      "description": "format.ts defines legacySlugify."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/menuSchema.ts",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "menuSchema.ts imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/menuSchema.ts",
      "target": "file:src/data/menu.ts",
      "type": "imports",
      "label": "imports",
      "description": "menuSchema.ts imports menu.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/menuSchema.ts",
      "target": "file:src/utils/format.ts",
      "type": "imports",
      "label": "imports",
      "description": "menuSchema.ts imports format.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/menuSchema.ts",
      "target": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "type": "defines",
      "label": "defines",
      "description": "menuSchema.ts defines generateMenuSchema."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/redirectSource.ts",
      "target": "function:src/utils/redirectSource.ts#redirectSource",
      "type": "defines",
      "label": "defines",
      "description": "redirectSource.ts defines redirectSource."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/schema.ts",
      "target": "file:src/data/business.ts",
      "type": "imports",
      "label": "imports",
      "description": "schema.ts imports business.ts."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/schema.ts",
      "target": "function:src/utils/schema.ts#to24h",
      "type": "defines",
      "label": "defines",
      "description": "schema.ts defines to24h."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/schema.ts",
      "target": "function:src/utils/schema.ts#generateRestaurantSchema",
      "type": "defines",
      "label": "defines",
      "description": "schema.ts defines generateRestaurantSchema."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/schema.ts",
      "target": "function:src/utils/schema.ts#generateFAQSchema",
      "type": "defines",
      "label": "defines",
      "description": "schema.ts defines generateFAQSchema."
    },
    {
      "confidence": "high",
      "source": "file:src/utils/schema.ts",
      "target": "function:src/utils/schema.ts#generateBreadcrumbSchema",
      "type": "defines",
      "label": "defines",
      "description": "schema.ts defines generateBreadcrumbSchema."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/build.mjs#pagePreloads",
      "target": "function:scripts/build.mjs#visit",
      "type": "calls",
      "label": "calls",
      "description": "pagePreloads calls visit."
    },
    {
      "confidence": "medium",
      "source": "file:scripts/build.mjs",
      "target": "function:scripts/build.mjs#pagePreloads",
      "type": "calls",
      "label": "calls",
      "description": "build.mjs calls pagePreloads."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo-preview.mjs#checkPreview",
      "target": "file:scripts/check-seo.mjs",
      "type": "uses",
      "label": "uses",
      "description": "checkPreview uses check-seo.mjs."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo-preview.mjs#checkPreview",
      "target": "function:scripts/check-seo.mjs#redirectVariants",
      "type": "calls",
      "label": "calls",
      "description": "checkPreview calls redirectVariants."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo-preview.mjs#checkPreview",
      "target": "function:scripts/check-seo-preview.mjs#get",
      "type": "calls",
      "label": "calls",
      "description": "checkPreview calls get."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo-preview.mjs#checkPreview",
      "target": "function:scripts/check-seo-preview.mjs#elements",
      "type": "calls",
      "label": "calls",
      "description": "checkPreview calls elements."
    },
    {
      "confidence": "medium",
      "source": "file:scripts/check-seo-preview.mjs",
      "target": "function:scripts/check-seo-preview.mjs#checkPreview",
      "type": "calls",
      "label": "calls",
      "description": "check-seo-preview.mjs calls checkPreview."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkSEO",
      "target": "function:scripts/check-seo.mjs#normalize",
      "type": "calls",
      "label": "calls",
      "description": "checkSEO calls normalize."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkSEO",
      "target": "function:scripts/check-seo.mjs#expectedRuleSource",
      "type": "calls",
      "label": "calls",
      "description": "checkSEO calls expectedRuleSource."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkLinks",
      "target": "function:scripts/check-seo.mjs#normalize",
      "type": "calls",
      "label": "calls",
      "description": "checkLinks calls normalize."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkSEO",
      "target": "function:scripts/check-seo.mjs#request",
      "type": "calls",
      "label": "calls",
      "description": "checkSEO calls request."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkSEO",
      "target": "function:scripts/check-seo.mjs#checkLinks",
      "type": "calls",
      "label": "calls",
      "description": "checkSEO calls checkLinks."
    },
    {
      "confidence": "medium",
      "source": "function:scripts/check-seo.mjs#checkSEO",
      "target": "function:scripts/check-seo.mjs#redirectVariants",
      "type": "calls",
      "label": "calls",
      "description": "checkSEO calls redirectVariants."
    },
    {
      "confidence": "medium",
      "source": "file:server.ts",
      "target": "config:vercel.json",
      "type": "uses",
      "label": "uses",
      "description": "server.ts uses vercel.json."
    },
    {
      "confidence": "medium",
      "source": "file:server.ts",
      "target": "function:src/utils/redirectSource.ts#redirectSource",
      "type": "calls",
      "label": "calls",
      "description": "server.ts calls redirectSource."
    },
    {
      "confidence": "medium",
      "source": "file:server.ts",
      "target": "function:server.ts#startServer",
      "type": "calls",
      "label": "calls",
      "description": "server.ts calls startServer."
    },
    {
      "confidence": "medium",
      "source": "component:src/App.tsx#Fallback",
      "target": "config:vercel.json",
      "type": "calls",
      "label": "calls",
      "description": "Fallback calls vercel.json."
    },
    {
      "confidence": "medium",
      "source": "component:src/App.tsx#Fallback",
      "target": "config:vercel.json",
      "type": "uses",
      "label": "uses",
      "description": "Fallback uses vercel.json."
    },
    {
      "confidence": "medium",
      "source": "component:src/App.tsx#Fallback",
      "target": "function:src/utils/redirectSource.ts#redirectSource",
      "type": "calls",
      "label": "calls",
      "description": "Fallback calls redirectSource."
    },
    {
      "confidence": "high",
      "source": "component:src/App.tsx#Fallback",
      "target": "component:src/App.tsx#NotFound",
      "type": "renders",
      "label": "renders",
      "description": "Fallback renders NotFound."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/",
      "target": "component:src/pages/Home.tsx#Home",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET / is handled by Home."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Home.tsx#Home",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Home."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/menu",
      "target": "component:src/pages/Menu.tsx#Menu",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /menu is handled by Menu."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Menu.tsx#Menu",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Menu."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/gallery",
      "target": "component:src/pages/Gallery.tsx#Gallery",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /gallery is handled by Gallery."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Gallery.tsx#Gallery",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Gallery."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/blog",
      "target": "component:src/pages/Blog.tsx#Blog",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /blog is handled by Blog."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Blog.tsx#Blog",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Blog."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/blog/:slug",
      "target": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /blog/:slug is handled by BlogPostDetail."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders BlogPostDetail."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/App.tsx#NotFound",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders NotFound."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/contact",
      "target": "component:src/pages/Contact.tsx#Contact",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /contact is handled by Contact."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Contact.tsx#Contact",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Contact."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/privacy",
      "target": "component:src/pages/Privacy.tsx#Privacy",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /privacy is handled by Privacy."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Privacy.tsx#Privacy",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Privacy."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:/terms",
      "target": "component:src/pages/Terms.tsx#Terms",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET /terms is handled by Terms."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/pages/Terms.tsx#Terms",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Terms."
    },
    {
      "confidence": "high",
      "source": "api_route:src/App.tsx#GET:*",
      "target": "component:src/App.tsx#Fallback",
      "type": "route_to_handler",
      "label": "route_to_handler",
      "description": "GET * is handled by Fallback."
    },
    {
      "confidence": "high",
      "source": "file:src/App.tsx",
      "target": "component:src/App.tsx#Fallback",
      "type": "renders",
      "label": "renders",
      "description": "App.tsx renders Fallback."
    },
    {
      "confidence": "high",
      "source": "component:src/App.tsx#App",
      "target": "function:src/components/ScrollToTop.tsx#ScrollToTop",
      "type": "uses",
      "label": "uses",
      "description": "App uses ScrollToTop."
    },
    {
      "confidence": "high",
      "source": "component:src/App.tsx#App",
      "target": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "type": "renders",
      "label": "renders",
      "description": "App renders BaseLayout."
    },
    {
      "confidence": "medium",
      "source": "function:src/components/sections/FeaturedDishes.tsx#signatureImage",
      "target": "function:src/utils/assets.ts#assetUrl",
      "type": "calls",
      "label": "calls",
      "description": "signatureImage calls assetUrl."
    },
    {
      "confidence": "high",
      "source": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "target": "function:src/components/sections/FeaturedDishes.tsx#move",
      "type": "uses",
      "label": "uses",
      "description": "dragGallery uses move."
    },
    {
      "confidence": "high",
      "source": "function:src/components/sections/FeaturedDishes.tsx#dragGallery",
      "target": "function:src/components/sections/FeaturedDishes.tsx#end",
      "type": "uses",
      "label": "uses",
      "description": "dragGallery uses end."
    },
    {
      "confidence": "medium",
      "source": "function:src/components/sections/FeaturedDishes.tsx#schedule",
      "target": "function:src/components/sections/FeaturedDishes.tsx#moveGallery",
      "type": "calls",
      "label": "calls",
      "description": "schedule calls moveGallery."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "target": "function:src/components/sections/FeaturedDishes.tsx#schedule",
      "type": "calls",
      "label": "calls",
      "description": "FeaturedDishes calls schedule."
    },
    {
      "confidence": "high",
      "source": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "target": "function:src/components/sections/FeaturedDishes.tsx#schedule",
      "type": "uses",
      "label": "uses",
      "description": "FeaturedDishes uses schedule."
    },
    {
      "confidence": "medium",
      "source": "function:src/components/sections/FeaturedDishes.tsx#scrollGallery",
      "target": "function:src/components/sections/FeaturedDishes.tsx#moveGallery",
      "type": "calls",
      "label": "calls",
      "description": "scrollGallery calls moveGallery."
    },
    {
      "confidence": "high",
      "source": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "FeaturedDishes renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "target": "function:src/components/sections/FeaturedDishes.tsx#scrollGallery",
      "type": "calls",
      "label": "calls",
      "description": "FeaturedDishes calls scrollGallery."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "target": "function:src/components/sections/FeaturedDishes.tsx#signatureImage",
      "type": "calls",
      "label": "calls",
      "description": "FeaturedDishes calls signatureImage."
    },
    {
      "confidence": "high",
      "source": "component:src/components/sections/Hero.tsx#Hero",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Hero renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/sections/Hero.tsx#Hero",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Hero uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/components/sections/Hero.tsx#Hero",
      "target": "file:src/components/ui/Button.tsx",
      "type": "uses",
      "label": "uses",
      "description": "Hero uses Button.tsx."
    },
    {
      "confidence": "medium",
      "source": "file:src/components/ui/Button.tsx",
      "target": "function:src/utils/format.ts#cn",
      "type": "calls",
      "label": "calls",
      "description": "Button.tsx calls cn."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/ui/Card.tsx#Card",
      "target": "function:src/utils/format.ts#cn",
      "type": "calls",
      "label": "calls",
      "description": "Card calls cn."
    },
    {
      "confidence": "medium",
      "source": "component:src/components/ui/Container.tsx#Container",
      "target": "function:src/utils/format.ts#cn",
      "type": "calls",
      "label": "calls",
      "description": "Container calls cn."
    },
    {
      "confidence": "medium",
      "source": "file:src/data/blog.ts",
      "target": "file:src/data/dishStories.ts",
      "type": "uses",
      "label": "uses",
      "description": "blog.ts uses dishStories.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/data/dishStories.ts",
      "target": "file:src/data/blog.ts",
      "type": "uses",
      "label": "uses",
      "description": "dishStories.ts uses blog.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "entry-server.tsx uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "entry-server.tsx uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/blog.ts",
      "type": "calls",
      "label": "calls",
      "description": "entry-server.tsx calls blog.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/entry-server.tsx",
      "target": "file:src/data/blog.ts",
      "type": "uses",
      "label": "uses",
      "description": "entry-server.tsx uses blog.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/entry-server.tsx#pageModule",
      "target": "file:src/App.tsx",
      "type": "uses",
      "label": "uses",
      "description": "pageModule uses App.tsx."
    },
    {
      "confidence": "high",
      "source": "function:src/entry-server.tsx#render",
      "target": "component:src/App.tsx#App",
      "type": "renders",
      "label": "renders",
      "description": "render renders App."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "target": "component:src/layouts/shared/Header.tsx#Header",
      "type": "renders",
      "label": "renders",
      "description": "BaseLayout renders Header."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "target": "component:src/layouts/shared/Footer.tsx#Footer",
      "type": "renders",
      "label": "renders",
      "description": "BaseLayout renders Footer."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/BaseLayout.tsx#BaseLayout",
      "target": "component:src/layouts/shared/FloatingActions.tsx#FloatingActions",
      "type": "renders",
      "label": "renders",
      "description": "BaseLayout renders FloatingActions."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "AnnouncementBar uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "target": "function:src/layouts/shared/AnnouncementBar.tsx#measure",
      "type": "calls",
      "label": "calls",
      "description": "AnnouncementBar calls measure."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/FloatingActions.tsx#FloatingActions",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "FloatingActions uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/shared/Footer.tsx#Footer",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Footer renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/Footer.tsx#Footer",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Footer uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "function:src/layouts/shared/Header.tsx#handleScroll",
      "type": "uses",
      "label": "uses",
      "description": "Header uses handleScroll."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "function:src/utils/format.ts#cn",
      "type": "calls",
      "label": "calls",
      "description": "Header calls cn."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "component:src/layouts/shared/AnnouncementBar.tsx#AnnouncementBar",
      "type": "renders",
      "label": "renders",
      "description": "Header renders AnnouncementBar."
    },
    {
      "confidence": "high",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Header renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "function:src/utils/assets.ts#assetUrl",
      "type": "calls",
      "label": "calls",
      "description": "Header calls assetUrl."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/Header.tsx#Header",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Header uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "SEOHead uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "target": "file:src/data/seo.ts",
      "type": "uses",
      "label": "uses",
      "description": "SEOHead uses seo.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "target": "function:src/utils/assets.ts#absoluteAssetUrl",
      "type": "calls",
      "label": "calls",
      "description": "SEOHead calls absoluteAssetUrl."
    },
    {
      "confidence": "high",
      "source": "file:src/main.tsx",
      "target": "component:src/App.tsx#App",
      "type": "renders",
      "label": "renders",
      "description": "main.tsx renders App."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Blog renders SEOHead."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Blog uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "file:src/data/blog.ts",
      "type": "calls",
      "label": "calls",
      "description": "Blog calls blog.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "file:src/data/blog.ts",
      "type": "uses",
      "label": "uses",
      "description": "Blog uses blog.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Blog renders Container."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "component:src/components/ui/Card.tsx#Card",
      "type": "renders",
      "label": "renders",
      "description": "Blog renders Card."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "calls",
      "label": "calls",
      "description": "Blog calls optimizedImageUrl."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Blog.tsx#Blog",
      "target": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "type": "calls",
      "label": "calls",
      "description": "Blog calls optimizedImageSrcSet."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "file:src/data/blog.ts",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls blog.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "file:src/data/blog.ts",
      "type": "uses",
      "label": "uses",
      "description": "BlogPostDetail uses blog.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "function:src/pages/BlogPostDetail.tsx#parseContent",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls parseContent."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "file:src/data/menu.ts",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls menu.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "BlogPostDetail uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "BlogPostDetail uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "BlogPostDetail renders SEOHead."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls optimizedImageUrl."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "BlogPostDetail renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls optimizedImageSrcSet."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/BlogPostDetail.tsx#BlogPostDetail",
      "target": "function:src/utils/format.ts#slugify",
      "type": "calls",
      "label": "calls",
      "description": "BlogPostDetail calls slugify."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Contact.tsx#Contact",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Contact renders SEOHead."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Contact.tsx#Contact",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Contact renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Contact.tsx#Contact",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Contact uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Contact.tsx#Contact",
      "target": "file:src/components/ui/Button.tsx",
      "type": "uses",
      "label": "uses",
      "description": "Contact uses Button.tsx."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "file:src/data/gallery.ts",
      "type": "uses",
      "label": "uses",
      "description": "Gallery uses gallery.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "file:src/data/gallery.ts",
      "type": "calls",
      "label": "calls",
      "description": "Gallery calls gallery.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Gallery renders SEOHead."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Gallery renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "calls",
      "label": "calls",
      "description": "Gallery calls optimizedImageUrl."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "type": "calls",
      "label": "calls",
      "description": "Gallery calls optimizedImageSrcSet."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Gallery.tsx#Gallery",
      "target": "function:src/pages/Gallery.tsx#handleTabClick",
      "type": "calls",
      "label": "calls",
      "description": "Gallery calls handleTabClick."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#ValuePropositions",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "ValuePropositions renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "function:src/utils/schema.ts#generateFAQSchema",
      "type": "calls",
      "label": "calls",
      "description": "Home calls generateFAQSchema."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Home renders SEOHead."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "function:src/utils/schema.ts#generateRestaurantSchema",
      "type": "calls",
      "label": "calls",
      "description": "Home calls generateRestaurantSchema."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "component:src/components/sections/Hero.tsx#Hero",
      "type": "renders",
      "label": "renders",
      "description": "Home renders Hero."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "component:src/components/sections/FeaturedDishes.tsx#FeaturedDishes",
      "type": "renders",
      "label": "renders",
      "description": "Home renders FeaturedDishes."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Home renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Home uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Home.tsx#Home",
      "target": "component:src/pages/Home.tsx#ValuePropositions",
      "type": "renders",
      "label": "renders",
      "description": "Home renders ValuePropositions."
    },
    {
      "confidence": "medium",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "type": "calls",
      "label": "calls",
      "description": "Menu.tsx calls generateMenuSchema."
    },
    {
      "confidence": "medium",
      "source": "file:src/pages/Menu.tsx",
      "target": "function:src/utils/schema.ts#generateBreadcrumbSchema",
      "type": "calls",
      "label": "calls",
      "description": "Menu.tsx calls generateBreadcrumbSchema."
    },
    {
      "confidence": "medium",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/data/gallery.ts",
      "type": "calls",
      "label": "calls",
      "description": "Menu.tsx calls gallery.ts."
    },
    {
      "confidence": "medium",
      "source": "file:src/pages/Menu.tsx",
      "target": "file:src/data/gallery.ts",
      "type": "uses",
      "label": "uses",
      "description": "Menu.tsx uses gallery.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/utils/format.ts#slugify",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls slugify."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#prefersReducedMotion",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls prefersReducedMotion."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#destination",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls destination."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#animateScroll",
      "target": "function:src/pages/Menu.tsx#destination",
      "type": "calls",
      "label": "calls",
      "description": "animateScroll calls destination."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "file:src/data/menu.ts",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#interruptScroll",
      "target": "function:src/pages/Menu.tsx#onScroll",
      "type": "calls",
      "label": "calls",
      "description": "interruptScroll calls onScroll."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#onKeyDown",
      "target": "function:src/pages/Menu.tsx#interruptScroll",
      "type": "calls",
      "label": "calls",
      "description": "onKeyDown calls interruptScroll."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#followHash",
      "target": "file:src/data/menu.ts",
      "type": "calls",
      "label": "calls",
      "description": "followHash calls menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#followHash",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "followHash uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#followHash",
      "target": "function:src/utils/format.ts#slugify",
      "type": "calls",
      "label": "calls",
      "description": "followHash calls slugify."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#followHash",
      "target": "function:src/utils/format.ts#legacySlugify",
      "type": "calls",
      "label": "calls",
      "description": "followHash calls legacySlugify."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#measure",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls measure."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#onScroll",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses onScroll."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#measure",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses measure."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#interruptScroll",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses interruptScroll."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#onKeyDown",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses onKeyDown."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#followHash",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses followHash."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#revealActiveCategory",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls revealActiveCategory."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#categoryLinks",
      "target": "file:src/data/menu.ts",
      "type": "calls",
      "label": "calls",
      "description": "categoryLinks calls menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#categoryLinks",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "categoryLinks uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/pages/Menu.tsx#categoryLinks",
      "target": "function:src/utils/format.ts#slugify",
      "type": "calls",
      "label": "calls",
      "description": "categoryLinks calls slugify."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Menu renders SEOHead."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Menu renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls optimizedImageUrl."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls optimizedImageSrcSet."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/pages/Menu.tsx#categoryLinks",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls categoryLinks."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "function:src/utils/format.ts#formatPrice",
      "type": "calls",
      "label": "calls",
      "description": "Menu calls formatPrice."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Menu.tsx#Menu",
      "target": "file:src/components/ui/Button.tsx",
      "type": "uses",
      "label": "uses",
      "description": "Menu uses Button.tsx."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Privacy.tsx#Privacy",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Privacy renders SEOHead."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Privacy.tsx#Privacy",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Privacy renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Privacy.tsx#Privacy",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Privacy uses business.ts."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Terms.tsx#Terms",
      "target": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
      "type": "renders",
      "label": "renders",
      "description": "Terms renders SEOHead."
    },
    {
      "confidence": "high",
      "source": "component:src/pages/Terms.tsx#Terms",
      "target": "component:src/components/ui/Container.tsx#Container",
      "type": "renders",
      "label": "renders",
      "description": "Terms renders Container."
    },
    {
      "confidence": "medium",
      "source": "component:src/pages/Terms.tsx#Terms",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "Terms uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/assets.ts#optimizedImageUrl",
      "target": "function:src/utils/assets.ts#assetUrl",
      "type": "calls",
      "label": "calls",
      "description": "optimizedImageUrl calls assetUrl."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/assets.ts#optimizedImageSrcSet",
      "target": "function:src/utils/assets.ts#optimizedImageUrl",
      "type": "calls",
      "label": "calls",
      "description": "optimizedImageSrcSet calls optimizedImageUrl."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/assets.ts#absoluteAssetUrl",
      "target": "function:src/utils/assets.ts#assetUrl",
      "type": "calls",
      "label": "calls",
      "description": "absoluteAssetUrl calls assetUrl."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/assets.ts#absoluteAssetUrl",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "absoluteAssetUrl uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "generateMenuSchema uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "target": "file:src/data/menu.ts",
      "type": "calls",
      "label": "calls",
      "description": "generateMenuSchema calls menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "target": "file:src/data/menu.ts",
      "type": "uses",
      "label": "uses",
      "description": "generateMenuSchema uses menu.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/menuSchema.ts#generateMenuSchema",
      "target": "function:src/utils/format.ts#slugify",
      "type": "calls",
      "label": "calls",
      "description": "generateMenuSchema calls slugify."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/schema.ts#generateRestaurantSchema",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "generateRestaurantSchema uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/schema.ts#generateRestaurantSchema",
      "target": "function:src/utils/schema.ts#to24h",
      "type": "calls",
      "label": "calls",
      "description": "generateRestaurantSchema calls to24h."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/schema.ts#generateFAQSchema",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "generateFAQSchema uses business.ts."
    },
    {
      "confidence": "medium",
      "source": "function:src/utils/schema.ts#generateBreadcrumbSchema",
      "target": "file:src/data/business.ts",
      "type": "uses",
      "label": "uses",
      "description": "generateBreadcrumbSchema uses business.ts."
    }
  ],
  "meta": {
    "generatedAt": "2026-12-28T04:03:12.820Z",
    "scannedRoot": ".",
    "graphVersion": "1.1.0",
    "totalFiles": 54,
    "totalFunctions": 74,
    "totalRoutes": 11,
    "totalNodes": 139,
    "totalEdges": 363,
    "scannedFileCount": 54,
    "highRiskNodeCount": 2,
    "orphanNodeCount": 0,
    "topFileDependencies": [
      {
        "id": "file:src/App.tsx",
        "label": "App.tsx",
        "path": "src/App.tsx",
        "dependencyCount": 33,
        "dependentCount": 3,
        "riskLevel": "medium"
      },
      {
        "id": "file:src/pages/Menu.tsx",
        "label": "Menu.tsx",
        "path": "src/pages/Menu.tsx",
        "dependencyCount": 23,
        "dependentCount": 1,
        "riskLevel": "medium"
      },
      {
        "id": "file:src/components/sections/FeaturedDishes.tsx",
        "label": "FeaturedDishes.tsx",
        "path": "src/components/sections/FeaturedDishes.tsx",
        "dependencyCount": 10,
        "dependentCount": 1,
        "riskLevel": "medium"
      },
      {
        "id": "file:src/pages/BlogPostDetail.tsx",
        "label": "BlogPostDetail.tsx",
        "path": "src/pages/BlogPostDetail.tsx",
        "dependencyCount": 9,
        "dependentCount": 1,
        "riskLevel": "medium"
      },
      {
        "id": "file:server.ts",
        "label": "server.ts",
        "path": "server.ts",
        "dependencyCount": 8,
        "dependentCount": 1,
        "riskLevel": "medium"
      }
    ],
    "topNodeCalledMost": [
      {
        "id": "component:src/components/ui/Container.tsx#Container",
        "label": "Container",
        "path": "src/components/ui/Container.tsx",
        "callCount": 13
      },
      {
        "id": "component:src/layouts/shared/SEOHead.tsx#SEOHead",
        "label": "SEOHead",
        "path": "src/layouts/shared/SEOHead.tsx",
        "callCount": 8
      },
      {
        "id": "file:src/data/menu.ts",
        "label": "menu.ts",
        "path": "src/data/menu.ts",
        "callCount": 5
      },
      {
        "id": "function:src/utils/assets.ts#optimizedImageUrl",
        "label": "optimizedImageUrl",
        "path": "src/utils/assets.ts",
        "callCount": 5
      },
      {
        "id": "function:src/utils/format.ts#slugify",
        "label": "slugify",
        "path": "src/utils/format.ts",
        "callCount": 5
      }
    ],
    "reviewAreas": [
      "Read src/main.tsx -> src/App.tsx first to trace hydration and full client route table.",
      "Read BaseLayout next because shared header, footer, floating actions, and route transitions are centralized there.",
      "Review Menu.tsx early for non-trivial client behavior: hash navigation, scrolling, and sticky categories.",
      "Review BlogPostDetail.tsx to understand route params, content parsing, and related-story rendering.",
      "Include SEOHead.tsx, utils/schema.ts, and data/business.ts in any SEO or security review because canonical/meta/schema generation converges there.",
      "Review server.ts with vercel.json/public/_headers for runtime entry, redirects and 404 handling, and browser security headers."
    ],
    "noDatabaseAccessDetected": true
  }
};
