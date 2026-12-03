# Bengali Digital Wedding Invitation

A mobile-first Bengali wedding invitation for Shanku Mondal and Sharmishtha Ghosh.

## Project structure

- `index.html` — redirects visitors to the invitation page.
- `বিয়ের কার্ড/index.html` — invitation markup and Bengali invitation text.
- `বিয়ের কার্ড/style.css` — responsive royal maroon, ivory and antique-gold styling.
- `বিয়ের কার্ড/script.js` — curtain reveal, countdown, calendar links and WhatsApp sharing.

## Optional music

No audio file is included. To enable optional music, add `music.mp3` inside `বিয়ের কার্ড/`.

## GitHub Pages

The GitHub Actions workflow in `.github/workflows/deploy-pages.yml` publishes the repository root. In **Settings → Pages**, set **Build and deployment → Source** to **GitHub Actions**. The workflow also attempts to enable Pages automatically.
