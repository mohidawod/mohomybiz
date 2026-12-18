# SEO Implementation Report — MOHO Agency

**Project:** One-page Arabic (RTL) website for وكالة موهو | MOHO Agency  
**Technology:** HTML, CSS, vanilla JavaScript only — no framework, backend, database, or build step  
**Status:** Built and locally tested; domain, canonical host, and official contact profiles must be supplied before launch  
**Date:** 18 December 2026

---

## 1. Executive summary

SEO was built into the structure rather than added afterwards: an Arabic RTL document, descriptive title and meta description, one clear H1, a logical H2/H3 hierarchy, natural use of all requested Arabic and English search terms, descriptive internal navigation, image alt text, Open Graph/Twitter metadata, structured data, `robots.txt`, and a single-URL sitemap.

The website is intentionally honest about what is not yet known:

- No physical address, city, service area, telephone number, ratings, or geographic coordinates were invented.
- No `LocalBusiness` schema was used.
- No social accounts or WhatsApp number were invented.
- The canonical URL and `og:url` are inactive until the final domain is available; a clearly marked placeholder domain is used in the sitemap, `robots.txt`, `og:image`, and JSON-LD.

These placeholders are the only launch blockers. Search-engine rankings are not guaranteed.

---

## 2. On-page SEO

### Metadata

| Element | Value / implementation |
| --- | --- |
| Document language | `<html lang="ar" dir="rtl">` |
| SEO title (48 characters) | `وكالة موهو | خدمات قوقل ماب وإدارة الملف التجاري` |
| Meta description (141 characters) | `وكالة موهو متخصصة في خدمات قوقل ماب وإدارة خرائط قوقل؛ نساعدك على توثيق نشاط تجاري، استعادة ملف قوقل ماب، تحسين الظهور، وإدارة الملف التجاري.` |
| Robots meta | `index, follow, max-image-preview:large` |
| Canonical | Intentionally inactive until the live domain exists; commented example and exact instructions are in `index.html` and `README.md`. |
| Theme colour / colour scheme | `#2B8AEB`, `light` |
| Keywords meta tag | Not used (ignored by major search engines and unnecessary here). |

### Heading hierarchy

- **1 × H1:** `اجعل نشاطك التجاري يظهر لعملائك على خرائط قوقل`
- **6 × H2:** `خدمات قوقل ماب`، `لماذا وكالة موهو؟`، `كيف نعمل؟`، `عن وكالة موهو`، `هل تريد تحسين ظهور نشاطك التجاري؟`، `تابع وكالة موهو`
- **16 × H3:** eight service titles, four benefit titles, and four process-step titles.

Every card, benefit, and step uses a real heading, so crawlers and assistive technology receive the same structure.

### Keywords and where they appear naturally

The approved Arabic copy already covers the requested terms. It was preserved exactly, without keyword lists, hidden text, or repetition beyond normal content.

| Target term | Natural placement on the page |
| --- | --- |
| خدمات قوقل ماب | Title, meta description, hero eyebrow/description, section H2, intro line, about/experience references |
| خرائط قوقل | H1, hero and services intro, about body, footer tagline |
| إدارة خرائط قوقل | Meta description, about body, service 6 description |
| إضافة نشاط تجاري لقوقل ماب | Hero description, process step 2 description |
| توثيق نشاط تجاري | Hero description, service 1 and about descriptions |
| إثبات ملكية النشاط التجاري | Service 1 H3 |
| حل مشكلة تعليق قوقل ماب | Service 2 description |
| استعادة ملف قوقل ماب | Service 3 description |
| تحسين ظهور النشاط التجاري | Services intro, service 5, process step 3, about body, contact H2 |
| إدارة الملف التجاري | Title, meta description, benefit 2, about body, contact/about tags |
| تحديث بيانات النشاط التجاري | Service 4 description |
| إدارة تقييمات قوقل | Service 8 description |
| Google Business Profile | Shown as an official platform badge in the hero; included in JSON-LD `knowsAbout` |

### Images and graphics

