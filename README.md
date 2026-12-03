# Bengali Digital Wedding Invitation

A mobile-first, scroll-based Bengali wedding invitation for Shanku and Sharmishtha.

## Project structure

- `index.html` — redirects GitHub Pages visitors to the invitation page.
- `বিয়ের কার্ড/index.html` — invitation markup and the complete approved Bengali copy.
- `বিয়ের কার্ড/style.css` — responsive royal maroon, ivory and antique-gold styling.
- `বিয়ের কার্ড/script.js` — curtain reveal, one-time scroll reveal, Bengali countdown, calendar links, WhatsApp sharing and optional music handling.

## Assets and network use

- Decorative artwork is inline SVG/CSS; there are no external image URLs or image files required.
- Google Fonts (Tiro Bangla and Hind Siliguri) are loaded when a network connection is available. System Bengali fonts are used as fallbacks.
- No audio file was present during the repository audit. To enable the optional Shehnai control, upload a file named `music.mp3` into the `বিয়ের কার্ড/` folder. The script checks for the file before setting the audio source; the invitation remains usable without it.

## GitHub Pages

In **Settings → Pages**, select **Deploy from a branch**, branch `main`, folder `/(root)`, then save. The root page redirects to the invitation folder.

## Content accuracy

Names, dates, addresses, the sacred verse and the formal invitation body are rendered from the exact Bengali text supplied in the project brief. The Bengali calendar dates are retained as supplied; they have not been independently changed or reconciled with a panchang.
