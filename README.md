# Justin Piano Studio

A responsive, static website for a piano studio in Buena Vista, Virginia. Plain HTML, CSS, and JavaScript; no dependencies or server required.

## Preview and build

Run `npm run dev` and visit http://127.0.0.1:5173. Run `npm run build` to copy the website and assets into `dist/` for deployment. Any static host can serve that directory.

## Edit the site

- Content and prices: `index.html`.
- Styling: `styles.css`. The black-and-white piano illustration uses CSS.
- Headshot: add `assets/headshot.jpg`, then replace the `.portrait-placeholder` div in `index.html` with the image tag shown in the adjacent HTML comment. The existing CSS sizes and crops it and applies grayscale.
- Policy: `assets/studio-policy.pdf` is an unchanged copy of the supplied policy. Replace it with the same filename to update all download links. Update the displayed file size when replacing it.

## Inquiries

The form posts to the supplied Formspree endpoint `https://formspree.io/f/mjgdpwnp`. Formspree manages delivery, account settings, spam filtering, and submission limits. No email service credentials are stored in the site. Set the destination email and any notifications in your Formspree account.

JavaScript submits asynchronously and only confirms success after an HTTP success response. If submission fails, the fields are preserved. With JavaScript disabled, the browser submits directly to Formspree. The `_gotcha` field is a spam honeypot.

Font files load from Google Fonts; local serif and sans-serif fallbacks work if that service is unavailable. No analytics or cookies are added by this site.

## Hosting

The Sites project identity and static directory are in `.openai/hosting.json`. `dist/` is generated. No database is required. A real production submission was deliberately not sent during automated verification; submit one yourself to confirm your Formspree account’s destination and activation status before advertising the link.
