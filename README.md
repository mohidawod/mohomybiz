# وكالة موهو | MOHO Agency — Static Website

A complete, responsive, Arabic-first (RTL) one-page website for MOHO Agency, built **only with HTML, CSS, and vanilla JavaScript**. There is no framework, package manager, build step, backend, database, cookie, or runtime third-party request.

The site presents all eight Google Maps services, the agency benefits, the four-step process, the about section, a prominent WhatsApp enquiry invitation, editable social channels, and a clean footer.

---

## 1. Preview

No build command is required. Open `index.html` in a modern browser, or serve this folder with any static web server. All production assets are local; the page makes no third-party requests.

Recommended preview flow:

1. Serve this folder with a static server (so the self-hosted font preload behaves exactly as it will in production).
2. Check the page on a phone width (for example 390px) and a desktop width (for example 1440px).
3. Follow the pre-launch checklist below before publishing.

---

## 2. Project structure

```text
.
├── index.html
├── css/
│   ├── fonts.css
│   └── style.css
├── js/
│   ├── config.js
│   └── main.js
├── assets/
│   ├── logo.png
│   ├── fonts/
│   ├── icons/
│   │   ├── favicon-32.png
│   │   ├── apple-touch-icon.png
│   │   ├── google-maps.svg
│   │   └── google-business-profile.svg
│   └── graphics/
│       ├── hero-map.svg
│       └── og-cover.png
├── favicon.ico
├── robots.txt
├── sitemap.xml
├── README.md
└── SEO-REPORT.md
```

### What each main file does

| File | Purpose |
| --- | --- |
| `index.html` | Semantic page content, metadata, Open Graph/Twitter tags, JSON-LD, and the inline SVG icon sprite. |
| `css/style.css` | Brand tokens, layout, components, responsive rules, focus states, and reduced-motion handling. |
| `css/fonts.css` | Self-hosted Tajawal Arabic and Latin subsets (weights 400, 500, 700, 800). |
| `js/config.js` | The single place to add the official WhatsApp number and official social profile URLs. |
| `js/main.js` | Mobile navigation, current-section navigation state, WhatsApp/social configuration, and safe external URL validation. |
| `assets/graphics/hero-map.svg` | Custom, lightweight, flat illustration for the hero. |
| `assets/graphics/og-cover.png` | 1200 × 630 social sharing image. |
| `robots.txt` / `sitemap.xml` | Crawl directive and single-URL sitemap (both contain the domain placeholder until the live domain is connected). |

`css/fonts.css` and `js/config.js` are kept separate from the main files so the font stack and contact settings can be maintained without touching layout or behaviour code.

---

## 3. Add the real WhatsApp number and social URLs

The official contact details were **not supplied**, so none were invented. The contact and social destinations are intentionally blank until you add them.

Open `js/config.js` and set only the verified official details:

```js
window.MOHO_CONFIG = {
  whatsappNumber: "<official number with country code, digits only>",
  whatsappMessage: "مرحبًا وكالة موهو، أرغب في الاستفسار عن خدمات قوقل ماب.",
  socialLinks: {
    x: "<official X profile URL>",
    tiktok: "<official TikTok profile URL>",
    instagram: "<official Instagram profile URL>",
    whatsapp: "<official WhatsApp profile/channel URL>"
  }
};
```

### Behaviour

- **With a WhatsApp number:** both WhatsApp CTAs open `https://wa.me/<digits>?text=<encoded message>` in a new tab with `rel="noopener noreferrer"`. `+`, spaces, brackets, and dashes in the number are stripped automatically; the result must contain the international country code.
- **While the number is empty:** clicking either CTA scrolls to the contact section and shows the polite inline notice `قناة واتساب قيد التجهيز حاليًا.` It does not jump to a fake or broken external URL.
- **With a social URL:** the icon becomes a working, keyboard-focusable link with a descriptive Arabic `aria-label`, opens in a new tab, and gets `rel="noopener noreferrer"`.
- **While a social URL is empty:** the icon remains visible as a clearly labelled, non-clickable placeholder (`aria-disabled="true"`) and is not added to the keyboard tab order. No placeholder accounts are invented.
- Only `http://` and `https://` URLs are accepted for profile links. Invalid values are ignored safely.

Reload the page after editing `js/config.js`, then click each WhatsApp CTA and each social icon to confirm the real destination before launch.

---

## 4. Connect the final domain and publish

The final domain was not supplied. The site therefore uses the reserved placeholder **`YOUR-DOMAIN.example`** in SEO files, and keeps canonical/`og:url` inactive until the domain is known.

