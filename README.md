# INIZIO Sales & Solutions website

A single-page React + TypeScript + Vite site for architectural aluminium, glass, commercial workspace and modular interior solutions.

## Run it

```powershell
npm install
npm run dev
```

Open the address shown in the terminal, normally `http://localhost:5173`.

For production:

```powershell
npm run build
npm run preview
```

The production files are written to `dist/`.

## Where things are

| File | What it holds |
| --- | --- |
| `src/App.tsx` | Page layout: the order and structure of the sections |
| `src/data.ts` | The 10 product families, process steps and FAQs |
| `src/content.ts` | Section text and photos: slideshow, gallery, selection guide and so on |
| `src/ui.tsx` | Logo, icons, pop-up panels and diagrams |
| `src/EnquiryForm.tsx` | Enquiry form, field checks and contact email |
| `src/styles.css` | All styling; colours and fonts are set at the top |
| `index.html` | Page title, search and social metadata, hidden Netlify form |
| `public/` | Favicon, social preview image, robots and sitemap |

## Enquiry form (Netlify Forms)

The form only works on a Netlify deployment with form detection switched on.

1. In the Netlify dashboard, open the site, go to **Forms** and choose **Enable form detection**.
2. Deploy again. Netlify finds forms at deploy time.
3. Add an email notification for `project-enquiry`.
4. Send a test enquiry from the live site and check that it appears under **Forms**.

If a submission fails, or the site runs on `localhost`, the visitor is offered a pre-filled email to `projects@inizio.in`.

When you add or rename a field, update both `src/EnquiryForm.tsx` and the hidden form in `index.html`.

## Before launch

- Replace the reference photos with INIZIO-owned or licensed images. They are loaded from third-party websites, can change or disappear, and must not be presented as INIZIO projects.
- Confirm the product list, technical specifications, warranties and installation scope.
- Confirm that `projects@inizio.in` is the right contact.
- Add a phone number, address, privacy policy and terms.
