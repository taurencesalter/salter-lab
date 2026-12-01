# oauth-site

Static home, privacy policy and terms pages for the Google OAuth consent screen, served at https://taurencesalter.me.

## Files

- `index.html`: home page (describes the app, links to the policies)
- `privacy.html`: privacy policy
- `terms.html`: terms of service
- `style.css`: shared styles
- `signin.js`: Sign in with Google (public client ID only)
- `callback.html`: landing page for the redirect URI

## Before deploying

Replace the remaining bracketed placeholders (search for `[`) in the three HTML files:
`[APP NAME]`, `[CONTACT EMAIL]`, `[YOUR NAME OR ORGANIZATION]`, `[DATE]`, and the scope, storage and sharing text in `privacy.html`.

## Deploy

Hosted on DigitalOcean App Platform as a static site (source directory `/`, no build command). Pushing to `main` redeploys.

Do not commit secrets such as OAuth client secrets to this repo.