Replace every occurrence of `YOUR-DOMAIN.example` with the final HTTPS domain:

| File | Occurrences | Where |
| --- | ---: | --- |
| `index.html` | 15 | Canonical/OG comment example, `og:image`, `twitter:image`, JSON-LD IDs/URLs/logo |
| `robots.txt` | 2 | Comment example and the `Sitemap:` URL |
| `sitemap.xml` | 2 | Comment example and the `<loc>` URL |

Then complete these steps:

1. **Choose one canonical host** (for example `https://www.example.com/` or `https://example.com/`) and point DNS at the static host. Enforce HTTPS and redirect the other host (and `http://`) to the canonical URL with a single permanent redirect.
2. **Activate canonical and `og:url`.** In the `<head>` of `index.html`, near the comment labelled `إعداد النطاق النهائي`, add the following outside the comment, using the live URL:

   ```html
   <link rel="canonical" href="https://YOUR-DOMAIN.example/">
   <meta property="og:url" content="https://YOUR-DOMAIN.example/">
   ```

   Keep the canonical URL identical to the final indexed URL, including the chosen host and trailing slash.
3. **Publish the project root** so that `index.html` is served at `/`. Do not upload development or test tooling.
4. **Update the sitemap date** if the site is launched on a different date than the existing `<lastmod>2026-12-18</lastmod>`.
5. **Validate after the domain is live:**
   - Google Rich Results Test or Schema Markup Validator for the JSON-LD.
   - A social sharing debugger for the Open Graph image and title.
   - Google Search Console → URL Inspection → Request indexing.
6. **Optional hosting settings:** enable HTTPS, Brotli/gzip compression, and sensible cache headers for the static assets. The files are not content-hashed, so keep asset caching conservative or revalidate when updating them.

Canonical, sitemap, and structured-data URLs are intentionally not pointed at a made-up live website before you supply the real domain.

---

## 5. Post-deployment steps

### Add the real contact information

1. Add the verified WhatsApp business number to `js/config.js`.
2. Add the verified official X, TikTok, Instagram, and WhatsApp profile URLs to the same file.
3. Reload and test the WhatsApp pre-filled message on mobile and desktop.
4. Confirm the social icons are now clickable and open the correct official profiles in a new tab.

Do not add a phone number, address, map coordinates, opening hours, or social handle to the structured data unless the agency has confirmed it and it is genuinely applicable.

### Submit the sitemap in Google Search Console

1. Add the final domain as a Search Console property. DNS TXT verification is a good choice for a static site; a host-provided verification file can also be used.
2. Open **Sitemaps**, submit `https://<final-domain>/sitemap.xml`, and confirm it is read successfully.
3. Use **URL Inspection** to request indexing for the homepage.
4. Check the Page Indexing report after Google has had time to crawl the site. Indexing is controlled by Google and is not guaranteed.
5. After real visitors arrive, use the Core Web Vitals report to monitor field data. Lab tests performed before launch are only an early sanity check.

### Optional follow-ups

- Add a privacy notice or terms page only if the agency's real data collection, analytics, or legal obligations require one. The delivered site sets no cookies and loads no third-party scripts.
- Submit the sitemap to Bing Webmaster Tools as well if desired.
- Re-run the Schema Markup Validator and a social share preview after replacing the domain placeholder.

---

## 6. Brand, assets, and accessibility notes

### Brand palette

The three base colours were sampled directly from the supplied MOHO logo:

| Token | Value | Source in the logo |
| --- | --- | --- |
| `--brand-blue` | `#2B8AEB` | Dominant blue background |
| `--brand-slate` | `#7A8295` | Lower slate-grey profile bar |
| `--brand-white` | `#F5FAFD` | Ice-white map card / rim |

Accessible darker and lighter shades derived from those three values live in the `:root` block of `css/style.css` (`--blue-deep`, `--blue-dark`, `--blue-50…300`, `--ink`, `--body`, `--muted`, `--line`, etc.). `--blue-deep` (`#0E5FC1`, contrast 6.13:1 with white) is used for small white-on-blue text so contrast meets WCAG AA. The official WhatsApp green (`#25D366`) is used only inside the WhatsApp roundel on the primary CTA; the icon is decorative and the button text carries the label.

### Logo