- Hero illustration: `assets/graphics/hero-map.svg` — descriptive Arabic `alt` and explicit 640 × 560 dimensions.
- Original logo: descriptive `alt` in the about card; empty `alt` where it sits beside an already-labelled brand link (avoiding duplicate announcements).
- Official Google logos: used beside their visible product names, so decorative empty `alt` is appropriate; both keep their original proportions and are not recoloured or distorted.
- All raster images have explicit dimensions; decorative graphics are inline SVG or CSS shapes. There are no generic stock photos.

### Navigation and internal links

- All six navigation items map to real section IDs: `#home`, `#services`, `#why`, `#process`, `#about`, `#contact`.
- Utility links (brand, footer brand, secondary CTA, skip link) also resolve to real targets.
- Link text is descriptive Arabic; there are no bare `href="#"` links or unreachable “contact” anchors.
- Scroll-spy marks the current section with `aria-current="location"` without changing the URL structure.

---

## 3. Social sharing metadata

- Open Graph: `og:type=website`, `og:locale=ar_AR`, `og:site_name`, `og:title`, `og:description`, `og:image`, `og:image:type`, `og:image:width=1200`, `og:image:height=630`, `og:image:alt`.
- Twitter/X card: `summary_large_image`, title, description, image, and image alt.
- Share image: `assets/graphics/og-cover.png` (1200 × 630, 133 KB), built with the original logo, self-hosted Tajawal typography, and the same three-colour MOHO palette.
- `og:url` is left inactive with the canonical until the final domain is supplied.
- Before launch, replace the placeholder domain in `og:image` and `twitter:image`, and test the card in a sharing debugger.

---

## 4. Technical SEO

### Crawlability and indexability

- `robots.txt` allows all user agents (`Allow: /`) and references the sitemap URL.
- `sitemap.xml` is valid XML with one URL entry for the single-page site and a `lastmod` of `2026-12-18`.
- The page returns HTTP 200 through the static preview server; there are no client-side route redirects or blocked resources.
- No `noindex` directive, no duplicate meta titles, no dead internal anchors.
- **Action before launch:** replace `YOUR-DOMAIN.example` in `robots.txt` and `sitemap.xml`, or the sitemap directive will point at the reserved placeholder domain.

### Structured data (JSON-LD)

One JSON-LD block describes:

- `Organization` — name, alternate names, URL, logo (`ImageObject`, 400 × 400), description, and `knowsAbout` topics. The services are listed in `hasOfferCatalog` as eight `Offer` items, each with a `Service` name and description taken from the approved copy.
- `WebSite` — name, URL, Arabic language, and publisher reference to the organization.
- `WebPage` — title, description, language, and relationships to the website and organization.

**Deliberately not included:** `LocalBusiness` (including `ProfessionalService`, which carries local-business semantics), postal address, telephone, geo coordinates, opening hours, price, review/rating, aggregate rating, awards, or social `sameAs` links. None of these were supplied as verified facts. This avoids misrepresenting the agency as having a physical location or verified reputation data.

After the domain is replaced, validate the result in Google's Rich Results Test or the Schema Markup Validator.

### Performance and Core Web Vitals design

- **Only 25 production files, about 482 KB total**, including all fonts, logos, icons, illustrations, and the share image (the share image is not loaded by the page).
- Self-hosted Tajawal subset fonts: eight small WOFF2 files (~78 KB total) with 400/500/700/800 weights. Arabic body and Latin brand words render from local files; no Google Fonts request at runtime.
- Preloads for the two fonts needed above the fold, with `font-display: swap`.
- No CSS framework, icon font, JavaScript library, analytics, cookies, or third-party runtime request.
- Hero illustration is a 5.4 KB SVG with explicit dimensions; official Google marks are SVG; the original 400 × 400 logo PNG is 117 KB and cached by the browser.
- All images reserve space via width/height or aspect-ratio, preventing layout shift.
- JavaScript is two small deferred files (about 8 KB total), with no scroll event loops, no heavy animation, and no dynamic content injection on initial load.
- Mobile-first CSS uses fluid `clamp()` typography, wrapping grids, and a responsive navigation drawer that scrolls internally on short screens.
- Smooth scrolling is disabled under `prefers-reduced-motion`.

