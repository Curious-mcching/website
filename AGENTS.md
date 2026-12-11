# SEO & AI Discoverability (GEO) Standards

When building or editing any page, layout, or route in this repository, strictly enforce these technical discoverability rules:

## 1. Crawler & AI Access (Root Public Files)
- Maintain a `/public/robots.txt` file that allows standard search engines (`User-agent: *`) and explicitly permits major AI crawlers (`GPTBot`, `ClaudeBot`, `Google-Extended`, `PerplexityBot`). Include a direct `Sitemap:` URL pointing to `/sitemap.xml`.
- Generate a dynamic or static `/sitemap.xml` covering all public routes.
- Maintain a `/public/llms.txt` file in Markdown format summarizing the site's purpose, core offerings, and clean links to key pages so AI agents can parse site structure without scraping noise.

## 2. Semantic HTML & Rendering
- Never hide core body copy, headings, or navigation inside `<canvas>`, SVG text, or background images. All primary content must render as standard semantic HTML text in the initial DOM (use SSR or static generation where supported by the framework).
- Enforce strict heading hierarchy on every page: exactly ONE `<h1>` per page containing the primary topic, followed by logical `<h2>` and `<h3>` subheadings. Never skip heading levels (e.g., `<h1>` straight to `<h3>`) or use headings purely for font sizing.
- Every `<img>` tag must include descriptive, meaningful `alt` text (use `alt=""` only for purely decorative icons).

## 3. Metadata & Structured Data (JSON-LD)
- Every public route must define a unique `<title>` (under 60 characters) and `<meta name="description">` (under 155 characters), plus Open Graph (`og:title`, `og:description`, `og:url`) and canonical `<link rel="canonical">` tags.
- Inject valid `<script type="application/ld+json">` structured data on every page:
  - Homepage: `WebSite` and `Organization` (or `Person`) schema.
  - Content/Service pages: `WebPage` or `Article` schema.
  - Any page with Q&A blocks: `FAQPage` schema matching the visible questions and answers.

## 4. Content Structure for AI Extraction
- Format key explanations using an "answer-first" pattern: place a clear, 1-to-2 sentence direct answer immediately below each `<h2>` question heading before expanding into details.
- Use semantic lists (`<ul>`, `<ol>`) and HTML `<table>` elements for comparisons or structured specs so crawlers can parse relationships cleanly.

## 5. Performance & Mobile Basics
- Use modern image formats (`.webp` or `.avif`) with explicit `width` and `height` attributes (or responsive framework image components) to prevent layout shift.
- Ensure all interactive tap targets and body fonts (minimum `16px`) are mobile-friendly.
