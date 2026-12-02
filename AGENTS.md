# DNA Trading project guide

- `public/` is the Netlify publish directory. Each page is plain HTML, with page-specific styles and interactions kept in that page.
- Shared branding and responsive navigation styles live in `public/site.css`. Shared navigation behavior lives in `public/site.js`. Keep the header and footer links synchronized across the HTML pages and mark each current page with `aria-current="page"`.
- `public/_redirects` maps clean paths to HTML files. Use root-relative links so deep links and in-page anchors behave consistently.
- `public/img/` contains the supplied brand artwork and trader image prepared for web use. Reuse the transparent logo rather than cropping or recoloring it with CSS.
- The client portal intentionally does not collect credentials or accept transactions. Challenge selections passed in a URL are display-only and must not be treated as account data or confirmed terms.