#### Local laboratory measurements

Measured in headless Chromium/Edge against the local static server, single cold load, after fonts settled:

| Viewport | LCP | CLS | Long tasks | Total transfer |
| --- | ---: | ---: | ---: | ---: |
| Desktop 1440 × 1000 | 0.18 s (hero SVG) | 0.0006 | 0 | ≈316 KB including the HTML document |
| Mobile 390 × 844 | 0.18 s (H1, web font) | 0 | 0 | ≈316 KB including the HTML document |

These are local lab sanity checks, not field data. They do not guarantee that third-party hosting, fonts, network conditions, or real-user devices will hit the targets. After launch, monitor the Core Web Vitals report in Search Console. INP can only be validated meaningfully with real interactions/field data; the small JS payload and absence of long tasks are positive indicators, not a measured field INP.

### Mobile SEO

- `viewport` meta tag uses `width=device-width, initial-scale=1`.
- Layout was checked at 16 widths from 320 px to 1920 px with no horizontal overflow.
- All eight services remain visible on mobile; no content is hidden behind tabs or accordions.
- Tap targets are at least 44–54 px in height/width where interactive.
- Font sizes remain readable on small screens; button labels do not truncate; the menu works with touch, keyboard, Escape, and outside click.
- Base HTML contains all content, so it remains available without JavaScript.

### Local SEO signals

- Content is explicitly specialised in Google Maps and Google Business Profile services, with eight service descriptions matching the commercial offering.
- No city, region, address, or service area is claimed without evidence.
- No fake Google review stars or rating schema is used. Decorative stars in the illustration are not structured data.

---

## 5. Verification summary

- Automated browser QA: **150 / 150 checks passed** in the final local run.
- axe-core 4.10.3 (WCAG 2.0/2.1/2.2 A/AA + best-practice rule sets): **0 violations** at desktop and mobile. Some contrast checks were marked “incomplete” by the tool where decorative layers overlap; key colour pairs were manually calculated (body on white 7.21:1, white on deep blue 6.13:1, contact body 5.42:1, brand icons on pale blue 3.31:1 for non-text graphics).
- W3C HTML validator: **0 errors**; one informational note about the explicit `role="list"` on the ordered process list.
- JSON-LD parses correctly and includes all eight services; no prohibited/unverified business fields are present.
- All internal anchors resolve; no duplicate IDs; all images load with dimensions; mobile navigation and editable contact/social configuration were tested.
- The delivered logo PNG is pixel-identical to the supplied JPEG logo; the Google marks, Tajawal files, and illustrations were checked for presence and proportions.

Detailed setup and deployment steps are in [README.md](README.md).

---

## 6. Required steps after deployment

1. **Connect the domain.** Point DNS to the chosen static host, enable HTTPS, pick `www` or non-`www`, and 301-redirect the other variant and HTTP to the canonical HTTPS URL.
2. **Replace `YOUR-DOMAIN.example` everywhere** (15 occurrences in `index.html`, 2 in `robots.txt`, 2 in `sitemap.xml`). Add/activate canonical and `og:url` in `index.html` using the final URL. Update `<lastmod>` in the sitemap if the launch date differs.
3. **Add real contact details.** Put the verified international WhatsApp number and official profile URLs in `js/config.js`; reload and test each CTA/icon. No phone number or social handle has been invented.
4. **Verify the property and submit the sitemap in Google Search Console.** DNS TXT verification is suitable for a static host. Submit `https://<final-domain>/sitemap.xml`, then use URL Inspection → Request indexing. Indexing and ranking are decided by Google and are not guaranteed.
5. **Re-validate rich results and social cards** after the domain replacement, then monitor Search Console indexing and Core Web Vitals field data. Submit to Bing Webmaster Tools if useful.

No black-hat techniques, cloaking, doorway pages, paid links, hidden keyword text, or fake reviews are used. The site should be promoted through genuine business information, accurate service pages, and normal local-marketing activity once the official contact details are in place.
