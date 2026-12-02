# DNA Trading

A static site introducing DNA Trading’s brokerage, prop firm evaluations, trading platforms, and company. The client portal is a preview and does not collect credentials, open accounts, or accept payments.

The seven HTML pages, shared CSS and JavaScript, and brand assets live in `public/`. Netlify serves the site without a framework, a build step, or a database. The routes in `public/_redirects` map clean URLs to the individual pages.

To run locally, install the Netlify CLI if needed, then run `netlify dev --port 8889` from the project root and open `http://localhost:8889`.

Before a public launch, confirm the published trading conditions, prop evaluation terms, platform availability, and risk disclosures. Connect the portal to the firm’s approved account provider before enabling sign-in or enrollment.
