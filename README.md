# Create-API — Cosmic Future

Production site: https://createapi.pages.dev/

## Project
- Static HTML, CSS and JavaScript. No build step is required.
- Cloudflare Pages output directory: repository root (`/`).
- Main pages: Russian home page, English page at `/en/`, portfolio at `/portfolio/`, and concept pages in `/projects/`.

## Current deployment status
The Cloudflare Pages project exists, but its GitHub integration was found disconnected during the latest check. Commits to `main` therefore must not be assumed to publish automatically until the integration is reconnected and a deployment is verified.

## Contact form status
The current form performs browser-side validation only. It does not send or store enquiries. A server-side handler must be deployed and tested before the form can claim successful delivery.

## Secure backend requirements
- Keep Telegram bot credentials only in Cloudflare Worker secrets. Never commit tokens to this repository or share them in chat.
- Validate request origin, method, field lengths, attachment count, MIME type and file size on the server.
- Add spam protection and rate limiting.
- For uploaded files, use private object storage or a carefully size-limited Telegram document delivery flow. Do not expose private uploads through public static URLs.
- Show a success state only after the backend confirms delivery.

## SEO
- Canonical URLs, language alternates, Open Graph URLs, sitemap and robots.txt use the production Cloudflare Pages domain.
- Search engine indexing and ranking are not guaranteed. Verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://createapi.pages.dev/sitemap.xml`.
