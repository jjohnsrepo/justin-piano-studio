# Justin Piano Studio

A responsive, static website for a piano studio in Buena Vista, Virginia. Plain HTML, CSS, and JavaScript; no dependencies or server required.

## Preview

Open `index.html`, or run `python3 -m http.server 5173` from this folder and visit http://localhost:5173. There is no install or build step.

## Edit the site

- Content and prices: `index.html`.
- Styling: `styles.css`. The black-and-white piano illustration uses CSS.
- Headshot: `assets/headshot.jpeg`. CSS crops it to fit the layout and displays it in grayscale.
- Policy: `assets/studio-policy.pdf` is an unchanged copy of the supplied policy. Replace it with the same filename to update all download links. Update the displayed file size when replacing it.

## Inquiries

The form posts to the supplied Formspree endpoint `https://formspree.io/f/mjgdpwnp`. Formspree manages delivery, account settings, spam filtering, and submission limits. No email service credentials are stored in the site. Set the destination email and any notifications in your Formspree account.

JavaScript submits asynchronously and only confirms success after an HTTP success response. If submission fails, the fields are preserved. With JavaScript disabled, the browser submits directly to Formspree. The `_gotcha` field is a spam honeypot.

Font files load from Google Fonts; local serif and sans-serif fallbacks work if that service is unavailable. No analytics or cookies are added by this site.

## Hosting

Publish this folder as the root of your GitHub Pages site. All asset links are relative, so it also works at a repository subpath. No hosting configuration, generated files, dependencies, or database are required.

Send one test inquiry after publishing to confirm delivery through your Formspree account.