- `assets/logo.png` is a lossless PNG conversion of the supplied JPEG. It is **pixel-identical to the supplied 400 × 400 image** (verified with Pillow); no colour changes, redraw, crop, rounding, or distortion were applied.
- It is displayed at its original square aspect ratio in the header, about card, and footer. The favicon and Apple touch icon are proportion-preserving downscales of the same original mark.
- No alternative MOHO logo was created.

### Official Google marks

- `assets/icons/google-maps.svg` — the official Google Maps pin sourced from Google Maps documentation via Wikimedia Commons (native 92.3 × 132.3 viewBox, used at its original aspect ratio).
- `assets/icons/google-business-profile.svg` — the official Google Business Profile / Google My Business storefront mark from Google's `gstatic.com` brand asset, used unmodified and at its native 1:1 aspect ratio.

Both marks appear beside their product names in the hero; they are never recoloured or stretched. Google marks remain Google's trademarks and must be used consistently with Google's brand guidelines. No affiliation, certification, or partnership beyond the genuinely offered services is claimed.

### Typography and icons

- **Tajawal** is self-hosted in Arabic and Latin subsets for weights 400, 500, 700, and 800. The font files are unmodified WOFF2 subsets from Google Fonts; the SIL Open Font License 1.1 is in `assets/fonts/OFL.txt`.
- Service, benefit, process, arrow, pin, and star icons are original, consistent 24px line icons defined once in the inline SVG sprite in `index.html`.
- X, TikTok, Instagram, and WhatsApp glyphs use the Simple Icons paths (CC0) inside the same sprite.
- `assets/graphics/hero-map.svg` and `assets/graphics/og-cover.png` are original flat graphics created for this project in the MOHO palette.

### Accessibility and interaction

- Semantic landmarks, one `<h1>`, six `<h2>` section headings, and sixteen `<h3>` card headings.
- Skip link, visible `:focus-visible` outlines, logical DOM/tab order, 44–54px minimum touch targets, and accessible names on every control.
- Mobile navigation uses a disclosure button with `aria-expanded`, closes on Escape, outside click, or link selection, restores focus on Escape, and scrolls internally on short viewports.
- Smooth scrolling is enabled; `prefers-reduced-motion` disables smooth scrolling and transitions.
- Navigation uses native in-page anchors plus a lightweight IntersectionObserver scroll-spy for `aria-current="location"`.
- Without JavaScript, the navigation remains usable as a wrapped list under the header.

---

## 7. Testing performed

The final local QA pass ran against the static files via a local server in headless Chromium/Edge and covered:

- **Responsive sweep:** 16 viewport widths from 320px to 1920px — no horizontal overflow, all images load, all eight service cards are rendered.
- **Content integrity:** automated check for every approved Arabic string and heading; one H1, six H2, sixteen H3; no duplicate IDs; no broken internal anchor; no bare `href="#"` links.
- **Accessibility:** axe-core 4.10.3 checks for WCAG 2.0/2.1/2.2 A/AA and best practices returned **0 violations** on desktop and mobile (scope: automated rules; manual contrast tokens also checked).
- **Interaction:** mobile menu open/close/Escape/outside-click/link-click, short-height menu scrolling, scroll-spy, WhatsApp pending mode, configured WhatsApp + social links via intercepted test config, keyboard skip link, and no-JavaScript navigation.
- **SEO and files:** metadata, Open Graph tags, JSON-LD parse and eight-service catalog, no `LocalBusiness`/address/phone/rating/geo fields, well-formed sitemap, robots directive, 1200 × 630 OG cover, and pixel-identical logo verification.
- **Performance sanity (local lab only):** desktop LCP `0.18s`, CLS `0.0006`; mobile LCP `0.18s`, CLS `0`; no long tasks observed; ~316 KB total transferred including navigation document. These are local lab figures, not field data or a guarantee.
- **W3C HTML validator:** no errors; one informational note suggesting the explicit `role="list"` on the `<ol>` is unnecessary (kept intentionally for consistent list semantics in Safari).

Test tooling and screenshots are not part of the delivered website.

See [SEO-REPORT.md](SEO-REPORT.md) for the keyword map, technical SEO summary, and measurement notes.

---

## 8. Things intentionally left for the agency

1. **Domain** — not supplied; replace `YOUR-DOMAIN.example` and activate canonical/`og:url` as described above.
2. **Official WhatsApp number** — not supplied; left empty in `js/config.js`.
3. **Official social profile URLs** — not supplied; left empty in `js/config.js`.

Everything else (all sections, all eight services, approved copy, layout, responsiveness, icons, font, SEO files, structured data, Open Graph cover, and interaction behaviour) is complete. No search-engine ranking is guaranteed.
